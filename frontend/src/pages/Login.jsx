import React from "react";
import '../styles/login.css';
import axios from "axios";
import GoogleLoginButton from "../components/GoogleLoginButton";

const Login = () =>{

    const handleSubmit = (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        // console.log(email, password);

        axios.post('http://localhost:5000/api/auth/login', {email, password})
            .then(response => {
                console.log(response.data);
                alert("login successful");

                localStorage.setItem("token", response.data.token);

                const UserData = response.data.token.split('.')[1];

                const decodedData = JSON.parse(atob(UserData));
                localStorage.setItem("userData", JSON.stringify(decodedData));
                if(decodedData.isAdmin){
                    localStorage.setItem("isAdmin", "true");
                    window.location.href = "/admin"; // Redirect the home page after successful login
                } else{
                    localStorage.removeItem("isAdmin");
                    window.location.href = "/";  //redirect to homepage after successful login
                }

                  
            })
            .catch(error => {
                console.error("there wan an error logging in!", error);
                alert("Login failed. Please check your credentials and try again.");
            });
    }

    return(
        <div className="login-form">
            <h2>Login</h2>
            <form className="login-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label> Email:</label>
                    <input type="email" name="email" placeholder="Enter your email" required id="email" />
                </div>
                <div className="form-group">
                    <label> Password:</label>
                    <input type="password" name="password" placeholder="Enter your password" required id="password" />
                </div>
                <button type="submit">Login</button>
            </form>
            <GoogleLoginButton />
        </div>
    );
};

export default Login;