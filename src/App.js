import './App.css';
import { Signup } from './User/Signup';
import { BrowserRouter as Router,Route, Routes } from 'react-router-dom';
import { createContext, useState } from 'react';
import { Login } from './User/Login';
import { Cart } from './User/Cart';
import { Fooddisplay } from './User/Fooddisplay';
import { Payment } from './User/Payment';
import { Forget_password } from './User/Forget_password';
export const Mycontext=createContext()
function App() {
  const[name,setName]=useState("")
  const[email,setEmail]=useState("")
  const[password,setPassword]=useState("")
  const[confirmpassword,setConfirmpassword]=useState("")
  const[loginemail,setLoginemail]=useState("")
  const[loginpassword,setLoginpassword]=useState("")
  const[fooddata,setFooddata]=useState([])
  const[cartmail,setCartmail]=useState("")
  const[carttotal,setCarttotal]=useState(0)
  const[qrcode,setQrcode]=useState("")
  const[foodobject,setFoodobject]=useState({})
  const[localfoodobject,setLocalfoodobject]=useState({})
  const[count,setCount]=useState(0)
  const[quantity,setQuantity]=useState()
  const[foodquantityobject,setFoodquantityobject]=useState({})
  const[totalemail,setTotalemail]=useState("")
  const[cartitems,setCartitems]=useState(0)
  const[open, setOpen]=useState(false);
  const[buttondisable, setButtondisable]=useState(0);
  const[loginopen, setLoginopen]=useState(false);
  const[signupopen, setSignupopen]=useState(false);
  const[updateopen, setUpdateopen]=useState(false);
  const[successsignup, setSuccesssignup]=useState("");
  const[successlogin, setSuccesslogin]=useState("");
  const[successupdate, setSuccessUpdate]=useState("");
  const[foodpriceper, setFoodpriceper]=useState({});
  const[updatepassword,setUpdatepassword]=useState("")
  const[updatemail,setUpdatemail]=useState("")
  const[updateseverity,setUpdateseverity]=useState("")
  const[loginseverity,setLoginseverity]=useState("")
  const[signupseverity,setSignupseverity]=useState("")
  const[cartseverity,setCartseverity]=useState("")
  return (
    <Router>
      <Mycontext.Provider value={{
        name,
        setName,
        email,
        setEmail,
        password,
        setPassword,
        confirmpassword,
        setConfirmpassword,
        loginemail,
        setLoginemail,
        loginpassword,
        setLoginpassword,
        cartmail,
        setCartmail,
        fooddata,
        setFooddata,
        carttotal,
        setCarttotal,
        qrcode,
        setQrcode,
        foodobject,
        setFoodobject,
        localfoodobject,
        setLocalfoodobject,
        count,
        setCount,
        quantity,
        setQuantity,
        foodquantityobject,
        setFoodquantityobject,
        totalemail,
        setTotalemail,
        cartitems,
        setCartitems,
        open,
        setOpen,
        buttondisable,
        setButtondisable,
        loginopen,
        setLoginopen,
        signupopen,
        setSignupopen,
        successsignup,
        setSuccesssignup,
        successlogin,
        setSuccesslogin,
        foodpriceper,
        setFoodpriceper,
        updatemail,
        setUpdatemail,
        updatepassword,
        setUpdatepassword,
        updateopen,
        setUpdateopen,
        successupdate,
        setSuccessUpdate,
        updateseverity,
        setUpdateseverity,
        loginseverity,
        setLoginseverity,
        signupseverity,
        setSignupseverity,
        cartseverity,
        setCartseverity
      }}>
      
      <Routes>
        <Route path='/signup' element={<Signup/>} />
        <Route path='/' element={<Login/>} />
        <Route path='/forgetpassword' element={<Forget_password/>} />
        <Route path='/display' element={<Fooddisplay/>} />
        <Route path='/cart' element={<Cart/>} />
        <Route path='/payment' element={<Payment/>} />
      </Routes>
      </Mycontext.Provider>
    </Router>
    
  );
}

export default App;
