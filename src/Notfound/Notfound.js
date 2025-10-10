import React from 'react'
import '../Notfound/Notfound.css'
import { useNavigate } from 'react-router-dom';
export const Notfound = () => {
    const navigate = useNavigate();
    return (
        <div class="notfound-wrapper">
            <h1>404</h1>
            <h2>Page Not Found</h2>
            <p>The page you're looking for doesn't exist or was moved.</p>
            <button onClick={() => navigate("/")}>Go Back Home</button>
        </div>


    )
}
