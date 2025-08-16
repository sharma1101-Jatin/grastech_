import React ,{useState} from 'react'
import password from '../Assets/password.png'
import person from '../Assets/person.png'

import './Signup.css'
export default function Form() {
  const[Name ,setName] = useState('')
  const[Password , setPassword] = useState('')
  const[User , setUser] = useState([])
  console.log(User)
  console.log(Name)
  function submitHandler(e){
    e.preventDefault()
    if(Name == '' || Email == '' || Password == '' ) return
    User.push({Name : Name , Email : Email  , Password : Password})
    alert("Form Submitted Successfully")
    setName('')
    setEmail('')
    setPassword('')
  }
  return(
    <div className='card'>
      <div className='header'>
        <div className='text'><center><u>LOGIN</u></center></div>
        <div className='underline'>
        </div>
        <div className='inputs'>
          <div className='input'>
            <img src = {person} alt = "" />
            <input type = "text" placeholder='Enter your Username  '/>
          </div>
          <div className='input'>
            <img src = {password} alt = "" />
            <input type = "password" placeholder='Enter your Password  '/>
          </div>
        </div>
        <div className='submit'>
          <button>Submit</button>
          
        </div>
      </div>
    </div>
  )
}
