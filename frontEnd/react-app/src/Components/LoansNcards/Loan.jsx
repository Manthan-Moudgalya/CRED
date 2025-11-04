import React from 'react'
import LoanImg from './Images/Loan.jpg'
import CreditCard from './Images/CredCardImg.png'
import BLoan from './Images/businessLoan.jpg'
import TravelOffer from './Images/TravelOffer.jpg'
import './Loan.css'


const Loan = () => {
    return (
        <div className='loan-container'>
            <span className='text-[1.2em] font-medium'>LOANS & CREDIT CARDS</span>

            <div className='flex mt-8'>
                {/* Personal Section */}
                <div className='h-[150px] w-[220px] flex items-center flex-col justify-center'>
                    <img className='h-[65px] rounded-[50%] mb-[10px]' src={LoanImg} alt="no image" />
                    <p className='text-[18px]'>Personal Loan</p>
                </div>

                {/* Credit Card Section */}
                <div className='h-[150px] w-[220px] flex items-center flex-col justify-center'>
                    <img className='w-[65px] rounded-[15%] mb-[10px]' src={CreditCard} alt="no image" />
                    <p className='text-[18px]'>GET Credit Card</p>
                </div>

                {/* Business Loan */}
                <div className='h-[150px] w-[220px] flex items-center flex-col justify-center'>
                    <img className='w-[75px] rounded-[15%] mb-[10px]' src={BLoan} alt="no image" />
                    <p>Business Loan</p>
                </div>

                <div className='h-[150px] w-[220px] flex items-center flex-col justify-center'>
                    <img className='w-[65px] rounded-[15%] mb-[10px]' src={TravelOffer} alt="no image"/>
                    <p>Travelling Offer</p>
                </div>
            </div>
        </div>
    )
}


export default Loan;