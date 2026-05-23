import '../styles/Playlist.css'
import play from '../assets/icons/play.svg';

function Playlist({ playlist, selected = false, onClick }) {
  return (
    <button className={`playlist${selected ? " selected" : ""}`} onClick={() => onClick(playlist)}>
      <img src={playlist.image} />
      <div>
        <span>{playlist.name}</span>
        <span>{playlist.songs.length ? "Playlist • Dylan Hans" : "Introduction • Dylan Hans"}</span>
      </div>
      <img src={play} />
    </button>
  );
}

export default Playlist
