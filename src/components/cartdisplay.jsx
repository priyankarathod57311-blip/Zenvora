import { useContext } from 'react'
import { CartContext } from '../Context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import PageHero from './PageHero';

function CartDisplay(){
  let{cart, setcart} = useContext(CartContext);
  let nav = useNavigate();
  console.log(cart);

  function removeproduct(product){
    let updatedCart = cart.filter((item) => item.id !== product.id);
    setcart(updatedCart); 
  }

  function calculateTotal(){
    let amt=cart.reduce((total, product)=>{
      return total+product.price
    },0)
    return amt.toFixed(2)
  }
  return (
    <main className="cart-page">
      <PageHero
        eyebrow="Your selection"
        title="The good finds."
        description="Review the pieces you have picked out."
      />
      <div className="cart-products">
         {
            cart.map((product)=>{
                return(
                    <article className="product-card" key={product.id}>
                        <h3>{product.title}</h3>
                        <p>{product.description}</p>
                        <h4>{product.category}</h4>
                        <h4>${product.price}</h4>
                        <h5>{product.brand}</h5>
                        
                        <img height={200} width={200} src={product.thumbnail}alt=""/>
                        <button><Link to={`/viewdetails/${product.id}`}>Read more</Link></button>
                        <button onClick={() => removeproduct(product)}>Remove from Cart</button>
                        
                    </article>
                )
            })
        }
        <div className="order-summary">
          <h3>Order summary</h3>
          <h3>Total Products: {cart.length}</h3>
          <h4>Total: {calculateTotal()}</h4>
          <button onClick={()=>{setcart([]); nav("/order")}}>Buy now</button>

        </div>
      </div>
    </main>
  )
}

export default CartDisplay