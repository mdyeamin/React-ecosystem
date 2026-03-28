import React from "react";

const PriceData = ({ priceData }) => {
  const { name, price, features, popular } = priceData;

  return (
    <div className={`relative bg-[#9756ff] rounded-2xl p-6 w-80 mx-auto shadow-md hover:shadow-xl ${popular && "scale-110 hover:scale-115"}  hover:scale-105 transition duration-300 flex flex-col`}>
      {popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-400 text-black text-xs font-semibold px-3 py-1 rounded-full shadow">
          Most Popular
        </span>
      )}

      <h2 className="text-2xl font-bold mb-2 text-center text-white">{name}</h2>
      <p className="text-3xl font-semibold text-center mb-4 text-white">{price}</p>

      <ul className="flex-1 space-y-2 mb-6 text-gray-200">
        {features.map((feature ,index) => (
          <li key={index}>✅ {feature}</li>
        ))}
      </ul>

      <button className="w-full  bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition">
        {name}
      </button>
    </div>
  );
};

export default PriceData;
