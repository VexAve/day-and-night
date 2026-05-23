import '../styles/HeaderMiddle.css'
import home from '../assets/icons/home-outline.svg';
import search from '../assets/icons/magnify.svg';
import browse from '../assets/icons/folder-outline.svg';

function HeaderMiddle() {
  return (
    <div id="header-middle">
      <button>
        <img src={home} />
      </button>
      <div id="search-bar">
        <img src={search} />
        <input type="text" placeholder='What do you want to play?' spellCheck="false" />
        <img src={browse} />
      </div>
    </div>
  );
}

export default HeaderMiddle
