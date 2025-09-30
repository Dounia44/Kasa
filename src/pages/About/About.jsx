import './About.scss';
import Banner from '../../components/Banner/Banner';
import Collapse from '../../components/Collapse/Collapse';
import aboutBanner from '../../assets/images/about-banner.png';

function About() {
  return (
    <div className="about">
      <Banner image={aboutBanner} text="" />
    </div>
  );
}

export default About;
