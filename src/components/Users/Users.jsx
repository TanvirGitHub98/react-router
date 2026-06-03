import React from "react";
import { useLoaderData } from "react-router";
import UserCard from "../UserCard/UserCard";
import './Users.css'

const Users = (props) => {
  const users = useLoaderData();
  console.log(users);

  return (
    <div>
      <h1>Hello I am Users Page</h1>
      <div className="user-main" >
        {users.map((user) => (
          <UserCard key={user.id} user={user}></UserCard>
        ))}
      </div>
    </div>
  );
};

export default Users;
