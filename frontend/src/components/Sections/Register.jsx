import React, { useState } from "react";
import styled from "styled-components";
import { Link, useNavigate } from "react-router-dom";  // Use useNavigate for redirecting
import LogoIcon from "../../assets/svg/Logo";
import axios from "axios";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState(""); // To display success/error messages
  const [isSuccess, setIsSuccess] = useState(false); // To handle success state
  const navigate = useNavigate(); // Hook for navigation

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    if (form.password !== form.confirmPassword) {
      setMessage("Passwords do not match!");
      setIsSuccess(false);
      return;
    }
  
    try {
      const response = await axios.post("http://localhost:8080/api/users", {
        name: form.name,
        email: form.email,
        password: form.password,
        role: 'user' // Adding role as it's required by your backend
      });
  
      // Check if the registration was successful based on status code
      if (response.status === 201) {
        setMessage("Registration successful!");
        setIsSuccess(true);
        
        // Store any necessary user data
        localStorage.setItem('userEmail', form.email);
        
        // Navigate after a short delay
        setTimeout(() => {
          navigate('/login'); // Navigate to login instead of home
        }, 1000);
      }
    } catch (error) {
      console.error("Error registering user:", error);
      setMessage(error.response?.data?.message || "Error registering user. Please try again.");
      setIsSuccess(false);
    }
};
  return (
    <Wrapper>
      <Container>
        <RegisterBox>
          <Brand to="/">
            <LogoIcon />
            <BrandText>PhysioCure</BrandText>
          </Brand>

          <Form onSubmit={handleSubmit}>
            <InputWrapper>
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Enter your full name"
              />
            </InputWrapper>
            <InputWrapper>
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="Enter your email"
              />
            </InputWrapper>
            <InputWrapper>
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                placeholder="Create a password"
              />
            </InputWrapper>
            <InputWrapper>
              <label>Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                required
                placeholder="Confirm your password"
              />
            </InputWrapper>
            <Button type="submit">Register</Button>
            <AlreadyAccount to="/login">Already have an account?</AlreadyAccount>
            {message && <Message success={isSuccess}>{message}</Message>} {/* Display success/error message */}
          </Form>
        </RegisterBox>
      </Container>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  width: 100%;
  height: 100vh;
  background: linear-gradient(135deg, #e8f0f8, #d0e6f6);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0 20px;
`;

const Container = styled.div`
  width: 100%;
  max-width: 480px;
  display: flex;
  justify-content: center;
  align-items: center;
  transform: scale(0.95); /* Zoom-out effect */
  @media (max-width: 768px) {
    transform: scale(0.9); /* Slightly more zoomed out on smaller screens */
  }
`;

const RegisterBox = styled.div`
  width: 100%;
  background: #ffffff;
  border-radius: 25px;
  padding: 40px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  text-align: center;
  @media (max-width: 768px) {
    padding: 30px;
  }
`;

const Brand = styled(Link)`
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  margin-bottom: 30px;

  svg {
    width: 45px;
    height: 45px;
  }
`;

const BrandText = styled.h1`
  margin-left: 15px;
  font-size: 24px;
  font-weight: 800;
  color: #4f9e9d;
  font-family: 'Poppins', sans-serif;
  @media (max-width: 768px) {
    font-size: 20px;
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const InputWrapper = styled.div`
  width: 100%;
  margin-bottom: 20px;
  text-align: left;

  label {
    display: block;
    font-weight: 600;
    margin-bottom: 8px;
    color: #334e68;
  }

  input {
    padding: 15px;
    width: 100%;
    border-radius: 10px;
    border: 1px solid #ccc;
    outline: none;
    font-size: 16px;
    background-color: #f9f9f9;
    transition: all 0.3s;
    box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.05);

    &:focus {
      border-color: #4f9e9d;
      box-shadow: 0 0 0 4px rgba(79, 158, 157, 0.15);
    }

    &::placeholder {
      color: #999;
    }
  }
`;

const Button = styled.button`
  padding: 15px;
  background-color: #4f9e9d;
  color: white;
  border: none;
  border-radius: 10px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease-in-out;
  width: 100%;
  font-size: 16px;

  &:hover {
    background-color: #357f7a;
    box-shadow: 0 8px 16px rgba(79, 158, 157, 0.3);
  }
`;

const AlreadyAccount = styled(Link)`
  margin-top: 20px;
  color: #4f9e9d;
  font-size: 14px;
  text-decoration: none;
  font-weight: 600;

  &:hover {
    text-decoration: underline;
  }
`;

const Message = styled.p`
  margin-top: 15px;
  color: ${(props) => (props.success ? "green" : "red")};
  font-size: 14px;
  font-weight: bold;
`;
