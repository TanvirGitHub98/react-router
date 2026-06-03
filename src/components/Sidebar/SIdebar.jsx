import React from 'react';
import { NavLink } from 'react-router';
import './Sidebar.css'

const Sidebar = (props) => {
    return (

        <div className='sidebar-main'>
            <aside>
                <p>Side Bar 1</p>
                <p>Side Bar 2</p>
                <p>Side Bar 3</p>
                <p>Side Bar 4</p>
                <p>Side Bar 5</p>
            </aside>
        </div>
    );
};

export default Sidebar;