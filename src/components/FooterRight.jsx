import '../styles/FooterRight.css'
import queue from '../assets/icons/queue-first-in-last-out.svg';
import monitorSpeaker from '../assets/icons/monitor-speaker.svg';
import volumeHigh from '../assets/icons/volume-high.svg';
import cropFree from '../assets/icons/crop-free.svg';

function FooterRight() {
  return (
    <div id="footer-right">
      <img src={queue} />
      <img src={monitorSpeaker} />
      <img src={volumeHigh} />
      <div></div>
      <img src={cropFree} />
    </div>
  );
}

export default FooterRight
