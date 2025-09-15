import React from 'react'
import { assets } from '../assets/assets'

const Hero = () => {
    return (
        <div className='flex flex-col sm:flex-row border border-gray-400'>

            {/* Hero Left Side */}
            <div className='w-full sm:w-1/2 flex items-center justify-center py-10 sm:py-0'>
                <div className='text-[#414141]'>
                    <div className='flex items-center gap-2'>
                        <p className='font-medium text-sm md:text-base'>OUR BESTSELLERS</p>
                    </div>

                    <h1 className='prata-regular text-3xl sm:py-3 lg:text-5xl leading-relaxed'>Latest Arrivals</h1>

                    <div className='flex items-center gap-2 mt-4'>
                        <a href="/collection" className="bounce bg-pink-400 hover:bg-pink-400 text-white font-semibold text-sm md:text-base px-5 py-2 rounded-full shadow transition-colors duration-200">SHOP NOW</a>
                    </div>
                </div>
            </div>

            {/* Hero Right Side */}
            <img className='w-full sm:w-1/2' src={assets.hero_img} alt="" />
        </div>
    )
}

export default Hero
