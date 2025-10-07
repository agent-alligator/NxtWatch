import { useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { observer } from 'mobx-react-lite';
import './VideoPage.css'
import { PiFloppyDiskBold } from "react-icons/pi";
import { BiLike, BiDislike } from "react-icons/bi";
import ChannelInfo from "../ChannelInfo/ChannelInfo"
import { useStore } from '../../stores/StoreContext';

const VideoPage = observer(() => {
  const { id: videoId } = useParams(); 
  const { videoStore } = useStore();

  useEffect(() => {
    videoStore.fetchVideoById(videoId);
  }, [videoId, videoStore]);

  const handleLike = () => {
    videoStore.toggleLike(videoId);
  };

  const handleDislike = () => {
    videoStore.toggleDislike(videoId);
  };

  const reactions = videoStore.getReactions(videoId);
  const { liked = false, disliked = false } = reactions;

  if (videoStore.loading) {
    return <div style={{ padding: '20px', textAlign: 'center' }}>Loading video...</div>;
  }

  if (videoStore.error) {
    return <div style={{ padding: '20px', textAlign: 'center', color: 'red' }}>Error: {videoStore.error}</div>;
  }

  if (!videoStore.currentVideo) {
    return <div style={{ padding: '20px', textAlign: 'center' }}>Video not found</div>;
  }

  const video = videoStore.currentVideo;

  return (
    <div style={{ padding: '10px', fontFamily: 'Roboto'}}>
      <div className="video-player">
        <iframe width="100%" height="560" src={video.video_url} title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
      <h2 className="video-title" >{video.title}</h2>
      <div className="video-info">
        <p style={{paddingTop: '9px'}}>1.4k views . 2 years ago</p>
        <div className="video-reactions" style={{ marginTop: '10px', textAlign: 'right' }}>
        <PiFloppyDiskBold size={22}/>
          <BiDislike
            size={22}
            onClick={handleDislike}
            className={`reaction-icon ${disliked ? 'active' : ''}`}
          />
          <BiLike
            size={22}
            onClick={handleLike}
            className={`reaction-icon ${liked ? 'active' : ''}`}
          />
        </div>
      </div>
      <hr style={{ height: '1.5px', backgroundColor: '#909090', border: 'none' }}></hr>
      <ChannelInfo/>
      <div style={{textAlign: 'left', paddingLeft: '60px'}}>{video.description}</div>
    </div>
  );
});

export default VideoPage;
