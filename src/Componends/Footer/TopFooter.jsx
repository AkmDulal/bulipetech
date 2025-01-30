import React from 'react'

function TopFooter() {
  return (
    <div className='bg-[#29BDBF] px-[50px] py-[100px]'>
      <div className='w-[60%] m-auto'>
      <div class="grid grid-cols-2 ">
      <div className='flex justify-end text-right text-[36px] text-[#01334A] font-[700] leading-[40px] border-r-4 border-[#01334A] pr-[20px]'>Ready to start your <br></br>career?</div>
      <div className='pl-[20px]'>
        <p className='text-[24px] pb-[10px]'> We are waiting for you to contact us </p>
        <p className='text-[18px] pb-[10px]'> If you have any query call us at any of the following number </p>
        <p className='text-[#242424] text-[24px]'> 01825 004 976, 01804 181 257s </p>
      </div>

      </div>
      </div>
    </div>
  )
}

export default TopFooter
