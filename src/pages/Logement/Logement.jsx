import { useParams, Navigate } from 'react-router';
import Slideshow from '../../components/Slideshow/Slideshow';
import logements from '../../data/logements.json';
import './Logement.scss';
import Tag from '../../components/Tag/Tag';
import Rating from '../../components/Rating/Rating';
import Collapse from '../../components/Collapse/Collapse';

function Logement() {
  const { id } = useParams();
  const logement = logements.find((log) => log.id === id);

  if (!logement) {
    return <Navigate to="/404" replace />;
  }
  return (
    <div className="logement container">
      <Slideshow images={logement.pictures} />

      <div className="logement__header">
        <div className="logement__info">
          <h1 className="logement__title">{logement.title}</h1>
          <p className="logement__location">{logement.location}</p>

          <ul className="logement__tags">
            {logement.tags?.map((tag, index) => (
              <Tag key={index} label={tag} />
            ))}
          </ul>
        </div>

        <div className="logement__host">
          <div className="logement__host-info">
            <p className="logement__host-name">{logement.host.name}</p>
            <img
              src={logement.host.picture}
              alt={logement.host.name}
              className="logement__host-picture"
            />
          </div>
          <div className="logement__rating">
            <Rating value={logement.rating} />
          </div>
        </div>
      </div>
      <div className="logement__detail">
        <Collapse title="Description">
          <p>{logement.description}</p>
        </Collapse>
        <Collapse title="Équipements">
          <ul>
            {logement.equipments.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </Collapse>
      </div>
    </div>
  );
}

export default Logement;
