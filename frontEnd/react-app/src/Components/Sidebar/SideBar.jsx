import React,{ useState } from "react";
import { useNavigate  } from "react-router-dom";
import './SideBar.css';
// Images
import leftArrow from "../../assets/icons8-left-arrow-64.png";
import rightArrow from "../../assets/icons8-right-arrow-64.png";
import CreditCard from "../../assets/credit-card-96.png"
import Prize from "./Images/prize.png"
import Shopping from './Images/shopping.png' 
import Settings from './Images/settings.png'



function SideBar(){
    const [isActive, setIsActive] = useState(false);

    const handleSideBar = () => {
        setIsActive((isActive) => isActive = !isActive);
        console.log(isActive);
    }

    const navigate = useNavigate();

    return(
        <div className={`h-lvh  ${isActive ? "w-[260px]" : "w-[80px]" } transition-width duration-700 bg-[#111111] flex items-center flex-col z-10 rounded-[5px] fixed border-r-[1px]
        border-neutral-400 `}>

            {/* The >> and << button  */}
            <button className="h-100 mt-2" onClick={handleSideBar}>
                <img src={`${isActive ? leftArrow : rightArrow}`} 
                className={`${isActive ? "h-[50px] w-[53px] cursor-pointer" : "h-[43px] w-[45px] "}`}
                alt="Arrow" />
            </button>

            <ul className="w-full mt-[25px] relative h-full">

                {/* Payments */}
              
                <li className={` h-7 w-full p-6 rounded-[7px]
                                ${isActive? "cursor-pointer hover:bg-[rgb(69,69,69)]" : "cursor-pointer"}`
                } onClick={() => navigate('/payments')}>

                    <img src={CreditCard} className="h-6 w-[25px] mr-2" alt="" />
                    <span className={`text-neutral-50 flex items-center justify-center text-[17px]
                                    ${isActive ? 'cursor-pointer' : 'hidden'}`}>
                        Payments
                    </span>
                </li>
           
                    
                {/* Shopping  */}
                <li className={`h-7 w-full p-6  rounded-[7px] ${isActive? "cursor-pointer hover:bg-[rgb(69,69,69)]" : "cursor-pointer"}`} onClick={() => navigate('/shopping')}
                >
                    <img src={Shopping} className="h-7 w-[30px] mr-2" alt="" />
                    <span className={`text-neutral-50 flex items-center justify-center text-[17px]
                                        ${isActive ? 'flex' : 'hidden'}`}>
                        Shopping
                    </span>
                </li>

                {/* Rewards */}
                <li className={`h-7 w-full p-6  rounded-[7px] ${isActive? "cursor-pointer hover:bg-[rgb(69,69,69)]" : "cursor-pointer"}`} onClick={() => navigate('/rewards')}
                >
                    <img src={Prize} className="h-7 w-[30px] mr-2" alt="" />
                    <span className={`text-neutral-50 flex items-center justify-center text-[17px]
                                        ${isActive ? 'flex' : 'hidden'}`}>
                        Rewards
                    </span>
                </li>

                {/* Settings // position relative to ul not the fragment */}
                <li className={`h-7 w-full p-6  rounded-[7px] ${isActive? "cursor-pointer hover:bg-[rgb(69,69,69)]" : "cursor-pointer"} absolute left-0 bottom-[4px]`} onClick={() => navigate('/settings')}
                >
                    <img src={Settings} className="h-7 w-[30px] mr-2" alt="" />
                    <span className={`text-neutral-50 flex items-center justify-center text-[17px]
                                        ${isActive ? 'flex' : 'hidden'}`}>
                        Settings
                    </span>
                </li>

            </ul>
        </div>
    );
}

export default SideBar;