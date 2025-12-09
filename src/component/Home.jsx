import React from "react";
import { NavLink } from "react-router";

function Home(props) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="bg-white border border-white shadow-sm rounded-2xl p-10">
        <div className="mb-8 sm:mb-10">
          <p className="text-[18px] sm:text-[20px] uppercase text-yellow-700 mb-2 sm:mb-4">
            Welcome
          </p>
          <h2 className="text-4xl sm:text-4xl md:text-5xl font-bold mb-4">
            Choose from thousands of recipes
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-6">
            Choose from thousands of recipes tailored to every taste and
            occasion. From quick meals to gourmet dishes, find the perfect
            recipe in just a few clicks.
          </p>
        </div>
        <div>
          <NavLink to={"/product"}>
            <button className="bg-yellow-600 hover:bg-yellow-500 shadow-lg shadow-yellow-500 py-3 px-5 sm:py-3.5 sm:px-6 rounded-full cursor-pointer text-white text-base sm:text-lg w-full sm:w-auto">
              Explore Recipes
            </button>
          </NavLink>
        </div>
      </div>
    </div>
  );
}

export default Home;
