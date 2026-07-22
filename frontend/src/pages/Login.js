import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {

  const navigate =
    useNavigate();

  const [formData, setFormData] =
    useState({

      email: "",

      password: ""

    });

  const [error, setError] =
    useState("");

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value

    });

  };

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        const res =
          await fetch(

            "https://api.washim.org/api/users/login",

            {

              method: "POST",

              headers: {

                "Content-Type":
                  "application/json"

              },

              body:
                JSON.stringify(
                  formData
                )

            }

          );

        const data =
          await res.json();

        if (data.success) {

          /* Save user */
          localStorage.setItem(
            "token",
            data.token
          );

          localStorage.setItem(
            "user",
            JSON.stringify(
              data.user
            )
          );

          alert(
            "Login successful"
          );

          navigate("/");

          window.location.reload();

        } else {

          setError(
            data.message
          );

        }

      } catch (err) {

        setError(
          "Server error"
        );

      }

    };

  return (

    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-5">

          <div className="card shadow p-4">

            <h2 className="text-center mb-4">
              User Login
            </h2>

            <form
              onSubmit={
                handleSubmit
              }
            >

              <input
                type="email"
                name="email"
                placeholder="Email"
                className="form-control mb-3"
                onChange={
                  handleChange
                }
                required
              />

              <input
                type="password"
                name="password"
                placeholder="Password"
                className="form-control mb-3"
                onChange={
                  handleChange
                }
                required
              />

              {error && (

                <p className="text-danger">
                  {error}
                </p>

              )}

              <button className="btn btn-success w-100">
                Login
              </button>

            </form>

            <p className="text-center mt-3">

              New User?

              <Link to="/signup">
                Signup
              </Link>

            </p>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Login;