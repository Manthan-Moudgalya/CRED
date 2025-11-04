import React from 'react'
import Logo from '../Logo/Logo';


const Payments = () => {

  return (
    <div className=' ml-[80px] h-[100vh] bg-[#000000] flex flex-col items-center '>
        {/* Navigation */}
        <nav className='border-b-[1px] border-[#d2d2d2ef] w-full h-[15%]'>
            <Logo />
        </nav>


        <p className='text-[#ffffff]'>payments</p>
    </div>
  )
}

export default Payments;