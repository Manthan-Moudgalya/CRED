import React from 'react'
import './Insurance.css'
import Car from './Images/car.png'
import Bike from './Images/bike.png'
import HealthIns from "./Images/health-insurance.png"
import AccidentIns from "./Images/accident.png"



const BillPay = () => {
  return (
    <div className='Insu-container'>
            <span className='text-[1.2em] font-medium'>INSURANCE</span>
            <div className='flex mt-8'>
                {/* Car Insurance */}
                <div className='h-[150px] w-[220px] flex items-center flex-col justify-center'>
                    <img className='h-[50px]  mb-[10px]' src={Car} alt="no image" />
                    <p className='text-[18px] flex items-center'>Car<br/>Insurance</p>
                </div>

                {/* Bike Insurance */}
                <div className='h-[150px] w-[220px] flex items-center flex-col justify-center'>
                    <img className='w-[50px] rounded-[15%] mb-[10px]' src={Bike} alt="no image" />
                    <p className='text-[18px] flex items-center'>Bike <br/>Insurance</p>
                </div>

                {/* Health Insurance */}
                <div className='h-[150px] w-[220px] flex items-center flex-col justify-center'>
                    <img className='w-[60px] rounded-[15%] mb-[10px]' src={HealthIns} alt="no image" />
                    <p className='text-[18px]' > Health <br/> Insurance </p>
                </div>

                {/* Accident Insurance */}
                <div className='h-[150px] w-[220px] flex items-center flex-col justify-center'>
                    <img className='w-[60px] rounded-[15%] mb-[10px]' src={AccidentIns} alt="no image"/>
                    <p className='text-[18px]'>Accident<br/> Insurance </p>
                </div>

                
            </div>
        </div>
)
}

export default BillPay;