import React from 'react'
import styles from './Home.module.css';
import Hero from '../../components/hero/Hero';
import Trending from '../../components/trending/Trending';
import HowToReport from '../../components/howtoreport/HowToReport';
import Footer from '../../components/footer/Footer';

const Home = () => {
  return (
    <div>
    <Hero />
    <Trending />
    <HowToReport />
    <Footer />
    </div>
  )
}

export default Home
