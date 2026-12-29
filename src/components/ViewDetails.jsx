import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageHero from './PageHero';

function ViewDetails () {
    let [product, setproduct] = useState({});
    let{id}=useParams();

    async function fetchProduct(){
        let res=await fetch(`https://dummyjson.com/products/${id}`);
        let data=await res.json();
        setproduct(data);
    } 

    useEffect(()=>{
        fetchProduct();
    },[])

  return (
    <main className="details-page">
                    <PageHero
                      eyebrow="A closer look"
                      title="Details that matter."
                      description="Take a closer look at your selected find."
                    />
                    <div className="details-card" key={product.id}>
                        <h3>{product.title}</h3>
                        <p>{product.description}</p>
                        <h4>{product.category}</h4>
                        <h4>{product.price}</h4>
                        <h5>{product.brand}</h5>
                        <h3>{product.rating}</h3>
                        <h3>{product.stock}</h3>
                        <h3>{product.tags}</h3>
                        <h3>{product.warrantyInformation}</h3>
                        <h3>{product.returnPolicy}</h3>
                    
                        <img height={200} width={200} src={product.thumbnail}alt=""/>
                        <button><Link to="/products">back</Link></button>
                        


                    </div>
                    </main>
  )
}

export default ViewDetails