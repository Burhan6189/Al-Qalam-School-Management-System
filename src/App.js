import React,{useContext} from 'react';
import { BrowserRouter, Route, Routes, } from 'react-router-dom';
import "bootstrap/dist/css/bootstrap.min.css";
import axios from 'axios';
import { AuthContextProvider } from './context/AuthContext';
import Router from './Router';
axios.defaults.withCredentials=true;

function App() {
 
  return (
   <AuthContextProvider>
      <Router />
   </AuthContextProvider>
  );
}

export default App;
