import React from 'react'
import Bannericon from "../assets/banner_icon.png"
import BannerImg from "../assets/bannet_img.png"
import TopBG from "../assets/TopBG.png"
import BottomBG from "../assets/BottomBG.png"


import Sicon from "../assets/sing_icon.svg"
import { HiInformationCircle } from "react-icons/hi";

function Banner() {
  return (
    <div className='bg-[#004464] py-[150px]'>
        <div className='container mx-auto'>
            <div className="grid grid-cols-2 gap-3">  
            <div className='relative'>
                <img className='absolute top-0' src={TopBG} alt="images" />
                <img className='absolute bottom-0' src={BottomBG} alt="images" />
                <h6 className='text-[#fff] text-[18px] pb-[10px]'> ELEVATING </h6>
                <h3 className='text-[#fff] text-[52px] w-[75%] relative z-1'> IT Service Industry with Digital Skills
                Development </h3>
                <img className='absolute top-[165px] left-[15%]' src={Bannericon} alt="icon" />
                <p className='text-[16px] w-[60%] leading-8 pt-[10px]'> Bulipe Tech as a visionary agent collaborates with its parent companies from the USA and UK to bring forth a far-reaching Digital Skills Development project for the ever-changing workforce of Bangladesh. </p>

                <div className='pt-[30px] flex'>
                      <div className='rounded-[40px] w-[160px]  bg-[#F15B2D] flex justify-between py-[6px] px-[20px] text-[18px]'> Enroll Now 
                        <img className='w-[25px]' src={Sicon} alt="icon" ></img>  
                        </div> 

                        <div className='ml-[20px] rounded-[40px] w-[160px]  border border-[#F15B2D] flex justify-between py-[6px] px-[20px] text-[18px]'> Read More
                        <HiInformationCircle className='text-[24px]' /> 
                        </div> 

                </div>
            </div>

            <div className='flex justify-end'> <img className='w-[70%] ' src={BannerImg} alt="images" /> </div>

            </div>
        </div>
    </div>
  )
}

export default Banner
