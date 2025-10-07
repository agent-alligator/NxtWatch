import { makeObservable, observable, action, computed, runInAction } from 'mobx';

class VideoStore {
  videos = [];
  videoCache = new Map();
  videoReactions = new Map();
  currentVideo = null;
  loading = false;
  error = '';

  constructor(rootStore) {
    this.rootStore = rootStore;
    
    makeObservable(this, {
      videos: observable,
      videoCache: observable,
      videoReactions: observable,
      currentVideo: observable,
      loading: observable,
      error: observable,
      
      fetchVideos: action,
      fetchVideoById: action,
      setCurrentVideo: action,
      toggleLike: action,
      toggleDislike: action,
      clearReactions: action,
      loadReactionsFromStorage: action,
      clear: action,
      
      likedVideos: computed,
      videoCount: computed,
      hasVideos: computed
    });
    
    this.loadReactionsFromStorage();
  }

  loadReactionsFromStorage() {
    const saved = localStorage.getItem('videoReactions');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        Object.entries(parsed).forEach(([videoId, reactions]) => {
          this.videoReactions.set(videoId, reactions);
        });
      } catch (e) {
        console.error('Failed to parse saved reactions', e);
      }
    }
  }

  persistReactions() {
    const reactionsObj = {};
    this.videoReactions.forEach((value, key) => {
      reactionsObj[key] = value;
    });
    localStorage.setItem('videoReactions', JSON.stringify(reactionsObj));
  }

  async fetchVideos() {
    this.loading = true;
    this.error = '';

    try {
      const token = this.rootStore.authStore.token;
      
      if (!token) {
        throw new Error('No authentication token found');
      }

      const response = await fetch('http://localhost:8000/home/videos/', {
        method: 'GET',
        headers: {
          'Authorization': `Token ${token}`
        }
      });

      if (!response.ok) {
        throw new Error(`Fetch failed with status: ${response.status}`);
      }

      const data = await response.json();

      runInAction(() => {
        this.videos = data;
        data.forEach(video => {
          this.videoCache.set(video.id.toString(), video);
        });
        this.loading = false;
      });

      return { success: true, data };
    } catch (err) {
      runInAction(() => {
        this.error = err.message;
        this.loading = false;
      });
      console.error('Error loading videos:', err);
      return { success: false, error: err.message };
    }
  }

  
  async fetchVideoById(videoId) {
    if (this.videoCache.has(videoId)) {
      this.currentVideo = this.videoCache.get(videoId);
      console.log('Video loaded from cache:', videoId);
      return { success: true, data: this.currentVideo };
    }

    this.loading = true;
    this.error = '';

    try {
      const token = this.rootStore.authStore.token;
      
      if (!token) {
        throw new Error('No authentication token found');
      }

      const response = await fetch(`http://localhost:8000/home/videos/${videoId}/`, {
        method: 'GET',
        headers: {
          'Authorization': `Token ${token}`
        }
      });

      if (!response.ok) {
        throw new Error(`Fetch failed with status: ${response.status}`);
      }

      const data = await response.json();

      runInAction(() => {
        this.currentVideo = data;
        this.videoCache.set(videoId, data);
        this.loading = false;
      });

      return { success: true, data };
    } catch (err) {
      runInAction(() => {
        this.error = err.message;
        this.loading = false;
      });
      console.error('Error loading video:', err);
      return { success: false, error: err.message };
    }
  }

  setCurrentVideo(video) {
    this.currentVideo = video;
    if (video && video.id) {
      this.videoCache.set(video.id.toString(), video);
    }
  }

  toggleLike(videoId) {
    const current = this.videoReactions.get(videoId) || { liked: false, disliked: false };
    const newReaction = {
      liked: !current.liked,
      disliked: false
    };
    this.videoReactions.set(videoId, newReaction);
    this.persistReactions();
  }

  toggleDislike(videoId) {
    const current = this.videoReactions.get(videoId) || { liked: false, disliked: false };
    const newReaction = {
      liked: false,
      disliked: !current.disliked
    };
    this.videoReactions.set(videoId, newReaction);
    this.persistReactions();
  }

  getReactions(videoId) {
    return this.videoReactions.get(videoId) || { liked: false, disliked: false };
  }


  clearReactions(videoId) {
    this.videoReactions.delete(videoId);
    this.persistReactions();
  }

  clear() {
    this.videos = [];
    this.videoCache.clear();
    this.videoReactions.clear();
    this.currentVideo = null;
    this.loading = false;
    this.error = '';
  }

  get likedVideos() {
    return this.videos.filter(video => {
      const reactions = this.videoReactions.get(video.id.toString());
      return reactions?.liked;
    });
  }

  get videoCount() {
    return this.videos.length;
  }

  get hasVideos() {
    return this.videos.length > 0;
  }
}

export default VideoStore;

