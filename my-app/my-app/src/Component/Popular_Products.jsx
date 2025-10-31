import React from "react";
import Axios from "axios";
import { useState, useEffect } from "react";
import "../CSS/Popular_products.css";
import { NavLink } from "react-router-dom";
import { useContext } from 'react';
import { ProductContext } from "./ProductContext";
import { useNavigate } from "react-router-dom";


const Popular_Products = () => {
  const [popular_product, setpopular_product] = useState([]);
  const { addToCart } = useContext(ProductContext);

  const FetchProducts = async () => {
    const result = await Axios.get(`http://localhost:5000/api/getProducts`);
    console.log(result.data);

    setpopular_product(result.data.data);
  };
  console.log("popular_product",popular_product);
  console.log(popular_product);
  const randomFive = popular_product
    .sort(() => 0.5 - Math.random())
    .slice(0, 10);

  useEffect(() => {
    FetchProducts();
  }, []);



  console.log("selectId",);

  return (
    <div className="container py-4">
          <h2>Popular Products</h2>
      <div className="row">
        {randomFive.map((val, index) => {
          return (
    
              <div
              className="col-2 text-center  p-2  m-2 p_card"
              style={{ border: "1px solid #DFE2E1", borderRadius: "10px",position:"relative" }}
            >
                 <NavLink to={`productDetails/${val.id}`}>
              <img
                src={val.image}
                alt=""
                height={120}
                width={120}
                style={{ margin: "20px" }}
              />
              </NavLink>
              <p className="text-start" style={{ fontSize: "14px" }}>
                {val.category}
              </p>
              <p
                className="text-start"
                style={{ fontSize: "14px", fontWeight: "bold" }}
              >
                {val.name}
              </p>
              <div class="star-rating text-start ">
                <i class="fa-solid fa-star text-warning"></i>
                <i class="fa-solid fa-star text-warning"></i>
                <i class="fa-solid fa-star text-warning"></i>
                <i class="fa-solid fa-star-half-stroke text-warning"></i>
                <i class="fa-regular fa-star text-warning"></i>
              </div>
              <div className="d-flex justify-content-between">
                <p>
                  <i className="bi bi-currency-dollar"></i>
                  {val.price}
                </p>
                <button
                  type="button"
                  class="btn btn-dark  mx-2 d-flex text-light justify-content-around"
                  onClick={() => addToCart(val.id)}
                  style={{
                    width: "70px",
                    backgroundColor: "#099309",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  +Add
                </button>
               
              </div>
              <li className="icons">
                <i class="bi bi-eye"></i>
             
                <i class="bi bi-heart"></i>
                <i class="bi bi-arrow-left-right"></i>
              </li>
            </div>
        //   </NavLink>
          );
        })}
      </div>
    </div>
  );
};

export default Popular_Products;
