import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ToastContainer } from 'react-toastify';
import { UserContextProvider } from './context/UserContext.jsx';
import { BrowserRouter, RouterProvider } from 'react-router-dom';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <UserContextProvider>
    <App />
    <ToastContainer/>
  </UserContextProvider>
  </BrowserRouter>
)
