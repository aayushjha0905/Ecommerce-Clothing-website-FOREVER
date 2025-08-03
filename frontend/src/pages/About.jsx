import React from 'react'
import Title from '../components/Title'
import {assets} from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={"ABOUT"} text2={"US"}/>
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img src={assets.about_img} className='w-full md:max-w-[450px]' alt="About us Image" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <b className='text-gray-800'>Crafted for Confidence</b>
          <p className='text-lg text-center'>At 'FORVER', we believe that fashion is more than just clothing—it's an expression of who you are. Our collections are carefully curated to help you feel confident, bold, and unapologetically yourself. Whether you're dressing up for a big day or keeping it casual, our designs are made to fit your lifestyle and enhance your individuality.</p>
          <b className='text-gray-800'>Style Meets Sustainability</b>
          <p className='text-lg text-center'>We're not just passionate about style—we’re committed to making fashion more responsible. Our materials are thoughtfully sourced, and we work with ethical manufacturers to ensure that every piece you wear supports a better future. When you shop with us, you're not only choosing quality and comfort but also joining a movement towards sustainable fashion.</p>
          <b className='text-gray-800'>Built with Love, Worn with Pride</b>
          <p className='text-lg text-center'>What started as a small dream has grown into a thriving community of fashion lovers who inspire us every day. From timeless essentials to trendsetting pieces, each item is designed with care, love, and attention to detail. At 'FORVER', you're more than just a customer—you’re part of a family that celebrates creativity, diversity, and everyday style.</p>
        </div>
      </div>

      <div className='text-2xl text-center py-8 border-t'>
        <Title text1={'WHY TO'} text2={'CHOOSE US'}/>
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
          <p className='text-gray-600'>We prioritize quality in every piece we create, ensuring that you receive only the best materials and craftsmanship.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience:</b>
          <p className='text-gray-600'>Our user-friendly platform makes shopping a breeze, allowing you to find what you love quickly and easily.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service:</b>
          <p className='text-gray-600'>Our dedicated support team is here to assist you at every step, ensuring a seamless shopping experience.</p>
        </div>
      </div>

      <NewsletterBox />
    </div>
  )
}

export default About