(function() {
  const USERS_KEY = 'salahe_users_v1';
  const AUTH_KEY = 'salahe_auth_user_v1';

  function loadUsers() {
    try { return JSON.parse(localStorage.getItem(USERS_KEY) || '[]'); } catch { return []; }
  }
  function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }
  function getAuthUser() {
    try { return JSON.parse(localStorage.getItem(AUTH_KEY) || 'null'); } catch { return null; }
  }
  function setAuthUser(user) {
    localStorage.setItem(AUTH_KEY, JSON.stringify(user));
  }

  function signUp({ name, email, password }) {
    const users = loadUsers();
    if (users.find(u => u.email === email)) {
      return { ok: false, error: 'An account with this email already exists.' };
    }
    const user = { id: Date.now(), name, email, password };
    users.push(user);
    saveUsers(users);
    setAuthUser({ id: user.id, name: user.name, email: user.email });
    return { ok: true };
  }

  function login({ email, password }) {
    const users = loadUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
      return { ok: false, error: 'Invalid email or password.' };
    }
    setAuthUser({ id: user.id, name: user.name, email: user.email });
    return { ok: true };
  }

  function logout() {
    localStorage.removeItem(AUTH_KEY);
  }

  function isAuthed() {
    return !!getAuthUser();
  }

  function requireAuth() {
    const user = getAuthUser();
    if (!user) {
      window.location.href = 'login.html';
      return null;
    }
    return user;
  }

  window.Auth = { signUp, login, logout, isAuthed, requireAuth };
})();




