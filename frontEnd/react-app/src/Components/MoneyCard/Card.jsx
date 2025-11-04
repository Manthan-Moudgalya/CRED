import React, { useEffect, useState } from 'react'
import RuPay from '../../assets/rupay.svg'
import Chip from '../../assets/chip.png'
import { useLocation } from 'react-router-dom';
import './Card.css'


const Card = () => {
    const query = new URLSearchParams(useLocation().search);
    const username = query.get('username') || 'User Name';
    const [defaultCardDetails, setDefaultCardDetails ] = useState({ username : "User Name",
                                                                    validity: "Validity",
                                                                    cardNumber: "0000 0000 0000 0000"
                                                                 });


    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch("http://127.0.0.1:7230/getDefaultDetail", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ username }) 
                });
                const data = await res.json();

                
                if (data && data.credit_card_number && data.validMY) {
                    console.log(data);

                    const cardnumber = data.credit_card_number.replace(/_/g,' ');
                    const validMonthYear =  data.validMY.replace('-','/');
                    
                    setDefaultCardDetails({
                      username: username,
                      cardNumber: cardnumber, 
                      validity: validMonthYear, 
                    });
                    
                } else {
                console.warn("Invalid response format:", data);
                }

            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };
        fetchData();

    },[username]);
    
  return (
    <div className="card-container">
        <div className="card">
            <div className="front"> 
                
                <header className="flex items-center justify-between">
                    <div className="flex p-[10px] m-[10px] w-full justify-between">
                        <img src={RuPay} className="w-[130px]" alt="Rupay" />
                        <img src={Chip} className="w-[60px]  " alt="" />
                    </div>
                </header>

                <div className="card-details">
                    <div className="p-[10px] m-[10px]">
                        <h6 className="text-base font-light">Card Number</h6>
                        <h5 className="text-[1.3em] font-semibold">{defaultCardDetails.cardNumber}</h5>
                        <h5 className="text-[20px] font-normal mt-[10px]">{username}</h5>
                    </div>
                    <div className="p-[10px] m-[10px]">
                        <h6 className="text-[15px]">Valid Thru</h6>
                        <h5 className="text-[24px] font-medium">{defaultCardDetails.validity}</h5>
                    </div>
                </div>
            </div>

            <div className="back">
            
                <div className="text-[13px] flex justify-center items-center p-[10px] ">
                    Call toll free number 0821-0891274
                </div>
                <div className="bg-black w-full h-[50px]"></div>
                <div className="signature">
                    <div className="cvv">CVV</div>
                </div>

                <div className="text-msg">The contact information is strategically placed on the back of the card so that its easily accessible to the cardholder in case of emergencies. Its also a secure way to ensure that cardholders always have a reliable contact point to manage their account safely.
                </div> 
            </div>

        </div>
    </div>
  )
}

export default Card;
