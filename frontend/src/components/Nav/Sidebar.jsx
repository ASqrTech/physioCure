import React from "react";
import styled from "styled-components";
import { Link } from "react-scroll";
// Assets
import CloseIcon from "../../assets/svg/CloseIcon";
import LogoIcon from "../../assets/svg/Logo";

export default function Sidebar({ sidebarOpen, toggleSidebar }) {
  return (
    <Wrapper sidebarOpen={sidebarOpen}>
      <SidebarHeader>
        <LogoContainer>
          <LogoIcon />
          <LogoText>PhysioCure</LogoText>
        </LogoContainer>
        <CloseBtn onClick={() => toggleSidebar(!sidebarOpen)}>
          <CloseIcon />
        </CloseBtn>
      </SidebarHeader>

      <NavList>
        {["home", "services", "blog", "pricing", "contact"].map((section) => (
          <NavItem key={section}>
            <Link
              onClick={() => toggleSidebar(!sidebarOpen)}
              activeClass="active"
              to={section}
              spy={true}
              smooth={true}
              offset={-60}
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </Link>
          </NavItem>
        ))}
      </NavList>

      <AuthLinks>
        <AuthItem>
          <a href="/">Log in</a>
        </AuthItem>
        <AuthItem>
          <a href="/" className="get-started-btn">
            Get Started
          </a>
        </AuthItem>
      </AuthLinks>
    </Wrapper>
  );
}

const Wrapper = styled.nav`
  width: 400px;
  height: 100vh;
  position: fixed;
  top: 0;
  padding: 0 30px;
  right: ${(props) => (props.sidebarOpen ? "0px" : "-400px")};
  z-index: 9999;
  transition: right 0.3s ease-in-out;

  @media (max-width: 400px) {
    width: 100%;
  }
`;

const SidebarHeader = styled.div`
  padding: 20px 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const LogoContainer = styled.div`
  display: flex;
  align-items: center;
`;

const LogoText = styled.h1`
  color: white;
  margin-left: 15px;
  font-size: 20px;
`;

const CloseBtn = styled.button`
  border: none;
  outline: none;
  background-color: transparent;
  padding: 10px;
  cursor: pointer;
`;

const NavList = styled.ul`
  padding: 40px 0;
  list-style-type: none;
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;

const NavItem = styled.li`
  width: 100%;
  margin: 20px 0;

  a {
    color: white;
    font-size: 15px;
    font-weight: 600;
    padding: 10px 15px;
    text-decoration: none;
    width: 100%;
    display: block;

    &:hover {
      background-color: rgba(255, 255, 255, 0.1);
    }
  }
`;

const AuthLinks = styled.ul`
  display: flex;
  justify-content: center;
  margin-top: 20px;
  padding: 0;
`;

const AuthItem = styled.li`
  margin: 0 10px;

  a {
    color: white;
    font-size: 15px;
    font-weight: 600;
    padding: 10px 15px;
    text-decoration: none;

    &.get-started-btn {
      background-color: #ff7f50;
      border-radius: 8px;
      color: white;
    }

    &:hover {
      opacity: 0.8;
    }
  }
`;
