
import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import Home from './components/Home.jsx'
import ProductList from './components/ProductList.jsx'
import ViewDetails from './components/ViewDetails.jsx'
import Login from './components/Login.jsx'
import Register from './components/Register.jsx'
import Cartdisplay from './components/cartdisplay.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Order from './components/Order.jsx'

import 'bootstrap/dist/css/bootstrap.min.css';
import CartContextProvider, { CartContext } from './Context/CartContext.jsx'
import Chatboat from './components/Chatboat.jsx'
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: "products",
        element: <ProductList />
      },
      {
        path: "viewdetails/:id",
        element: <ViewDetails/>
      },
      {
        path: "login",
        element: <Login/>
      },
      {
        path: "register",
        element: <Register/>
      },
      {
        path: "cartdisplay",
        element: <Cartdisplay/>
      },
      {
        path: "about",
        element: <About/>
      },
      {
        path: "contact",
        element: <Contact/>
      },
      {
        path: "order",
        element: <Order/>
      },
      {
        path: "chatbot",
        element: <Chatboat/>
      },
      {
        path: "chatboat",
        element: <Navigate to="/chatbot" replace />
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <CartContextProvider>
    <RouterProvider router={router} />
  </CartContextProvider>
)
