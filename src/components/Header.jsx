// import React from 'react'

const Header = ({count}) => {
  return (
    <>
    <nav className="header-container">
        <div className="logo-container">
            <img src="ShopEase Purple Shopping Bag Logo.png" alt="" />
        </div>
        <div className="button-container">
            <button>Home</button>
            <button>About</button>
            <button>Shop </button>
        </div>
        <div className="cart-container">
            <button><i className="fa-solid fa-cart-shopping"></i> Cart <span>  {count}</span></button>
        </div>
    </nav>
    </>
  )
}

export default Header
