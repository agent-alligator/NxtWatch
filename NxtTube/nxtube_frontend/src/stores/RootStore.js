import AuthStore from './AuthStore';
import VideoStore from './VideoStore';
import UIStore from './UIStore';
import FormStore from './FormStore';

class RootStore {
  constructor() {
    this.authStore = new AuthStore(this);
    this.videoStore = new VideoStore(this);
    this.uiStore = new UIStore(this);
    this.formStore = new FormStore(this);
  }

  reset() {
    this.authStore.logout();
    this.videoStore.clear();
    this.uiStore.setShowBanner(true);
    this.uiStore.resetSearch();
    this.formStore.resetLoginForm();
  }
}

export default RootStore;

