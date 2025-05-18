import React from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";
// Components
import FullButton from "../Buttons/FullButton";
// Assets
import HeaderImage from "../../assets/img/header-img.png";
import QuotesIcon from "../../assets/svg/Quotes";
import Dots from "../../assets/svg/Dots";

export default function Header() {
  return (
    <Wrapper id="home">
      <ContentWrapper className="flexSpaceCenter">
        <LeftSide>
          <HeaderTitle>Your Recovery, Our Mission.</HeaderTitle>
          <HeaderP>
            Experience personalized physiotherapy tailored to your needs. Whether you're recovering from an injury or looking to enhance mobility, our expert team is here to support your journey toward a healthier you.
          </HeaderP>
          <BtnWrapper>
            <Link to="/book-appointment">
              <FullButton title="Book an Appointment" />
            </Link>
          </BtnWrapper>
        </LeftSide>
        <RightSide>
          <ImageWrapper>
            <Img src={HeaderImage} alt="office" />
            <QuoteWrapper>
              <QuotesWrapper>
                <QuotesIcon />
              </QuotesWrapper>
              <QuoteText>
                <em>The greatest wealth is health.</em>
              </QuoteText>
            </QuoteWrapper>
            <DotsWrapper>
              <Dots />
            </DotsWrapper>
          </ImageWrapper>
          <GreyDiv />
        </RightSide>
      </ContentWrapper>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  width: 100%;
  min-height: 840px;
  background-color: #f0f8ff;
  padding: 120px 0;
  margin: 0 auto;
  
  @media (max-width: 960px) {
    padding: 60px 0;
    min-height: auto;
  }
`;

const ContentWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 32px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 60px;

  @media (max-width: 960px) {
    flex-direction: column;
    padding: 0 24px;
    gap: 40px;
  }
`;

const LeftSide = styled.div`
  width: 50%;
  padding-right: 40px;

  @media (max-width: 960px) {
    width: 100%;
    order: 2;
    padding-right: 0;
    text-align: center;
  }
`;

const RightSide = styled.div`
  width: 50%;
  position: relative;
  padding-left: 40px;

  @media (max-width: 960px) {
    width: 100%;
    order: 1;
    padding-left: 0;
  }
`;

// Update HeaderTitle margins
const HeaderTitle = styled.h1`
  font-size: 60px;
  font-weight: bold;
  color: #2e4a59;
  margin-bottom: 24px;

  @media (max-width: 960px) {
    font-size: 40px;
    margin-bottom: 16px;
  }
`;

// Update HeaderP margins
const HeaderP = styled.p`
  max-width: 470px;
  margin: 0 0 32px 0;
  line-height: 1.7;
  color: #2e4a59;

  @media (max-width: 960px) {
    max-width: 100%;
    font-size: 16px;
    margin: 0 auto 24px auto;
  }
`;

const BtnWrapper = styled.div`
  margin-top: 20px;
  @media (max-width: 960px) {
    margin: 20px auto;
  }
`;

const ImageWrapper = styled.div`
  position: relative;
  z-index: 9;
  width: 100%;
  max-width: 500px;
  margin: 0 auto;
  display: flex;
  justify-content: center;
  align-items: center;

  @media (max-width: 960px) {
    max-width: 90%;
    margin-bottom: 60px;
  }
`;

const Img = styled.img`
  width: 100%;
  height: auto;
  max-height: 600px;
  object-fit: cover;
  border-radius: 12px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.02);
  }

  @media (max-width: 960px) {
    max-height: 450px;
  }
`;

const QuoteWrapper = styled.div`
  position: absolute;
  left: -30px;
  bottom: 60px;
  max-width: 330px;
  padding: 25px 30px;
  background-color: #2e4a59;
  color: white;
  z-index: 99;
  border-radius: 8px;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);

  @media (max-width: 960px) {
    left: 20px;
    bottom: -30px;
    max-width: 280px;
  }

  @media (max-width: 560px) {
    left: 50%;
    transform: translateX(-50%);
    bottom: -50px;
    width: 90%;
  }
`;

const QuotesWrapper = styled.div`
  position: absolute;
  left: -20px;
  top: -10px;
`;

const QuoteText = styled.p`
  font-size: 15px;
  color: white;
  margin-top: 10px;
  text-align: right;
  font-style: italic;
`;

const DotsWrapper = styled.div`
  position: absolute;
  right: -100px;
  bottom: 100px;
  z-index: 2;
  @media (max-width: 960px) {
    right: 100px;
  }
  @media (max-width: 560px) {
    display: none;
  }
`;

const GreyDiv = styled.div`
  width: 35%;
  height: 700px;
  background-color: #e6f4f1;
  position: absolute;
  top: 0;
  right: 0;
  z-index: 0;
  border-radius: 0 0 0 100px;
  opacity: 0.8;

  @media (max-width: 960px) {
    display: none;
  }
`;
