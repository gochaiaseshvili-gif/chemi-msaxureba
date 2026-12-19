(() => {
  const cfg = window.FIREBASE_CONFIG || {};
  const isConfigured = Boolean(cfg.apiKey && cfg.projectId);

  let auth = null;
  let db = null;
  let currentUser = null;
  let isRoleAdmin = false;
  let currentAdminPerms = {};
  let onAuthChangeCb = null;

  const ALL_ADMIN_PERMS = ['congregation', 'territories', 'reports', 'users'];

  function isSuperAdminUser(user = currentUser) {
    if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('preview') === 'publisher') {
      return false;
    }
    if (!user || !user.email) return false;
    const admins = (window.ADMIN_EMAILS || []).map(e => e.toLowerCase());
    return admins.includes(user.email.toLowerCase());
  }

  function isAdminUser(user = currentUser) {
    if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('preview') === 'publisher') {
      return false;
    }
    if (!user || !user.email) return false;
    return isSuperAdminUser(user) || isRoleAdmin;
  }

  function hasAdminPerm(perm, user = currentUser) {
    if (isSuperAdminUser(user)) return true;
    if (!isRoleAdmin) return false;
    return Boolean(currentAdminPerms && currentAdminPerms[perm] === true);
  }

  function getAdminPerms() {
    if (isSuperAdminUser()) {
      return { congregation: true, territories: true, reports: true, users: true };
    }
    return {
      congregation: Boolean(currentAdminPerms.congregation),
      territories: Boolean(currentAdminPerms.territories),
      reports: Boolean(currentAdminPerms.reports),
      users: Boolean(currentAdminPerms.users)
    };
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
      currentAdminPerms = {};
      if (user && !isSuperAdminUser(user)) {
        try {
          const snap = await db.collection('users').doc(user.uid).get();
          const d = snap.exists ? snap.data() : null;
          if (d && d.role === 'admin' && !d.blocked) {
            isRoleAdmin = true;
            const rawPerms = (d.adminPerms && typeof d.adminPerms === 'object') ? d.adminPerms : {};
            currentAdminPerms = {
              congregation: Boolean(rawPerms.congregation),
              territories: Boolean(rawPerms.territories),
              reports: Boolean(rawPerms.reports),
              users: Boolean(rawPerms.users)
            };
          }
        } catch {
          isRoleAdmin = false;
          currentAdminPerms = {};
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

  async function syncUserToCloud(state, extra = {}) {
    if (!db || !currentUser) return;
    const payload = {
      email: currentUser.email || '',
      profile: state.profile,
      months: state.months,
      maps: state.maps,
      notes: state.notes,
      returnVisits: Array.isArray(state.returnVisits) ? state.returnVisits : [],
      schedule: state.schedule,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    const congStr = (extra && typeof extra.congregation === 'string') ? extra.congregation.trim().slice(0, 120) : '';
    if (congStr) payload.congregation = congStr;
    if (extra && extra.isNewUser) payload.approved = false;

    await db.collection('users').doc(currentUser.uid).set(payload, { merge: true });

    const dirName = (state.profile && state.profile.name) || currentUser.displayName || (currentUser.email ? currentUser.email.split('@')[0] : 'მაუწყებელი');
    const dirPayload = {
      uid: currentUser.uid,
      name: dirName,
      email: currentUser.email || '',
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    if (congStr) dirPayload.congregation = congStr;
    if (extra && extra.isNewUser) dirPayload.approved = false;
    await db.collection('directory').doc(currentUser.uid).set(dirPayload, { merge: true });
  }

  async function loadSharedCongregation() {
    if (!db || !currentUser) return null;
    const snap = await db.collection('congregation').doc('shared').get();
    return snap.exists ? snap.data() : null;
  }

  async function saveSharedCongregation(data) {
    if (!db || !hasAdminPerm('congregation')) throw new Error('არ გაქვთ კრების მართვის უფლება');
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
    if (!db || !hasAdminPerm('reports')) return [];
    const snap = await db.collection('reports').where('monthKey', '==', monthKey).get();
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  }

  async function fetchAllUsers() {
    if (!db || !hasAdminPerm('users')) return [];
    const snap = await db.collection('users').get();
    return snap.docs.map(d => ({ uid: d.id, ...d.data() }));
  }

  async function setUserBlocked(uid, blocked) {
    if (!db || !hasAdminPerm('users')) throw new Error('არ გაქვთ წევრების მართვის უფლება');
    await db.collection('users').doc(uid).set({ blocked: Boolean(blocked) }, { merge: true });
    await db.collection('directory').doc(uid).set({ uid, blocked: Boolean(blocked) }, { merge: true });
  }

  async function setUserApproved(uid, approved) {
    if (!db || !hasAdminPerm('users')) throw new Error('არ გაქვთ წევრების მართვის უფლება');
    await db.collection('users').doc(uid).set({ approved: Boolean(approved) }, { merge: true });
    await db.collection('directory').doc(uid).set({ uid, approved: Boolean(approved) }, { merge: true });
  }

  async function setUserCongregation(uid, congregation) {
    if (!db || !hasAdminPerm('users')) throw new Error('არ გაქვთ კრების შეცვლის უფლება');
    const clean = String(congregation || '').trim().slice(0, 120);
    await db.collection('users').doc(uid).set({ congregation: clean }, { merge: true });
    await db.collection('directory').doc(uid).set({ uid, congregation: clean }, { merge: true });
  }

  async function setUserAdminRoleAndPerms(uid, makeAdmin, perms = {}, congregation = null) {
    if (!db || !isSuperAdminUser()) throw new Error('მხოლოდ მთავარი ადმინისთვის');
    const role = makeAdmin ? 'admin' : 'publisher';
    const cleanPerms = {};
    for (const k of ALL_ADMIN_PERMS) {
      cleanPerms[k] = Boolean(makeAdmin && perms && perms[k]);
    }
    const payload = { role, adminPerms: cleanPerms };
    if (makeAdmin) payload.approved = true;
    if (typeof congregation === 'string') {
      payload.congregation = congregation.trim().slice(0, 120);
    }
    await db.collection('users').doc(uid).set(payload, { merge: true });
    await db.collection('directory').doc(uid).set({ uid, ...payload }, { merge: true });
  }

  async function setUserAdminRole(uid, makeAdmin) {
    return setUserAdminRoleAndPerms(uid, makeAdmin, makeAdmin ? { congregation: true, territories: true, reports: true, users: true } : {});
  }

  // Messaging Directory, Groups & Real-Time Chat ("მისწერე")
  async function fetchDirectory() {
    if (!db || !currentUser) return [];
    const snap = await db.collection('directory').get();
    return snap.docs.map(d => ({ uid: d.id, ...d.data() })).filter(u => !u.blocked);
  }

  async function backfillDirectoryFromUsers(users) {
    if (!db || !isSuperAdminUser() || !Array.isArray(users)) return;
    for (const u of users) {
      const name = (u.profile && u.profile.name) || u.email || u.uid;
      await db.collection('directory').doc(u.uid).set({
        uid: u.uid,
        name,
        email: u.email || '',
        blocked: Boolean(u.blocked),
        approved: Boolean(u.approved),
        congregation: String(u.congregation || '').trim().slice(0, 120),
        role: u.role || 'publisher',
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      }, { merge: true });
    }
  }

  async function fetchMyGroups() {
    if (!db || !currentUser) return [];
    const snap = isSuperAdminUser()
      ? await db.collection('groups').get()
      : await db.collection('groups').where('memberUids', 'array-contains', currentUser.uid).get();
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  }

  async function saveGroup(data, id = null) {
    if (!db || !currentUser) throw new Error('საჭიროა Google-ით შესვლა');
    const members = Array.from(new Set([...(data.memberUids || []), currentUser.uid]));
    const payload = {
      name: String(data.name || '').trim().slice(0, 80),
      memberUids: members,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    if (id) {
      await db.collection('groups').doc(id).set(payload, { merge: true });
      return id;
    }
    payload.createdByUid = currentUser.uid;
    payload.createdAt = firebase.firestore.FieldValue.serverTimestamp();
    const ref = await db.collection('groups').add(payload);
    return ref.id;
  }

  async function deleteGroup(id) {
    if (!db || !currentUser) throw new Error('საჭიროა Google-ით შესვლა');
    await db.collection('groups').doc(id).delete();
  }

  async function ensureChatDoc(chatId, meta) {
    if (!db || !currentUser) return;
    const ref = db.collection('chats').doc(chatId);
    const snap = await ref.get();
    if (snap.exists) return;
    const participants = Array.from(new Set([...(meta.participants || []), currentUser.uid]));
    const payload = {
      type: meta.type === 'group' ? 'group' : 'dm',
      participants,
      title: String(meta.title || '').slice(0, 120),
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    if (meta.groupId) payload.groupId = meta.groupId;
    await ref.set(payload, { merge: true });
  }

  function subscribeChatMessages(chatId, onMessages) {
    if (!db || !currentUser || !chatId) return () => {};
    return db.collection('chats').doc(chatId).collection('messages')
      .orderBy('createdAt', 'asc')
      .limitToLast(100)
      .onSnapshot((snap) => {
        const msgs = snap.docs.map(d => ({ id: d.id, ...d.data() }));
        onMessages(msgs);
      }, () => {});
  }

  function subscribeMyChats(onChatUpdate) {
    if (!db || !currentUser) return () => {};
    let isFirst = true;
    return db.collection('chats')
      .where('participants', 'array-contains', currentUser.uid)
      .onSnapshot((snap) => {
        if (isFirst) {
          isFirst = false;
          return;
        }
        snap.docChanges().forEach((change) => {
          if (change.type === 'added' || change.type === 'modified') {
            onChatUpdate({ id: change.doc.id, ...change.doc.data() });
          }
        });
      }, () => {});
  }

  function subscribeSharedCongregation(onSharedUpdate) {
    if (!db || !currentUser) return () => {};
    let isFirst = true;
    return db.collection('congregation').doc('shared')
      .onSnapshot((doc) => {
        if (isFirst) {
          isFirst = false;
          return;
        }
        if (doc.exists) {
          onSharedUpdate(doc.data());
        }
      }, () => {});
  }

  async function sendChatMessage(chatId, meta, textOrPayload, senderName) {
    if (!db || !currentUser) throw new Error('საჭიროა Google-ით შესვლა');
    const isObj = typeof textOrPayload === 'object' && textOrPayload !== null;
    const clean = String(isObj ? (textOrPayload.text || '') : (textOrPayload || '')).trim().slice(0, 2000);
    const mediaType = isObj && textOrPayload.mediaType ? String(textOrPayload.mediaType) : '';
    const mediaData = isObj && textOrPayload.mediaData ? String(textOrPayload.mediaData) : '';
    const fileName = isObj && textOrPayload.fileName ? String(textOrPayload.fileName).slice(0, 200) : '';
    if (!clean && !mediaData) return;

    const previewText = clean || (
      mediaType === 'image' ? '🖼️ ფოტო' :
      mediaType === 'video' ? '🎥 ვიდეო' :
      mediaType === 'audio' ? '🎤 ხმოვანი შეტყობინება' :
      `📄 ${fileName || 'დოკუმენტი'}`
    );

    const participants = Array.from(new Set([...(meta.participants || []), currentUser.uid]));
    const chatPayload = {
      type: meta.type === 'group' ? 'group' : 'dm',
      participants,
      title: String(meta.title || '').slice(0, 120),
      lastText: previewText.slice(0, 500),
      lastSenderName: String(senderName || currentUser.displayName || 'მაუწყებელი').slice(0, 120),
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    if (meta.groupId) chatPayload.groupId = meta.groupId;
    await db.collection('chats').doc(chatId).set(chatPayload, { merge: true });

    const msgDoc = {
      senderUid: currentUser.uid,
      senderName: chatPayload.lastSenderName,
      seenBy: { [currentUser.uid]: chatPayload.lastSenderName },
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    if (clean) msgDoc.text = clean;
    if (mediaType && mediaData) {
      msgDoc.mediaType = mediaType;
      msgDoc.mediaData = mediaData;
      if (fileName) msgDoc.fileName = fileName;
    }
    await db.collection('chats').doc(chatId).collection('messages').add(msgDoc);
  }

  async function markMessagesSeen(chatId, msgIds, viewerName) {
    if (!db || !currentUser || !chatId || !Array.isArray(msgIds) || msgIds.length === 0) return;
    const batch = db.batch();
    const msgsCol = db.collection('chats').doc(chatId).collection('messages');
    const cleanName = String(viewerName || currentUser.displayName || 'წევრი').slice(0, 120);
    for (const id of msgIds.slice(0, 50)) {
      batch.update(msgsCol.doc(id), { [`seenBy.${currentUser.uid}`]: cleanName });
    }
    await batch.commit();
  }

  async function clearMessageMedia(chatId, msgId, fallbackText) {
    if (!db || !currentUser || !chatId || !msgId) return;
    await db.collection('chats').doc(chatId).collection('messages').doc(msgId).update({
      mediaData: '',
      text: String(fallbackText || '📥 შენახულია მოწყობილობაში').slice(0, 2000)
    });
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
    if (!db || !hasAdminPerm('territories')) return [];
    const snap = await db.collection('territories').get();
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  }

  async function saveTerritory(data, id = null) {
    if (!db || !hasAdminPerm('territories')) throw new Error('არ გაქვთ უბნების მართვის უფლება');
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
    if (!db || !hasAdminPerm('territories')) throw new Error('არ გაქვთ უბნების მართვის უფლება');
    await db.collection('territories').doc(id).delete();
  }

  window.CloudSync = {
    isConfigured: () => isConfigured && typeof firebase !== 'undefined',
    getUser: () => currentUser,
    isAdmin: () => isAdminUser(),
    isSuperAdmin: () => isSuperAdminUser(),
    hasAdminPerm: (perm) => hasAdminPerm(perm),
    getAdminPerms,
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
    setUserApproved,
    setUserCongregation,
    setUserAdminRole,
    setUserAdminRoleAndPerms,
    fetchDirectory,
    backfillDirectoryFromUsers,
    fetchMyGroups,
    saveGroup,
    deleteGroup,
    ensureChatDoc,
    subscribeChatMessages,
    subscribeMyChats,
    subscribeSharedCongregation,
    sendChatMessage,
    markMessagesSeen,
    clearMessageMedia,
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
