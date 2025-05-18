import React from "react";
import styled from "styled-components";
import { Link } from "react-scroll";
// Assets
import LogoImg from "../../assets/svg/Logo";

export default function Contact() {

  const getCurrentYear = () => {
    return new Date().getFullYear();
  }

  return (
    <Wrapper>
      <div className="darkBg">
        <div className="container">
          <InnerWrapper className="flexSpaceCenter" style={{ padding: "30px 0" }}>
            <Link className="flexCenter animate pointer" to="home" smooth={true} offset={-80}>
              <LogoImg />
              <LogoText>PhysioCure</LogoText>
            </Link>
            <StyledP>
              © {getCurrentYear()} - <span className="purpleColor">PhysioCure</span> All Rights Reserved
            </StyledP>

            <Link className="whiteColor animate pointer" to="home" smooth={true} offset={-80}>
              Back to top
            </Link>
          </InnerWrapper>
        </div>
      </div>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  width: 100%;
`;

const InnerWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  padding: 30px 0;

  @media (max-width: 550px) {
    flex-direction: column;
    text-align: center;
  }
`;

const LogoText = styled.h1`
  font-size: 1.5rem;
  font-weight: 700;
  color: #fff;
  margin-left: 15px;
  transition: color 0.3s ease;

  &:hover {
    color: #b06fa1;  /* Added hover effect color */
  }
`;

const StyledP = styled.p`
  font-size: 0.875rem;
  color: #fff;
  margin: 0;
  transition: color 0.3s ease;

  .purpleColor {
    color: #9b59b6;
  }

  @media (max-width: 550px) {
    margin: 20px 0;
  }
`;

