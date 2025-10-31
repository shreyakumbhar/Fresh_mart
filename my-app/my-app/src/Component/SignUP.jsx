import React from 'react';
import "../CSS/signup.css"

const SignUP = () => {
  return (
    <>
         <div  className='p-2 signup'>
                  <h1>Sign Up</h1>
                <form action="">
             <div>
                <label htmlFor="">Name</label>
                <input type="text"  className='form-control'  placeholder=' ENter Your Name'/>
             </div>
              <div>
                <label htmlFor="">Email Address</label>
                <input type="email"  className='form-control' placeholder=' Enter Your Email  ' />
              </div>
               <div>
                <label htmlFor="">Password</label>
                <input type="password" name="" id="" className='form-control'placeholder='Enter Password' />
               </div>
               <p style={{fontSize:"14px"}}>By Signup, you agree to our <span style={{color:"#0A930A"}}>Terms of Service & Privacy Policy</span></p>
               

                  <button className='button'>
                    Signup
                  </button>
                </form>


         </div>
    </>
  )
}

export default SignUP
