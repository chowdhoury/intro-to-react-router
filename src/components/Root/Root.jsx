import React from 'react';
import Header from '../Header/Header';
import { Outlet } from 'react-router';
import Footer from '../Footer/Footer';
import SideNav from '../SideNav/SideNav';

const Root = () => {
    return (
        <div>
            <Header></Header>
            <div className='flex gap-10 my-10'>
            <SideNav></SideNav>
            <Outlet></Outlet>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Root;