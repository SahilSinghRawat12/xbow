import React from 'react'
import { card } from '../data/data'

const Cards = () => {
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 bg-[#f0eeee] mt-4'>
        {
            card.map( (item , index)=> (
                <div key={index} className='border border-slate-300 p-10 shadow-sm'>
                    <h1 className=' text-[22px] md:text-4xl font-bold md:font-semibold'>{item.title}</h1>
                    <h2 className='text-xl font-semibold pt-5'>{item.desc1}</h2>
                    <p className='text-lg text-gray-700 w-3/4'>{item.desc2}</p>
                    <img src={item.img} height={150} width={150} alt='images'
                    className='float-end mt-5'
                    />
                </div>
            ))
        }
    </div>
  )
}

export default Cards