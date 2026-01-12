import React from 'react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import rajish from '../../assets/rajish.jpg'

const About = () => {
  return (
    <div id="about" className='about'>
      <div className='about-title'>
        <h1>About Me</h1>
        <img src={theme_pattern} alt="" />
      </div>
      <div className='about-sections'>
        <div className='about-left'>
            <img src={rajish} alt="" />
        </div>
        <div className="about-right">
            <div className="about-para">
                <p>I am an experiencced frontend developer with a over a year of experince and bunch of roject that can be showcased</p>
                <p>My passion for frontend development is not only dsfn,dsnfdnsmf,mdsffmdf,nfr rgbuierklgergigdgkdjlfggjhdfgjkldfsgkjfdhgirpgngkgdfkjgfjgglkfdlgghdfhggregnjk ggn ernjkgjrklegiuer ngkdlkj dgjkdag</p>
            </div>
            <div className="about-skills">
                <div className="about-skill"><p>HTML & CSS</p><hr style={{width:"50%"}}/></div>
                <div className="about-skill"><p>Reactjs</p><hr style={{width:"70%"}}/></div>
                <div className="about-skill"><p>Javascript</p><hr style={{width:"50%"}}/></div>
                <div className="about-skill"><p>Next Js</p><hr style={{width:"50%"}}/></div>
            </div>
        </div>
      </div>
      <div className="about-achievements">
        <div className="about-achievement">
            <h1>1+</h1>
            <p>Years of Experience</p>
        </div>
        <hr/>
         <div className="about-achievement">
            <h1>90+</h1>
            <p>Projects Completed</p>
        </div>
        <hr />
         <div className="about-achievement">
            <h1>50+</h1>
            <p>Clients Served</p>
        </div>
      </div>
    </div>
  )
}

export default About
