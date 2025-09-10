import React from 'react'
import { ArrowDown } from 'lucide-react'
import { think } from '../data/data'

export const Think = () => {
  return (
    <div className='text-white'>
      <div className='flex flex-col justify-center items-center gap-y-7 pt-24'>
        <p className='bg-[#151515] py-2 px-3 rounded-lg border border-[#2b2b2b] font-mono'>
            How XBOW Thinks
        </p>

        <h1 className=' text-3xl md:text-4xl font-semibold w-full md:w-1/2 text-center'>
            Watch AI think through vulnerabilities
        </h1>

        <h2 className='text-lg px-3 md:px-0 w-full md:w-1/2 text-center'>See how XBOW autonomously discovers, analyzes, and exploits 
        complex security flaws.</h2>

        <div  >
             <a href='#' className='flex  justify-center items-center px-20 md:px-6 py-2 rounded-lg bg-[#151515] border-2 border-[#d5fb54] hover:bg-[#d5fb54] hover:text-black transition-allhover:ease-in-out hover:duration-300'>
                 <span className='font-medium pr-2'>See it in action</span>
                 <span ><ArrowDown size={15}/></span>
             </a>
        </div>
      </div>

        <div className='bg-[#151515] border border-[#2b2b2b] flex flex-col md:flex-row mt-14 mx-5 md:mx-16'>
             {
                think.map((item , index) => (
                    <div key={index} className='flex flex-col md:justify-start lg:justify-center border border-[#2b2b2b] p-7'>
                        <div className='flex gap-x-4'>
                       <span className='bg-[#d7d7d7] text-black py-1 px-3 rounded-sm text-sm'>{item.id}</span>
                        <span className='font-semibold'>{item.title}</span>
                        </div>

                        <div className='pl-10 py-3 text-sm font-medium'>
                            <p >{item.text}</p>
                        </div>
                    </div>
                ))
             }
        </div>
    </div>
  )
}
