import React, { useState } from "react";
import { NavLink, Outlet } from "react-router";
import products from "../data/products";
function Product() {
  const [query, setQuery] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  /* 
  const products = [
    {
      id: 1,
      title: "Classic Beef Burger",
      description: "Juicy grilled beef patty with fresh lettuce and cheese.",
      img: "https://images.unsplash.com/photo-1550547660-d9450f859349",
      ingredients: [
        "500g ground beef",
        "Burger buns",
        "Cheese slices",
        "Lettuce",
        "Tomato",
        "Salt & pepper",
      ],
      steps: [
        "Season beef with salt and pepper.",
        "Grill patties for 3–4 minutes per side.",
        "Toast buns lightly.",
        "Assemble burger with cheese and veggies.",
      ],
    },
    {
      id: 2,
      title: "Italian Chicken Pizza",
      description: "Cheesy oven-baked pizza with grilled chicken and olives.",
      img: "https://images.unsplash.com/photo-1548365328-9f547fb09547",
      ingredients: [
        "Pizza dough",
        "Mozzarella cheese",
        "Grilled chicken",
        "Black olives",
        "Pizza sauce",
      ],
      steps: [
        "Roll out pizza dough.",
        "Spread sauce evenly.",
        "Add cheese and toppings.",
        "Bake at 220°C for 15 minutes.",
      ],
    },
    {
      id: 3,
      title: "Creamy Pasta Alfredo",
      description: "Rich creamy pasta with garlic and parmesan.",
      img: "https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642",
      ingredients: [
        "Pasta",
        "Heavy cream",
        "Garlic",
        "Butter",
        "Parmesan cheese",
      ],
      steps: [
        "Boil pasta until al dente.",
        "Sauté garlic in butter.",
        "Add cream and cheese.",
        "Mix pasta with sauce.",
      ],
    },
    {
      id: 4,
      title: "Grilled Chicken Salad",
      description: "Healthy grilled chicken with fresh vegetables.",
      img: "https://images.unsplash.com/photo-1547496502-affa22d38842",
      ingredients: [
        "Grilled chicken breast",
        "Lettuce",
        "Cucumber",
        "Olive oil",
        "Lemon juice",
      ],
      steps: [
        "Slice grilled chicken.",
        "Chop vegetables.",
        "Mix dressing.",
        "Combine everything and serve.",
      ],
    },
    {
      id: 5,
      title: "Spicy Beef Tacos",
      description: "Mexican-style tacos loaded with spicy beef.",
      img: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85",
      ingredients: [
        "Tortilla shells",
        "Spicy beef",
        "Onion",
        "Cheese",
        "Salsa",
      ],
      steps: [
        "Cook beef with spices.",
        "Heat tortillas.",
        "Fill with beef and toppings.",
        "Serve with salsa.",
      ],
    },
    {
      id: 6,
      title: "Chocolate Lava Cake",
      description: "Warm chocolate cake with melted center.",
      img: "https://images.unsplash.com/photo-1601979031925-424e53b6caaa",
      ingredients: [
        "Dark chocolate",
        "Butter",
        "Sugar",
        "Eggs",
        "Flour",
      ],
      steps: [
        "Melt chocolate and butter.",
        "Mix sugar and eggs.",
        "Combine all ingredients.",
        "Bake for 10 minutes.",
      ],
    },
    {
      id: 7,
      title: "Fresh Mango Smoothie",
      description: "Refreshing summer mango smoothie.",
      img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699",
      ingredients: [
        "Mango",
        "Milk",
        "Sugar",
        "Ice cubes",
      ],
      steps: [
        "Peel and chop mango.",
        "Add milk and sugar.",
        "Blend until smooth.",
        "Serve chilled.",
      ],
    },
    {
      id: 8,
      title: "Bangladeshi Chicken Biryani",
      description: "Traditional aromatic rice with spicy chicken.",
      img: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8a05",
      ingredients: [
        "Basmati rice",
        "Chicken",
        "Yogurt",
        "Biryani spices",
        "Onion",
      ],
      steps: [
        "Marinate chicken with spices.",
        "Parboil rice.",
        "Layer rice and chicken.",
        "Cook on low heat for 25 minutes.",
      ],
    },
  ];
   */

  // Filter
  const filteredProducts = searchQuery
    ? products.filter((p) => {
        const isNumber = !isNaN(searchQuery);
        if (isNumber) {
          return p.id === Number(searchQuery.trim());
        } else {
          return p.title
            .toLowerCase()
            .includes(searchQuery.trim().toLowerCase());
        }
      })
    : products;

  const handleSearch = () => {
    setSearchQuery(query);
  };

  return (
    <div className="px-3">
      {/* Product Cards */}
      <div className="container mx-auto grid grid-cols-2 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 py-6 sm:py-10">
        {filteredProducts.map((product) => (
          <NavLink
            key={product.id}
            state={product}
            to={`/productDetails/${product.id}`}
          >
            <div className="rounded-xl card bg-white shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <img
                className="w-full h-36 sm:h-56 md:h-60 object-cover"
                src={product.img}
                alt={product.title}
              />
              <div className="card-body p-4">
                <h2 className="card-title text-lg sm:text-xl md:text-2xl font-medium mb-2">
                  {product.title}
                </h2>
                <p className="text-sm sm:text-base mb-2">
                  {product.description}
                </p>
                <div className="card-actions justify-end">
                  <button className="text-blue-600 font-medium text-sm sm:text-base cursor-pointer">
                    View details →
                  </button>
                </div>
              </div>
            </div>
          </NavLink>
        ))}
      </div>
      <Outlet />
    </div>
  );
}

export default Product;
