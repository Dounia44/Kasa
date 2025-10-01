import { useParams, Navigate } from 'react-router';
import Slideshow from '../../components/Slideshow/Slideshow';
import logements from '../../data/logements.json';
import './Logement.scss';

function Logement() {
  const { id } = useParams();
  const logement = logements.find((log) => log.id === id);

  if (!logement) {
    return <Navigate to="/404" replace />;
  }
  return (
    <div className="logement container">
      <Slideshow images={logement.pictures} />
    </div>
  );
}

export default Logement;
