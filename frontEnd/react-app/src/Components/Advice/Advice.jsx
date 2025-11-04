import React from 'react'
import './Advice.css'


const Advice = () => {
  return (
    <div className='advice-container' >
        <div className='advice-1' id='advice-cell'>
            Always pay  your credit card bill on time. Missing payments or making late payments can negatively impact your CIBIL score.
        </div>
        <div className='advice-2' >
            Credit utilization, the percentage of available credit you are currently using, is a key factor influencing your credit score. To maintain a strong credit profile, it is recommended to keep your utilization ratio below 30-40%. A high utilization rate can indicate potential financial stress, reducing your creditworthiness in the eyes of lenders. To optimize your credit score, consider paying down balances multiple times a month to maintain low utilization, or request a credit limit increase if your expenses justify it. Effective credit utilization management not only enhances your CIBIL score but also reflects responsible financial behavior to potential lenders.
        </div>
        <div className="advice-3" id='advice-cell'>
            Avoid settling credit card dues, as it can adversely impact your credit score. Instead, consider negotiating more favorable repayment terms with your bank to safeguard your credit history and financial stability.
        </div>

        <div className="advice-4" id='advice-cell'>
        It's advisable to avoid settling credit card dues, as it can adversely affect your credit score. Instead, consider negotiating more favorable repayment terms with your bank to preserve your credit history and financial stability.
        </div>
    </div>
  )
}

export default Advice;