import React from "react";
import styled from "styled-components";
import { FaUserMd, FaShieldAlt, FaSmile } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Consultation() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleBookingClick = () => {
    // Check if user is authenticated, navigate accordingly
    navigate(user ? "/book-appointment" : "/login");
  };

  return (
    <Wrapper id="pricing">
      <Container>
        <HeaderInfo>
          <h1>Book Your Consultation</h1>
          <p>
            Experience expert care from certified physiotherapists. Begin your healing journey with just one click.
          </p>
          <BookButton onClick={handleBookingClick}>
            {user ? "Book an Appointment" : "Login to Book"}
          </BookButton>
        </HeaderInfo>

        <CardWrapper>
          <InfoCard>
            <IconWrapper><FaUserMd /></IconWrapper>
            <h3>Certified Experts</h3>
            <p>Our physiotherapists are highly qualified and experienced.</p>
          </InfoCard>
          <InfoCard>
            <IconWrapper><FaShieldAlt /></IconWrapper>
            <h3>Trusted & Secure</h3>
            <p>We prioritize your privacy and safety in every step.</p>
          </InfoCard>
          <InfoCard>
            <IconWrapper><FaSmile /></IconWrapper>
            <h3>Happy Patients</h3>
            <p>Thousands have healed with us — your wellness is our goal.</p>
          </InfoCard>
        </CardWrapper>
      </Container>
    </Wrapper>
  );
}

// Styled-components for the layout
const Wrapper = styled.section`
  width: 100%;
  padding: 80px 0;
  background: linear-gradient(135deg, #e0f7fa, #f9f9f9);
`;

const Container = styled.div`
  max-width: 1140px;
  margin: 0 auto;
  padding: 0 20px;
`;

const HeaderInfo = styled.div`
  text-align: center;
  margin-bottom: 60px;

  h1 {
    font-size: 2.8rem;
    font-weight: 800;
    color: #003366;
    margin-bottom: 20px;
  }

  p {
    font-size: 1.1rem;
    color: #555;
    line-height: 1.6;
  }
`;

const BookButton = styled.button`
  margin-top: 30px;
  padding: 14px 38px;
  font-size: 1rem;
  font-weight: 700;
  background: linear-gradient(135deg, #2e8b8e, #2e8b8e);
  color: white;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);

  &:hover {
    background: linear-gradient(135deg, rgb(192, 209, 227), #2e8b8e);
    transform: translateY(-3px);
  }
`;

const CardWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 30px;
  flex-wrap: wrap;

  @media (max-width: 860px) {
    flex-direction: column;
    align-items: center;
  }
`;

const InfoCard = styled.div`
  background: white;
  border-radius: 20px;
  padding: 30px;
  width: 30%;
  text-align: center;
  box-shadow: 0px 6px 20px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s ease;

  h3 {
    font-size: 1.3rem;
    margin: 15px 0;
    color: #003366;
  }

  p {
    font-size: 0.95rem;
    color: #555;
  }

  &:hover {
    transform: translateY(-8px);
  }

  @media (max-width: 860px) {
    width: 90%;
  }
`;

const IconWrapper = styled.div`
  font-size: 2.5rem;
  color: #2e8b8e;
`;
