import React from 'react'
import './Contact.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import mail_icon from '../../assets/mail_icon.svg'
import call_icon from '../../assets/call_icon.svg'
import location_icon from '../../assets/location_icon.svg'

const Contact = () => {
    return (
        <div className='contact'>
            <div className="contact-title">
                <h1>Get in touch</h1>
                <img src={theme_pattern} alt="" />
            </div>
            <div className="contact-sectiion">
                <div className="contact-left">
                    <h1>Let's talk</h1>
                    <p>I'm currently available for new projects and collaborations. Feel free to reach out!</p>
                    <div className="contact-details">
                        <div className="contact-detail">
                            <img src={mail_icon} alt="" /> <p>rajishpande76@gmail.com</p>
                        </div>
                        <div className="contact-detail">
                            <img src={call_icon} alt="" /><p>+977 9800890137</p>
                        </div>
                        <div className="contact-detail">
                            <img src={location_icon} alt="" /><p>Kathmandu, Nepal</p>
                        </div>
                    </div>
                </div>
                <form className="contact-right">
                    <label htmlFor="">You Name</label>
                    <input type="text" placeholder='Enter your name' name='name' />
                    <label htmlFor="">Your Email</label>
                    <input type="email" placeholder='Enter your email' name='email' />
                    <label htmlFor="">Write Your Message here</label>
                    <textarea placeholder='Enter your message' rows='8' name='message'></textarea>
                    <button type='submit' className="contact-submit">Submit now</button>
                </form>
            </div>
        </div>
    )
}

export default Contact
