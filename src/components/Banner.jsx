import React from 'react'
import { Link } from 'react-router-dom'
import bannerImg from '../images/restaurantfood.jpg'

const Banner = () => {
  return (
    <section className='Banner'>
      {/* Banner text */}
      <div className='Banner_section'>
        <h2>Little Lemon</h2>
        <h3>Chicago</h3>
        <img src={bannerImg} alt="Mediterranean dishes at Little Lemon" className='banner-img-mobile' />
        <p>We are a family owned Mediterranean restaurant, focused on traditional recipes served with a modern twist.</p>
        <Link to="/booking" className="reservation-cta">
          Reserve a table
        </Link>
        {/* Banner Image */}
        <img src={bannerImg} alt="Mediterranean dishes at Little Lemon" className='banner-img' />
      </div>
    </section>
  )
}

export default Banner
