import React from 'react'
import './Navbar.css'
import Pokedex from '../../assets/Pokedex.png'
import Pikachu from '../../assets/Pikachu.jpg'
import {Link} from 'react-router-dom'
const Navbar = () => {
  return (
    <div className = 'navbar'>
        <img src = {Pokedex} alt = "" className = 'logo'/>
        <Link to = '/Home'>Home</Link>
        <Link to = '/About'>About us</Link>
        <Link to = 'Register'>Register</Link>
        <Link to = 'Login'>Login</Link>
        <Link to = 'Pokedex'>Pokedex</Link>
        <img src = {Pikachu} alt = "" className = 'logo1'/>
    </div>
    
  )
}



export default Navbar
