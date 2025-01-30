import React from 'react'
import HowWeDo from "../assets/HowWeDo.png"
import { FaCircleArrowRight } from "react-icons/fa6";
function WhatWeDo() {
  return (
    <div className='bg-[#fff] py-[100px]'>
      <div className='container mx-auto'>

<h3 className='w-full flex justify-center item-center text-[36px] font-[700] text-[#242424] pb-[50px]'> What We Do? </h3>
      <div className="grid grid-cols-12">  
        <div className='col-span-3 bg-[#A6E2E2]'>
      <div className='px-5 py-[50px]'>
      <h3 className='text-[#242424] text-[36px]'> Bulipe Tech is a dynamic and innovative company </h3>

<p className='py-[10px] text-[#242424]'> We empower individuals to unlock career opportunities through our proven Digital Skill Development program. Partnering with 300 local organisations and 3,000+ global partners in 21 countries, we provide access to top U.S. certifications and salary-based employment starting at $250, with the potential to exceed $3,000 through continuous up-skilling. </p>

<button className='!bg-[#004464] flex items-center !rounded-full mt-[10px]'> Read More <FaCircleArrowRight className='ml-[10px]' /> </button>
      </div>

        </div>

        <div className='col-span-9'>
          <img className='w-full' src={HowWeDo} alt="images" />
        </div>
      </div>
    </div>
    </div>
  )
}

export default WhatWeDo
