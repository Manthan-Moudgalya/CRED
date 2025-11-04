import React, { useState, useEffect } from 'react';
import './Sponser.css';

const Sponser = () => {
    const [sponserData, setSponserData] = useState([]);

    useEffect(() => {
        fetch('/sponserData.json')
            .then(response => response.json())
            .then(data => setSponserData(data))
            .catch(error => console.error('Error fetching sponsor data:', error));
    },);

    return (
        <div className="marquee-container">
            <div className="marquee-content">
                {
                    sponserData.map((sp) => (
                        <div key={sp.title} className="flex flex-col justify-center items-center border-2 border-white rounded-[10px]">
                                <h5 className='mb-[5px]'>{sp.title}</h5>
                                <img src={sp.imageSrc} className="w-[80px]" alt={sp.title} />
                        </div>
                    ))
                }
            </div>
        </div> 
    );
};

export default Sponser;

