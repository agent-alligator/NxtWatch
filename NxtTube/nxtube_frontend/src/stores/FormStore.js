import { makeObservable, observable, action } from 'mobx';

class FormStore {
  loginForm = {
    username: '',
    password: ''
  };
  showPassword = false;

  constructor(rootStore) {
    this.rootStore = rootStore;
    
    makeObservable(this, {
      loginForm: observable,
      showPassword: observable,
      
      setLoginField: action,
      toggleShowPassword: action,
      resetLoginForm: action
    });
  }

  setLoginField(field, value) {
    this.loginForm[field] = value;
  }

  toggleShowPassword() {
    this.showPassword = !this.showPassword;
  }

  resetLoginForm() {
    this.loginForm = {
      username: '',
      password: ''
    };
    this.showPassword = false;
  }
}

export default FormStore;

