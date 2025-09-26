import { Link } from 'react-router-dom';
import './Thumb.scss';

function Thumb({ id, image, title }) {
  return (
    <Link to={`/logement/${id}`} className="thumb">
      <img src={image} alt={title} className="thumb__img" />
      <h2 className="thumb__title">{title}</h2>
    </Link>
  );
}

export default Thumb;
