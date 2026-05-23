import '../styles/HeaderRight.css'
import TextButton from './TextButton';
import download from '../assets/icons/download-outline.svg';
import bell from '../assets/icons/bell-outline.svg';
import people from '../assets/icons/account-group-outline.svg';

function HeaderRight() {
  return (
    <div id="header-right">
      <TextButton text="Explore Premium" style="white-background" />
      <TextButton text="Install App" style="grey-text" imgSrc={download} />
      <div id="header-right-buttons">
        <img src={bell} />
        <img src={people} />
      </div>
      <span id="profile">D</span>
    </div>
  );
}

export default HeaderRight
