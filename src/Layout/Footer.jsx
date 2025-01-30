import React from 'react'
import FooterLogo from "../assets/footer_logo.png"
import Apple from "../assets/app1.png"
import Google from "../assets/app2.png"
import { FaLinkedinIn } from "react-icons/fa";
import Ficon from "../assets/ficon.svg"
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebookF } from "react-icons/fa";

import { RiArrowRightFill } from "react-icons/ri";
import TopFooter from "../Componends/Footer/TopFooter"
function Footer() {

  const mlist = [
    {
      id: "1",
      name: "HOME",
    },
    {
      id: "2",
      name: "ABOUT US",
    },
    {
      id: "3",
      name: "OUR PROGRAMS",
    },
    {
      id: "4",
      name: "CAREER & PLACEMENT",
    },
    {
      id: "5",  name: "CONTACT US",
    },
    {
      id: "6",  name: "NEWS & MEDIA",
    },
    {
      id: "7",  name: "PRIVACY & POLICY",
    }
  ]
  return (
    <>
    <TopFooter />
    <div className='bg-[#001823] p-[30px]'>
      <div className='container mx-auto'>
        <div className="grid grid-cols-4 gap-3">  
        <div className=''> 
          <img src={FooterLogo} alt="logo footer" />
          <p className='text-[#fff] pt-[20px]'> Bulipe Tech as a visionary agent collaborates with its parent companies from the US and UK to bring forth a far-reaching Digital Skills Development project for the everchanging workforce of Bangladesh. </p>
          <div className='flex pt-[15px]'>
              <div className='w-[40px] h-[40] rounded-full flex justify-center items-center bg-[#F3F3F3] mr-[15px]'>
                <FaLinkedinIn className='text-[#000000]' />
              </div>

              <div className='w-[40px] h-[40px] rounded-full flex justify-center items-center bg-[#F3F3F3] mr-[15px]'>
                <FaXTwitter className='text-[#000000]' />
              </div>

              <div className='w-[40px] h-[40] rounded-full flex justify-center items-center bg-[#F3F3F3]'>
                <FaFacebookF className='text-[#000000]' />
              </div>
          </div>
           </div>
        <div className=''>
          <h3 className='pb-[20px] text-[22px] font-[700]'> ADDRESSES </h3>
          <p> Mobile: 01712 944 876 </p>
          <p> info@bulipetech.com </p>
          <p> House: 82, Road: 23/16, Block: A,
          Banani, Dhaka-1213 </p>
          
          <div className='flex pt-[20px]'>
          <span className='text-[#F15B2D] mr-[20px]'> COUNTRY OFFICES </span>
          <img className='w-[25px]' src={Ficon} alt="icon" />
          </div>
          </div>


        <div className=''>
          <h3 className='pb-[20px] text-[22px] font-[700]'> QUICK LINKS </h3>
          {
            mlist?.map((list, i) => (
              <p className='flex text-[#F15B2D] text-[16px] items-center pb-[10px]' key={i}> <RiArrowRightFill className='mr-[15px]' />  <span> {list?.name} </span> </p>
            ))
          }
        </div>

        <div className=''>
          <h3 className='pb-[20px] text-[22px] font-[700]'> GET THE APP </h3>
          <img className='w-[50%] pb-[10px]' src={Apple} alt="icon" />
          <img className='w-[50%] pb-[10px]' src={Google} alt="icon" />
        </div>

        </div>
      </div>
      
    </div>
    </>
  )
}

export default Footer
