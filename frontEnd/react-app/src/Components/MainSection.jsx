import React from "react";
import './MainSection.css'
import Card from './MoneyCard/Card.jsx'
import Sponser from "./Sponser/Sponser.jsx";
// import Advice from "./Advice/Advice.jsx";
import Loan from "./LoansNcards/Loan.jsx";
import UtilPay from "./UtilPay/UtilPay.jsx";
import Insurance from './Insurance/Insurance.jsx'

function MainSection(){

    return(
        <div className="main-section">

            <section>
                <Card/>
            </section>
            <Sponser/>
            {/* <Advice/> */}
            <Loan/>
            <UtilPay/>
            <Insurance/>
            <div className="h-[150px]"></div>

            
        </div>
    )
}

export default MainSection;