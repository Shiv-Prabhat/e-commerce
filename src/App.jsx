
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './components/Header'
import Home from "./Pages/Home"
import ShopCategory from "./Pages/ShopCategory"
import Product from "./Pages/Product"
import Cart from "./Pages/Cart"
import LoginSignup from "./Pages/LoginSignup"
import Footer from './components/Footer';
import men_banner from "./assets/men_banner.avif"
import women_banner from "./assets/women_banner.avif"
import kids_banner from "./assets/kids_banner.jpg"
import ShopContextProvider from './store/ShopContext';
import ScrollToTop from './components/ScrollTop';

function App() {
 

  return (
    <>
    <ShopContextProvider>
     <BrowserRouter>
     <ScrollToTop/> 
    <Header></Header>
    <div style={{ paddingTop: "40px" }}>
    <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/mens" element={<ShopCategory banner={men_banner}  category="men"/> }/>
        <Route path="/womens" element={<ShopCategory banner={women_banner} category="women"/>}/>
        <Route path="/kids" element={<ShopCategory banner={kids_banner} category="kid"/>}/>
        <Route path="/product" element={<Product/>}/>
        <Route path="/product/:productId" element={<Product/>}/>
        <Route path="/cart" element={<Cart/>}/>
        <Route path="/login" element={<LoginSignup/>}/>
      </Routes>
      </div>

      <Footer></Footer>
    
     </BrowserRouter>
     </ShopContextProvider>

    </>
  )
}

export default App;
