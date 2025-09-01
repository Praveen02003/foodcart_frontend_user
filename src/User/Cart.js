import React, { useContext, useEffect } from 'react'
import { Mycontext } from '../App'
import { useNavigate } from 'react-router-dom'
import Button from '@mui/material/Button';
import DeleteIcon from '@mui/icons-material/Delete';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';
import TextField from '@mui/material/TextField';
import '../App.css'
export const Cart = () => {
    const{
        count,
        setCount,
        cartmail,
        setCartmail,
        quantity,
        setQuantity
    }=useContext(Mycontext)

    const navigate=useNavigate()

    const removefromcart=(foodname)=>{
        const removeobjectdata=JSON.parse(localStorage.getItem(cartmail))
        const removequantitydata=JSON.parse(localStorage.getItem(`${cartmail}foodquantity`))
        //console.log(removeobjectdata);
        delete removeobjectdata[foodname]
        delete removequantitydata[foodname]
        //console.log(removeobjectdata);
        localStorage.setItem(cartmail,JSON.stringify(removeobjectdata))
        localStorage.setItem(`${cartmail}foodquantity`,JSON.stringify(removequantitydata))
        setCount(count+1)
        
    }


    const update=(food,action,inputvalue)=>{
        const updatefoodquantity=JSON.parse(localStorage.getItem(`${cartmail}foodquantity`))
        if (action === "increament")
        {
            updatefoodquantity[food]=(updatefoodquantity[food])+1
        }
        else if (action === "decrement")
        {
            updatefoodquantity[food]=Math.max((updatefoodquantity[food]) - 1, 1);
        }
        else if (action === "set")
        {
            updatefoodquantity[food]=Number(inputvalue)
        }   
        localStorage.setItem(`${cartmail}foodquantity`, JSON.stringify(updatefoodquantity));
        setQuantity({...updatefoodquantity})
    }

    useEffect(()=>{
        const token=localStorage.getItem("username")
        if (!token)
        {
            alert("Please login");
            navigate('/');
        }
        else
        {
            try
            {
                const maildata=JSON.parse(localStorage.getItem("usermail"))
                setCartmail(maildata)
                const storedQuantities = JSON.parse(localStorage.getItem(`${maildata}foodquantity`));
                setQuantity(storedQuantities);
            } 
            catch (error)
            {
                console.log("unable to fetch");
            }
        }
        
    },[count])

  return (
    <div>
        <Button variant="contained" onClick={()=>{navigate('/display')}}>Go To Display</Button>
        <h1 id='h1'>Cart</h1>
         <div id='table'>
            <TableContainer component={Paper}>
                <Table sx={{ minWidth: 600}} aria-label="simple table">
                    <TableHead>
                        <TableRow>
                            <TableCell align="center" id='h2'>S.no</TableCell>
                            <TableCell align="center" id='h2'>Food Name</TableCell>
                            <TableCell align="center" id='h2'>Food Price</TableCell>
                            <TableCell align="center" id='h2'>Quantity</TableCell>
                            <TableCell align="center" id='h2'>Option</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                    {cartmail ? (
                        Object.keys(JSON.parse(localStorage.getItem(cartmail) || "{}")).length === 0 ? (
                        <TableRow>
                            <TableCell align="center" colSpan={5}>
                            No Items
                            </TableCell>
                        </TableRow>
                        ) : (
                        Object.entries(JSON.parse(localStorage.getItem(cartmail) || "{}")).map(([food, price], index) => (
                            <TableRow key={index}>
                            <TableCell align="center" id="h3">{index + 1}</TableCell>
                            <TableCell align="center" id="h3">{food}</TableCell>
                            <TableCell align="center" id="h3">{price}rs</TableCell>
                            <TableCell align="center">
                                <button onClick={() => update(food, "increament")}><AddCircleOutlineIcon /></button>
                                <input
                                type="number"
                                value={quantity && quantity[food] ? quantity[food] : 1}
                                onChange={(e) => update(food, "set", e.target.value)}
                                id="input"
                                />
                                <button onClick={() => update(food, "decrement")}><RemoveCircleOutlineIcon /></button>
                            </TableCell>
                            <TableCell align="center">
                                <Button
                                variant="outlined"
                                startIcon={<DeleteIcon />}
                                onClick={() => removefromcart(food)}
                                >
                                Remove
                                </Button>
                            </TableCell>
                            </TableRow>
                        ))
                        )
                    ) : (
                        <TableRow>
                        <TableCell align="center" colSpan={5}>
                            No Items
                        </TableCell>
                        </TableRow>
                    )}
                    </TableBody>

                </Table>
            </TableContainer>
         </div>
        <Button variant="contained" onClick={()=>{navigate('/payment')}} id='checkout'>Checkout</Button>
    </div>
  )
}
