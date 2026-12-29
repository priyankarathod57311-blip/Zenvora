import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import { CartContext } from '../Context/CartContext';
import PageHero from './PageHero';


function ProductList() {

    let [products, setproducts ]=useState([])
    let[url, seturl]= useState("https://dummyjson.com/products")

    async function fetchproducts(){

        let response = await fetch(url);
        let data = await response.json();
        setproducts(data.products)
    }

    useEffect(()=>{
        fetchproducts();
    },[url])

    let{cart, setcart} = useContext(CartContext);

    function addtocart(product){
        let user=localStorage.getItem("user");
        if(user==null){
            alert("Please login to add products to cart");
            nav("/login")
        
        }
        else{
        setcart([...cart, product]);
        }
    }


  return (
    <main className="shop-page">
      <PageHero
        eyebrow="The Zenvora edit"
        title="Find your next favorite."
        description="A thoughtful mix of everyday finds, with a little golden touch."
      />
      <div className="category-bar">
        <button onClick={()=>{seturl("https://dummyjson.com/products")}}>All</button>
        <button onClick={()=>{seturl("https://dummyjson.com/products/category/beauty")}}>Beauty</button>
        <button onClick={()=>{seturl("https://dummyjson.com/products/category/furniture")}}>Furniture</button>
        <button onClick={()=>{seturl("https://dummyjson.com/products/category/fragrances")}}>Fragrance</button>
        <button onClick={()=>{seturl("https://dummyjson.com/products/category/groceries")}}>Groceries</button>
      </div>

      <div className="product-grid">
        {
            products.map((product)=>{
                return(
                    <article className="product-card" key={product.id}>
                        <h3>{product.title}</h3>
                        <p>{product.description}</p>
                        <h4>{product.category}</h4>
                        <h4>${product.price}</h4>
                        <h5>{product.brand}</h5>
                        
                        <img height={200} width={200} src={product.thumbnail}alt=""/>
                        <button><Link to={`/viewdetails/${product.id}`}>Read more</Link></button>
                        <button onClick={()=>(addtocart(product))}>Add to Cart</button>
                        
                    </article>
                )
            })
        }
      </div>
    </main>
  )
}

export default ProductList