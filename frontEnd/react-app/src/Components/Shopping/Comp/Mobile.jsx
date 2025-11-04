import React from 'react'
// Mobile Data
import mobilePhones from './MobList'

const Mobile = () => {

  return (
    <div className='text-[white] w-full flex p-[20px] flex-col ' >
        <div className="w-full flex flex-col h-full gap-[30px]">

          {/* Heading */}
          <span className='text-[40px] font-semibold ml-[10px]'>MOBILES</span>

          {/* container */}
           
            <div className="relative w-[90vw] ">
              <div className="MobileContainer flex flex-row overflow-x-auto gap-[30px] text-center 
                  mr-[50px] ml-[50px]" 
                style={{
                  scrollbarWidth: 'none', 
                  msOverflowStyle: 'none', 
                }}
              >
                  {/* Elements */}
                  {mobilePhones.map((phone, index) => (
                    <article
                      key={index}
                      className="grid bg-[#ededed] h-[380px] w-[265px] flex-shrink-0 rounded-lg p-6 shadow-md snap-center"
                    >
                      <div className="text-center mb-4">
                        <div className="text-[37px] font-bold">
                          <span className="text-[black]">{phone.name}</span>
                        </div>
                      </div>

                      <header className="text-center">
                        <div className="grid place-items-center mb-4">
                          <img
                            src={phone.image}
                            alt={phone.name}
                            className="w-16 h-16"
                          />
                        </div>

                        <span className="font-semibold text-[28px] text-[black]">
                          {phone.price}
                        </span>
                      </header>

                      <ul className="grid gap-[2px] mb-[10px] text-[16px]">
                        <li className="flex items-center">
                          <p className="text-gray-700">
                            <span className="text-[black] font-semibold mr-[8px]">RAM</span>
                            {phone.specs.RAM.join(" | ")}
                          </p>
                        </li>
                        <li className="flex items-center">
                          <p className="text-gray-700">
                            <span className="font-semibold text-[black] mr-[8px]">ROM</span>
                            {phone.specs.ROM.join(" | ")}
                          </p>
                        </li>
                        <li className="flex items-center">
                          <p className="text-gray-700">
                            <span className="font-semibold text-[black] mr-[8px]">Battery</span>
                            {phone.specs.Battery}
                          </p>
                        </li>
                      </ul>

                      <button className="h-[50px] font-medium bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600">
                          <a href={phone.externalLink} 
                              className='w-full h-full flex items-center justify-center'
                              target='_blank'>
                          BUY NOW
                          </a>
                      </button>
                    </article>
                  ))}
                </div>

                {/* Optional Prev and Next Buttons */}
                <button
                  className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600"
                  onClick={() => {
                    document.querySelector('.MobileContainer').scrollBy({
                      left: -300,
                      behavior: 'smooth',
                    });
                  }}
                >
                  &lt;
                </button>
                
                <button
                  className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600"
                  onClick={() => {
                    document.querySelector('.MobileContainer').scrollBy({
                      left: 300,
                      behavior: 'smooth',
                    });
                  }}
                >
                  &gt;
                </button>
              </div>


          </div> 

    </div>
  )
}

export default Mobile;