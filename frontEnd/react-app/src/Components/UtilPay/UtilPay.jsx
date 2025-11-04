import React from 'react'
import './UtilPay.css'
import Mobile from './Images/phone.png'
import Antenna from './Images/Antenna.png'
import Electricity from './Images/electricity.png'
import FASTag from './Images/fastag.png'
import OTT from './Images/tv.png'


const UtilPay = () => {
  return (
    <div className='bill-container'>
            <span className='text-[1.2em] font-medium'>BILL PAYMENTS</span>
            <div className='flex mt-8'>
                {/* Mobile Recharge */}
                <div className='h-[150px] w-[220px] flex items-center flex-col justify-center'>
                    <img className='h-[50px]  mb-[10px]' src={Mobile} alt="no image" />
                    <p className='text-[18px] flex items-center'>Mobile<br/>Recharge</p>
                </div>

                {/* DTH Recharge */}
                <div className='h-[150px] w-[220px] flex items-center flex-col justify-center'>
                    <img className='w-[50px] rounded-[15%] mb-[10px]' src={Antenna} alt="no image" />
                    <p className='text-[18px] flex items-center'>DTH <br/>Recharge</p>
                </div>

                {/* Electricity Bill */}
                <div className='h-[150px] w-[220px] flex items-center flex-col justify-center'>
                    <img className='w-[65px] rounded-[15%] mb-[10px]' src={Electricity} alt="no image" />
                    <p className='text-[18px]' >Electricity Bill</p>
                </div>

                {/* Fast Tag Recharge */}
                <div className='h-[150px] w-[220px] flex items-center flex-col justify-center'>
                    <img className='w-[65px] rounded-[15%] mb-[10px]' src={FASTag} alt="no image"/>
                    <p className='text-[18px]'>FASTag Recharge</p>
                </div>

                {/* OTT Recharge */}
                <div className='h-[150px] w-[220px] flex items-center flex-col justify-center'>
                    <img className='w-[70px] rounded-[15%] mb-[10px]' src={OTT} alt="no image"/>
                    <p className='text-[18px]'>OTT Recharge</p>
                </div>
            </div>
        </div>
)
}

export default UtilPay;