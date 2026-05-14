import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import DashBoard from "./page/Dashboard/DashBoard";
import Login from "./page/Auth/Login";
import SignUp from "./page/Auth/SignUp";
import NotFound from "./components/NotFound";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<NotFound />} />
        <Route path="/" element={<SignUp />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/dashboard" element={<DashBoard />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
