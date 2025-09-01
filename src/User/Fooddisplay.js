import axios from '../Axios/Axios.js'
import React, { useContext, useEffect } from 'react'
import { Mycontext } from '../App'
import { useNavigate } from 'react-router-dom'
import { Snackbar, Alert } from "@mui/material";
import Button from '@mui/material/Button';
import { Badge } from "@mui/material";
import ShoppingCartIcon from '@mui/icons-material/ShoppingCartOutlined';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import '../App.css'
export const Fooddisplay = () => {
    const{
        fooddata,
        setFooddata,
        foodobject,
        setFoodobject,
        foodquantityobject,
        setFoodquantityobject,
        cartitems,
        setCartitems,
        open,
        setOpen,
        buttondisable,
        setButtondisable,
        foodpriceper,
        setFoodpriceper
    }=useContext(Mycontext)

    const addtocart=(data)=>{
        handleClick()
        setButtondisable(buttondisable+1)
        const updateobject={...foodobject,[data.foodname]:data.foodprice}
        const foodquantitydata={...foodquantityobject,[data.foodname]:1}
        const maildata=JSON.parse(localStorage.getItem("usermail"))
        //console.log(cartdata);
        localStorage.setItem(maildata,JSON.stringify(updateobject))
        localStorage.setItem(`${maildata}foodquantity`,JSON.stringify(foodquantitydata))
        setFoodobject(updateobject)
        setFoodquantityobject(foodquantitydata)
        
    }

    const handleClick = () => {
        setOpen(true); 
        setTimeout(() => setOpen(false), 250);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const logout=()=>{
        localStorage.removeItem("username")
        navigate('/')
    }

    const navigate=useNavigate()

    const addtocartdisable=(data)=>{
        const maildata=JSON.parse(localStorage.getItem("usermail"))|| {}
        //console.log(maildata);
        //console.log(JSON.parse(localStorage.getItem(maildata)));
        const foods=JSON.parse(localStorage.getItem(maildata))|| {}
        //console.log(foods);
        //console.log(data.foodname);
        if (data.foodname in foods)
        {
            return(<Button variant="contained" onClick={()=>{addtocart(data)}} startIcon={<AddShoppingCartIcon />} disabled>Add to Cart</Button>)
        }
        else
        {
            return(<Button variant="contained" onClick={()=>{addtocart(data)}} startIcon={<AddShoppingCartIcon />}>Add to Cart</Button>)
        }
    }

    useEffect(()=>{
        const token=localStorage.getItem("username")
        const fetchdata=async()=>{
            try 
            {
                const response=await axios.get("/fooddata",{headers: { Authorization: token }})
                //console.log(response.data.maildata);
                //console.log(response.data.foodmessage);
                //console.log(response.data.message);
                if (response.data.message === "jwt expired")
                {
                    localStorage.removeItem("username")
                    alert("Session Logout")
                    navigate('/') 
                    return  
                }
                else
                {
                    setFooddata(response.data.foodmessage)
                    localStorage.setItem("Cartdata",JSON.stringify(response.data.maildata)) 
                    const maildata=JSON.parse(localStorage.getItem("Cartdata"))
                    localStorage.setItem("usermail",JSON.stringify(maildata[0].email))
                    const mail=JSON.parse(localStorage.getItem("usermail"))
                    //console.log(mail);
                    const itemslength=(Object.keys(JSON.parse(localStorage.getItem(mail)))).length
                    //console.log(itemslength);
                    setCartitems(itemslength)
                    setFoodobject(JSON.parse(localStorage.getItem(mail)))
                    setFoodquantityobject(JSON.parse(localStorage.getItem(`${mail}foodquantity`)))
                }
                   
            } 
            catch (error) 
            {
                //console.log(error.response?.data?.message || error.message);
                console.log(error.message);
            }
        }
        if (!token)
        {
            alert("Please login");
            navigate('/');
        }
        else
        {
            fetchdata()
        }
        
        
    },[buttondisable])
  return (
    <div>
       <Button variant="contained" onClick={() => navigate('/cart')} startIcon={
            <Badge badgeContent={cartitems} color="error">
            <ShoppingCartIcon fontSize="small" />
            </Badge>} id='cart' className='fixed'>Cart
        </Button>
        <Button variant="contained" onClick={()=>{logout()}} id='logout'>Logout</Button>
        <h1 id='h1'>Food Display</h1>
        <div>
            {fooddata.map((data,index)=>{
                return(
                    <div id='data' key={index}>
                        <div id='fooddata'>
                            <img src={data.image} alt={data.foodname}/>
                            <h2 id='h2'>Food Name : {data.foodname}</h2>
                            <h3 id='h3'>Price : {data.foodprice}rs</h3>
                            {addtocartdisable(data)}
                        </div>
                    </div>
                )
            })}
        </div>
         <Snackbar
            open={open}
            autoHideDuration={250}
            onClose={handleClose}
            //message="Item added to cart!"
            anchorOrigin={{ vertical: "bottom", horizontal: "center" }}>
            <Alert onClose={handleClose} severity="success" sx={{ width: "100%" }}>Item added to cart!</Alert>
        </Snackbar>
    </div>
  )
}
