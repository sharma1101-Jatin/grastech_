import React ,{useState} from 'react'
import './Signup.css'
import password from '../Assets/password.png'
import person from '../Assets/person.png'
import email from '../Assets/email.png'
export default function Formssb() {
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
   return (
    <>
    <div className='card'>
      <form onSubmit = {submitHandler}>
      <div className='header'></div>
      <div className='text'><center><u>REGISTER</u></center></div>
      <img src = {person} alt = "" />
      <input className = 'input' type = 'text' 
      placeholder = "Enter your Username"
      value = {Name}
      onChange={(e) => setName(e.target.value)}></input><br></br>

      <img src = {email} alt = ""/>
      <input className = 'input'type = 'email'
      placeholder = "Enter your Email"
      value = {Email}
      onChange={(e) => setEmail(e.target.value)}></input><br></br>

       <img src = {password} alt = "" />
      <input className = 'input' type = 'password' 
      placeholder = "Enter your Password"
      value = {Password}
      onChange={(e) => setPassword(e.target.value)}></input><br></br>
     

      <button className = 'submit' type = "Submit">Submit</button>
      
      </form>
      </div>
      
     
      </>
  )
}
