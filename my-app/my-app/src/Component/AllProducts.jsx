import { ClassNames } from '@emotion/react'
import React from 'react';
import Header from './Header';
import { Box, IconButton, Card, CardContent } from '@mui/material';
import { ArrowBackIos, ArrowForwardIos } from '@mui/icons-material';
import { useRef ,useState,useEffect,useContext} from 'react';
import Axios  from 'axios';
import { ProductContext } from './ProductContext';
import { NavLink } from 'react-router-dom';
import { red } from '@mui/material/colors';

const AllProducts = () => {

    const products = Array.from({ length: 10 }, (_, i) => `Product ${i + 1}`);
    const [groupedProducts, setGroupedProducts] = useState({});
    const containerRef = useRef();
      const { addToCart } = useContext(ProductContext);


    const [allProducts, setAllProducts] = useState([]);
    const scrollRefs = useRef({});

    const FetchProducts = async () => {
        const result = await Axios.get(`http://localhost:3001/grocery`);
        const data = result.data;
      console.log("data",data);
        const grouped = {
          vegetable_and_fruits: [],
          ata_rice_dal: [],
          cleaning_essentails: [],
          instant_food: [],
          bakery: [],
        };
      
        // Group the data correctly by category
        data.forEach((item) => {
          const category = item.category;
      
          if (category.includes('Vegetable and Fruits')) {
            grouped.vegetable_and_fruits.push(item);
          } else if (category.includes('Atta Rice and Dal')) {
            grouped.ata_rice_dal.push(item);
          } else if (category.includes('Cleaning Essentails')) {
            grouped.cleaning_essentails.push(item);
          } else if (category.includes('Instant Food')) {
            grouped.instant_food.push(item);
          } else if (category.includes('Bakery')) {
            grouped.bakery.push(item);
          }
        });
      
        setGroupedProducts(grouped);
      
      };
      console.log("groupedprodycts",groupedProducts);

  
    useEffect(() => {
      FetchProducts();
    }, []);
  
    const scroll = (direction, category) => {
      const container = scrollRefs.current[category];
      const scrollAmount = 300;
      if (container) {
        container.scrollBy({
          left: direction === 'left' ? -scrollAmount : scrollAmount,
          behavior: 'smooth',
        });
      }
    };
  

  const Grocerry_catagory = [
    {
      g_name: "Cleaning Essentails",
      g_image: "/Images/cleaning.png",
    },
    {
      g_name: "Bakery,Biscuits",
      g_image: "/Images/bakery.png",
    },
    {
      g_name: "Dairy,Breads",
      g_image: "/Images/dairy.png",
    },
    {
      g_name: "Fruits,Vegtables",
      g_image: "/Images/fruits.png",
    },
    {
      g_name: "Sanck & Munchies",
      g_image: "/Images/sancks.png",
    },
    {
      g_name: "InstantFood",
      g_image: "/Images/instantFood.png",
    },
    {
      g_name: "Atta Rice and  Dal",
      g_image: "/Images/attaRiceDal.png",
    },
  ];

  
 
  return (
    <div className='container-fuild allProducts'>
    <Header />
    <div className='container'>
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <div className="breadcrumb-item">
            <NavLink to="/" style={{ textDecoration: "none" }}>Home</NavLink>
          </div>
          <div className="breadcrumb-item active" aria-current="page">All Products</div>
        </ol>
      </nav>

      <Box style={{ gap: '1rem' }}>
        {Object.entries(groupedProducts).map(([category, items]) => (
          <Box key={category} style={{ marginTop: "20px" }}>
            <h3 style={{ textTransform: 'capitalize' }}>
              {category.replace(/_/g, ' ')}
            </h3>

            <Box display="flex" alignItems="center" gap={1}>
              <IconButton onClick={() => scroll('left', category)}>
                <ArrowBackIos />
              </IconButton>

              <Box
                ref={(el) => (scrollRefs.current[category] = el)}
                sx={{
                  display: 'flex',
                  overflowX: 'auto',
                  scrollBehavior: 'smooth',
                  '&::-webkit-scrollbar': { display: 'none' },
                  width: '100%',
                }}
              >
                {items.map((item, index) => (
                  <div
                    key={item.id}
                    className="col-2 text-center p-2 m-2 p_card"
                    style={{
                      border: "1px solid #DFE2E1",
                      borderRadius: "10px",
                      position: "relative",
                      minWidth: "200px",
                    }}
                  >
                    <NavLink to={`productDetails/${item.id}`}>
                      <img
                        src={item.image}
                        alt=""
                        height={120}
                        width={120}
                        style={{ margin: "20px" }}
                      />
                    </NavLink>
                    <p className="text-start" style={{ fontSize: "14px" }}>
                      {item.category}
                    </p>
                    <p
                      className="text-start"
                      style={{ fontSize: "14px", fontWeight: "bold" }}
                    >
                      {item.name}
                    </p>
                    <div className="star-rating text-start ">
                      <i className="fa-solid fa-star text-warning"></i>
                      <i className="fa-solid fa-star text-warning"></i>
                      <i className="fa-solid fa-star text-warning"></i>
                      <i className="fa-solid fa-star-half-stroke text-warning"></i>
                      <i className="fa-regular fa-star text-warning"></i>
                    </div>
                    <div className="d-flex justify-content-between">
                      <p>
                        <i className="bi bi-currency-dollar"></i>
                        {item.price}
                      </p>
                      <button
                        type="button"
                        className="btn btn-dark mx-2 d-flex text-light justify-content-around"
                        onClick={() => addToCart(item.id)}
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
                      <i className="bi bi-eye"></i>
                      <i className="bi bi-heart"></i>
                      <i className="bi bi-arrow-left-right"></i>
                    </li>
                  </div>
                ))}
              </Box>

              <IconButton onClick={() => scroll('right', category)}>
                <ArrowForwardIos />
              </IconButton>
            </Box>
          </Box>
        ))}
      </Box>
    </div>
  </div>
  )
}

export default AllProducts














