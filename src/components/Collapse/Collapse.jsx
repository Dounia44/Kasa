import { Children, useState } from 'react';
import arrow from '../../assets/icones/arrow.svg';
import './Collapse.scss';

function Collapse({ title, children }) {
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
      <div className={`collapse__content ${isOpen ? 'open' : ''}`}>
        {children}
      </div>
    </div>
  );
}

export default Collapse;
