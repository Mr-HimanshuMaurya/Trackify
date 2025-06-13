import React from 'react'
import{
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./pages/Auth/Login.jsx"
import SignUp from "./pages/Auth/Signup.jsx"
import Home from "./pages/Dashboard/Home.jsx"
import Income from "./pages/Dashboard/Income.jsx"
import Expense from "./pages/Dashboard/Expense.jsx"
<<<<<<< HEAD
import { UserProvider } from './context/userContext.jsx';
=======
import {UserProvider} from "./context/userContext.jsx";
>>>>>>> 54868b6aa1f4341c8d250dcb96b473ec20f07add
import {Toaster} from "react-hot-toast"


const  App = () => {
  return (
    <UserProvider>
    <div>
      <Router>
        <Routes>
          <Route path='/' element={<Root/>} />
          <Route path='/login' exact element={<Login/>}/>
          <Route path='/signUp' exact element={<SignUp/>}/>
          <Route path='/dashboard' exact element={<Home/>}/>
          <Route path='/income' exact element={<Income/>}/>
          <Route path='/expense' exact element={<Expense/>}/>

        </Routes>
      </Router>
    </div>
        <Toaster 
        toastOptions={{
          clasName:"",
          style:{
            fontSize:"13px"
          },
        }}
        />

    </UserProvider>
  );
};

export default App;

const Root =()=>{
  //Check if token exists in localStorage
  const isAuthenticated = !!localStorage.getItem("token");

  //Redirect to dashboard if authenticate, otherwise rediect to login
  return isAuthenticated ? (
    <Navigate to="/dashboard"/>
  ):(
    <Navigate to="/login"/>
  );
};
  
