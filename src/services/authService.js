const USERS_KEY = 'saberplus_users';
const CURRENT_USER_KEY = 'saberplus_current_user';

export const authService = {
  getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  },

  getCurrentUser() {
    return JSON.parse(localStorage.getItem(CURRENT_USER_KEY)) || null;
  },

  register(name, email, password) {
    const users = this.getUsers();
    const existingUser = users.find(u => u.email === email);

    if (existingUser) {
      throw new Error('El correo electrónico ya se encuentra registrado.');
    }

    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password,
      points: 0
    };

    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    this.setCurrentUser(newUser);
    return newUser;
  },

  login(email, password) {
    const users = this.getUsers();
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
      throw new Error('Usuario o contraseña incorrectos.');
    }

    this.setCurrentUser(user);
    return user;
  },

  setCurrentUser(user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  },

  updateUserPoints(pointsToAdd) {
    const currentUser = this.getCurrentUser();
    if (!currentUser) return 0;

    currentUser.points = (currentUser.points || 0) + pointsToAdd;
    this.setCurrentUser(currentUser);

    // Actualizar en el arreglo global de usuarios
    const users = this.getUsers();
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex !== -1) {
      users[userIndex].points = currentUser.points;
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }

    return currentUser.points;
  },

  logout() {
    localStorage.removeItem(CURRENT_USER_KEY);
  }
};