import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './components/Root/Root.jsx';
import Header from './components/Header/Header.jsx';
import Mobiles from './components/Mobiles/Mobiles.jsx';
import Laptops from './components/Laptops/Laptops.jsx';
import Home from './components/Home/Home.jsx';
import About from './components/About/About.jsx';
import Users from './components/Users/Users.jsx';
import Users2 from './components/Users2/Users2.jsx';
import UserDetails from './components/UserDetais/UserDetails.jsx';



// amra component a data loader diyeo pathate pari aabar Suspense diyeo o pathaate pari
const usersDataPromise=fetch('https://jsonplaceholder.typicode.com/users').then(res=>res.json())

const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    children:[
      
        {index:true,Component:Home},
        {path:'mobiles',Component:Mobiles},
        {path:'laptops',Component:Laptops},
        {path:'about',Component:About},
        {
          path:'users',
          loader:()=>fetch('https://jsonplaceholder.typicode.com/users'),
          Component: Users
        },
        {
          path:'users2',
          element:<Suspense fallback={<span>Data is loading</span>}>
            <Users2 usersDataPromise={usersDataPromise}></Users2>
          </Suspense>
        },
        {
          path:'users/:userId',
          loader: ({params})=> fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`),
          Component:UserDetails
        }

      
    ]
  },
  {
    path:"*",
    element: <h1>404!!! Page Not Found</h1>
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} ></RouterProvider>
  </StrictMode>,
)
