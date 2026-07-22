import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Signup() {

  const navigate =
    useNavigate();

  const [formData, setFormData] =
    useState({

      name: "",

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

      console.log(
        "Signup submitted",
        formData
      );

      e.preventDefault();

      try {

        const res =
          await fetch(

            "https://api.washim.org/api/users/signup",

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

          alert(
            "Signup successful"
          );

          navigate(
            "/login"
          );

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
              User Signup
            </h2>

            <form
              onSubmit={
                handleSubmit
              }
            >

              <input
                type="text"
                name="name"
                placeholder="Full Name"
                className="form-control mb-3"
                onChange={
                  handleChange
                }
                required
              />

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

              <button className="btn btn-primary w-100">
                Signup
              </button>

            </form>

            <p className="text-center mt-3">

              Already have account?

              <Link to="/login">
                Login
              </Link>

            </p>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Signup;