import React, { useState } from 'react'
import logo from '../assests/logo.png'
import { navItems } from '../data/data'
import {Menu} from 'lucide-react';
import {X} from 'lucide-react';

const Navbar = () => {

    const [mobileDrawOpen , setMobileDrawOpen] = useState(false);

    const toggleNavbar = ()=>{
       setMobileDrawOpen(!mobileDrawOpen)    
    }

  return (
    <div>
        <nav className=' w-full flex justify-center items-center fixed lg:static '>
             <div className=' w-full lg:w-1/2 flex justify-between items-center border border-[#2b2b2b] bg-[#151515] p-3 lg:p-5  mt-2 lg:mt-5 rounded-xl mx-3 lg:mx-0'>
                 <div className='flex items-center'>
                      <img height={160} width={45} src={logo} />
                      <span className='text-white'>XBOW</span>
                 </div>

                 <ul className='hidden lg:flex justify-center items-center space-x-5 '>
                          {
                             navItems.map( (item , index)=> (
                                 <li className='text-white' key={index} >
                                    <a href={item.href}>{item.label}</a>
                                 </li>
                             ))
                          }
                 </ul>

                 <div className=' hidden lg:inline-block  text-black text-[13px] mr-5 bg-[#d5fb54] px-3 py-2 rounded-xl'>
                 <a href='#' >
                    Book a Demo
                 </a>
                 </div>

                 <div className='lg:hidden md:flex flex-col justify-end'>
                    <button onClick={toggleNavbar} >
                       {
                         mobileDrawOpen ? (<X color='white'/>) : (<Menu color='white'/>) 
                       }
                    </button>
                 </div>
                  
                  {mobileDrawOpen && (
                     <div className={`w-11/12 inset-0 fixed top-[70px] z-20 bg-[#151515] flex flex-col justify-center items-center inset-x-0 mx-auto  transform transition-all duration-300 ease-in-out lg:hidden
                              ${mobileDrawOpen ? "translate-y-0" : "-translate-y-full"}                
                      `}> 
                      <ul className='flex flex-col justify-center items-center text-[20px]'>
                        { 
                           navItems.map( (item , index)=> (
                              <li key={index} className='text-white py-4'>
                                 <a className='hover:text-gray-400 ease-in-out duration-200' href={item.href}>{item.label}</a>
                              </li>
                           ))
                        }
                       </ul> 
                        <div className='  text-black text-[13px] mt-3 bg-[#d5fb54] px-7 py-3 rounded-xl hover:bg-white'>
                        <a href='#' >
                         Book a Demo
                          </a>
                          </div>
                      </div>
                  )}
             </div>
        </nav>
    </div>
  )
}

export default Navbar