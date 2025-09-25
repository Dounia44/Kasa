import './Banner.scss';

function Banner({ image, text }) {
  return (
    <div className="banner">
      <img src={image} alt="bannière Kasa" className="banner__img" />
      {text && <p className="banner__text">{text}</p>}
    </div>
  );
}
export default Banner;
