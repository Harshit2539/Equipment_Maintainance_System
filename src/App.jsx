import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import { useState } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import CreateUser from "./pages/CreateUser";
import ChangeUser from "./pages/ChangeUser";
import ForgotPassword from "./pages/ForgotPassword";
import Notification from "./pages/Notification";
import Task from "./pages/Task";
import History from "./pages/History";
import Safety from "./pages/Safety";

import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/" element={<MainLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="Users" element={<Users />} />
          <Route path="create-user" element={<CreateUser />} />
          <Route path="change-user" element={<ChangeUser />} />
          <Route path="Notification" element={<Notification />} />
          <Route path="Task" element={<Task />} />
          <Route path="History" element={<History />} />
          <Route path="Safety" element={<Safety />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
