import React, { useState, useEffect } from "react";
import { NavLink, useParams } from "react-router-dom";
import Axios from "axios";
import "../CSS/product_details.css";
import Header from "./Header";
import "../CSS/Home.css";





const ProductDetails = () => {
  const [pData, setpData] = useState({});
  const { id } = useParams();

  const FetchProducts = async () => {
    const result = await Axios.get(`http://localhost:5000/api/getprodudctsDetails/${id}`);


    setpData(result.data.data[0]);
  };


  useEffect(() => {
    FetchProducts();
  }, []);


      console.log(pData);


  

  return (
    < >

      <div className="container product">
      <Header></Header>
      <nav aria-label="breadcrumb">
  <ol class="breadcrumb">
    <div class="breadcrumb-item"><NavLink to="/" style={{textDecoration:"none"}}>Home</NavLink></div>
    <div class="breadcrumb-item active" aria-current="page">Library</div>

  </ol>
</nav>
   
        <div className="row">
          
          <div className="col-6">
            <img src={pData.image} alt="" height={600} width={600} />
          </div>
          <div className="col-6">
            <p>{pData.category}</p>
            <h3>{pData.name}</h3>
            <div class="star-rating text-start ">
              <i class="fa-solid fa-star text-warning"></i>
              <i class="fa-solid fa-star text-warning"></i>
              <i class="fa-solid fa-star text-warning"></i>
              <i class="fa-solid fa-star-half-stroke text-warning"></i>
              <i class="fa-regular fa-star text-warning"></i>
            </div>
            <h2>
              <span>
                <i class="bi bi-currency-dollar"></i>
                {pData.price}
              </span>
            </h2>

            <div
              class="btn-group mx-2"
              role="group"
              aria-label="Basic mixed styles example"
            >
              <button
                type="button"
                class="btn btn-light"
                style={{ border: "1px solid #EBEFEE" }}
                // eslint-disable-next-line no-unused-expressions
                // onClick={increment}
              >
                +
              </button>
              <button
                type="button"
                class="btn btn-light disabled"
                style={{ border: "1px solid #EBEFEE" }}
              >
                {/* {count} */}
              </button>
              <button
                type="button"
                class="btn btn-light"
                style={{ border: "1px solid #EBEFEE" }}
                // onClick={decrement}
              >
                -
              </button>
            </div>
<div className="d-flex my-4">
  
            <button
              type="button"
              class="btn btn-dark  mx-2 px-4 d-flex px-4 text-light justify-content-between"
              // onClick={() => addToCart(val.id)}
              style={{
                backgroundColor: "#099309",
                border: "none",
                cursor: "pointer"
              }}
            >
                     <i class="bi bi-cart"></i>    
              Add Cart
            </button>
            <div className="prodct_icon">
               
             
                <i class="bi bi-heart"></i>
                <i class="bi bi-arrow-left-right"></i>
                </div>

</div>
              
            <hr />

            <table class="table table-borderless mb-0">
              <tr >
                <td>Product Code:</td>
                <td>FBB00255</td>
              </tr>
              <tr>
                <td> Availability:</td>
                <td>In Stock</td>
              </tr>
              <tr>
                <td>Type::</td>
                <td>Fruits</td>
              </tr>
              <tr>
                <td>Shipping:</td>
                <td>01 day shipping.( Free pickup today)</td>
              </tr>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductDetails;
