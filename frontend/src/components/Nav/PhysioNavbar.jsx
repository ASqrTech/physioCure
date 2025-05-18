import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import LogoIcon from "../../assets/svg/Logo";
import LoadingSpinner from "../Elements/LoadingSpinner";

const PhysioNavbar = () => {
    const navigate = useNavigate();
    const [y, setY] = useState(window.scrollY);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const { user, logout, loading } = useAuth();

    useEffect(() => {
        const handleScroll = () => {
            setY(window.scrollY);
        };
        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const handleLogout = async () => {
        try {
            setDropdownOpen(false);
            await logout();
            navigate('/login');
        } catch (error) {
            console.error('Logout error:', error);
        }
    };

    if (loading) return <LoadingSpinner />;

    return (
        <Wrapper style={y > 100 ? { height: "60px" } : { height: "80px" }}>
            <NavInner>
                <LogoLink to="/physio/dashboard">
                    <LogoIcon />
                    <LogoText>PhysioCure</LogoText>
                </LogoLink>

                <NavList>
                    <NavItem>
                        <RouterLink to="/physio/dashboard">Dashboard</RouterLink>
                    </NavItem>
                    <NavItem>
                        <RouterLink to="/physio/appointments">Appointments</RouterLink>
                    </NavItem>
                    <NavItem>
                        <RouterLink to="/physio/patients">Patients</RouterLink>
                    </NavItem>
                </NavList>

                <ProfileSection>
                    <ProfileButton onClick={() => setDropdownOpen(!dropdownOpen)}>
                        <ProfileIcon>
                            {user?.name ? user.name.charAt(0).toUpperCase() : 'P'}
                        </ProfileIcon>
                    </ProfileButton>
                    <DropdownMenu isOpen={dropdownOpen}>
                        <DropdownItem as={RouterLink} to="/profile">Profile</DropdownItem>
                        <DropdownItem as={RouterLink} to="/physio/settings">Settings</DropdownItem>
                        <DropdownItem onClick={handleLogout}>Logout</DropdownItem>
                    </DropdownMenu>
                </ProfileSection>
            </NavInner>
        </Wrapper>
    );
};

const Wrapper = styled.nav`
    width: 100%;
    position: fixed;
    top: 0;
    left: 0;
    z-index: 999;
    background-color: white;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease-in-out;
`;

const NavInner = styled.div`
    position: relative;
    height: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 20px;
    max-width: 1200px;
    margin: 0 auto;
`;

const LogoLink = styled(RouterLink)`
    display: flex;
    align-items: center;
    text-decoration: none;
`;

const LogoText = styled.h1`
    margin-left: 15px;
    font-size: 20px;
    font-weight: bold;
    color: #4f9e9d;
`;

const NavList = styled.ul`
    display: flex;
    list-style: none;
    margin: 0;
    padding: 0;
    gap: 2rem;
`;

const NavItem = styled.li`
    a {
        color: #2d3748;
        text-decoration: none;
        font-weight: 500;
        padding: 0.5rem;
        transition: color 0.2s;

        &:hover {
            color: #4f9e9d;
        }

        &.active {
            color: #4f9e9d;
            font-weight: 600;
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
    top: calc(100% + 10px);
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

export default PhysioNavbar;