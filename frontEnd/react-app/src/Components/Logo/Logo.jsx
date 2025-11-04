import React from 'react'
import logo from '../../assets/CRED.png'
import { useNavigate } from "react-router-dom";

const Logo = () => {

    const navigate = useNavigate();
    return (
        <>
            <img src={logo} className='h-full ml-[20px] hover:cursor-pointer' onClick={() => navigate('/')} alt="" />
        </>
    )
}

export default Logo;