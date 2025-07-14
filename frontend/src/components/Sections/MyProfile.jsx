import React, { useState } from 'react';
import styled from 'styled-components';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import LogoIcon from '../../assets/svg/Logo';

const MyProfile = () => {
    const { user } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        address: user?.address || ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('http://localhost:8080/api/user/update-profile', {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    phone: formData.phone,
                    address: formData.address
                })
            });
            const data = await response.json();
            if (data.success) {
                alert('Profile updated!');
                setIsEditing(false);
                // Optionally update user context here if needed
            } else {
                alert(data.msg || 'Failed to update profile');
            }
        } catch (err) {
            alert('Error updating profile');
        }
    };

    return (
        <Wrapper>
            <LogoLink to="/">
                <LogoIcon />
                <LogoText>PhysioCure</LogoText>
            </LogoLink>
            <Title>My Profile</Title>
            
            <ProfileCard>
                <ProfileHeader>
                    <ProfileAvatar>
                        {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
                    </ProfileAvatar>
                    <HeaderInfo>
                        <Name>{user?.name}</Name>
                        <Email>{user?.email}</Email>
                    </HeaderInfo>
                    <EditButton onClick={() => setIsEditing(!isEditing)}>
                        {isEditing ? 'Cancel' : 'Edit Profile'}
                    </EditButton>
                </ProfileHeader>

                {isEditing ? (
                    <Form onSubmit={handleSubmit}>
                        <FormGroup>
                            <Label>Full Name</Label>
                            <Input
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label>Email</Label>
                            <Input
                                type="email"
                                value={formData.email}
                                disabled
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label>Phone</Label>
                            <Input
                                type="tel"
                                value={formData.phone}
                                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label>Address</Label>
                            <TextArea
                                value={formData.address}
                                onChange={(e) => setFormData({...formData, address: e.target.value})}
                            />
                        </FormGroup>
                        <SaveButton type="submit">Save Changes</SaveButton>
                    </Form>
                ) : (
                    <ProfileInfo>
                        <InfoGroup>
                            <InfoLabel>Phone</InfoLabel>
                            <InfoValue>{user?.phone || 'Not provided'}</InfoValue>
                        </InfoGroup>
                        <InfoGroup>
                            <InfoLabel>Address</InfoLabel>
                            <InfoValue>{user?.address || 'Not provided'}</InfoValue>
                        </InfoGroup>
                        <InfoGroup>
                            <InfoLabel>Member Since</InfoLabel>
                            <InfoValue>
                                {new Date(user?.createdAt).toLocaleDateString()}
                            </InfoValue>
                        </InfoGroup>
                    </ProfileInfo>
                )}
            </ProfileCard>
        </Wrapper>
    );
};

const Wrapper = styled.div`
    padding: 40px 20px;
    max-width: 800px;
    margin: 0 auto;
    min-height: 100vh;
`;

const LogoLink = styled(Link)`
    display: flex;
    align-items: center;
    text-decoration: none;
    margin-bottom: 30px;
`;

const LogoText = styled.h1`
    margin-left: 15px;
    font-size: 24px;
    font-weight: bold;
    color: #2e4a59;
`;

const Title = styled.h2`
    font-size: 32px;
    color: #2e4a59;
    margin-bottom: 30px;
    text-align: center;
`;

const ProfileCard = styled.div`
    background: white;
    border-radius: 12px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    padding: 30px;
`;

const ProfileHeader = styled.div`
    display: flex;
    align-items: center;
    margin-bottom: 30px;
`;

const ProfileAvatar = styled.div`
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background-color: #4f9e9d;
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 32px;
    font-weight: bold;
    margin-right: 20px;
`;

const HeaderInfo = styled.div`
    flex: 1;
`;

const Name = styled.h3`
    font-size: 24px;
    color: #2e4a59;
    margin: 0;
`;

const Email = styled.p`
    color: #666;
    margin: 5px 0 0;
`;

const EditButton = styled.button`
    padding: 8px 16px;
    background-color: #4f9e9d;
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-weight: 600;
    transition: background-color 0.3s;

    &:hover {
        background-color: #3d7d7c;
    }
`;

const Form = styled.form`
    display: grid;
    gap: 20px;
`;

const FormGroup = styled.div`
    display: flex;
    flex-direction: column;
`;

const Label = styled.label`
    color: #2e4a59;
    margin-bottom: 8px;
    font-weight: 600;
`;

const Input = styled.input`
    padding: 12px;
    border: 2px solid #e0e0e0;
    border-radius: 6px;
    font-size: 16px;

    &:focus {
        border-color: #4f9e9d;
        outline: none;
    }

    &:disabled {
        background-color: #f5f5f5;
        cursor: not-allowed;
    }
`;

const TextArea = styled.textarea`
    padding: 12px;
    border: 2px solid #e0e0e0;
    border-radius: 6px;
    font-size: 16px;
    min-height: 100px;
    resize: vertical;

    &:focus {
        border-color: #4f9e9d;
        outline: none;
    }
`;

const SaveButton = styled.button`
    padding: 12px 24px;
    background-color: #4f9e9d;
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-weight: 600;
    transition: background-color 0.3s;
    width: fit-content;
    justify-self: end;

    &:hover {
        background-color: #3d7d7c;
    }
`;

const ProfileInfo = styled.div`
    display: grid;
    gap: 20px;
`;

const InfoGroup = styled.div`
    display: flex;
    flex-direction: column;
`;

const InfoLabel = styled.span`
    color: #666;
    font-size: 14px;
    margin-bottom: 4px;
`;

const InfoValue = styled.span`
    color: #2e4a59;
    font-size: 16px;
    font-weight: 500;
`;

export default MyProfile;