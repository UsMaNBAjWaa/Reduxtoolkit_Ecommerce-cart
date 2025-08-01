import Header from './components/Header';
import React from 'react';
import Home from './components/Home';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Route, Routes } from 'react-router-dom';
import Carddetails from './components/Carddetails';
import toast, { Toaster } from 'react-hot-toast';
function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Carddetails />} />
      </Routes>
      <Toaster />
    </>
  )
}

export default App
