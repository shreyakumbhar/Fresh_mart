import logo from './logo.svg';
import './App.css';
import {BrowserRouter as Router,Route,Routes} from "react-router-dom";
import Home from './Component/Home';
import Dashborad from './Component/Dashborad';
import ProductDetails from './Component/ProductDetails';
import { ProductProvider } from './Component/ProductContext';
import Shop_cart from './Component/Shop_cart';
import Checkout from './Component/Checkout';
import DashBoard_product from './Component/DashBoard_product';
import Catagories from './Component/Catagories';
import AllProducts from './Component/AllProducts';


function App() {
  return (
    <ProductProvider >
      <Router>

<Routes>
  <Route path="/" element={<Home/>}></Route>
  <Route path="/dashborad" element={<Dashborad/>}></Route>
  <Route path="/productDetails/:id" element={<ProductDetails/>}></Route>
  <Route path="/shop-cart" element={<Shop_cart/>}></Route>
  <Route path="/checkout" element={<Checkout/>}></Route>
  <Route path="/dashBoard/product" element={<DashBoard_product/>}></Route>
  <Route path="/home/allproducts" element={<AllProducts/>}></Route>
  

 

</Routes>
</Router>
    </ProductProvider>
  );
}

export default App;
