import { makeObservable, observable, action, computed, runInAction } from 'mobx';

class AuthStore {
  isAuthenticated = false;
  user = null;
  loading = false;
  error = '';

  constructor(rootStore) {
    this.rootStore = rootStore;
    
    makeObservable(this, {
      isAuthenticated: observable,
      user: observable,
      loading: observable,
      error: observable,
      
      login: action,
      logout: action,
      setUser: action,
      setError: action,
      checkAuthStatus: action,
      
      username: computed,
      token: computed
    });
    
    this.checkAuthStatus();
  }

  checkAuthStatus() {
    const token = localStorage.getItem('token');
    const username = localStorage.getItem('username');

    if (token && username) {
      this.isAuthenticated = true;
      this.user = { username, token };
    }
  }

  async login(username, password) {
    this.loading = true;
    this.error = '';

    try {
      const response = await fetch('http://localhost:8000/api/login/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password })
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('username', username);

        runInAction(() => {
          this.isAuthenticated = true;
          this.user = { username, token: data.token };
          this.loading = false;
        });

        return { success: true };
      } else {
        runInAction(() => {
          this.error = data.error || 'Login failed';
          this.loading = false;
        });
        return { success: false, error: this.error };
      }
    } catch (err) {
      runInAction(() => {
        this.error = 'Network error. Please try again.';
        this.loading = false;
      });
      return { success: false, error: this.error };
    }
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('videoReactions');
    
    this.isAuthenticated = false;
    this.user = null;
    this.error = '';
    
    if (this.rootStore.videoStore) {
      this.rootStore.videoStore.clear();
    }
  }

  setUser(user) {
    this.user = user;
    this.isAuthenticated = !!user;
  }

  setError(error) {
    this.error = error;
  }

  get username() {
    return this.user?.username || '';
  }

  get token() {
    return this.user?.token || localStorage.getItem('token') || '';
  }
}

export default AuthStore;

