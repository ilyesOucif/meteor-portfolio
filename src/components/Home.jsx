import React from 'react'
import '../index.css'
import ThemeToggle from './ThemeToggle'
import Background from './Background'
import NavBar from './NavBar'
import HeroSection from './HeroSection'
import About from './About'
import Skills from './Skills'
import Projects from './Projects'
import Contact from './Contact'
import Footer from './Footer'


const Home = () => {
  return (

    <div >

      <ThemeToggle/>  
      <Background/>
      <NavBar/>
      <main>
       <HeroSection/> 
       <About/>
       <Skills/>
       <Projects/>
       <Contact/>
       <Footer/>
      </main>
    </div>
  )
}

export default Home