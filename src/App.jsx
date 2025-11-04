
import './App.css'
 
function App() {
  

  return (
    <>
    <div className='container'>
     <div  className='background'>
 <img src="src\assets\task311.jpg" className='imag1' alt="" />


     </div>
     <div className='right'>
          <form >
            <h2>Welcome Back</h2>
            <p className='p1'>Sign in to your account</p>
            <label>
      Email <br />
        <input name="email" id='input' type='email'required placeholder='domat@gmail.com' />
      </label>
      <br />
      <label>
        Password: <br />
        <input name="password" id='input1' type="password" placeholder='Enter your password' required />
      </label> 
      <br />
      <div className='pp'> 
        <label > <input name="remember"  type="checkbox"  />Remember me
        </label> 
         <p><a href="">Forget Password</a></p> 
         </div>
      
    
      <br />
      <button type='submit'>Sign In</button>
       <div><hr />or <hr /></div>
        <button type='submit'>Sign in with Google</button>
        <p>Don't have an account?  <span><a>Sign up</a></span></p>
          </form>
     </div>
     </div>
    </>
  )
}

export default App
