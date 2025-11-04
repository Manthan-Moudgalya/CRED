import React from 'react'
import Logo from '../Logo/Logo'
import Mobile from './Comp/Mobile'
import Fashion from './Comp/Fashion'
import Furniture from './Comp/Furniture'

const Shopping = () => {
  return (
    <div  className=' ml-[80px] h-[100vh] bg-[#000000] flex flex-col items-center' >
        <nav className='border-b-[1px] border-[#d2d2d2ef] w-full h-[15%]'>
            <Logo />
        </nav>
        <Mobile />
        <Fashion />
        <Furniture />
    </div>
  )
}

export default Shopping
