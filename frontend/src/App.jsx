import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import Home from "./pages/Home";
import ProtectedRoute from "./components/ProtectedRoute";

const Logout = () => {
  localStorage.clear();
  return <Navigate to="/login" />;
};
const registerAndLogout = () => {
  localStorage.clear(); //when we are registering, first clear out all the previous tokens so that we don't potentially send out the old tokens
  return <Register />;
};
function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              //you cannot access the home component unless you have access to a valid token
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="*" //if you go to any other route than the ones handled before, display 404 page
            element={<NotFound />}
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
