import React from 'react'
import { IoIosClose } from "react-icons/io";
function TopSection() {
  return (
    <div className='bg-[#A6E2E2] py-[15px]'>
        <div className='container mx-auto'>
        <div className='flex justify-between items-center'>
        <h2 class="text-[70px] font-[700] bg-gradient-to-b from-[#FF3535] to-[#FFCC00] bg-clip-text text-transparent text-4xl font-bold">
  100%
</h2>
<p className='border p-[8px] rounded-[10px] w-[190px] border-[#004464] text-[#004464] font-[600]'> <span className='text-[#F15B2D] text-[18px]'> Scholarship </span> on all 
of our programs </p>
<p className='text-[#014463] text-[14px]'> Exclusively for the physically challenged, and third-gender communities! </p>
<IoIosClose className='text-[40px]' />
        </div>
        </div>
    </div>
  )
}

export default TopSection
