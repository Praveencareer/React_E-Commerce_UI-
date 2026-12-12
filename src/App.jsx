// import React from 'react'
import { useState } from "react"
import "./App.css"
import Banner from "./components/Banner"
import Header from "./components/Header"
import ProductCard from "./components/ProductCard"
import products from "./data/productsData"


const App = () => {

  const [count, setCount] = useState(0);
  
  return (
    <div>
      <Header count={count}/>
      <Banner/>
      <div className="card-container">
        {
          products.map((product)=>{
            return <ProductCard key={product.id} product={product} setCount={setCount} count={count} />
          })
        }
      </div>
    </div>
  )
}

export default App
