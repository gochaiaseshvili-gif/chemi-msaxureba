(() => {
  const cfg = window.FIREBASE_CONFIG || {};
  const isConfigured = Boolean(cfg.apiKey && cfg.projectId);

  let auth = null;
  let db = null;
  let currentUser = null;
  let isRoleAdmin = false;
  let onAuthChangeCb = null;

  function isAdminUser(user = currentUser) {
    if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('preview') === 'publisher') {
      return false;
    }
    if (!user || !user.email) return false;
    const admins = (window.ADMIN_EMAILS || []).map(e => e.toLowerCase());
    return admins.includes(user.email.toLowerCase()) || isRoleAdmin;
  }

  function init(onAuthChange) {
    onAuthChangeCb = onAuthChange;
    if (!isConfigured || typeof firebase === 'undefined') {
      if (onAuthChangeCb) onAuthChangeCb(null, false);
      return false;
    }

    if (!firebase.apps.length) {
      firebase.initializeApp(cfg);
    }
    auth = firebase.auth();
    db = firebase.firestore();

    auth.onAuthStateChanged(async (user) => {
      currentUser = user;
      isRoleAdmin = false;
      if (user && !isAdminUser(user)) {
        try {
          const snap = await db.collection('users').doc(user.uid).get();
          if (snap.exists && snap.data().role === 'admin' && !snap.data().blocked) {
            isRoleAdmin = true;
          }
        } catch {
          isRoleAdmin = false;
        }
      }
      if (onAuthChangeCb) onAuthChangeCb(user, isAdminUser(user));
    });
    return true;
  }

  async function signInWithGoogle() {
    if (!auth) throw new Error('Firebase არ არის კონფიგურირებული');
    const provider = new firebase.auth.GoogleAuthProvider();
    return auth.signInWithPopup(provider);
  }

  async function signOut() {
    if (!auth) return;
    await auth.signOut();
  }

  async function loadUserFromCloud(uid) {
    if (!db || !uid) return null;
    const snap = await db.collection('users').doc(uid).get();
    return snap.exists ? snap.data() : null;
  }

  async function syncUserToCloud(state) {
    if (!db || !currentUser) return;
    await db.collection('users').doc(currentUser.uid).set({
      email: currentUser.email || '',
      profile: state.profile,
      months: state.months,
      maps: state.maps,
      notes: state.notes,
      returnVisits: Array.isArray(state.returnVisits) ? state.returnVisits : [],
      schedule: state.schedule,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });
  }

  async function loadSharedCongregation() {
    if (!db || !currentUser) return null;
    const snap = await db.collection('congregation').doc('shared').get();
    return snap.exists ? snap.data() : null;
  }

  async function saveSharedCongregation(data) {
    if (!db || !isAdminUser()) throw new Error('მხოლოდ ადმინისთვის');
    await db.collection('congregation').doc('shared').set({
      ...data,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });
  }

  async function submitReportToCloud(reportData) {
    if (!db || !currentUser) throw new Error('საჭიროა Google-ით შესვლა');
    const docId = `${reportData.monthKey}_${currentUser.uid}`;
    await db.collection('reports').doc(docId).set({
      uid: currentUser.uid,
      ...reportData,
      submittedAt: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });
  }

  async function fetchMonthReports(monthKey) {
    if (!db || !isAdminUser()) return [];
    const snap = await db.collection('reports').where('monthKey', '==', monthKey).get();
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  }

  async function fetchAllUsers() {
    if (!db || !isAdminUser()) return [];
    const snap = await db.collection('users').get();
    return snap.docs.map(d => ({ uid: d.id, ...d.data() }));
  }

  async function setUserBlocked(uid, blocked) {
    if (!db || !isAdminUser()) throw new Error('მხოლოდ ადმინისთვის');
    await db.collection('users').doc(uid).set({ blocked: Boolean(blocked) }, { merge: true });
  }

  async function setUserAdminRole(uid, makeAdmin) {
    if (!db || !isAdminUser()) throw new Error('მხოლოდ ადმინისთვის');
    await db.collection('users').doc(uid).set({ role: makeAdmin ? 'admin' : 'publisher' }, { merge: true });
  }

  // Territories (Admin assign, visibility & return + Publisher self-claim)
  async function fetchAssignedTerritories() {
    if (!db || !currentUser) return [];
    const snap = await db.collection('territories')
      .where('assignedToUid', '==', currentUser.uid)
      .get();
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  }

  async function fetchAvailableTerritories() {
    if (!db || !currentUser) return [];
    const snap = await db.collection('territories')
      .where('status', '==', 'available')
      .where('visibleToPublishers', '==', true)
      .get();
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  }

  async function claimAvailableTerritory(territoryId, publisherName) {
    if (!db || !currentUser) throw new Error('საჭიროა Google-ით შესვლა');
    await db.collection('territories').doc(territoryId).update({
      assignedToUid: currentUser.uid,
      assignedToName: publisherName || currentUser.displayName || currentUser.email || 'მაუწყებელი',
      status: 'assigned',
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  }

  async function markAssignedTerritoryCompleted(territoryId) {
    if (!db || !currentUser) throw new Error('საჭიროა Google-ით შესვლა');
    await db.collection('territories').doc(territoryId).update({
      status: 'completed',
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  }

  async function updateAssignedTerritoryHouses(territoryId, houses) {
    if (!db || !currentUser) throw new Error('საჭიროა Google-ით შესვლა');
    await db.collection('territories').doc(territoryId).update({
      houses: Array.isArray(houses) ? houses : [],
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  }

  async function fetchAllTerritories() {
    if (!db || !isAdminUser()) return [];
    const snap = await db.collection('territories').get();
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  }

  async function saveTerritory(data, id = null) {
    if (!db || !isAdminUser()) throw new Error('მხოლოდ ადმინისთვის');
    const payload = {
      ...data,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    if (id) {
      await db.collection('territories').doc(id).set(payload, { merge: true });
      return id;
    }
    const ref = await db.collection('territories').add(payload);
    return ref.id;
  }

  async function deleteTerritory(id) {
    if (!db || !isAdminUser()) throw new Error('მხოლოდ ადმინისთვის');
    await db.collection('territories').doc(id).delete();
  }

  window.CloudSync = {
    isConfigured: () => isConfigured && typeof firebase !== 'undefined',
    getUser: () => currentUser,
    isAdmin: () => isAdminUser(),
    init,
    signInWithGoogle,
    signOut,
    loadUserFromCloud,
    syncUserToCloud,
    loadSharedCongregation,
    saveSharedCongregation,
    submitReportToCloud,
    fetchMonthReports,
    fetchAllUsers,
    setUserBlocked,
    setUserAdminRole,
    fetchAssignedTerritories,
    fetchAvailableTerritories,
    claimAvailableTerritory,
    markAssignedTerritoryCompleted,
    updateAssignedTerritoryHouses,
    fetchAllTerritories,
    saveTerritory,
    deleteTerritory
  };
})();
