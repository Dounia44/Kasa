import { useState } from 'react';
import arrow from '../../assets/icones/arrow.svg';
import './Collapse.scss';

function Collapse({ title, content }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="collapse">
      <div className="collapse__header" onClick={() => setIsOpen(!isOpen)}>
        <h2 className="collapse__title">{title}</h2>
        <img
          src={arrow}
          alt="Flèche"
          className={`collapse__arrow ${isOpen ? 'open' : ''}`}
        />
      </div>

      {isOpen && (
        <div className="collapse__content">
          <p>{content}</p>
        </div>
      )}
    </div>
  );
}

export default Collapse;
