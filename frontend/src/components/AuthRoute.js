import { Navigate } from "react-router-dom";

function AuthRoute({ children }) {

  const token =
    localStorage.getItem("token");

  /* If user not logged in,
     always go to login page first */

  if (!token) {

    return (
      <Navigate
        to="/login"
        replace
      />
    );

  }

  return children;

}

export default AuthRoute;