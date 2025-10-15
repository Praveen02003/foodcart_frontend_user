import React, { useContext, useEffect } from 'react'
import { Mycontext } from '../App'
import { gettotalprice } from '../Functions/Gettotalprice'
import { getqrcode } from '../Functions/Getqrcode'
import '../Qr/Qr.css'
import { useNavigate } from 'react-router-dom'
import { restrictuser } from '../Functions/Restrictuser'
import { getcarttotalprice } from '../Functions/Getcarttotalprice'
import { getuserorders } from '../Functions/Getuserorders'
export const Qr = () => {
    const {
        qrcode,
        setQrcode
    } = useContext(Mycontext)

    const navigate = useNavigate()

    useEffect(() => {

        try {
            restrictuser(navigate)
            getqrcode(setQrcode)
            getuserorders()
        } catch (error) {
            console.log("Unable to get the Qr");
        }
    }, [])
    return (
        <div className="payment-container">
            
            <h1 className="payment-title">Scan QR to Pay</h1>

            <div className="payment-card">
                <img src={qrcode} alt="qrcode" className="payment-qr" />
                <p className="payment-price">
                    Total Price: <span>₹{getcarttotalprice()}</span>
                </p>
            </div>

            <p className="payment-note">Thank you for ordering with <span>Tastenow</span></p>
        </div>

    )
}
