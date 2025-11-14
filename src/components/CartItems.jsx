// // import remove_icon from "../../assets/remove.webp"
import { ShopContext } from '../store/ShopContext'
import React, { useContext } from 'react'
import { RxCross1 } from "react-icons/rx";
const CartItems = () => {
    const { getTotalCartAmount,all_products, cartItems, removeFromCart } = useContext(ShopContext);
    const isCartEmpty = Object.values(cartItems).every(qty => qty === 0);
    return (
        <div className='cartItems'>
           
          <div className="cartitems-format-main" style={{paddingTop: '50px' ,marginLeft:"10px"}}>
                <p>Products</p>
                <p>Title</p>
                <p>Price</p>
                <p>Quantity</p>
                <p>Total</p>
                <p>Remove</p>
            </div>
            <hr /> 
            
            
            {all_products.map((e) => {
                if (cartItems[e.id] > 0) {
                  
                    return <div>
                        <div className='cartItems-format cartitems-format-main' style={{marginLeft:"10px"}}>
                          
                             <img src={e.image} alt="" height="100px" /> 
                            <p>{e.name}</p>
                            <p>{e.new_price}</p>
                            <button className='cartitems-quantity'>
                                {cartItems[e.id]}
                            </button>
                            <p>{e.new_price*cartItems[e.id]}</p>
                            {/* <img src={remove_icon} alt="" onClick={()=> removeFromCart(e.id)} height="20px"/> */}
                            <RxCross1 onClick={()=> removeFromCart(e.id)} />
                        </div>
                        <hr/>
                    </div>
                }
                return null;
            })}
          
            
      

              <div class="d-flex justify-content-center align-items-center vh-100">
    <div class="col-md-5 col-lg-4 order-md-last" >
   <h4 class="d-flex justify-content-between align-items-center mb-3">
    <span class="text-primary">Cart Totals</span>
    
  </h4>

  <ul class="list-group mb-3">
    <li class="list-group-item d-flex justify-content-between lh-sm">
       <div >
         <h6 class="my-0">Subtotal</h6>
       </div>
       <span class="text-body-secondary">{getTotalCartAmount()}</span>
     </li>

     <li class="list-group-item d-flex justify-content-between lh-sm">
       <div>
         <h6 class="my-0">Shipping Fee</h6>
        
       </div>
      <span class="text-body-secondary">Free</span>
    </li>

     <li class="list-group-item d-flex justify-content-between lh-sm">
       <div>
        <h6 class="my-0">Total</h6>
        
       </div>
      <span class="text-body-secondary">{getTotalCartAmount()}</span>
     </li>

    <li class="list-group-item d-flex justify-content-between bg-body-tertiary">
      <div class="text-success">
        <h6 class="my-0">Promo code</h6>
        
       </div>
      <span class="text-success">-Not applicable</span>
     </li>

    <li class="list-group-item d-flex justify-content-between">
       <span >Total </span>
       <strong>{getTotalCartAmount()}</strong>
    </li>
  </ul>
   <button class="w-100 btn btn-primary btn-lg" type="submit">Continue to checkout</button>
 
    <div style={{marginTop:"10px"}}>
    <p>If you have a promo code, Enter it here</p>
     <div class="input-group" >
      <input type="text" class="form-control" placeholder="Promo code"/>
      <button type="submit" class="btn btn-secondary">Redeem</button>
    </div>
    </div>
 
 </div>
</div>
        </div>
    )
 

}

 export default CartItems