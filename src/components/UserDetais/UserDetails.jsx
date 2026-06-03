import React from 'react';
import { useLoaderData, useNavigate } from 'react-router';
import './UserDetails.css'

const UserDetails = (props) => {
    const userData=useLoaderData();
    const navigate=useNavigate()
    console.log(userData)
    return (
        
        <div className='userdetails-main'>
            <h1>Name: {userData.name}</h1>
            <p>Email : {userData.email}</p>
            <p>User Nmae : {userData.username}</p>
            <p>Phone Number :{userData.phone}</p>
            <button onClick={()=>navigate(-1)}>Back</button>
        </div>
    );
};

export default UserDetails;