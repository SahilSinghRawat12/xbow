import React from 'react'
import image from '../assests/schedule.png'

const Schedule = () => {
  return (
    <div className='  bg-black flex flex-col lg:flex-row  justify-evenly  mx-5 lg:mx-16 border border-[#2b2b2b]'>
        
            <div className='flex flex-col justify-center w-full lg:w-1/2 md:ml-8 mt-10'>
                <h1 className='text-white text-2xl md:text-3xl xl:text-4xl font-semibold w-[95%] lg:w-3/4 text-center'>
                    Watch XBOW hunt for vulnerabilities in your applications
                </h1>

              <div className='flex w-full flex-wrap justify-start mt-7 px-5 md:px-0 md:ml-[15rem] lg:ml-20 xl:ml-36  '>
                  <button className="bg-[#d5fb54] px-6 py-3 md:px-8 md:py-3 text-black rounded-lg font-medium hover:bg-white w-full sm:w-auto text-center">
                    Schedule Demo
                  </button>
              </div>
            </div>

            <div className=' w-full lg:w-1/2 pt-12 md:pt-16 flex justify-center lg:justify-normal px-4 md:px-0'>
                   <img src={image} alt="image" 
                   className=' w-[630px] h-44 md:h-[340px] rounded-t-md md:rounded-md lg:rounded-tl-xl  '
                   />
            </div>
        </div>
     
  )
}

export default Schedule