import { useEffect } from 'react';
import { observer } from 'mobx-react-lite';
import { Link, useNavigate } from 'react-router-dom';
import './Feed.css';
import { FaSearch } from 'react-icons/fa';
import ChannelInfo from '../ChannelInfo/ChannelInfo';
import { useStore } from '../../stores/StoreContext';

const Feed = observer(() => {
  const { videoStore, uiStore } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!videoStore.hasVideos) {
      videoStore.fetchVideos();
    }
  }, [videoStore]);

  const handleSearch = () => {
    navigate('/no-result-matched');
  };
  

  if (videoStore.loading) {
    return <div style={{ padding: '20px', textAlign: 'center' }}>Loading videos...</div>;
  }

  if (videoStore.error) {
    return <div style={{ padding: '20px', textAlign: 'center', color: 'red' }}>Error: {videoStore.error}</div>;
  }

  return (
    <div>
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search"
          value={uiStore.searchQuery}
          onChange={(e) => uiStore.setSearchQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
        <button onClick={handleSearch}><FaSearch color="#333" /></button>
      </div>
      <div className="video-grid">
        {videoStore.videos.map((video) => (
          <Link to={`/video/${video.id}`} className="video-card" key={video.id}>
          <div>
            <img src={video.thumbnail} alt={video.title} />
            <div className="video-info" style={{display: 'flex', justifyContent: 'flex-start'}}>
              <img
                  src="https://yt3.ggpht.com/ER0gWbyOw3zR4G-uGWplrTYY8P55jewfrf5n8VOBT_nDIVDcWq2f0a-a5GRHd9mBetRWe-ifsuA=s176-c-k-c0x00ffffff-no-rj-mo"
                  alt="Channel Logo"
                  className="channel-logo"
                  style={{width: '45px', height: '45px', marginLeft: '10px', marginTop: '10'}}
              />
              <div className='video-text-info'>
                <h3>{video.title}</h3>
                <p>{video.channel_name}</p>
                <p style={{paddingTop: '0px'}}>1.4k views . 2 years ago</p>
              </div>
            </div>
          </div>
          </Link>
        ))}
      </div>
    </div>
  );
});

export default Feed;
