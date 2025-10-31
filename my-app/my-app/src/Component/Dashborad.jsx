import React from "react";
import "../CSS/Dashboard.css";
import DashboardHome from "./DashboardHome";
import { useState } from "react";
import DashBoard_product from "./DashBoard_product";
import Catagories from "./Catagories";

const Dashborad = () => {
    const [activeMenu, setActiveMenu] = useState("Home");

  const handleMenuClick = (menu) => {
    setActiveMenu(menu);
  };
 
  return (
    <div className="container-fluid dashboard">
    <div className="row vh-100">
      {/* Sidebar */}
      <div className="col-2 bg-light text-white p-3 text-center ">
  
   
     <div  >
 
     <a className="btn btn-link  "  onClick={() => handleMenuClick("Home")}>   <span ><i class="bi bi-house "  style={{marginRight:"10px",}} ></i>Dashboard</span></a>
     <p style={{color:"#889397",padding:"20px"}}>Store Management</p>
     </div>
     <div>
     <a className="btn btn-link menu " onClick={() => handleMenuClick("Products")}><i class="bi bi-list" style={{marginRight:"10px"}} ></i>Products</a>
     </div>
  <div>
  <a className="btn btn-link menu " onClick={() => handleMenuClick("catagories")}><i class="bi bi-cart" style={{marginRight:"10px"}} ></i>Catagories</a>
  </div>
 
      </div>

      {/* Main Content */}
      <div className="col-10 p-4">
        {activeMenu === "Home" && <DashboardHome/>}
        {activeMenu === "Products" && <DashBoard_product/>}
        {activeMenu === "catagories" && <Catagories/>}
      </div>
    </div>
  </div>
  );
};

export default Dashborad;



