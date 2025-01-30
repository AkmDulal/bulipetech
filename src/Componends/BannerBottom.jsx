import React from 'react'
import Group1 from "../assets/g1.png"
function BannerBottom() {
  return (
    <div className='container mx-auto !mt-[-70px]'>
      <div className="grid grid-cols-3 gap-3">  
        <div className='shadow-[0px_8px_25px_0px_#E5E5E5] pt-[30px] pb-[50px] px-[50px] bg-white rounded-[30px] bg-[#fff] flex flex-col justify-center'>
          <div className='bg-[#014463] !mt-[-100px] w-[150px] h-[150px] flex justify-center items-center m-auto rounded-full p-[10px]'>
            <div className='border border-[#fff] rounded-full p-[5px]'>
            <img src={Group1} alt="icon" />
            </div>
          </div>
          <h3 className='text-[#242424] mt-[26px]'> Master In-Demand Digital Skills to Advance Your Career </h3>
          <p className='text-[#848484]'> Unlock career opportunities through our industry-recognized Digital Skill Development program. Begin your journey today with 300 local partners to stay ahead of the curve! </p>
        </div>

        <div className='shadow-[0px_8px_25px_0px_#E5E5E5] pt-[30px] pb-[50px] px-[50px] bg-white rounded-[30px] bg-[#fff] flex flex-col justify-center'>
          <div className='bg-[#014463] !mt-[-100px] w-[150px] h-[150px] flex justify-center items-center m-auto rounded-full p-[10px]'>
            <div className='border border-[#fff] rounded-full p-[5px]'>
            <img src={Group1} alt="icon" />
            </div>
          </div>
          <h3 className='text-[#242424] mt-[26px]'> Master In-Demand Digital Skills to Advance Your Career </h3>
          <p className='text-[#848484]'> Unlock career opportunities through our industry-recognized Digital Skill Development program. Begin your journey today with 300 local partners to stay ahead of the curve! </p>
        </div>

        <div className='shadow-[0px_8px_25px_0px_#E5E5E5] pt-[30px] pb-[50px] px-[50px] bg-white rounded-[30px] bg-[#fff] flex flex-col justify-center'>
          <div className='bg-[#014463] !mt-[-100px] w-[150px] h-[150px] flex justify-center items-center m-auto rounded-full p-[10px]'>
            <div className='border border-[#fff] rounded-full p-[5px]'>
            <img src={Group1} alt="icon" />
            </div>
          </div>
          <h3 className='text-[#242424] mt-[26px]'> Master In-Demand Digital Skills to Advance Your Career </h3>
          <p className='text-[#848484]'> Unlock career opportunities through our industry-recognized Digital Skill Development program. Begin your journey today with 300 local partners to stay ahead of the curve! </p>
        </div>


        
      </div>
    </div>
  )
}

export default BannerBottom
