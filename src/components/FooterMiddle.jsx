import '../styles/FooterMiddle.css'
import shuffle from '../assets/icons/shuffle.svg';
import skipBackward from '../assets/icons/skip-backward.svg';
import pause from '../assets/icons/pause.svg';
import skipForward from '../assets/icons/skip-forward.svg';
import restart from '../assets/icons/restart.svg';

function FooterMiddle() {
  return (
    <div id="footer-middle">
      <div>
        <img src={shuffle} />
        <img src={skipBackward} />
        <div id="pause">
          <img src={pause} />
        </div>
        <img src={skipForward} />
        <img src={restart} />
      </div>
      <div>
        <div>-:--</div>
        <div></div>
        <div>-:--</div>
      </div>
    </div>
  );
}

export default FooterMiddle
