import data_product_men from "../../assets/data_product_men";
import { Link } from "react-router-dom";

function PopINmen(){
    return <div className="popular-container"  >
        <div className="fit-popular-item">
        <h1>POPULAR IN MEN</h1>
        <hr></hr>
        </div>
        <div className="popular-box" >
            {data_product_men.map((item,i)=>{
                return (
            <div className="card custom-card" style={{backgroundColor:"rgba(0,0,0,.2)"}}>
              <Link to="/mens">
                <img
                  src={item.image}
                  class="card-img-top"
                  alt={item.namename}
                />
              </Link>
              <div className="card-body">
                <h4>{item.name}</h4>
                <p className="card-text" style={{ textDecoration: "line-through", color: "gray" }}>{item.old_price}</p>
                <p className="card-text" >{item.new_price}</p>
              </div>
            </div>
          );
            })}
        </div>
    </div>
}
export default PopINmen;