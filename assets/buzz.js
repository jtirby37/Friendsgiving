// Shared buzz-in layer on Firebase. Any game can use it: Buzz.init(), Buzz.createRoom(), Buzz.r(path).
window.Buzz = (function () {
  const cfg = window.FIREBASE_CONFIG || {};
  const configured = () => typeof firebase !== 'undefined' && cfg.apiKey && cfg.databaseURL && !/YOUR_/.test(cfg.apiKey + cfg.databaseURL);
  let db, uid, ready;
  const B = {
    room: null,
    configured,
    uid: () => uid,
    ts: () => firebase.database.ServerValue.TIMESTAMP,
    r: p => db.ref('rooms/' + B.room + (p ? '/' + p : '')),
    init() {
      if (!configured()) return Promise.resolve(false);
      if (!ready) {
        const params = new URLSearchParams(location.search);
        const slot = params.get('testPlayer');
        const testing = params.get('role') === 'play' && /^(A|B)$/.test(slot || '');
        // Independent named Firebase apps prevent test players from sharing the host's UID.
        const main = firebase.apps.find(a => a.name === '[DEFAULT]') || firebase.initializeApp(cfg);
        const authApp = testing ? firebase.initializeApp(cfg, 'solo-' + slot) : main;
        const auth = authApp.auth();
        ready = (testing ? auth.setPersistence(firebase.auth.Auth.Persistence.SESSION) : Promise.resolve())
          .then(() => auth.signInAnonymously())
          .then(c => { uid = c.user.uid; db = authApp.database(); return true; });
      }
      return ready;
    },
    async createRoom(saved) {
      if (saved && /^\d{4}$/.test(saved)) { const h = await db.ref('rooms/' + saved + '/host').get(); if (h.exists() && h.val() === uid) { B.room = saved; return saved; } }
      const A = '0123456789';
      for (let k = 0; k < 80; k++) {
        const c = Array.from({ length: 4 }, () => A[Math.random() * A.length | 0]).join('');
        const r = await db.ref('rooms/' + c + '/host').transaction(v => v === null ? uid : undefined);
        if (r.committed) { B.room = c; return c; }
      }
      throw new Error('Could not create a room');
    }
  };
  return B;
})();
