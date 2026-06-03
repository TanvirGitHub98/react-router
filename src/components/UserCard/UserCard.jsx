import React from 'react';
import './UserCard.css'
import { Link, useNavigate } from 'react-router';

const UserCard = ({user}) => {
    const navigate=useNavigate()
    const handleMoreDetails=(id)=>{
        navigate(`/users/${id}`)
        

    }
    return (
        
        <div className="usercard-main">
            <h2>Name: {user.name}</h2>
            <p>Email : {user.email}</p>
            <p>Website : {user.website}</p>
            <Link className='btn-show' to={`/users/${user.id}`}>Show Details</Link>
            <button onClick={()=>{handleMoreDetails(user.id)}}>More Details</button>
         
        </div>
    );
};

export default UserCard;