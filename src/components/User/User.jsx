import React from 'react';
import { Link } from 'react-router';

const User = ({ user }) => {
    const {id,name,email,phone} = user;
    return <div className='mb-5 border-2 p-5 rounded-2xl bg-green-700'>
        <h2 className='text-4xl'>{ name}</h2>
        <h2 className='text-2xl'>Email:{ email}</h2>
        <p>Phone:{phone}</p>
        <Link to={`/users/${id}`}>Show Details</Link>
  </div>;
};

export default User;