import React from 'react';
import SideBar from './Components/Sidebar/SideBar.jsx';
import MainSection from './Components/MainSection.jsx';
import Payments from './Components/Payments/payments.jsx';
// Routes are imported
import { Routes, Route } from "react-router-dom";
// Route elements
import BillPayment from './Components/BillPayment/BillPayment.jsx';
import Rewards from './Components/Rewards/Rewards.jsx';
import Shopping from './Components/Shopping/Shopping.jsx';
import  Settings  from './Components/Settings/Settings.jsx';
// import the style
import './App.css'


export default function App(){
   
  return(
    <>   
      <div className="app-container">
          <SideBar />      
          {/* <MainSection />  */}
          <Routes>
              <Route path="/" element={<MainSection />} />            
              <Route path="/payments" element={<Payments/>} />
              <Route path="/shopping" element={<Shopping/>} />
              <Route path="/rewards" element={<Rewards/>} />
              <Route path="/settings" element={<Settings/>} />
              <Route path="/BillPayment" element={<BillPayment/>} />
          </Routes>
      </div>  
    </>
  );
}
