import { useState } from 'react'
import './App.css'
import Navbar from './Components/Navbar'
import { Route, Routes } from 'react-router'
import Home from './Components/Home'
import About from './Components/About'
import Product from './Components/Product'
import Contact from './Components/Contact'
import Footer from './Components/Footer'
import SingleProduct from './Components/SingleProduct'
import Cart from './Components/Cart'
import Login from './Components/login'


function App() {


  return (
    <div >
      <Navbar/>
      <Routes>
        <Route index element={<Home />} />
        <Route path="/Home" element={<Home/>} />
        <Route path="/About" element={<About/>} />
        <Route path="/Contact" element={<Contact/>} />
        <Route path="/Product" element={<Product/>} />
        <Route path="/Product/:id" element={<SingleProduct/>} />
        <Route path="/Cart" element={<Cart />} />
        <Route path="/Login" element={<Login />} />
      </Routes>
      <Footer/>
    </div>
  ) 
}

export default App
