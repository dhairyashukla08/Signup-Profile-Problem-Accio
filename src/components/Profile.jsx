import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Profile = () => {
    const navigate=useNavigate();
    const [user,setUser]=useState(null);

    useEffect(()=>{
        const storedUser=JSON.parse(localStorage.getItem("user"))
        if(!storedUser||!storedUser.accessToken)
        {
            navigate("/signup");
        }
        else{
            setUser(storedUser);

        }
    },[navigate]);

    const handleLogout=()=>{
        localStorage.removeItem("user");
        navigate("/signup");

    };

    if(!user)return null;
  return (
    <div className="container">
        <h1>Profile</h1>
        <div style={{fontSize: '32px', marginBottom: '20px'}}>
            <p>Full Name: {user.name}</p>
            <p>Email: {user.email}</p>
            <p>Password: {user.password}</p>
        </div>
        <button className='btn' onClick={handleLogout}>Logout</button>
    </div>
  )
}

export default Profile