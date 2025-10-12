// import './App.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { createContext, useState } from 'react';
import { Login } from './Login/Login';
import { Signup } from './Signup/Signup';
import { Notfound } from './Notfound/Notfound';
import { Header } from './Header/Header';
import { Footer } from './Footer/Footer';
import { Contact } from './Contact/Contact';
import { About } from './About/About';
import { Cart } from './Cart/Cart';
import { Home } from './Home/Home';
import { Soups } from './Categories/Soups';
import { Starters } from './Categories/Starters';
import { Snacks } from './Categories/Snacks';
import { Salads } from './Categories/Salads';
import { Rolls } from './Categories/Rolls';
import { Populars } from './Categories/Populars';
import { Breakfasts } from './Categories/Breakfasts';
import { Beverages } from './Categories/Beverages';
import { Desserts } from './Categories/Desserts';
import { Sandwiches } from './Categories/Sandwiches';
import { Burgers } from './Categories/Burgers';
import { Pizzas } from './Categories/Pizzas';
import { Menu } from './Menu/Menu';
import { Offer } from './Offer/Offer';
import { Forgetpassword } from './Forgetpassword/Forgetpassword';
import { Checkout } from './Checkout/Checkout';
import { Qr } from './Qr/Qr';
export const Mycontext = createContext()
function App() {
  const [signupname, setSignupname] = useState("")
  const [signupmail, setSignupmail] = useState("")
  const [signuppassword, setSignuppassword] = useState("")
  const [signupconfirmpassword, setSignupconfirmpassword] = useState("")


  const [loginmail, setLoginmail] = useState("")
  const [loginpassword, setLoginpassword] = useState("")

  const [pizzalist, setPizzalist] = useState([])
  const [burgerlist, setBurgerlist] = useState([])
  const [sandwichlist, setSandwichlist] = useState([])
  const [dessertlist, setDessertlist] = useState([])
  const [beverageslist, setBeverageslist] = useState([])
  const [breakfastlist, setBreakfastlist] = useState([])
  const [popularslist, setPopularslist] = useState([])
  const [rollslist, setRollslist] = useState([])
  const [saladslist, setSaladslist] = useState([])
  const [snackslist, setSnackslist] = useState([])
  const [soupslist, setSoupslist] = useState([])
  const [starterslist, setStarterslist] = useState([])

  const [offerslist, setOfferslist] = useState([])

  const [addtocart, setAddtocart] = useState({})
  const [cartquantity, setCartquantity] = useState({})

  const [cartdata, setCartdata] = useState([])
  const [count, setCount] = useState(0)

  const [qrcode, setQrcode] = useState("")

  const [avatar, setAvatar] = useState(false);

  const [open, setOpen] = useState(false);
  const [severity, setSeverity] = useState("");
  const [message, setMessage] = useState("");

  const [updatemail, setUpdatemail] = useState("")
  const [updatepassword, setUpdatepassword] = useState("")

  return (
    <Router>
      <Mycontext.Provider value={{
        signupname,
        setSignupname,
        signupmail,
        setSignupmail,
        signuppassword,
        setSignuppassword,
        signupconfirmpassword,
        setSignupconfirmpassword,
        loginmail,
        setLoginmail,
        loginpassword,
        setLoginpassword,
        pizzalist,
        setPizzalist,
        burgerlist,
        setBurgerlist,
        sandwichlist,
        setSandwichlist,
        dessertlist,
        setDessertlist,
        beverageslist,
        setBeverageslist,
        breakfastlist,
        setBreakfastlist,
        popularslist,
        setPopularslist,
        rollslist,
        setRollslist,
        saladslist,
        setSaladslist,
        snackslist,
        setSnackslist,
        soupslist,
        setSoupslist,
        starterslist,
        setStarterslist,
        offerslist,
        setOfferslist,
        addtocart,
        setAddtocart,
        cartquantity,
        setCartquantity,
        cartdata,
        setCartdata,
        count,
        setCount,
        qrcode,
        setQrcode,
        avatar,
        setAvatar,
        open,
        setOpen,
        severity,
        setSeverity,
        message,
        setMessage,
        updatemail,
        setUpdatemail,
        updatepassword,
        setUpdatepassword

      }}>
        <Header />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<Login />} />
          <Route path='/signup' element={<Signup />} />
          <Route path='/about' element={<About />} />
          <Route path='/contacts' element={<Contact />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='*' element={<Notfound />} />
          <Route path='/Pizzas' element={<Pizzas />} />
          <Route path='/Burgers' element={<Burgers />} />
          <Route path='/Sandwiches' element={<Sandwiches />} />
          <Route path='/Desserts' element={<Desserts />} />
          <Route path='/Beverages' element={<Beverages />} />
          <Route path='/Breakfasts' element={<Breakfasts />} />
          <Route path='/Populars' element={<Populars />} />
          <Route path='/Rolls' element={<Rolls />} />
          <Route path='/Salads' element={<Salads />} />
          <Route path='/Snacks' element={<Snacks />} />
          <Route path='/Soups' element={<Soups />} />
          <Route path='/Starters' element={<Starters />} />
          <Route path='/menu' element={<Menu />} />
          <Route path='/offers' element={<Offer />} />
          <Route path='/forgetpassword' element={<Forgetpassword />} />
          <Route path='/checkout' element={<Checkout />} />
          <Route path='/payment' element={<Qr />} />
        </Routes>
        <Footer />
      </Mycontext.Provider>
    </Router>

  );
}

export default App;
