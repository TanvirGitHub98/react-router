import React, { use } from 'react';

const Users2 = ({usersDataPromise}) => {
    const useData=use(usersDataPromise)
    return (
        
        <div>
            <h1>Hello I am Users 2</h1>
            <p>Users 2 data length size is:{useData.length}</p>
        </div>
    );
};

export default Users2;