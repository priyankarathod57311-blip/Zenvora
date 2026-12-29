import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

import React from 'react'
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import PageHero from './PageHero';


function Login() {
    let {handleSubmit, register, reset} = useForm();
    let nav=useNavigate();
    function displaydata(u){
        console.log(u);
        reset();
       let user=JSON.parse(localStorage.getItem("user"));
       if(u.email===user.email && u.password===user.password){
        localStorage.setItem("islogin","true");
        nav("/");

       }else{
        alert("Invalid credentials");
       }

    }

  return (
    <main className="auth-page">
      <PageHero
        eyebrow="Welcome to Zenvora"
        title="Your next great find awaits."
        description="Sign in to pick up where you left off and keep shopping."
      />
      <Form className="auth-card" onSubmit={handleSubmit(displaydata)}>
        <h2>Welcome Back</h2>
        <p className="auth-subtitle">Login to continue shopping</p>
        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label>Email address</Form.Label>
          <Form.Control type="email" placeholder="Enter email" {...register("email")} />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicPassword">
          <Form.Label>Password</Form.Label>
          <Form.Control type="password" placeholder="Password" {...register("password")} />
        </Form.Group>
        <Button className="auth-button" variant="primary" type="submit">
          Login
        </Button>
      </Form>
      <h2>Don't have an account? <Link to="/register">Register</Link></h2>
    </main>
  )
}

export default Login