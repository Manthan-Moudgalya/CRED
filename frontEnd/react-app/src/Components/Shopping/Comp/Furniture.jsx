import {React, useState} from 'react'
import Chair from './FurnitureImg/wooden-chair.jpg'
import { useNavigate  } from "react-router-dom";


const Furniture = () => {
    // const [Popup, setPopup] = useState(false);
    const navigate = useNavigate();



    return (
        <div className='text-[white] w-full flex p-[20px] flex-col border-red-600 border-solid' >
            <div className="w-full flex flex-col h-full gap-[30px] ">

            {/* Heading */}
            <span className='text-[40px] font-semibold ml-[10px]'>FURNITURE</span>

            {/* container */}
            <div className="w-[90vw] ">
                <article
                    className="grid bg-white h-[380px] w-[265px] flex-shrink-0 rounded-lg p-6 shadow-md snap-center">

                    <div className="text-center mb-4">
                    <div className="text-[37px] font-bold">
                        <span className="text-[black]">Chair</span>
                    </div>
                    </div>

                    <header className="text-center">
                    <div className="grid place-items-center mb-4">
                        <img
                        src={Chair}
                        alt= "Chair"
                        className="w-28 h-28"
                        />
                    </div>
                
                    <span className="font-semibold text-[28px] text-[black]">
                        ₹2000
                    </span> 
                    </header>

                    <ul className="grid gap-[2px] mb-[10px] text-[16px]">
                    {/* <li className="flex items-center">
                        <p className="text-gray-700">
                        <span className="text-[black] font-semibold mr-[8px]">RAM</span>
                        {phone.specs.RAM.join(" | ")}
                        </p>
                    </li> */}
                    <li className="flex items-center">
                        <p className="text-gray-700">
                        Chair
                        </p>
                    </li>
                    {/* <li className="flex items-center">
                        <p className="text-gray-700">
                        <span className="font-semibold text-[black] mr-[8px]">Battery</span>
                        {phone.specs.Battery}
                        </p>
                    </li> */}
                    </ul>

                    <button className="h-[50px] font-medium bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600" onClick={() => navigate('/BillPayment')}>    
                        BUY NOW
                    </button>
                </article>
                    
                
            </div>


          </div> 

    </div>
  )
}

export default Furniture;