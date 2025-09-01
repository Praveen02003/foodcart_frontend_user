import React, { useContext, useEffect } from 'react'
import { Mycontext } from '../App'
import { data, useNavigate } from 'react-router-dom'
import Button from '@mui/material/Button';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import '../App.css'
export const Payment = () => {
  const{
    cartmail,
    setCartmail,
    carttotal,
    setCarttotal,
    totalemail,
    setTotalemail
  }=useContext(Mycontext)

  const navigate=useNavigate()

  useEffect(()=>{
    const token=localStorage.getItem("username")
    if (!token)
    {
        alert("Please login");
        navigate('/');
    }
    else
    {
      const usermail=JSON.parse(localStorage.getItem("usermail"))
      setTotalemail(usermail)
      const foodprices = JSON.parse(localStorage.getItem(usermail) || "{}")
      const foodquantity = JSON.parse(localStorage.getItem(`${usermail}foodquantity`) || "{}")
      //console.log(foodprices);
      //console.log(foodquantity);
      
      const foodpricesper = {};
      Object.keys(foodprices).forEach((food) => {
        foodpricesper[food] = Number(foodprices[food] || 0) * Number(foodquantity[food] || 0);
      });

      localStorage.setItem(`${usermail}foodprices`, JSON.stringify(foodpricesper));
      
      const total = Object.keys(foodprices).reduce((sum, food) => {
        return Number(sum) + Number(foodprices[food] || 0) * Number(foodquantity[food] || 0);
      }, 0);
      setCarttotal(total)
      localStorage.setItem(`${usermail}total`, total);
    }
    
  },[carttotal])
  return (
    <div>
      <Button variant="contained" onClick={()=>{navigate('/cart')}}>Cart</Button>
      <h1 id='h1'>Payment</h1>
      
       <TableContainer component={Paper}>
          <Table sx={{ minWidth: 600}} aria-label="simple table">
              <TableHead>
                  <TableRow>
                      <TableCell align="center"><h2 id='h2'>S.no</h2></TableCell>
                      <TableCell align="center"><h2 id='h2'>Food Name</h2></TableCell>
                      <TableCell align="center"><h2 id='h2'>Food Price("per item")</h2></TableCell>
                      <TableCell align="center"><h2 id='h2'>Quantity</h2></TableCell>
                      <TableCell align="center"><h2 id='h2'>Price</h2></TableCell>
                  </TableRow>
              </TableHead>
              <TableBody>
                  {Object.keys(JSON.parse(localStorage.getItem(totalemail)) || {}).map((datas, index) => {
                    const quantity = JSON.parse(localStorage.getItem(`${totalemail}foodquantity`)) || {};
                    const price = JSON.parse(localStorage.getItem(totalemail)) || {};
                    const foodpricesper = JSON.parse(localStorage.getItem(`${totalemail}foodprices`)) || {};
                    return (
                      <TableRow key={index} >
                          <TableCell align="center"><h3 id='h3'>{index+1}</h3></TableCell>
                          <TableCell align="center"><h3 id='h3'>{datas}</h3></TableCell>
                          <TableCell align="center"><h3 id='h3'>{price[datas]}rs</h3></TableCell>
                          <TableCell align="center"><h3 id='h3'>{quantity[datas]}</h3></TableCell>
                          <TableCell align="center"><h3 id='h3'>{foodpricesper[datas]}rs</h3></TableCell>
                      </TableRow>
                    );
                  })}
              </TableBody>
          </Table>
      </TableContainer>
      <h2 id='heading'>Total-Price : {localStorage.getItem(`${totalemail}total`)}rs</h2>
      <div id='payment'>
        <h2 id='h2'>Scan QR To Pay</h2>
        <img src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${localStorage.getItem(`${totalemail}total`)}`} alt="qrimage" />
      </div>
    </div>
  )
}
