import '../styles/MainTop.css'
import plus from '../assets/icons/plus.svg';

function MainTop({ playlist }) {
  return (
    <div id="main-top" style={{ backgroundImage: `linear-gradient(to bottom, ${playlist.color}, ${playlist.color}77)` }}>
      <img src={playlist.image} />
      <div>
        <span>Public Playlist</span>
        <span>{playlist.name}</span>
        <div>
          <div><img src={plus} /></div>
          <span>Dylan Hans</span>
          <span>• # songs, # min # sec</span>
        </div>
      </div>
    </div>
  );
}

export default MainTop