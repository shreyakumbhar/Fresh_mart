import React from "react";
import "../CSS/Home.css";


import Popular_Products from "./Popular_Products";

import { useState } from "react";


import Header from "./Header";

const Home = () => {
 



  const Grocerry_catagory = [
    {
      g_name: "Cleaning Essentails",
      g_image: "Images/cleaning.png",
    },
    {
      g_name: "Bakery,Biscuits",
      g_image: "Images/bakery.png",
    },
    {
      g_name: "Dairy,Breads",
      g_image: "Images/dairy.png",
    },
    {
      g_name: "Fruits,Vegtables",
      g_image: "Images/fruits.png",
    },
    {
      g_name: "Sanck & Munchies",
      g_image: "Images/sancks.png",
    },
    {
      g_name: "InstantFood",
      g_image: "Images/instantFood.png",
    },
    {
      g_name: "Atta Rice and  Dal",
      g_image: "Images/attaRiceDal.png",
    },
  ];

 
  return (
    <>
      <div className="container-fuild home">
        <Header ></Header>
        
        <main>
          <section>
            <div className="container">
              <div
                id="myCarousel"
                class="carousel slide p-rea"
                data-bs-ride="carousel"
                data-bs-interval="2000"
              >
                <div class="carousel-inner">
                  <div
                    class="carousel-item active"
                    style={{ position: "relative" }}
                  >
                    <img
                      src="Images/home1.jpg"
                      class="d-block w-100"
                      alt="First Image"
                    />
                    <div className="img_box">
                      <span className="custom-badge text-bg-warning badge rounded-pill bg-warning">
                        Opening Sale Discount 50%
                      </span>
                      <h2 className="text-dark display-5 fw-bold mt-2">
                        Super Market For Fresh Grocery
                      </h2>
                      <p style={{ fontSize: "18px" }}>
                        {" "}
                        Introduced a new model for online grocery shopping and
                        convenient home delivery.
                      </p>
                      <button
                        type="button"
                        class="btn btn-dark px-4 mx-2 d-flex text-light justify-content-around"
                        style={{
                          width: "150px",
                          color: "rgba(92, 108, 117, 0.75)",
                        }}
                      >
                        Shop Now <i class="bi bi-arrow-right-short"></i>
                      </button>
                    </div>
                  </div>
                  <div class="carousel-item">
                    <img
                      src="Images/home2.jpg"
                      class="d-block w-100"
                      alt="Second Image"
                    />
                    <div className="img_box">
                      <span className="custom-badge text-bg-warning badge rounded-pill bg-warning">
                        Free Shipping on orders over
                      </span>
                      <h2 className="text-dark display-5 fw-bold mt-2">
                        Free Shipping on orders overs{" "}
                        <span style={{ color: "#0AAD0A" }}>$100</span>
                      </h2>
                      <p style={{ fontSize: "18px" }}>
                        Free Shipping to First-Time Customers Only, After
                        promotions and discounts are applied.
                      </p>
                      <button
                        type="button"
                        class="btn btn-dark px-4 mx-2 d-flex text-light justify-content-around"
                        style={{
                          width: "150px",
                          color: "rgba(92, 108, 117, 0.75)",
                        }}
                      >
                        Shop Now <i class="bi bi-arrow-right-short"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <div className="container py-2">
              <h2>Featured Categories</h2>
              <div className="row">
                {Grocerry_catagory.map((val, index) => {
                  return (
                    <div
                      className="col-2 text-center  p-2 m-2"
                      style={{
                        border: "1px solid #DFE2E1",
                        borderRadius: "10px",
                      }}
                    >
                      <img src={val.g_image} alt="" />
                      <p>{val.g_name}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          <section>
            <Popular_Products></Popular_Products>
          </section>
        
        </main>
      </div>
    </>
  );
};

export default Home;
