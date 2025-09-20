import React from 'react';
import './Footer.css'
import { assets } from '../../assets/assets';

function Footer() {
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">
        <div className="footer-content-left">
            <img src={assets.logo} alt='Loading'/>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi dignissimos ratione accusamus natus? Officiis eaque facere tempora rerum illo repellendus pariatur mollitia optio repudiandae cupiditate, quam aperiam veniam perferendis odit!</p>
            <div className="footer-social-icons">
                <img src={assets.facebook_icon}alt='Loading'/>
                <img src={assets.twitter_icon} alt='Loading'/>
                <img src={assets.linkedin_icon} alt='Loading'/>
            </div>
        </div>
        <div className="footer-content-center">
            <h2>COMPANY</h2>
            <ul>
                <li>Home</li>
                <li>About us</li>
                <li>Delivery</li>
                <li>Privacy policy</li>
            </ul>
        </div>
        <div className="footer-content-right">
            <h2>GET IN TOUCH</h2>
            <ul>
                <li>+91-987-654-3210</li>
                <li>contact@tomato.com</li>
            </ul>
        </div>
      </div>
      <hr/>
      <p className="footer-copyright">Copyright 2024 Tomato.com - All Right Reserved</p>
    </div>
  )
}

export default Footer