import React from 'react';
import { NavLink } from "react-router-dom";
import { Drawer, Button, Box, Typography } from "@mui/material";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import SearchIcon from "@mui/icons-material/Search";
import Badge from "@mui/material/Badge";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import Shop_cart from "./Shop_cart";
import { useContext ,useState} from "react";
import { ProductContext } from "./ProductContext";
import "../CSS/Header.css";
import Modal from "@mui/material/Modal";
import SignUP from './SignUP';



const Header = () => {
     const { selectedId } = useContext(ProductContext);
    
      const cartItemCount = selectedId.length;
      const [open, setOpen] = useState(false);
      const [signupOpen,setSignUpOpen]=useState(false);
    
      const toggleDrawer = (state) => (e) => {
        setOpen(state);
        e.stopPropagation();
      };

      const style = {
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: 500,
        height:550,
        bgcolor: "background.paper",
        border:"none",
      
    
        p: 4,
      };
    


   
        const handleClose = () => setSignUpOpen(false);
  return (
    <>
        <div className="container py-4 header">
          <div className="row">
            <div className="col-2">
              <img src="/Images/logo.png" alt="" width={120} height={30} />
            </div>
            {/* <div className="col-md-5 d-flex">
              <TextField
                variant="outlined"
                placeholder="Search..."
                size="small"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
              />
              <button
                type="button"
                class="btn btn-light  d-flex justify-content-around"
                style={{
                  width: "180px",
                  color: "rgba(92, 108, 117, 0.75)",
                  marginLeft: "20px",
                }}
              >
                <i class="bi bi-geo-alt"></i>Location
              </button>
            </div> */}

            <div className="col-10 text-end icon">
              <i class="bi bi-heart"></i>
              <i class="bi bi-person" onClick={()=>{setSignUpOpen(true)}}></i>
              <Badge
                badgeContent={cartItemCount}
                color="primary"
                invisible={cartItemCount === 0}
              >
                <i class="bi bi-minecart" onClick={toggleDrawer(true)}>
                  {" "}
                </i>
              </Badge>
            </div>
          </div>

          <nav className="d-flex" style={{marginTop:"40px"}}>
{/* 
          <div class="dropdown">
       
              <a class="department">    <i class="bi bi-list"></i>All Department</a>
           
              <div class="dropdown-content">
                <a href="#"></a>
                <a href="#">Link 2</a>
                <a href="#">Link 3</a>
              </div>
            </div> */}
            <div class="dropdown">
              <a class="dropbtn">Home</a>
              <FontAwesomeIcon icon={faChevronDown} width={20} />
              <div class="dropdown-content">
                <a href="#">Home Page</a>
                <NavLink to="home/allproducts"> ALl Products</NavLink>
                {/* <a href="#"> </a> */}
              </div>
            </div>
            <div class="dropdown">
              <a class="dropbtn">Shop</a>
              <FontAwesomeIcon icon={faChevronDown} width={20} />
              <div class="dropdown-content">
                <NavLink to="checkout">Shop Checkout</NavLink>
                {/* <a href="#"> ALl Products</a> */}
                {/* <a href="#"> </a> */}
              </div>
            </div>
            {/* <div className="d-flex">
            
              <NavLink
                nclass="nav-link"
                to="dashborad"
                style={{
                  textDecoration: "none",
                  color: "black",
                  fontSize: "16px",
                }}
              >
                Dashborad
           
              </NavLink>
            </div> */}
          </nav>

        </div>
        <section>
            <Drawer anchor="right" open={open} onClose={toggleDrawer(false)}>
              <Box
                sx={{ width: 600 }}
                role="presentation"
                // onClick={toggleDrawer(false)}
                // onKeyDown={toggleDrawer(false)}
              >
                <Shop_cart selectedId={selectedId} toggleDrawer={toggleDrawer(false)} />
              </Box>
            </Drawer>
          </section>


          <section>
          <Modal
              open={signupOpen}
              onClose={handleClose}
              aria-labelledby="modal-modal-title"
              aria-describedby="modal-modal-description"
            >
              <Box sx={style} >
                  <SignUP/>
              </Box>
            </Modal>
          </section>

        <div className="container-fuild">
          <hr />
        </div>

        
    </>
  )
}

export default Header
