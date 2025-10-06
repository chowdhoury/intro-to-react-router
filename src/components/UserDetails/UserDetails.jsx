import React from 'react';
import { useLoaderData } from 'react-router';

const UserDetails = () => {
    const user = useLoaderData()
    const {name,email,username,phone,website}=user
    // console.log(user);
    return (
        <div>
            <h1>{ name}</h1>
            <h1>Email: {email }</h1>
            <h1>Username: {username }</h1>
            <h1>Phone: {phone }</h1>
            <h1>Website: {website }</h1>
        </div>
    );
};

export default UserDetails;