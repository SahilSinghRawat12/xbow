import React from 'react'
import logo from '../assests/logo.png'
import { footerData } from '../data/data'

const Footer = () => {
  return (
    <div   >
        <div className='flex flex-col md:flex-col lg:flex-row mt-[100px] mx-5 md:mx-16 justify-around lg:h-[300px]'> 
            <div className=' flex  justify-center    border border-[#2b2b2b]  md:w-full lg:w-1/2 '>
                <img src={logo}   alt="logo" className=' h-[7rem] w-[5rem] md:h-[8rem] md:w-[8rem]'/>
                <span className='text-white text-wrap text-5xl font-semibold pt-10'>XBOW</span>
            
            </div >
            
            <div className='flex flex-col md:flex-row md:w-full lg:w-1/2 md:h-[300px] '>
             {
                // loop through each column in the array
                footerData.map((column , colIndex)=>(

                    <div key={colIndex} className=' border border-[#2b2b2b] md:w-full lg:w-1/3 flex flex-col justify-start gap-y-1 md:gap-y-2 pl-5 pb-5 md:pb-0 pt-5 items-center md:items-start  ' >
                      {/* title */}
                         <h3 className='text-white bg-[#151515] text-[0.75rem] w-20 h-6 rounded-lg justify-center flex items-center border border-[#2b2b2b] tracking-wide mb-2'>{column.title}</h3>
                         {
                            // loop through each item inside the column -> links
                            column.links.map( (item,index)=>(
                                <p key={index} >
                                    <a href={item.href} className='text-gray-300 font-semibold' >{item.label}</a>
                                </p>
                            ))

                         }
                    </div>
                ))
             }
             </div>
        </div >
             
        <div className='border border-[#2b2b2b] border-t-0 p-5  text-center mx-5 md:mx-16 '>
             <span className='text-gray-300 text-[13px]'> &copy; 2025 XBOW USA Inc.</span>
        </div>
    </div>
  )
}

export default Footer