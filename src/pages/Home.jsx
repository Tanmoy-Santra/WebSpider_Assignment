import React from 'react'
import Header from '../components/Header/Header';
import Hero from '../components/Hero/Hero';
import Footer from '../components/Footer/Footer';
import About from '../components/About/About';
import Affiliations from '../components/Affiliations/Affiliations';
import Publications from '../components/Publications/Publications';
import Announcements from '../components/Announcements/Announcements';
import LatestNews from '../components/LatestNews/LatestNews';
import CampusInfrastructure from '../components/CampusInfrastructure/CampusInfrastructure';
import MomentsSlider from '../components/MomentsSlider/MomentsSlider';
 const Home = () => {
  return (
    <div>
        <Header/>
        <Hero/>
        <Affiliations/>
        <About/>
        <Publications/>
        <Announcements/>
        <CampusInfrastructure/>
        <LatestNews/>
        <MomentsSlider/>
        <Footer/>
    </div>
  )
}
export default Home;