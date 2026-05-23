import '../styles/MainMiddle.css'
import TextButton from './TextButton';
import play from '../assets/icons/play.svg';
import shuffle from '../assets/icons/shuffle.svg';
import download from '../assets/icons/download-outline.svg';
import invite from '../assets/icons/account-plus-outline.svg';
import mix from '../assets/icons/tune-vertical.svg';
import more from '../assets/icons/dots-horizontal.svg';
import list from '../assets/icons/format-list-bulleted.svg';
import clock from '../assets/icons/clock-time-three-outline.svg';
import menuDown from '../assets/icons/menu-down.svg';

function MainMiddle({ playlist }) {
  return (
    <div id="main-middle" style={{ backgroundImage: `linear-gradient(to bottom, ${playlist.color}44, #121212)` }}>
      <div>
        <div>
          <div><img src={play} /></div>
          <img src={shuffle} />
          <img src={download} />
          <img src={invite} />
          <TextButton text="Mix" style="white-outline" imgSrc={mix} />
          <img src={more} />
        </div>
        <TextButton text="List" style="grey-text" imgSrc={list} imgAtRight={true} />
      </div>
      <div>
        <span>#</span>
        <span>Title</span>
        <span>Album</span>
        <span>Date added</span>
        <img src={clock} />
        <img src={menuDown} />
      </div>
    </div>
  );
}

export default MainMiddle