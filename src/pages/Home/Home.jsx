import Banner from '../../components/Banner/Banner';
import homeBanner from '../../assets/images/home-banner.png';

function Home() {
  return (
    <div>
      <Banner image={homeBanner} text="Chez vous, partout et ailleurs" />
    </div>
  );
}

export default Home;
