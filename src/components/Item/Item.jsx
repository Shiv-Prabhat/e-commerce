import { Link } from 'react-router-dom'
function Item({name,image,new_price,old_price,id}){
    return <div className="card custom-card h-100" >
  <Link to={`/product/${id}`}><img src={image}class="card-img-top img-fluid" alt={name}/></Link>
  <div className="card-body" style={{backgroundColor:"rgba(109, 101, 101, 0.2)"}}>
    <h4 className="card-title">{name}</h4>
    <p className="text-muted text-decoration-line-through">{old_price}</p>
     <p className="fw-bold" >{new_price}</p>
  </div>
</div>
}
export default Item;