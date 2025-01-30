import React from 'react'
import TopSection from "../Componends/Header/TopSection"
import Logo from "../assets/logo.png"
import Sicon from "../assets/sing_icon.svg"

function Header() {
  return (
    <div>
      <TopSection />
      <div className='bg-[#fff] p-[20px]'>
        <div className='container mx-auto'>
        <div className="grid grid-cols-12 gap-3">  
        <div className='col-span-2 '> 
          <img src={Logo} alt="logo" /> 
        </div>  
        

<div className='col-span-8'>
<nav className="bg-white border-gray-200 ">
  <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto">
    <div className="hidden w-full md:block md:w-auto" id="navbar-default">
      <ul className="font-medium flex flex-col !p-2 md:p-0 mt-4 border border-gray-100 rounded-lg  md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 ">
        <li>
          <a href="#" className="block py-2 !px-3 !text-[16px] !text-[#004464] !font-[600]  bg-blue-700 rounded-sm md:bg-transparent md:text-blue-700 md:p-0 dark:text-white md:dark:text-blue-500" aria-current="page">Home</a>
        </li>
        <li>
          <a href="#" className="block flex py-2 !px-3 !text-[16px] !text-[#004464] !font-[600] rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">About Us</a>
        </li>
        <li>
          <a href="#" className="block py-2 !px-3 !text-[16px] !text-[#004464] !font-[600] rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">Programs</a>
        </li>
        <li>
          <a href="#" className="block py-2 !px-3 !text-[16px] !text-[#004464] !font-[600] rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">locations</a>
        </li>
        <li>
          <a href="#" className="block py-2 !px-3 !text-[16px] !text-[#004464] !font-[600] rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">career & Placement</a>
        </li>
        <li>
          <a href="#" className="block py-2 !px-3 !text-[16px] !text-[#004464] !font-[600] rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"> Contact Us </a>
        </li>
      </ul>
    </div>
  </div>
</nav>
</div>

<div className='col-span-2 justify-end flex'> 
  <div className='rounded-[40px] w-[160px]  bg-[#F15B2D] flex justify-between py-[6px] px-[20px] text-[18px]'> Sing Up 
    <img className='w-[25px]' src={Sicon} alt="icon" ></img>  
    
    </div> 
    
    </div>  
        </div>

        </div>
      
      </div>
    </div>
  )
}

export default Header
