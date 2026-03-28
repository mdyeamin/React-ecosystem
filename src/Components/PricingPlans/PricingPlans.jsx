import React, { use } from 'react';
import PriceData from '../PriceData/PriceData';

const PricingPlans = ({PricingPromise}) => {
    const pricingData = use(PricingPromise)

    
    return (
        <div className='grid md:grid-cols-2 lg:grid-cols-3 my-20'>
            {
                pricingData.map((priceData,index) => (
                    <PriceData 
                    key={index}
                    priceData={priceData}/>
                ))
            }
        </div>
    );
};

export default PricingPlans;