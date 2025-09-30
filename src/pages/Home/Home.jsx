import './Home.scss';
import logements from '../../data/logements.json';
import Thumb from '../../components/Thumb/Thumb';
import Banner from '../../components/Banner/Banner';
import homeBanner from '../../assets/images/home-banner.png';

function Home() {
  return (
    <div className="home container">
      <Banner image={homeBanner} text="Chez vous, partout et ailleurs" />

      <div className="home__logements">
        {logements.map((logement) => (
          <Thumb
            key={logement.id}
            id={logement.id}
            image={logement.cover}
            title={logement.title}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;
