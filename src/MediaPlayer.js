import React from 'react';
import { Play, Pause } from 'react-feather';
import VisuallyHidden from './VisuallyHidden';

function MediaPlayer({ src }) {
  const [isPlaying, setIsPlaying] = React.useState(false);

  // { current: undefined }
  const audioRef = React.useRef();

  React.useEffect(() => {
    if (isPlaying) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  return (
    <div className="wrapper"> 
      <div className="media-player">
        <img alt="" src="https://sandpack-bundler.vercel.app/img/take-it-easy.png" />
        <div className="summary">
          <h2>Take It Easy</h2>
          <p>Bvrnout ft. Mia Vaile</p>
        </div>
        <button
         onClick={() => {
          setIsPlaying(!isPlaying);
        }}
      
        >
          {isPlaying ? <Pause /> : <Play />}
          <VisuallyHidden>Toggle playing</VisuallyHidden>
        </button>

        <audio ref={audioRef} src={src}  onEnded={() => {
            setIsPlaying(false);
          }}/>
      </div>
    </div>
  );
}

export default MediaPlayer;