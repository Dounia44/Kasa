import './Rating.scss';
import starFull from '../../assets/icones/star-full.svg';
import starEmpty from '../../assets/icones/star-empty.svg';

function Rating({ value }) {
  const ratingNumber = parseInt(value);
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className="rating">
      {stars.map((starIndex) => (
        <img
          key={starIndex}
          src={starIndex <= ratingNumber ? starFull : starEmpty}
          alt={starIndex <= ratingNumber ? 'étoile pleine' : 'étoile vide'}
          className="rating__star"
        />
      ))}
    </div>
  );
}

export default Rating;
