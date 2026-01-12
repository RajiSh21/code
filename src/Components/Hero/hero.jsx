import React from 'react'
import './hero.css'
import Rajish from '../../assets/rajish.jpg'
const Hero = () => {
  return (
    <div id="home" className='hero'>
      <img src={Rajish} alt=""/>
      <h1><span>I'm Rajish pande, frontend developer based in Nepal.</span></h1>
      <p>I am a frontend developer from bhaktpur with a year of experience in developing a user friendly and a realistic minimalistic UI/UX.</p>
      <div className='hero-action'>
        <div  className='hero-connect'>Connect with me</div>
        <div className='hero-resume'>My resume</div>
      </div>
    </div>
  )
}

export default Hero
