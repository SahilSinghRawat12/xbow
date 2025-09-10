import React from 'react'
import { ArrowDown } from 'lucide-react'

const HeroSection = () => {
  return (
    <div className=' text-white flex flex-col justify-center items-center max-w-7xl mx-auto pt-[100px] lg:pt-16 px-6 shadow-inner shadow-black pb-10 lg:pb-0 '>
        <h1 className=' text-[30px] text-center md:text-[45px] lg:text-[57px] font-bold '>
          Scale your offensive
        </h1>
        
        <h1 className=' text-[30px] text-center md:text-[45px] lg:text-[57px] font-bold'>
          security in hours
        </h1>
        
        <p className='text-sm lg:text-xl px-2 py-5  md:p-5  w-full md:w-1/2  '>
        XBOW is an AI-powered penetration testing platform that delivers human-level security testing at machine speed.
        </p>
        
        <div className='flex flex-col gap-y-3 md:flex-row justify-center items-center gap-x-3 mt-4'>
            
            <a href='' className='bg-[#d5fb54] px-14 py-3 md:px-4 md:py-3 rounded-lg text-black hover:bg-white font-semibold'>
              Book a Demo
            </a>
          
            <a href='' className='flex bg-[#2b2b2b] px-5 py-3 rounded-lg border-2 border-[#d5fb54] hover:bg-[#d5fb54] hover:text-black font-semibold'>
              See XBOW at work <span className='ml-2 mt-1'><ArrowDown size={18}/></span>
            </a>
            
        </div>
    </div>
  )
}

export default HeroSection