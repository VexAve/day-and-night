import '../styles/HeaderLeft.css'
import spotify from '../assets/icons/spotify.svg'

function HeaderLeft() {
  return (
    <div id="header-left">
      <img src={spotify} alt="Spotify" />
    </div>
  );
}

export default HeaderLeft
