import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { Link } from "react-scroll";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
// Components
import Sidebar from "../Nav/Sidebar";
import Backdrop from "../Elements/Backdrop";
import LoadingSpinner from "../Elements/LoadingSpinner";
// Assets
import LogoIcon from "../../assets/svg/Logo";
import BurgerIcon from "../../assets/svg/BurgerIcon";

export default function TopNavbar() {
  const navigate = useNavigate();
  const [y, setY] = useState(window.scrollY);
  const [sidebarOpen, toggleSidebar] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { user, logout, refetchUser, loading } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (user) {
      refetchUser();
    }
  }, [user, refetchUser]);

  const handleLogout = async () => {
    try {
      setDropdownOpen(false);
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  const renderAuthSection = () => {
    if (loading) {
      return <LoadingSpinner />;
    }

    if (user) {
      return (
        <ProfileSection>
          <ProfileButton onClick={() => setDropdownOpen(!dropdownOpen)}>
            <ProfileIcon>
              {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </ProfileIcon>
          </ProfileButton>
          <DropdownMenu isOpen={dropdownOpen}>
            <DropdownItem as={RouterLink} to="/profile">Profile</DropdownItem>
            <DropdownItem as={RouterLink} to="/appointments">Appointments</DropdownItem>
            <DropdownItem onClick={handleLogout}>Logout</DropdownItem>
          </DropdownMenu>
        </ProfileSection>
      );
    }

    return (
      <>
        <AuthItem>
          <RouterLink to="/login">Log in</RouterLink>
        </AuthItem>
        <AuthItem>
          <RouterLink to="/register" className="get-started-btn">Get Started</RouterLink>
        </AuthItem>
      </>
    );
  };

  return (
    <>
      <Sidebar sidebarOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      {sidebarOpen && <Backdrop toggleSidebar={toggleSidebar} />}
      <Wrapper style={y > 100 ? { height: "60px" } : { height: "80px" }}>
        <NavInner>
          <LogoLink to="/" smooth={true}>
            <LogoIcon />
            <LogoText>PhysioCure</LogoText>
          </LogoLink>
          <BurgerWrapper onClick={() => toggleSidebar(!sidebarOpen)}>
            <BurgerIcon />
          </BurgerWrapper>
          <NavList>
            {["home", "services", "blog", "pricing", "contact"].map((section) => (
              <NavItem key={section}>
                <Link
                  activeClass="active"
                  to={section}
                  spy={true}
                  smooth={true}
                  offset={-80}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </Link>
              </NavItem>
            ))}
          </NavList>
          <AuthList>
            {renderAuthSection()}
          </AuthList>
        </NavInner>
      </Wrapper>
    </>
  );
}

const Wrapper = styled.nav`
  width: 100%;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 999;
  background-color: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const NavInner = styled.div`
  position: relative;
  height: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
`;

const LogoLink = styled(Link)`
  display: flex;
  align-items: center;
  text-decoration: none;
`;

const LogoText = styled.h1`
  margin-left: 15px;
  font-size: 20px;
  font-weight: bold;
  color: #333;
`;

const BurgerWrapper = styled.button`
  display: none;
  background: transparent;
  border: none;
  cursor: pointer;
  @media (max-width: 760px) {
    display: block;
  }
`;

const NavList = styled.ul`
  display: flex;
  @media (max-width: 760px) {
    display: none;
  }
`;

const NavItem = styled.li`
  margin: 0 15px;
  a {
    color: #333;
    font-weight: 600;
    padding: 10px 15px;
    text-decoration: none;
    transition: background 0.3s;
    &:hover {
      background-color: #f5f5f5;
    }
  }
`;

const AuthList = styled.ul`
  display: flex;
  align-items: center;
  @media (max-width: 760px) {
    display: none;
  }
`;

const AuthItem = styled.li`
  margin: 0 10px;
  a {
    color: #333;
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

const ProfileSection = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

const ProfileButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 5px;
  display: flex;
  align-items: center;
  position: relative;
`;

const ProfileIcon = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: #4f9e9d;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: bold;
`;

const DropdownMenu = styled.div`
  position: absolute;
  top: calc(100% + 10px); // Move it 10px below the profile icon
  right: 0;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  padding: 8px 0;
  min-width: 180px;
  z-index: 1000;
  opacity: ${({ isOpen }) => (isOpen ? 1 : 0)};
  visibility: ${({ isOpen }) => (isOpen ? 'visible' : 'hidden')};
  transform: translateY(${({ isOpen }) => (isOpen ? '0' : '-10px')});
  transition: all 0.3s ease-in-out;
`;

const DropdownItem = styled.div`
  padding: 12px 16px;
  color: #333;
  cursor: pointer;
  display: flex;
  align-items: center;
  text-decoration: none;
  
  &:hover {
    background-color: #f5f5f5;
  }

  &:not(:last-child) {
    border-bottom: 1px solid #eee;
  }
`;
