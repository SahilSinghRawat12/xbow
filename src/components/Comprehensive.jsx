import React from 'react'
import {CircleCheck} from 'lucide-react';
import { secureList } from '../data/data';
import image from '../assests/someImage.png'

const Comprehensive = () => {
  return (
    <div className='flex flex-col lg:flex-row mt-[110px] bg-black w-full '>
        <div className=''>
          <h1 className='text-white text-[22px] md:text-4xl font-semibold p-7 break-words'>Comprehensive security at development speed</h1>
          <img src={image} height={620} width={705} alt="image" 
            className='pt-16  md:px-0'
          />
        </div>

        <div className='bg-[#f0eeee] border border-gray-200 shadow-md'>
            <ul>
               {
                 secureList.map( (item , index)=> (
                    <li key={index} className='py-5 px-7 border border-gray-200'>
                      <h1 className='font-bold text-2xl mb-8 break-words'>{item.heading}</h1>
                      <p className='text-gray-600 w-3/4'>{item.para}</p>
                    </li>
                 ))
               }
            </ul>
        </div>
    </div>
  )
}

export default Comprehensive