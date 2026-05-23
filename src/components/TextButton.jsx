import '../styles/TextButton.css'

function TextButton({ text, style, imgSrc, imgAtRight }) {
  return (
    <button className={`text-button ${style}`}>
      {(imgSrc && !imgAtRight) && <img src={imgSrc} />}
      {text}
      {(imgSrc && imgAtRight) && <img src={imgSrc} />}
    </button>
  );
}

export default TextButton
