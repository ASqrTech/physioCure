import React, { useState, useEffect } from 'react';
import axios from 'axios';
import styled from 'styled-components';
import { useAuth } from '../../../context/AuthContext';
import LoadingSpinner from '../../Elements/LoadingSpinner';
import PhysioNavbar from '../../Nav/PhysioNavbar';

// Helper functions
const isAppointmentPast = (appointmentDate) => {
    const today = new Date();
    const appDate = new Date(appointmentDate);
    return appDate < today;
};

const MyPatients = () => {
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { user } = useAuth();

    const fetchPatients = async () => {
        try {
            setLoading(true);
            setError('');
            
            const response = await axios.get(
                'http://localhost:8080/api/appointment/my-patients',
                {
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('token')}`
                    }
                }
            );

            if (response.data.success) {
                setPatients(response.data.patients);
            } else {
                throw new Error(response.data.msg || 'Failed to fetch patients');
            }
        } catch (err) {
            console.error('Error fetching patients:', err);
            setError(err.response?.data?.msg || 'Failed to fetch patients. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (user && user.role === 'physio') {
            fetchPatients();
        } else {
            setError('Unauthorized access');
        }
    }, [user]);

    const handleRefresh = () => {
        if (user && user.role === 'physio') {
            fetchPatients();
        }
    };

    if (loading) return <LoadingSpinner />;
    
    if (error) return (
        <ErrorContainer>
            <ErrorMessage>{error}</ErrorMessage>
            <RefreshButton onClick={handleRefresh}>
                <i className="fas fa-sync-alt"></i> Try Again
            </RefreshButton>
        </ErrorContainer>
    );

    return (
        <Container>
            <PhysioNavbar />
            <br/>
            <br></br>
            <Title>My Patients</Title>
            <PatientGrid>
                {patients.map(patient => (
                    <PatientCard key={patient._id}>
                        <PatientHeader>
                            <PatientName>{patient.name}</PatientName>
                            <LastVisit>
                                Last Visit: {
                                    patient.lastAppointment ? 
                                    new Date(patient.lastAppointment).toLocaleDateString() :
                                    'No visits yet'
                                }
                                {patient.lastAppointment && isAppointmentPast(patient.lastAppointment) && (
                                    <span> (Past)</span>
                                )}
                            </LastVisit>
                        </PatientHeader>
                        <PatientInfo>
                            <InfoItem>
                                <i className="fas fa-envelope"></i>
                                {patient.email}
                            </InfoItem>
                            <InfoItem>
                                <i className="fas fa-phone"></i>
                                {patient.phone || 'No phone number'}
                            </InfoItem>
                            <InfoItem>
                                <i className="fas fa-calendar-check"></i>
                                Total Visits: {patient.visitCount || 0}
                            </InfoItem>
                        </PatientInfo>
                    </PatientCard>
                ))}
            </PatientGrid>
        </Container>
    );
};

// Styled components
const Container = styled.div`
    padding: 2rem;
    max-width: 1200px;
    margin: 0 auto;
`;

const Title = styled.h1`
    color: #2c3e50;
    text-align: center;
    margin: 2rem 0;
`;

const PatientGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 2rem;
    padding: 1rem;
`;

const PatientCard = styled.div`
    background: white;
    border-radius: 10px;
    padding: 1.5rem;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    transition: transform 0.3s ease;

    &:hover {
        transform: translateY(-5px);
    }
`;

const PatientHeader = styled.div`
    border-bottom: 1px solid #eee;
    padding-bottom: 1rem;
    margin-bottom: 1rem;
`;

const PatientName = styled.h3`
    margin: 0;
    color: #2c3e50;
    font-size: 1.2rem;
`;

const LastVisit = styled.div`
    color: #666;
    font-size: 0.9rem;
    margin-top: 0.5rem;
`;

const PatientInfo = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
`;

const InfoItem = styled.div`
    display: flex;
    align-items: center;
    gap: 0.8rem;
    color: #555;
    font-size: 0.95rem;

    i {
        color: #4f9e9d;
        width: 20px;
    }
`;

const ErrorMessage = styled.div`
    color: #e74c3c;
    text-align: center;
    padding: 2rem;
    font-size: 1.1rem;
`;

const ErrorContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    padding: 2rem;
`;

const RefreshButton = styled.button`
    padding: 0.8rem 1.5rem;
    border: none;
    border-radius: 8px;
    background: #4f9e9d;
    color: white;
    font-size: 1rem;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    transition: all 0.3s ease;

    &:hover {
        background: #3d7f7e;
        transform: translateY(-2px);
    }

    &:active {
        transform: translateY(0);
    }

    i {
        font-size: 1rem;
    }
`;

export default MyPatients;
