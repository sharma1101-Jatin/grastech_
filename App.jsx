import React from 'react' ;
import Navbar from './Components/Navbar/Navbar'

import {Route , Routes} from 'react-router-dom'
import About from './Pages/About';
import Home from './Pages/Home';
import Register from './Pages/Register';
import Login from './Pages/Login';
import Pokedex from './Pokedex';
const App = () => {
  return (
    <div className = 'container'>
      <Navbar />
      
      <Routes>
        <Route path = '/About' element = {<About/>}></Route>
        <Route path = '/Home' element = {<Home/>}></Route>
        <Route path = '/Register' element = {<Register/>}></Route>
        <Route path = '/Login' element = {<Login/>}></Route>
        <Route path = '/Pokedex' element = {<Pokedex/>}/>

      </Routes>
    </div>
  )
}

export default App
