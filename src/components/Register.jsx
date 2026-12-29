import React from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import PageHero from './PageHero';


function Register() {
    let{handleSubmit, register, reset} = useForm();
    let nav=useNavigate();
   
    function displaydata(user){
        console.log(user);
        reset();

    localStorage.setItem("user", JSON.stringify(user));
    nav("/login")


    }

    return(
        <main className="auth-page">

     <PageHero
       eyebrow="Join the community"
       title="Make room for good finds."
       description="Create an account to start exploring the Zenvora collection."
     />
     <Form className="auth-card register-card" onSubmit={handleSubmit(displaydata)}>
        <h2>Create Account</h2>
        <p className="auth-subtitle">Register to start shopping</p>
        <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Username</Form.Label>
        <Form.Control type="text" placeholder="Enter username" {...register("username")} />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Email address</Form.Label>
        <Form.Control type="email" placeholder="Enter email" {...register("email")} />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Password</Form.Label>
        <Form.Control type="password" placeholder="Password" {...register("password")} />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicCheckbox">
        <Form.Label>Address</Form.Label>
        <Form.Control type="text" placeholder="Enter Address" {...register("address")} />    
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicCheckbox">
      <Form.Label>Phone Number</Form.Label>
      <Form.Control type="text" placeholder="Enter Phone Number" {...register("phone")} />
      </Form.Group>

      <Button className="auth-button" variant="primary" type="submit">
        Register
      </Button>
    </Form>
    <h2>Already have an account? <Link to="/login">Login</Link></h2>
    </main>
    )
  
}

export default Register