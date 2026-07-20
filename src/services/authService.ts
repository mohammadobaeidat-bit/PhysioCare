export const authService = {
  async login(email?: string, password?: string) {
    const response = await fetch('http://localhost:5000/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Login failed');
    }
    
    const data = await response.json();
    localStorage.setItem('user', JSON.stringify(data.user));
    return data.user;
  },

  async logout() {
    localStorage.removeItem('user');
  },

  getCurrentUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  async isUserAdmin(uid?: string): Promise<boolean> {
    const user = this.getCurrentUser();
    return user?.role === 'admin' || user?.role === 'doctor';
  }
};
