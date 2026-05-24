import '../styles/Song.css'
import play from '../assets/icons/play.svg';
import more from '../assets/icons/dots-horizontal.svg';
import check from '../assets/icons/check.svg';

function Song({ index, song }) {
  return (
    <div className="song">
      <span><img src={play} /> {index}</span>
      <div>
        <img src={song.imgSrc} />
        <div>
          <span>{song.title}</span>
          <span>{song.artist}</span>
        </div>
      </div>
      <span>{song.album}</span>
      <span>5/24/2026</span>
      <div>
        <div><img src={check} /></div>
        <div>{Math.floor(song.duration / 60)}:{song.duration % 60}</div>
      </div>
      <img src={more} />
    </div>
  );
}

export default Song
