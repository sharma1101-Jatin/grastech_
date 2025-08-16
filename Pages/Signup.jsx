import React ,{useState} from 'react'
import password from '../Assets/password.png'
import person from '../Assets/person.png'
import email from '../Assets/email.png'
import './Signup.css'
export default function Form() {
  const[Name ,setName] = useState('')
  const[Email , setEmail] = useState('')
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
    <div className='containers'>
      <div className='header'>
        <div className='text'>Regsiter</div>
        <div className='underline'>
        </div>
        <div className='inputs'>
          <div className='input'>
            <img src = {person} alt = "" />
            <input type = "text"/>
          </div>
          <div className='input'>
            <img src = {email} alt = "" />
            <input type = "email"/>
          </div>
          <div className='input'>
            <img src = {password} alt = "" />
            <input type = "password"/>
          </div>
        </div>
        <div className='forgot-password'>Lost Password? <span>Click here!</span></div>
        <div className='submit-container'>
          <div className='submit'>Register</div>
          <div className='submit'>Login</div>
        </div>
      </div>
    </div>
  )
}
