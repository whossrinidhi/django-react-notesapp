//if we wrap something in protectedroute then we need the authorization token before access
import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import api from "../api";
import { REFRESH_TOKEN, ACCESS_TOKEN } from "../constants";
import { useState, useEffect } from "react";
function ProtectedRoute({ children }) {
  //we need to check if we are autho before we allow someone to access this route
  //otherwise redirect them to login
  const [isAuthorized, setIsAuthorized] = useState();
  useEffect(() => {
    auth().catch(() => setIsAuthorized(false));
  }, []);
  const refreshToken = async () => {
    const refreshToken = localStorage.getItem(REFRESH_TOKEN);
    try {
      //send a request to backend with refresh token to get a new access token
      const res = await api.post("/api/token/refresh/", {
        refresh: refreshToken,
      });
      if (res.status === 200) {
        localStorage.setItem(ACCESS_TOKEN, res.data.access);
        setIsAuthorized(true);
      } else {
        setIsAuthorized(false);
      }
    } catch (error) {
      console.log(error);
      setIsAuthorized(false);
    }
  };
  const auth = async () => {
    //look at our access token,see if we have one,if yes check if it is expired or not, if exp then auto refresh token
    //if not autho then go to login
    const token = localStorage.getItem(ACCESS_TOKEN);
    if (!token) {
      setIsAuthorized(false);
      return;
    }
    const decoding = jwtDecode(token);
    const tokenExpiration = decoding.exp;
    const now = Date.now() / 1000; //to get date in secs

    if (tokenExpiration < now) {
      await refreshToken();
    } else {
      setIsAuthorized(true);
    }
  };
  if (isAuthorized == null) {
    return <div>Loading...</div>;
  }
  return isAuthorized ? children : <Navigate to="/login" />;
}
export default ProtectedRoute;
