import React from 'react';
import Header from '../Header/Header';
import { Outlet } from 'react-router';
import Sidebar from '../Sidebar/SIdebar';
import './Root.css'
import Footer from '../Footer/Footer';

const Root = (props) => {
    return (
        
        <div>
            <Header></Header>
            <div className='root-main'>
                <Sidebar></Sidebar>
                <Outlet></Outlet>
            </div>
            <Footer></Footer>
            
        </div>
    );
};

export default Root;