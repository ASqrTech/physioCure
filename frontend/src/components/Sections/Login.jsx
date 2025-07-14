import React, { useState } from "react";
import styled from "styled-components";
import { Link, useNavigate } from "react-router-dom";
import LogoIcon from "../../assets/svg/Logo"; // Your logo file
import axios from "axios";
import { useAuth } from "../../context/AuthContext";

export default function Login() {
  const [form, setForm] = useState({ 
    email: "", 
    password: "", 
    role: "user" // Add role selection
  });
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();
  const { refetchUser } = useAuth();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      console.log('Login attempt:', { 
        email: form.email, 
        selectedRole: form.role // Log selected role from form
      });

      const response = await axios.post(`http://localhost:8080/api/users/login`, {
        email: form.email.toLowerCase(),
        password: form.password,
        role: form.role
      });

      const { token, user } = response.data;

      // Check if user role matches selected role
      if (user.role !== form.role) {
        setMessage(`Invalid credentials for ${form.role} login`);
        setIsSuccess(false);
        return;
      }

      if (token) {
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify({
          ...user,
          role: user.role // Use role from server response
        }));

        await refetchUser(); // <-- Add this line

        setMessage("Login successful!");
        setIsSuccess(true);
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

        // Navigate based on verified role from server
        if (user.role === 'physio') {
          console.log('Navigating to physio dashboard');
          navigate('/physio/dashboard');
        } else {
          console.log('Navigating to user home');
          navigate('/');
        }
      }
    } catch (error) {
      console.error('Login error:', {
        status: error.response?.status,
        message: error.response?.data?.msg,
        selectedRole: form.role
      });
      setMessage(error.response?.data?.msg || "Invalid credentials");
      setIsSuccess(false);
    }
  };

  return (
    <Wrapper>
      <Container>
        <LoginBox>
          <Brand to="/">
            <LogoIcon />
            <BrandText>PhysioCure</BrandText>
          </Brand>

          <Form onSubmit={handleSubmit}>
            <InputWrapper>
              <label>Login As</label>
              <select
                name="role"
                value={form.role}
                onChange={handleChange}
                required
              >
                <option value="user">Patient</option>
                <option value="physio">Physiotherapist</option>
              </select>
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
                placeholder="Enter your password"
              />
            </InputWrapper>
            <Button type="submit">Login</Button>
            <ForgotPasswordLink to="/forgot-password">Forgot Password?</ForgotPasswordLink>

            {message && <Message success={isSuccess}>{message}</Message>}
          </Form>
        </LoginBox>
      </Container>
    </Wrapper>
  );
}

// Styled-components for the layout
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
`;

const LoginBox = styled.div`
  width: 100%;
  background: #ffffff;
  border-radius: 25px;
  padding: 40px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  text-align: center;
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

  input, select {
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

  select {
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

const ForgotPasswordLink = styled(Link)`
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
