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
          <span>
            • {playlist.songs.length} songs,
            {" " + Math.floor(playlist.songs.reduce((prev, song) => prev + song.duration, 0) / 60)} min
            {" " + playlist.songs.reduce((prev, song) => prev + song.duration, 0) % 60} sec
            </span>
        </div>
      </div>
    </div>
  );
}

export default MainTop