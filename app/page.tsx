import React from 'react'
import HeroSection from './components/Hero'
import Cards from './components/Cards'
import Creative from './components/Creative'
import Work from './components/Work'
import Empower from './components/Empower'
import Icons from './components/Icons'
import Project from './components/Project'
import Inc from './components/Inc'
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const page = () => {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <Cards />
      <Creative/>
      <Work />
      <Empower />
      <Icons />
      <Project />
      <Inc />
      <Footer />
    </div>
  )
}

export default page
