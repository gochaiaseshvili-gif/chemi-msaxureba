(() => {
  const cfg = window.FIREBASE_CONFIG || {};
  const isConfigured = Boolean(cfg.apiKey && cfg.projectId);

  let auth = null;
  let db = null;
  let currentUser = null;
  let isRoleAdmin = false;
  let isCongAdminFlag = false;
  let currentAdminPerms = {};
  let previewAsPublisher = false;
  let currentUserCongregation = '';
  let currentUserCongId = '';
  let onAuthChangeCb = null;

  const ALL_ADMIN_PERMS = ['congregation', 'lifeMinistry', 'publicTalks', 'announcements', 'ownGroup', 'territories', 'reports', 'users', 'allGroups'];

  function normalizeCongNumber(num) {
    return String(num || '').trim().toUpperCase().replace(/[^A-Z0-9\u10A0-\u10FF_-]/g, '').slice(0, 40);
  }

  function normalizeClaimCode(code) {
    return String(code || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 24);
  }

  function buildCongKeyDocId(congNumber, claimCode) {
    const n = normalizeCongNumber(congNumber);
    const c = normalizeClaimCode(claimCode);
    if (!n || !c) return '';
    return `${n}__${c}`;
  }

  function generateClaimCode() {
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const bytes = new Uint8Array(8);
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      crypto.getRandomValues(bytes);
    } else {
      for (let i = 0; i < 8; i++) bytes[i] = Math.floor(Math.random() * 256);
    }
    let out = '';
    for (let i = 0; i < 8; i++) out += alphabet[bytes[i] % alphabet.length];
    return `${out.slice(0, 4)}-${out.slice(4, 8)}`;
  }

  function normalizeCongId(name) {
    return String(name || '')
      .trim()
      .toLowerCase()
      .replace(/\//g, '_')
      .slice(0, 120);
  }

  function setActiveCongregation(name) {
    currentUserCongregation = String(name || '').trim().slice(0, 120);
    currentUserCongId = normalizeCongId(currentUserCongregation);
  }

  function getActiveCongId() {
    return currentUserCongId;
  }

  function getActiveCongregation() {
    return currentUserCongregation;
  }

  function isRealSuperAdmin(user = currentUser) {
    if (!user || !user.email) return false;
    const admins = (window.ADMIN_EMAILS || []).map(e => e.toLowerCase());
    return admins.includes(user.email.toLowerCase());
  }

  function isSuperAdminUser(user = currentUser) {
    if (previewAsPublisher) return false;
    if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('preview') === 'publisher') {
      return false;
    }
    return isRealSuperAdmin(user);
  }

  function isAdminUser(user = currentUser) {
    if (previewAsPublisher) return false;
    if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('preview') === 'publisher') {
      return false;
    }
    if (!user || !user.email) return false;
    return isSuperAdminUser(user) || isRoleAdmin;
  }

  function isCongAdminUser(user = currentUser) {
    if (previewAsPublisher) return false;
    if (isSuperAdminUser(user)) return true;
    return Boolean(isRoleAdmin && isCongAdminFlag);
  }

  function hasAdminPerm(perm, user = currentUser) {
    if (previewAsPublisher) return false;
    if (isSuperAdminUser(user)) return true;
    if (!isRoleAdmin) return false;
    if (isCongAdminFlag) return true;
    return Boolean(currentAdminPerms && currentAdminPerms[perm] === true);
  }

  function getAdminPerms() {
    if (isSuperAdminUser() || (isRoleAdmin && isCongAdminFlag)) {
      return {
        congregation: true,
        lifeMinistry: true,
        publicTalks: true,
        announcements: true,
        ownGroup: true,
        territories: true,
        reports: true,
        users: true,
        allGroups: true
      };
    }
    return {
      congregation: Boolean(currentAdminPerms.congregation),
      lifeMinistry: Boolean(currentAdminPerms.lifeMinistry),
      publicTalks: Boolean(currentAdminPerms.publicTalks),
      announcements: Boolean(currentAdminPerms.announcements),
      ownGroup: Boolean(currentAdminPerms.ownGroup),
      territories: Boolean(currentAdminPerms.territories),
      reports: Boolean(currentAdminPerms.reports),
      users: Boolean(currentAdminPerms.users),
      allGroups: Boolean(currentAdminPerms.allGroups)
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
    try {
      if (firebase.auth && firebase.auth.Auth && firebase.auth.Auth.Persistence) {
        auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(() => {});
      }
    } catch {}
    auth.getRedirectResult().catch(() => {});
    // Finish Magic Link (passwordless email link) sign-in if present
    try {
      if (auth.isSignInWithEmailLink && auth.isSignInWithEmailLink(window.location.href)) {
        let linkEmail = '';
        try { linkEmail = localStorage.getItem('msx_email_link') || ''; } catch {}
        if (!linkEmail) linkEmail = window.prompt('დაადასტურეთ თქვენი Gmail მისამართი:') || '';
        if (linkEmail.trim()) {
          auth.signInWithEmailLink(linkEmail.trim(), window.location.href)
            .then(() => {
              try { localStorage.removeItem('msx_email_link'); } catch {}
              const cleanUrl = window.location.origin + window.location.pathname + (window.location.search.includes('cong=') ? '?cong=' + encodeURIComponent(new URLSearchParams(window.location.search).get('cong') || '') : '');
              window.history.replaceState({}, document.title, cleanUrl);
            })
            .catch(() => {});
        }
      }
    } catch {}

    let userMetaUnsub = null;
    let lastMetaSig = '';

    function applyUserDocMeta(user, d) {
      let nextRoleAdmin = false;
      let nextCongAdmin = false;
      let nextPerms = {};
      let nextCong = '';
      let nextCongId = '';
      if (d && typeof d.congregation === 'string' && d.congregation.trim()) {
        nextCong = d.congregation.trim().slice(0, 120);
        nextCongId = normalizeCongId(nextCong);
      } else if (d && typeof d.congId === 'string' && d.congId.trim()) {
        nextCongId = normalizeCongId(d.congId);
      }
      if (!isSuperAdminUser(user) && d && d.role === 'admin' && !d.blocked) {
        nextRoleAdmin = true;
        nextCongAdmin = Boolean(d.isCongAdmin);
        const rawPerms = (d.adminPerms && typeof d.adminPerms === 'object') ? d.adminPerms : {};
        nextPerms = nextCongAdmin
          ? {
              congregation: true,
              lifeMinistry: true,
              publicTalks: true,
              announcements: true,
              ownGroup: true,
              territories: true,
              reports: true,
              users: true,
              allGroups: true
            }
          : {
              congregation: Boolean(rawPerms.congregation),
              lifeMinistry: Boolean(rawPerms.lifeMinistry),
              publicTalks: Boolean(rawPerms.publicTalks),
              announcements: Boolean(rawPerms.announcements),
              ownGroup: Boolean(rawPerms.ownGroup),
              territories: Boolean(rawPerms.territories),
              reports: Boolean(rawPerms.reports),
              users: Boolean(rawPerms.users),
              allGroups: Boolean(rawPerms.allGroups)
            };
      }
      isRoleAdmin = nextRoleAdmin;
      isCongAdminFlag = nextCongAdmin;
      currentAdminPerms = nextPerms;
      currentUserCongregation = nextCong;
      currentUserCongId = nextCongId;
      return JSON.stringify({
        uid: user ? user.uid : '',
        r: isRoleAdmin,
        c: isCongAdminFlag,
        p: currentAdminPerms,
        cid: currentUserCongId,
        b: Boolean(d && d.blocked),
        a: Boolean(d && d.approved)
      });
    }

    auth.onAuthStateChanged(async (user) => {
      if (userMetaUnsub) {
        try { userMetaUnsub(); } catch {}
        userMetaUnsub = null;
      }
      lastMetaSig = '';
      currentUser = user;
      isRoleAdmin = false;
      isCongAdminFlag = false;
      currentAdminPerms = {};
      currentUserCongregation = '';
      currentUserCongId = '';
      if (user) {
        try {
          const snap = await db.collection('users').doc(user.uid).get();
          const d = snap.exists ? snap.data() : null;
          lastMetaSig = applyUserDocMeta(user, d);
        } catch {
          isRoleAdmin = false;
          isCongAdminFlag = false;
          currentAdminPerms = {};
        }
        try {
          userMetaUnsub = db.collection('users').doc(user.uid).onSnapshot((snap) => {
            if (!currentUser || currentUser.uid !== user.uid) return;
            const d = snap.exists ? snap.data() : null;
            const nextSig = applyUserDocMeta(user, d);
            if (nextSig !== lastMetaSig) {
              lastMetaSig = nextSig;
              if (onAuthChangeCb) onAuthChangeCb(currentUser, isAdminUser(currentUser));
            }
          }, () => {});
        } catch {}
      }
      if (onAuthChangeCb) onAuthChangeCb(user, isAdminUser(user));
    });
    return true;
  }

  async function signInWithGoogle() {
    if (!auth) throw new Error('Firebase არ არის კონფიგურირებული');
    const provider = new firebase.auth.GoogleAuthProvider();
    try {
      return await auth.signInWithPopup(provider);
    } catch (err) {
      const code = err && err.code ? err.code : '';
      if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment') {
        return auth.signInWithRedirect(provider);
      }
      throw err;
    }
  }

  async function signInWithPhoneAndPin(phone, pin) {
    if (!auth) throw new Error('Firebase არ არის კონფიგურირებული');
    const digits = String(phone || '').replace(/\D+/g, '');
    const cleanPin = String(pin || '').trim();
    if (digits.length < 6) throw new Error('ჩაწერეთ სწორი ტელეფონის ნომერი');
    if (cleanPin.length < 6) throw new Error('კოდი მინიმუმ 6 სიმბოლო უნდა იყოს');
    const synthEmail = `p${digits}@chemi-msaxureba.app`;
    try {
      return await auth.signInWithEmailAndPassword(synthEmail, cleanPin);
    } catch (err) {
      const code = err && err.code ? err.code : '';
      if (code === 'auth/user-not-found' || code === 'auth/invalid-credential' || code === 'auth/invalid-login-credentials') {
        try {
          return await auth.createUserWithEmailAndPassword(synthEmail, cleanPin);
        } catch (createErr) {
          throw new Error((createErr && createErr.code === 'auth/email-already-in-use')
            ? 'არასწორი კოდი/პაროლი'
            : 'Firebase-ში ჩართეთ Email/Password შესვლა');
        }
      }
      throw err;
    }
  }

  function normalizeLoginPhoneDigits(phone) {
    const d = String(phone || '').replace(/\D+/g, '');
    return d.length > 9 ? d.slice(-9) : d;
  }

  async function signInWithPersonalCode(personalCode, phone = '') {
    if (!auth) throw new Error('Firebase არ არის კონფიგურირებული');
    const clean = String(personalCode || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    const digits = normalizeLoginPhoneDigits(phone);
    if (digits.length < 6) throw new Error('ჩაწერეთ თქვენი ტელეფონის ნომერი');
    if (clean.length < 4) throw new Error('კოდი მინიმუმ 4 ლათინური სიმბოლო/ციფრი უნდა იყოს');
    const synthEmail = `pc_${digits}_${clean.toLowerCase()}@chemi-msaxureba.app`;
    const synthPass = `msx_${digits}_${clean}_2026`;
    try {
      return await auth.signInWithEmailAndPassword(synthEmail, synthPass);
    } catch (err) {
      const code = err && err.code ? err.code : '';
      if (code === 'auth/user-not-found' || code === 'auth/invalid-credential' || code === 'auth/invalid-login-credentials') {
        return auth.createUserWithEmailAndPassword(synthEmail, synthPass);
      }
      throw err;
    }
  }

  async function sendMagicEmailLink(email) {
    if (!auth) throw new Error('Firebase არ არის კონფიგურირებული');
    const clean = String(email || '').trim().toLowerCase();
    if (!clean || !clean.includes('@')) throw new Error('ჩაწერეთ სწორი Gmail მისამართი');
    const cong = new URLSearchParams(window.location.search).get('cong') || '';
    const base = window.location.origin + window.location.pathname;
    const url = cong ? `${base}?cong=${encodeURIComponent(cong)}` : base;
    await auth.sendSignInLinkToEmail(clean, { url, handleCodeInApp: true });
    try { localStorage.setItem('msx_email_link', clean); } catch {}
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
    const congId = normalizeCongId(congStr);
    if (congStr) {
      payload.congregation = congStr;
      payload.congId = congId;
      if (!currentUserCongId) setActiveCongregation(congStr);
    }
    if (extra && extra.isNewUser) payload.approved = false;

    await db.collection('users').doc(currentUser.uid).set(payload, { merge: true });

    const dirName = (state.profile && state.profile.name) || currentUser.displayName || (currentUser.email ? currentUser.email.split('@')[0] : 'მაუწყებელი');
    const dirPhone = (state.profile && typeof state.profile.phone === 'string') ? state.profile.phone.trim().slice(0, 40) : '';
    const dirPayload = {
      uid: currentUser.uid,
      name: dirName,
      email: currentUser.email || '',
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    if (dirPhone) dirPayload.phone = dirPhone;
    if (congStr) {
      dirPayload.congregation = congStr;
      dirPayload.congId = congId;
    }
    if (extra && extra.isNewUser) dirPayload.approved = false;
    await db.collection('directory').doc(currentUser.uid).set(dirPayload, { merge: true });
  }

  async function loadSharedCongregation(congOverride = null) {
    if (!db || !currentUser) return null;
    const isSuper = isSuperAdminUser();
    const targetCongId = (isSuper && congOverride !== null)
      ? normalizeCongId(congOverride)
      : currentUserCongId;
    if (!targetCongId) {
      if (isSuper) {
        const legacySnap = await db.collection('congregation').doc('shared').get();
        return legacySnap.exists ? legacySnap.data() : null;
      }
      return null;
    }
    const snap = await db.collection('congregation').doc(targetCongId).get();
    return snap.exists ? snap.data() : null;
  }

  async function saveSharedCongregation(data, congOverride = null) {
    const canSaveShared = hasAdminPerm('congregation') || hasAdminPerm('lifeMinistry') || hasAdminPerm('publicTalks') || hasAdminPerm('announcements');
    if (!db || !canSaveShared) throw new Error('არ გაქვთ კრების მართვის უფლება');
    const isSuper = isSuperAdminUser();
    const requestedName = congOverride !== null
      ? String(congOverride || '').trim()
      : (isSuper && data && typeof data.congName === 'string' && data.congName.trim() ? data.congName.trim() : currentUserCongregation);
    const targetCongId = isSuper ? normalizeCongId(requestedName) : currentUserCongId;
    if (!targetCongId) throw new Error('ჯერ მიუთითეთ კრების დასახელება');
    const payload = {
      ...data,
      congId: targetCongId,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    if (requestedName && !payload.congName) payload.congName = requestedName.slice(0, 120);
    if (!isSuper && currentUserCongregation) payload.congName = currentUserCongregation;
    await db.collection('congregation').doc(targetCongId).set(payload, { merge: true });
  }

  async function commitBatchOps(ops) {
    const CHUNK = 400;
    for (let i = 0; i < ops.length; i += CHUNK) {
      const batch = db.batch();
      for (const fn of ops.slice(i, i + CHUNK)) fn(batch);
      await batch.commit();
    }
  }

  async function migrateLegacyDataToCongIds(defaultCongName = '') {
    if (!db || !isSuperAdminUser()) return { migrated: false };
    const sharedRef = db.collection('congregation').doc('shared');
    const sharedSnap = await sharedRef.get();
    if (!sharedSnap.exists) return { migrated: false, noLegacyDoc: true };
    const sharedData = sharedSnap.data() || {};
    if (sharedData.legacyMigratedV1 === true) return { migrated: false, already: true };

    const congName = String(defaultCongName || sharedData.congName || currentUserCongregation || '').trim().slice(0, 120);
    const defaultCongId = normalizeCongId(congName);
    if (!defaultCongId) return { migrated: false, needsCongName: true };

    const targetRef = db.collection('congregation').doc(defaultCongId);
    const targetSnap = await targetRef.get();
    if (!targetSnap.exists) {
      const copy = { ...sharedData };
      delete copy.legacyMigratedV1;
      delete copy.legacyMigratedCongId;
      delete copy.legacyMigratedAt;
      copy.congName = congName;
      copy.congId = defaultCongId;
      copy.updatedAt = firebase.firestore.FieldValue.serverTimestamp();
      await targetRef.set(copy, { merge: true });
    }

    const [usersSnap, dirSnap, terrSnap, repSnap, grpSnap, chatSnap] = await Promise.all([
      db.collection('users').get(),
      db.collection('directory').get(),
      db.collection('territories').get(),
      db.collection('reports').get(),
      db.collection('groups').get(),
      db.collection('chats').get()
    ]);

    const userCongMap = new Map();
    const ops = [];

    usersSnap.forEach((doc) => {
      const d = doc.data() || {};
      const cName = String(d.congregation || congName).trim().slice(0, 120);
      const cId = normalizeCongId(cName) || defaultCongId;
      userCongMap.set(doc.id, { congName: cName, congId: cId });
      if (!d.congId) {
        ops.push((b) => b.set(doc.ref, { congregation: cName, congId: cId }, { merge: true }));
      }
    });

    dirSnap.forEach((doc) => {
      const d = doc.data() || {};
      const mapped = userCongMap.get(doc.id);
      const cName = String(d.congregation || (mapped && mapped.congName) || congName).trim().slice(0, 120);
      const cId = normalizeCongId(cName) || (mapped && mapped.congId) || defaultCongId;
      if (!d.congId) {
        ops.push((b) => b.set(doc.ref, { congregation: cName, congId: cId }, { merge: true }));
      }
    });

    terrSnap.forEach((doc) => {
      const d = doc.data() || {};
      if (!d.congId) {
        const mapped = d.assignedToUid ? userCongMap.get(d.assignedToUid) : null;
        ops.push((b) => b.set(doc.ref, { congId: (mapped && mapped.congId) || defaultCongId }, { merge: true }));
      }
    });

    repSnap.forEach((doc) => {
      const d = doc.data() || {};
      if (!d.congId) {
        const mapped = d.uid ? userCongMap.get(d.uid) : null;
        ops.push((b) => b.set(doc.ref, {
          congId: (mapped && mapped.congId) || defaultCongId,
          congregation: (mapped && mapped.congName) || congName
        }, { merge: true }));
      }
    });

    grpSnap.forEach((doc) => {
      const d = doc.data() || {};
      if (!d.congId) {
        const mapped = d.createdByUid ? userCongMap.get(d.createdByUid) : null;
        ops.push((b) => b.set(doc.ref, { congId: (mapped && mapped.congId) || defaultCongId }, { merge: true }));
      }
    });

    chatSnap.forEach((doc) => {
      const d = doc.data() || {};
      if (!d.congId) {
        const firstUid = Array.isArray(d.participants) && d.participants.length > 0 ? d.participants[0] : '';
        const mapped = firstUid ? userCongMap.get(firstUid) : null;
        ops.push((b) => b.set(doc.ref, { congId: (mapped && mapped.congId) || defaultCongId }, { merge: true }));
      }
    });

    if (ops.length > 0) await commitBatchOps(ops);

    await sharedRef.set({
      legacyMigratedV1: true,
      legacyMigratedCongId: defaultCongId,
      legacyMigratedAt: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });

    setActiveCongregation(congName);
    return { migrated: true, congId: defaultCongId, congName, updatedDocs: ops.length };
  }

  async function submitReportToCloud(reportData) {
    if (!db || !currentUser) throw new Error('საჭიროა Google-ით შესვლა');
    if (!currentUserCongId) throw new Error('თქვენს ანგარიშს კრება ჯერ არ აქვს მითითებული');
    const docId = `${reportData.monthKey}_${currentUser.uid}`;
    await db.collection('reports').doc(docId).set({
      uid: currentUser.uid,
      congId: currentUserCongId,
      congregation: currentUserCongregation,
      ...reportData,
      submittedAt: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });
  }

  async function fetchMonthReports(monthKey) {
    if (!db || !hasAdminPerm('reports')) return [];
    let q = db.collection('reports').where('monthKey', '==', monthKey);
    if (currentUserCongId) {
      q = db.collection('reports')
        .where('congId', '==', currentUserCongId)
        .where('monthKey', '==', monthKey);
    } else if (!isSuperAdminUser()) {
      return [];
    }
    const snap = await q.get();
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  }

  async function fetchAllUsers() {
    if (!db || !hasAdminPerm('users')) return [];
    if (isSuperAdminUser()) {
      const snap = await db.collection('users').get();
      return snap.docs.map(d => ({ uid: d.id, ...d.data() }));
    }
    if (!currentUserCongId) return [];
    const snap = await db.collection('users').where('congId', '==', currentUserCongId).get();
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
    if (!db || !isSuperAdminUser()) throw new Error('მხოლოდ მთავარი ადმინისთვის');
    const clean = String(congregation || '').trim().slice(0, 120);
    const cleanId = normalizeCongId(clean);
    await db.collection('users').doc(uid).set({ congregation: clean, congId: cleanId }, { merge: true });
    await db.collection('directory').doc(uid).set({ uid, congregation: clean, congId: cleanId }, { merge: true });
    if (currentUser && uid === currentUser.uid) {
      setActiveCongregation(clean);
    }
  }

  async function setUserAdminRoleAndPerms(uid, makeAdmin, perms = {}, congregation = null, makeCongAdmin = null) {
    const isSuper = isSuperAdminUser();
    const isCongAdm = isCongAdminUser();
    if (!db || (!isSuper && !isCongAdm)) throw new Error('მხოლოდ მთავარი ან კრების ადმინისთვის');
    const role = makeAdmin ? 'admin' : 'publisher';
    const nextIsCongAdmin = isSuper
      ? Boolean(makeAdmin && (makeCongAdmin === null ? false : makeCongAdmin))
      : false;
    const cleanPerms = {};
    for (const k of ALL_ADMIN_PERMS) {
      cleanPerms[k] = Boolean(makeAdmin && (nextIsCongAdmin || (perms && perms[k])));
    }
    const payload = { role, adminPerms: cleanPerms };
    if (isSuper) {
      payload.isCongAdmin = nextIsCongAdmin;
    }
    if (makeAdmin) payload.approved = true;
    if (isSuper && typeof congregation === 'string') {
      const clean = congregation.trim().slice(0, 120);
      payload.congregation = clean;
      payload.congId = normalizeCongId(clean);
    }
    await db.collection('users').doc(uid).set(payload, { merge: true });
    await db.collection('directory').doc(uid).set({ uid, ...payload }, { merge: true });
  }

  async function setUserNameAndPhone(uid, name, phone) {
    if (!db || !isSuperAdminUser()) throw new Error('მხოლოდ მთავარი ადმინისთვის');
    const cleanName = String(name || '').trim().slice(0, 120);
    const cleanPhone = String(phone || '').trim().slice(0, 40);
    const userPatch = { updatedAt: firebase.firestore.FieldValue.serverTimestamp() };
    const dirPatch = { uid, updatedAt: firebase.firestore.FieldValue.serverTimestamp() };
    if (cleanName) {
      userPatch.profile = { name: cleanName, phone: cleanPhone };
      dirPatch.name = cleanName;
      dirPatch.phone = cleanPhone;
    } else {
      userPatch.profile = { phone: cleanPhone };
      dirPatch.phone = cleanPhone;
    }
    await db.collection('users').doc(uid).set(userPatch, { merge: true });
    await db.collection('directory').doc(uid).set(dirPatch, { merge: true });
  }

  async function setUserAdminRole(uid, makeAdmin) {
    return setUserAdminRoleAndPerms(uid, makeAdmin, makeAdmin ? {
      congregation: true,
      lifeMinistry: true,
      publicTalks: true,
      announcements: true,
      ownGroup: true,
      territories: true,
      reports: true,
      users: true,
      allGroups: true
    } : {});
  }

  // Congregation Registration Keys (3-tier hierarchy: Super Admin -> Cong Admin -> Helper Admin)
  async function fetchCongregationKeys() {
    if (!db || !isSuperAdminUser()) return [];
    const snap = await db.collection('congregationKeys').get();
    return snap.docs
      .map(d => ({ id: d.id, ...d.data() }))
      .sort((a, b) => {
        const at = a.createdAt && a.createdAt.toMillis ? a.createdAt.toMillis() : 0;
        const bt = b.createdAt && b.createdAt.toMillis ? b.createdAt.toMillis() : 0;
        return bt - at;
      });
  }

  async function createCongregationKey({ congName, congNumber, claimCode, allowedEmail = '' }) {
    if (!db || !isSuperAdminUser()) throw new Error('მხოლოდ მთავარი ადმინისთვის');
    const cleanName = String(congName || '').trim().slice(0, 120);
    const cleanCongId = normalizeCongId(cleanName);
    const cleanNum = normalizeCongNumber(congNumber);
    const cleanCode = normalizeClaimCode(claimCode);
    const cleanEmail = String(allowedEmail || '').trim().toLowerCase().slice(0, 254);
    if (!cleanName || !cleanCongId) throw new Error('ჩაწერეთ კრების სახელი');
    if (!cleanNum) throw new Error('ჩაწერეთ კრების ნომერი');
    if (cleanCode.length < 6) throw new Error('კოდი მინიმუმ 6 სიმბოლო უნდა იყოს');
    const docId = buildCongKeyDocId(cleanNum, cleanCode);
    const ref = db.collection('congregationKeys').doc(docId);
    const existing = await ref.get();
    if (existing.exists) throw new Error('ეს კრების ნომერი და კოდი უკვე არსებობს');
    const formattedCode = cleanCode.length === 8 ? `${cleanCode.slice(0, 4)}-${cleanCode.slice(4, 8)}` : cleanCode;
    const payload = {
      congName: cleanName,
      congId: cleanCongId,
      congNumber: cleanNum,
      claimCode: cleanCode,
      displayCode: formattedCode,
      allowedEmail: cleanEmail,
      claimed: false,
      claimedByUid: '',
      claimedByEmail: '',
      revoked: false,
      createdByUid: currentUser.uid,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    await ref.set(payload);
    return { id: docId, ...payload };
  }

  async function setCongregationKeyRevoked(docId, revoked) {
    if (!db || !isSuperAdminUser()) throw new Error('მხოლოდ მთავარი ადმინისთვის');
    await db.collection('congregationKeys').doc(docId).update({
      revoked: Boolean(revoked)
    });
  }

  async function deleteCongregationKey(docId) {
    if (!db || !isSuperAdminUser()) throw new Error('მხოლოდ მთავარი ადმინისთვის');
    await db.collection('congregationKeys').doc(docId).delete();
  }

  async function claimCongregationAdmin(congNumber, claimCode, profileName = '') {
    if (!db || !currentUser) throw new Error('საჭიროა Google-ით შესვლა');
    const docId = buildCongKeyDocId(congNumber, claimCode);
    if (!docId || normalizeClaimCode(claimCode).length < 6) {
      throw new Error('შეიყვანეთ სწორი კრების ნომერი და კოდი');
    }
    const keyRef = db.collection('congregationKeys').doc(docId);
    let snap;
    try {
      snap = await keyRef.get();
    } catch {
      throw new Error('კრების ნომერი, კოდი ან Gmail არ ემთხვევა (ან კოდი უკვე გამოყენებულია)');
    }
    if (!snap.exists) {
      throw new Error('კრების ნომერი ან კოდი არ მოიძებნა');
    }
    const d = snap.data() || {};
    if (d.revoked === true) throw new Error('ეს კოდი გაუქმებულია მთავარი ადმინის მიერ');
    if (d.claimed === true) throw new Error('ეს 1-ჯერადი კოდი უკვე გამოყენებულია');
    const myEmail = String(currentUser.email || '').trim().toLowerCase();
    if (d.allowedEmail && d.allowedEmail !== myEmail) {
      throw new Error('ეს კოდი მიბმულია სხვა Gmail ანგარიშზე');
    }

    const fullPerms = {
      congregation: true,
      lifeMinistry: true,
      publicTalks: true,
      announcements: true,
      ownGroup: true,
      territories: true,
      reports: true,
      users: true,
      allGroups: true
    };
    const dirName = String(profileName || currentUser.displayName || (myEmail ? myEmail.split('@')[0] : 'კრების ადმინი')).trim().slice(0, 120);
    const batch = db.batch();
    batch.update(keyRef, {
      claimed: true,
      claimedByUid: currentUser.uid,
      claimedByEmail: myEmail,
      claimedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    batch.set(db.collection('users').doc(currentUser.uid), {
      email: currentUser.email || '',
      role: 'admin',
      isCongAdmin: true,
      approved: true,
      congregation: d.congName,
      congId: d.congId,
      claimKey: docId,
      adminPerms: fullPerms,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });
    batch.set(db.collection('directory').doc(currentUser.uid), {
      uid: currentUser.uid,
      name: dirName,
      email: currentUser.email || '',
      role: 'admin',
      isCongAdmin: true,
      approved: true,
      congregation: d.congName,
      congId: d.congId,
      adminPerms: fullPerms,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });
    await batch.commit();

    isRoleAdmin = true;
    isCongAdminFlag = true;
    currentAdminPerms = { ...fullPerms };
    setActiveCongregation(d.congName);
    if (onAuthChangeCb) onAuthChangeCb(currentUser, true);
    return { congName: d.congName, congId: d.congId, congNumber: d.congNumber };
  }

  // Messaging Directory, Groups & Real-Time Chat ("მისწერე")
  async function fetchDirectory() {
    if (!db || !currentUser || !currentUserCongId) return [];
    const snap = await db.collection('directory')
      .where('congId', '==', currentUserCongId)
      .get();
    return snap.docs.map(d => ({ uid: d.id, ...d.data() })).filter(u => !u.blocked);
  }

  async function backfillDirectoryFromUsers(users) {
    if (!db || !isSuperAdminUser() || !Array.isArray(users)) return;
    for (const u of users) {
      const name = (u.profile && u.profile.name) || u.email || u.uid;
      const congName = String(u.congregation || '').trim().slice(0, 120);
      await db.collection('directory').doc(u.uid).set({
        uid: u.uid,
        name,
        email: u.email || '',
        blocked: Boolean(u.blocked),
        approved: Boolean(u.approved),
        congregation: congName,
        congId: normalizeCongId(congName),
        role: u.role || 'publisher',
        isCongAdmin: Boolean(u.isCongAdmin),
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      }, { merge: true });
    }
  }

  async function fetchMyGroups() {
    if (!db || !currentUser) return [];
    if (isSuperAdminUser()) {
      const snap = currentUserCongId
        ? await db.collection('groups').where('congId', '==', currentUserCongId).get()
        : await db.collection('groups').get();
      return snap.docs.map(d => ({ id: d.id, ...d.data() }));
    }
    if (!currentUserCongId) return [];
    const snap = await db.collection('groups')
      .where('congId', '==', currentUserCongId)
      .where('memberUids', 'array-contains', currentUser.uid)
      .get();
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  }

  async function saveGroup(data, id = null) {
    if (!db || !currentUser) throw new Error('საჭიროა Google-ით შესვლა');
    if (!currentUserCongId) throw new Error('თქვენს ანგარიშს კრება ჯერ არ აქვს მითითებული');
    const members = Array.from(new Set([...(data.memberUids || []), currentUser.uid]));
    const payload = {
      name: String(data.name || '').trim().slice(0, 80),
      congId: currentUserCongId,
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
    if (!db || !currentUser || !currentUserCongId) return;
    const ref = db.collection('chats').doc(chatId);
    const snap = await ref.get();
    if (snap.exists) return;
    const participants = Array.from(new Set([...(meta.participants || []), currentUser.uid]));
    const payload = {
      type: meta.type === 'group' ? 'group' : 'dm',
      congId: currentUserCongId,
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
    if (!db || !currentUser || !currentUserCongId) return () => {};
    let isFirst = true;
    return db.collection('chats')
      .where('congId', '==', currentUserCongId)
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
    if (!db || !currentUser || !currentUserCongId) return () => {};
    let isFirst = true;
    return db.collection('congregation').doc(currentUserCongId)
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
    if (!currentUserCongId) throw new Error('თქვენს ანგარიშს კრება ჯერ არ აქვს მითითებული');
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
      congId: currentUserCongId,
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

  // ---- Deleted Items Backup Archive (მხოლოდ მთავარი ადმინისთვის) ----
  async function archiveDeletedItem({ kind, title, summary, origCollection, origDocId, chatId = '', payload }) {
    if (!db || !currentUser || !payload || typeof payload !== 'object') return;
    try {
      await db.collection('deletedArchive').add({
        kind: String(kind || 'chatMessage'),
        title: String(title || '').slice(0, 200),
        summary: String(summary || '').slice(0, 2000),
        origCollection: String(origCollection || '').slice(0, 200),
        origDocId: String(origDocId || '').slice(0, 200),
        chatId: String(chatId || '').slice(0, 200),
        payload,
        deletedBy: String(currentUser.email || currentUser.uid || '').slice(0, 254),
        deletedByUid: currentUser.uid,
        deletedAtMs: Date.now(),
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      });
    } catch (err) {
      console.warn('archiveDeletedItem skipped:', err && err.message ? err.message : err);
    }
  }

  async function fetchDeletedArchive() {
    if (!db || !isSuperAdminUser()) return [];
    const snap = await db.collection('deletedArchive').limit(100).get();
    const list = snap.docs.map(d => ({ archiveId: d.id, ...d.data() }));
    list.sort((a, b) => (Number(b.deletedAtMs) || 0) - (Number(a.deletedAtMs) || 0));
    return list;
  }

  async function restoreDeletedArchiveItem(item, editedText = null) {
    if (!db || !isSuperAdminUser() || !item) throw new Error('მხოლოდ მთავარი ადმინისთვის');
    const payload = { ...(item.payload || {}) };
    if (editedText !== null && item.kind === 'chatMessage') {
      payload.text = String(editedText).slice(0, 2000);
    }
    if (item.kind === 'chatMessage' && item.chatId && item.origDocId) {
      await db.collection('chats').doc(item.chatId).collection('messages').doc(item.origDocId).set(payload, { merge: true });
    } else if (item.kind === 'fieldGroup' && item.origDocId) {
      await db.collection('fieldGroups').doc(item.origDocId).set(payload, { merge: true });
    } else if (item.kind === 'territory' && item.origDocId) {
      await db.collection('territories').doc(item.origDocId).set(payload, { merge: true });
    } else {
      throw new Error('აღდგენის მისამართი არასწორია');
    }
    await db.collection('deletedArchive').doc(item.archiveId).delete();
  }

  async function deleteArchiveItemForever(archiveId) {
    if (!db || !isSuperAdminUser() || !archiveId) throw new Error('მხოლოდ მთავარი ადმინისთვის');
    await db.collection('deletedArchive').doc(archiveId).delete();
  }

  async function deleteChatMessage(chatId, msgId) {
    if (!db || !currentUser || !chatId || !msgId) throw new Error('ავტორიზაცია საჭიროა');
    const ref = db.collection('chats').doc(chatId).collection('messages').doc(msgId);
    try {
      const snap = await ref.get();
      if (snap.exists) {
        const d = snap.data() || {};
        const safePayload = {
          senderUid: d.senderUid || currentUser.uid,
          senderName: d.senderName || '',
          text: d.text || '',
          mediaType: d.mediaType || '',
          mediaData: (typeof d.mediaData === 'string' && d.mediaData.length <= 900000) ? d.mediaData : '',
          fileName: d.fileName || '',
          createdAt: d.createdAt || new Date().toISOString(),
          seenBy: (d.seenBy && typeof d.seenBy === 'object') ? d.seenBy : {}
        };
        if (!safePayload.mediaType) delete safePayload.mediaType;
        if (!safePayload.mediaData) delete safePayload.mediaData;
        if (!safePayload.fileName) delete safePayload.fileName;
        await archiveDeletedItem({
          kind: 'chatMessage',
          title: d.senderName || 'შეტყობინება',
          summary: d.text || (d.mediaType ? `[${d.mediaType}] ${d.fileName || ''}`.trim() : 'ცარიელი'),
          origCollection: `chats/${chatId}/messages`,
          origDocId: msgId,
          chatId,
          payload: safePayload
        });
      }
    } catch (e) {
      console.warn('message archive err:', e);
    }
    await ref.delete();
  }

  // Territories (Admin assign, visibility & return + Publisher self-claim)
  async function fetchAssignedTerritories() {
    if (!db || !currentUser || !currentUserCongId) return [];
    const snap = await db.collection('territories')
      .where('congId', '==', currentUserCongId)
      .where('assignedToUid', '==', currentUser.uid)
      .get();
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  }

  async function fetchAvailableTerritories() {
    if (!db || !currentUser || !currentUserCongId) return [];
    const snap = await db.collection('territories')
      .where('congId', '==', currentUserCongId)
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
    if (currentUserCongId) {
      const snap = await db.collection('territories').where('congId', '==', currentUserCongId).get();
      return snap.docs.map(d => ({ id: d.id, ...d.data() }));
    }
    if (!isSuperAdminUser()) return [];
    const snap = await db.collection('territories').get();
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  }

  async function saveTerritory(data, id = null) {
    if (!db || !hasAdminPerm('territories')) throw new Error('არ გაქვთ უბნების მართვის უფლება');
    if (!currentUserCongId) throw new Error('ჯერ მიუთითეთ კრების დასახელება');
    const payload = {
      ...data,
      congId: currentUserCongId,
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
    const ref = db.collection('territories').doc(id);
    try {
      const snap = await ref.get();
      if (snap.exists) {
        const d = snap.data() || {};
        await archiveDeletedItem({
          kind: 'territory',
          title: `${d.number ? d.number + ' — ' : ''}${d.title || 'უბანი'}`,
          summary: d.assignedToName ? `გაცემული: ${d.assignedToName}` : (d.note || 'თავისუფალი'),
          origCollection: 'territories',
          origDocId: id,
          payload: d
        });
      }
    } catch {}
    await ref.delete();
  }

  // ---- Service Field Groups (7 ჯგუფი — ყოველთვიური ანგარიშები) ----
  function getFieldGroupsCongId() {
    if (currentUserCongId) return currentUserCongId;
    return 'default';
  }

  function buildFieldGroupDocId(groupId, congId = getFieldGroupsCongId()) {
    const safeCong = String(congId || 'default').replace(/[^a-zA-Z0-9_\-]/g, '_');
    const safeGroup = String(groupId || '').replace(/[^a-zA-Z0-9_\-]/g, '_');
    return `${safeCong}__${safeGroup}`;
  }

  function sortFieldGroupList(list) {
    list.sort((a, b) => (Number(a.number) || 99) - (Number(b.number) || 99) || String(a.name || '').localeCompare(String(b.name || ''), 'ka'));
    return list;
  }

  async function fetchFieldGroups() {
    if (!db || !currentUser) return [];
    const congId = getFieldGroupsCongId();
    // Only Super Admin or Congregation Head Admin (isCongAdmin) can view all groups.
    // Every other user (including delegated admins) can ONLY read their own assigned group(s)
    // as overseer OR assistant!
    const canSeeAll = isSuperAdminUser() || isCongAdminUser() || hasAdminPerm('allGroups');
    if (canSeeAll) {
      const snap = await db.collection('fieldGroups').where('congId', '==', congId).get();
      return sortFieldGroupList(snap.docs.map(d => ({ docId: d.id, ...d.data() })));
    }
    const email = String(currentUser.email || '').trim().toLowerCase();
    if (!email) return [];
    const results = await Promise.allSettled([
      db.collection('fieldGroups').where('congId', '==', congId).where('overseerEmail', '==', email).get(),
      db.collection('fieldGroups').where('congId', '==', congId).where('assistantEmails', 'array-contains', email).get()
    ]);
    const map = new Map();
    if (results[0].status === 'fulfilled') {
      results[0].value.docs.forEach(d => map.set(d.id, { docId: d.id, ...d.data() }));
    } else {
      console.warn('fieldGroups overseer query failed:', results[0].reason);
    }
    if (results[1].status === 'fulfilled') {
      results[1].value.docs.forEach(d => map.set(d.id, { docId: d.id, ...d.data() }));
    } else {
      console.warn('fieldGroups assistant query failed:', results[1].reason);
    }
    return sortFieldGroupList(Array.from(map.values()));
  }

  function subscribeFieldGroups(onUpdate) {
    if (!db || !currentUser || typeof onUpdate !== 'function') return () => {};
    const congId = getFieldGroupsCongId();
    const canSeeAll = isSuperAdminUser() || isCongAdminUser() || hasAdminPerm('allGroups');
    if (canSeeAll) {
      return db.collection('fieldGroups').where('congId', '==', congId).onSnapshot(snap => {
        onUpdate(sortFieldGroupList(snap.docs.map(d => ({ docId: d.id, ...d.data() }))));
      }, err => {
        console.warn('fieldGroups snapshot error:', err && err.message ? err.message : err);
      });
    }
    const email = String(currentUser.email || '').trim().toLowerCase();
    if (!email) return () => {};
    const overMap = new Map();
    const asstMap = new Map();
    const emit = () => {
      const merged = new Map([...overMap, ...asstMap]);
      onUpdate(sortFieldGroupList(Array.from(merged.values())));
    };
    const u1 = db.collection('fieldGroups')
      .where('congId', '==', congId)
      .where('overseerEmail', '==', email)
      .onSnapshot(snap => {
        overMap.clear();
        snap.docs.forEach(d => overMap.set(d.id, { docId: d.id, ...d.data() }));
        emit();
      }, err => console.warn('fieldGroups overseer snapshot error:', err && err.message ? err.message : err));
    const u2 = db.collection('fieldGroups')
      .where('congId', '==', congId)
      .where('assistantEmails', 'array-contains', email)
      .onSnapshot(snap => {
        asstMap.clear();
        snap.docs.forEach(d => asstMap.set(d.id, { docId: d.id, ...d.data() }));
        emit();
      }, err => console.warn('fieldGroups assistant snapshot error:', err && err.message ? err.message : err));
    return () => {
      try { u1(); } catch {}
      try { u2(); } catch {}
    };
  }

  async function saveFieldGroup(group) {
    if (!db || !currentUser) throw new Error('ავტორიზაცია საჭიროა');
    if (!group || !group.id) throw new Error('ჯგუფის ID არასწორია');
    const congId = group.congId || getFieldGroupsCongId();
    const docId = group.docId || buildFieldGroupDocId(group.id, congId);
    const assistantEmails = Array.isArray(group.assistantEmails)
      ? Array.from(new Set(group.assistantEmails.map(e => String(e || '').trim().toLowerCase()).filter(Boolean))).slice(0, 20)
      : [];
    const payload = {
      congId,
      groupId: String(group.id).slice(0, 80),
      number: Number(group.number) || 1,
      name: String(group.name || '').trim().slice(0, 80) || 'ჯგუფი',
      fullName: String(group.fullName || group.name || '').trim().slice(0, 160),
      overseer: String(group.overseer || '').trim().slice(0, 120),
      overseerEmail: String(group.overseerEmail || '').trim().toLowerCase().slice(0, 254),
      assistantEmails,
      members: Array.isArray(group.members) ? group.members.slice(0, 100).map((m, idx) => ({
        id: String(m.id || `m_${Date.now()}_${idx}`).slice(0, 60),
        name: String(m.name || '').trim().slice(0, 120),
        role: String(m.role || '').trim().slice(0, 60)
      })) : [],
      entriesByMonth: (group.entriesByMonth && typeof group.entriesByMonth === 'object') ? group.entriesByMonth : {},
      updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
      updatedBy: String(currentUser.email || currentUser.uid || '').slice(0, 254)
    };
    await db.collection('fieldGroups').doc(docId).set(payload, { merge: true });
    return { docId, ...payload };
  }

  async function deleteFieldGroup(groupId, congId = getFieldGroupsCongId()) {
    if (!db || (!isSuperAdminUser() && !isCongAdminUser())) throw new Error('არ გაქვთ ჯგუფის წაშლის უფლება');
    const docId = buildFieldGroupDocId(groupId, congId);
    const ref = db.collection('fieldGroups').doc(docId);
    try {
      const snap = await ref.get();
      if (snap.exists) {
        const d = snap.data() || {};
        await archiveDeletedItem({
          kind: 'fieldGroup',
          title: d.fullName || d.name || 'ჯგუფი',
          summary: `წევრები: ${(d.members || []).length}`,
          origCollection: 'fieldGroups',
          origDocId: docId,
          payload: d
        });
      }
    } catch {}
    await ref.delete();
  }

  // ---- Online Presence (მხოლოდ მთავარი ადმინისთვის) ----
  async function sendPresenceHeartbeat(displayName = '') {
    if (!db || !currentUser) return;
    try {
      await db.collection('presence').doc(currentUser.uid).set({
        uid: currentUser.uid,
        name: String(displayName || currentUser.displayName || '').trim().slice(0, 120),
        email: String(currentUser.email || '').trim().toLowerCase().slice(0, 254),
        congId: String(currentUserCongId || '').slice(0, 120),
        lastSeenMs: Date.now(),
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      }, { merge: true });
    } catch {}
  }

  function subscribeOnlinePresence(onUpdate) {
    if (!db || !isSuperAdminUser() || typeof onUpdate !== 'function') return () => {};
    return db.collection('presence').onSnapshot(snap => {
      const list = snap.docs.map(d => d.data()).filter(Boolean);
      onUpdate(list);
    }, err => {
      console.warn('presence snapshot error:', err && err.message ? err.message : err);
    });
  }

  function setPreviewAsPublisher(on) {
    if (!isRealSuperAdmin()) return;
    previewAsPublisher = Boolean(on);
  }

  function subscribePendingUsers(onPendingChange) {
    if (!db || !currentUser || (!isSuperAdminUser() && !hasAdminPerm('users'))) return () => {};
    let isFirst = true;
    const seen = new Set();
    let q = db.collection('users').where('approved', '==', false);
    if (!isSuperAdminUser() && currentUserCongId) {
      q = q.where('congId', '==', currentUserCongId);
    }
    return q.onSnapshot((snap) => {
      const pendingCount = snap.size;
      if (isFirst) {
        snap.docs.forEach(d => seen.add(d.id));
        isFirst = false;
        if (onPendingChange) onPendingChange(null, pendingCount);
        return;
      }
      snap.docChanges().forEach((change) => {
        if (change.type === 'added' && !seen.has(change.doc.id)) {
          seen.add(change.doc.id);
          if (onPendingChange) onPendingChange({ uid: change.doc.id, ...change.doc.data() }, pendingCount);
        } else if (change.type === 'removed') {
          seen.delete(change.doc.id);
        }
      });
      if (onPendingChange) onPendingChange(null, pendingCount);
    }, () => {});
  }

  window.CloudSync = {
    isConfigured: () => isConfigured && typeof firebase !== 'undefined',
    getUser: () => currentUser,
    isAdmin: () => isAdminUser(),
    isSuperAdmin: () => isSuperAdminUser(),
    isRealSuperAdmin: () => isRealSuperAdmin(),
    isPreviewAsPublisher: () => previewAsPublisher,
    setPreviewAsPublisher,
    isCongAdmin: () => isCongAdminUser(),
    hasAdminPerm: (perm) => hasAdminPerm(perm),
    getAdminPerms,
    normalizeCongId,
    normalizeCongNumber,
    normalizeClaimCode,
    buildCongKeyDocId,
    generateClaimCode,
    setActiveCongregation,
    getActiveCongId,
    getActiveCongregation,
    migrateLegacyDataToCongIds,
    fetchCongregationKeys,
    createCongregationKey,
    setCongregationKeyRevoked,
    deleteCongregationKey,
    claimCongregationAdmin,
    init,
    signInWithGoogle,
    signInWithPhoneAndPin,
    signInWithPersonalCode,
    sendMagicEmailLink,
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
    setUserNameAndPhone,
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
    deleteChatMessage,
    fetchDeletedArchive,
    restoreDeletedArchiveItem,
    deleteArchiveItemForever,
    fetchAssignedTerritories,
    fetchAvailableTerritories,
    claimAvailableTerritory,
    markAssignedTerritoryCompleted,
    updateAssignedTerritoryHouses,
    fetchAllTerritories,
    saveTerritory,
    deleteTerritory,
    fetchFieldGroups,
    subscribeFieldGroups,
    saveFieldGroup,
    deleteFieldGroup,
    sendPresenceHeartbeat,
    subscribeOnlinePresence,
    subscribePendingUsers
  };
})();
