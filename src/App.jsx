import { useContext, useEffect, useState } from 'react'
import './App.css'
import Home from './Home'
import Login from './Login'
import { toast, ToastContainer } from 'react-toastify';
import EmployeeRecords from './EmployeeRecords';
import { BrowserRouter, Route, RouterProvider, Routes, useNavigate } from 'react-router-dom';
import { UserContext } from './context/UserContext';
import SignUp from './SignUp';

function App() {
  const userContext = useContext(UserContext);
  const [isFetchingCurrentUser, setIsFetchingCurrentUser] = useState(true); 
  const navigate = useNavigate();
  useEffect(() => {
    const getCurrentUser = async () => {
      const result = await fetch(`http://localhost:5024/auth/me`, {
        method: 'GET',
        credentials: 'include'
      });

      let Jsonresult = result.json();
      Jsonresult.then((response) => {
        if (response.status_code == 200) {
          userContext.setCurrentUser(response.data);
        } else {
         navigate("/login");

        }
        console.log(response)
      }).catch((error) => {
        console.log(error);
      }).finally(()=>{
        setIsFetchingCurrentUser(false);
      });
    }
    getCurrentUser();
  }, [])
  return (
    <>
      {/* <BrowserRouter> */}
        <Routes>
          {!isFetchingCurrentUser && (
          <Route path="/" element={<Home />} />
          )}
          <Route path="/login" element={<Login />} />
          <Route path="/signUp" element={<SignUp />} />
        </Routes>
      {/* </BrowserRouter> */}
    </>
  )
}

export default App
