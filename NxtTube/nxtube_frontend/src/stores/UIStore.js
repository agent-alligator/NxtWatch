import { makeObservable, observable, action } from 'mobx';


class UIStore {
  showBanner = true;
  searchQuery = '';
  sidebarCollapsed = false;

  constructor(rootStore) {
    this.rootStore = rootStore;
    
    makeObservable(this, {
      showBanner: observable,
      searchQuery: observable,
      sidebarCollapsed: observable,
      
      setShowBanner: action,
      setSearchQuery: action,
      toggleSidebar: action,
      resetSearch: action
    });
  }

  setShowBanner(show) {
    this.showBanner = show;
  }

  setSearchQuery(query) {
    this.searchQuery = query;
  }

  toggleSidebar() {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }

  resetSearch() {
    this.searchQuery = '';
  }
}

export default UIStore;

