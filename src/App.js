import './App.css';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import Validated from './components/Validated';
import Cards from './components/Cards';
import Comprehensive from './components/Comprehensive';
import Schedule from './components/Schedule';
import Footer from './components/Footer';
import { Think } from './components/Think';



function App() {
  return (
    <div className='overflow-x-hidden '>
      <div className='w-full bgc h-full lg:h-[609px]   '> 
       <Navbar/>
       <HeroSection/>
      </div>
      <div className='bg-[#e9e9e9] pt-[100px] px-10 pb-32'>
         <Validated/>

         <h1 className='text-center text-4xl font-semibold pt-[100px]'>Your AI security</h1>
         <h1 className='text-center text-4xl font-semibold'>force multiplier</h1>
         <p className='mx-auto text-center text-gray-600 py-5 w-1/2'>Hundreds of AI agents working in parallel to discover, validate, and exploit vulnerabilities without human intervention</p>
         
         <Cards/>
         <Comprehensive/>
      </div>
           
        <div className='bg-black'>
           <Think/>
        </div>   

      <div className='bg-black pt-16'>
        <Schedule/>
        <Footer/>
      </div>
    </div>
  );
}

export default App;
