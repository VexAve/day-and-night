import '../styles/AsideTop.css'
import TextButton from './TextButton';
import plus from '../assets/icons/plus.svg';
import arrowExpand from '../assets/icons/arrow-expand.svg';
import search from '../assets/icons/magnify.svg';
import list from '../assets/icons/format-list-bulleted.svg';

function AsideTop() {
  return (
    <div id="aside-top">
      <div>
        Your Library
        <div>
          <TextButton text="Create" style="grey-background" imgSrc={plus} />
          <img src={arrowExpand} />
        </div>
      </div>
      <div>
        <TextButton text="Playlist" style="grey-background" />
      </div>
      <div>
        <img src={search} />
        <TextButton text="Recent" style="grey-text" imgSrc={list} imgAtRight={true} />
      </div>
    </div>
  );
}

export default AsideTop
