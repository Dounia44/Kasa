import { useState } from 'react';
import './Slideshow.scss';
import arrowLeft from '../../assets/icones/arrow-left.svg';
import arrowRight from '../../assets/icones/arrow-right.svg';

function Slideshow({ images }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const length = images.length;

  // Gestion flèche gauche
  const prevSlide = () => {
    setCurrentIndex(currentIndex === 0 ? length - 1 : currentIndex - 1);
  };

  // Gestion flèche droite
  const nextSlide = () => {
    setCurrentIndex(currentIndex === length - 1 ? 0 : currentIndex + 1);
  };

  if (!images || images.length === 0) return null;

  return (
    <div className="slideshow">
      {length > 1 && (
        <>
          <img
            src={arrowLeft}
            alt="Précédent"
            className="slideshow__arrow slideshow__arrow--left"
            onClick={prevSlide}
          />
          <img
            src={arrowRight}
            alt="Suivant"
            className="slideshow__arrow slideshow__arrow--right"
            onClick={nextSlide}
          />
          <span className="slideshow__counter">
            {currentIndex + 1}/{length}
          </span>
        </>
      )}
      <img
        src={images[currentIndex]}
        alt={`slide ${currentIndex + 1}`}
        className="slideshow__image"
      />
    </div>
  );
}

export default Slideshow;
