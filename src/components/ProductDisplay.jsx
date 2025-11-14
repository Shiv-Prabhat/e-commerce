import React, { useContext,useState } from 'react'
import styles from './ProductDisplay.module.css'; 
import { FaStar } from "react-icons/fa";
import { FaRegStarHalfStroke } from "react-icons/fa6";
 import { ShopContext } from "../store/ShopContext";
 


const ProductDisplay = (props) => {
  const[selectedSize,SetSelectedSize] = useState("");
  const { product } = props;
   const {addTocart} = useContext(ShopContext);
   const handleSize = (size) => {
    if (selectedSize === size) {
      SetSelectedSize(""); 
    } else {
      SetSelectedSize(size); 
    }
  };

   
  return (
    <div className={styles.productdisplay}>
      <div className={styles.productdisplayLeft}>
        <div className={styles.productdisplayImgList}>
          <img src={product.image} alt="" height="150px" />
          <img src={product.image} alt="" height="150px" />
          <img src={product.image} alt="" height="150px" />
        </div>
        <div className={styles.productdisplayImg}>
          <img className={styles.productdisplayMainImg} src={product.image} alt="" height="300px" />
        </div>
      </div>
      <div className={styles.productdisplayRightStar}>
<h1>{product.name}</h1>
<div className={styles.productdisplayRightStar} style={{display: "inline"}}>
  <FaStar />
  <FaStar/>
  <FaStar />
  <FaStar />
  <FaRegStarHalfStroke />
  <p>(130)</p>
</div>
<div className={styles.productdisplayRightPrices}>
  <div className={styles.productdisplayRightPriceOld}>
{product.old_price}
  </div>
  <div className={styles.productdisplayRightPriceNew}>
    {product.new_price}
  </div>
  </div>
  <div className={styles.productdisplayRightDescription}>
    Lorem ipsum dolor sit amet consectetur adipisicing elit. Dignissimos, eaque. Amet reiciendis minus modi eum soluta hic autem, rem corrupti quibusdam? Quam omnis saepe et expedita ratione, quasi unde repudiandae.
  </div>
  <div className={styles.productdisplayRightSize}>
    <h1>Select Size</h1>
    <div className={styles.productdisplayRightSizes}>
      <button type="button"  onClick={() => handleSize("S")} className= {selectedSize === 'S' ? "btn btn-danger" : "btn btn-light"} >S</button>
      <button type="button"  onClick={() => handleSize("M")} className= {selectedSize === 'M' ? "btn btn-danger" : "btn btn-light"} >M</button>
      <button type="button" onClick={() => handleSize("L")} className= {selectedSize === 'L' ? "btn btn-danger" : "btn btn-light"}>L</button>
      <button type="button"  onClick={() => handleSize("XL")} className= {selectedSize === 'XL' ? "btn btn-danger" : "btn btn-light"}>XL</button>
     <button type="button" onClick={() => handleSize("XXL")} className= {selectedSize === 'XXL' ? "btn btn-danger" : "btn btn-light"}>XXL</button>
    </div>
  </div>
  <button type="button" class="btn btn-danger add-to-cart-btn"  onClick={()=>{ addTocart(product.id)}}>Add to cart</button>
  <div className={styles.productdisplayRightCategory}>
    <span>Category:<span>Women ,T-Shirt , Crop Top</span></span>
  </div>
  <div className={styles.productdisplayRightCategory}>
    <span>Tags:<span>Modern ,Latest , Trend Shorts</span></span>
  </div>
</div>
      </div>
    
  )
}

export default ProductDisplay