import React from 'react'

const Validated = () => {
  return (
    <div>
        <div className='bg-[#f0eeee] flex flex-col justify-center items-center pt-8 pb-16 border border-[#dfdede] shadow-md'>
        <h1 className='text-[40px] font-semibold leading-none'>Real vulnerabilities.</h1>
        <h1 className='text-[40px] font-semibold'>Validated and reproducible.</h1>
        </div>

        <div className='bg-[#f0eeee] flex flex-col lg:flex-row items-center border border-[#dfdede] shadow-md '>
            <div className=' w-full lg:w-1/3 py-5 border border-[#dfdede] shadow-md'>
                <h1 className='text-[55px] pl-7 font-semibold'>#1</h1>
                <p className='text-xl pl-7 py-3 text-gray-500'>HackerOne US Leaderboard</p>
            </div>
            <div className=' w-full lg:w-1/3 py-5 border border-[#dfdede] shadow-md'>
                <h1 className='text-[55px] pl-7 font-semibold'>1092+</h1>
                <p className='text-xl pl-7 py-3 text-gray-500'>Zero-day vulnerabilities discovered</p>
            </div>
            <div className='  w-full lg:w-1/3 py-5 border border-[#dfdede] shadow-md'>
                <h1 className='text-[55px] pl-7 font-semibold'>80x</h1>
                <p className='text-xl pl-7 py-3 text-gray-500'>Faster than manual pentesting</p>
            </div>
        </div>
    </div>
  )
}

export default Validated