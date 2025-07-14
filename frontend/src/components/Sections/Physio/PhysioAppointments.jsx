import React, { useState, useEffect } from 'react';
import axios from 'axios';
import styled from 'styled-components';
import { useAuth } from '../../../context/AuthContext';
import LoadingSpinner from '../../Elements/LoadingSpinner';
import PhysioNavbar from '../../Nav/PhysioNavbar';

// Add helper functions
const isAppointmentPast = (appointmentDate) => {
    const today = new Date();
    const appDate = new Date(appointmentDate);
    return appDate < today;
};

const getPastAppointments = (appointments) => {
    const today = new Date();
    return appointments.filter(app => {
        const appDate = new Date(app.date);
        return appDate < today && app.status === 'confirmed';
    });
};

const PhysioAppointments = () => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [activeTab, setActiveTab] = useState('pending');
    const [historyFilter, setHistoryFilter] = useState('all');
    const { user } = useAuth();

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const response = await axios.get(
                    'http://localhost:8080/api/appointment/my-appointments',
                    {
                        headers: {
                            'Authorization': `Bearer ${localStorage.getItem('token')}`
                        }
                    }
                );

                if (response.data.success) {
                    setAppointments(response.data.appointments);
                }
                setLoading(false);
            } catch (err) {
                setError(err.response?.data?.msg || 'Failed to fetch appointments');
                setLoading(false);
            }
        };

        if (user) {
            fetchAppointments();
        }
    }, [user]);

    const handleStatusUpdate = async (id, status) => {
        try {
            const response = await axios.patch(
                `http://localhost:8080/api/appointment/status/${id}`,
                { status },
                {
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('token')}`
                    }
                }
            );

            if (response.data.success) {
                setAppointments(prevAppointments =>
                    prevAppointments.map(app => 
                        app._id === id ? response.data.appointment : app
                    )
                );
            }
        } catch (err) {
            setError(err.response?.data?.msg || 'Failed to update appointment status');
        }
    };

    // Update the filteredAppointments logic
    const filteredAppointments = activeTab === 'history' 
        ? getPastAppointments(appointments).filter(app => {
            switch(historyFilter) {
                case 'attended':
                    return app.physioArrived === true;
                case 'missed':
                    return app.physioArrived === false;
                default:
                    return true;
            }
        })
        : appointments.filter(app => {
            const appDate = new Date(app.date);
            const today = new Date();
            
            if (app.status === activeTab) {
                if (activeTab === 'confirmed') {
                    return appDate >= today;
                }
                return true;
            }
            return false;
        });

    // Sort appointments by date (newest first)
    const sortedFilteredAppointments = [...filteredAppointments].sort((a, b) => {
        return new Date(b.date) - new Date(a.date);
    });

    if (loading) return <LoadingSpinner />;
    if (error) return <ErrorMessage>{error}</ErrorMessage>;

    return (
        <Wrapper>
            <PhysioNavbar />
            <br /><br /><br /><br />
            <Title>My Patient Appointments</Title>
            
            <TabContainer>
                <TabButton 
                    active={activeTab === 'pending'} 
                    onClick={() => setActiveTab('pending')}
                >
                    Pending ({appointments.filter(app => app.status === 'pending').length})
                </TabButton>
                <TabButton 
                    active={activeTab === 'confirmed'} 
                    onClick={() => setActiveTab('confirmed')}
                >
                    Confirmed ({appointments.filter(app => app.status === 'confirmed').length})
                </TabButton>
                <TabButton 
                    active={activeTab === 'cancelled'} 
                    onClick={() => setActiveTab('cancelled')}
                >
                    Cancelled ({appointments.filter(app => app.status === 'cancelled').length})
                </TabButton>
                <TabButton 
                    active={activeTab === 'history'} 
                    onClick={() => setActiveTab('history')}
                >
                    History ({getPastAppointments(appointments).length})
                </TabButton>
            </TabContainer>

            {activeTab === 'history' && (
                <HistoryFilter>
                    <FilterButton 
                        selected={historyFilter === 'all'} 
                        onClick={() => setHistoryFilter('all')}
                    >
                        All
                    </FilterButton>
                    <FilterButton 
                        selected={historyFilter === 'attended'} 
                        onClick={() => setHistoryFilter('attended')}
                    >
                        Attended
                    </FilterButton>
                    <FilterButton 
                        selected={historyFilter === 'missed'} 
                        onClick={() => setHistoryFilter('missed')}
                    >
                        Missed
                    </FilterButton>
                </HistoryFilter>
            )}

            {sortedFilteredAppointments.length === 0 ? (
                <EmptyMessage>No {activeTab} appointments</EmptyMessage>
            ) : (
                <AppointmentsGrid>
                    {sortedFilteredAppointments.map((appointment) => (
                        <AppointmentCard key={appointment._id}>
                            <CardHeader status={appointment.status}>
                                <AppointmentDate>
                                    {new Date(appointment.date).toLocaleDateString()}
                                </AppointmentDate>
                                <AppointmentTime>{appointment.time}</AppointmentTime>
                            </CardHeader>
                            <CardBody>
                                <Detail>
                                    <Label>Patient Details:</Label>
                                    <PatientValue>
                                        <PatientName>{appointment.userId?.name}</PatientName>
                                        <ContactInfo>
                                            <ContactItem>
                                                <i className="fas fa-phone"></i>
                                                {appointment.userId?.phone || appointment.phone || 'No phone number'}
                                            </ContactItem>
                                            <ContactItem>
                                                <i className="fas fa-envelope"></i>
                                                {appointment.userId?.email}
                                            </ContactItem>
                                        </ContactInfo>
                                    </PatientValue>
                                </Detail>
                                <Detail>
                                    <Label>Condition:</Label>
                                    <Value>{appointment.condition}</Value>
                                </Detail>
                                <Detail>
                                    <Label>Status:</Label>
                                    <Status status={appointment.status}>
                                        {appointment.status}
                                    </Status>
                                </Detail>
                                {appointment.notes && (
                                    <Detail>
                                        <Label>Notes:</Label>
                                        <Value>{appointment.notes}</Value>
                                    </Detail>
                                )}
                                {activeTab === 'history' && (
                                    <HistoryStatus arrived={appointment.physioArrived}>
                                        <i className={`fas fa-${appointment.physioArrived ? 'check-circle' : 'times-circle'}`}></i>
                                        {appointment.physioArrived ? 'You attended this appointment' : 'You missed this appointment'}
                                    </HistoryStatus>
                                )}
                                {appointment.prescriptionFile && (
                                    <Detail>
                                        <Label>Prescription/Report:</Label>
                                        <a
                                            href={`http://localhost:8080/api/appointment/file/${appointment.prescriptionFile}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            style={{ color: '#3498db', textDecoration: 'underline', fontWeight: 500 }}
                                        >
                                            View File
                                        </a>
                                    </Detail>
                                )}
                            </CardBody>
                            {appointment.status === 'pending' && (
                                <ActionButtons>
                                    <ConfirmButton 
                                        onClick={() => handleStatusUpdate(appointment._id, 'confirmed')}
                                    >
                                        Confirm
                                    </ConfirmButton>
                                    <CancelButton 
                                        onClick={() => handleStatusUpdate(appointment._id, 'cancelled')}
                                    >
                                        Decline
                                    </CancelButton>
                                </ActionButtons>
                            )}
                        </AppointmentCard>
                    ))}
                </AppointmentsGrid>
            )}
        </Wrapper>
    );
};

// Styled Components
const Wrapper = styled.div`
    padding: 2rem;
    max-width: 1200px;
    margin: 0 auto;
`;

const Title = styled.h2`
    color: #2c3e50;
    margin-bottom: 1.5rem;
    text-align: center;
    font-size: 1.8rem;
`;

const AppointmentsGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 1.5rem;
`;

const AppointmentCard = styled.div`
    background: white;
    border-radius: 10px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    overflow: hidden;
`;

const CardHeader = styled.div`
    background: ${props => {
        switch(props.status) {
            case 'confirmed': return '#4caf50';
            case 'cancelled': return '#f44336';
            default: return '#2196f3';
        }
    }};
    color: white;
    padding: 1rem;
    display: flex;
    justify-content: space-between;
`;

const AppointmentDate = styled.span`
    font-size: 16px;
    font-weight: 600;
    color: white;
`;

const AppointmentTime = styled.span`
    font-size: 14px;
    font-weight: 500;
    color: white;
    margin-left: 10px;
`;

const CardBody = styled.div`
    padding: 1rem;
`;

const Detail = styled.div`
    margin-bottom: 0.8rem;
`;

const Label = styled.span`
    font-weight: 600;
    color: #666;
    display: block;
    margin-bottom: 0.3rem;
`;

const Value = styled.div`
    color: #2c3e50;
    
    small {
        display: block;
        color: #666;
        font-size: 0.9rem;
        margin-top: 0.2rem;
    }
`;

const PatientValue = styled.div`
    background: #f8f9fa;
    padding: 1rem;
    border-radius: 8px;
    margin-top: 0.5rem;
`;

const PatientName = styled.div`
    font-weight: 600;
    color: #2c3e50;
    font-size: 1.1rem;
    margin-bottom: 0.5rem;
`;

const ContactInfo = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
`;

const ContactItem = styled.div`
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: #5a6c7d;
    
    i {
        color: #3498db;
        width: 16px;
    }
`;

const Status = styled.span`
    display: inline-block;
    padding: 0.3rem 0.8rem;
    border-radius: 15px;
    font-size: 0.9rem;
    background: ${props => {
        switch(props.status) {
            case 'confirmed': return '#e8f5e9';
            case 'cancelled': return '#ffebee';
            default: return '#e3f2fd';
        }
    }};
    color: ${props => {
        switch(props.status) {
            case 'confirmed': return '#2e7d32';
            case 'cancelled': return '#c62828';
            default: return '#1565c0';
        }
    }};
`;

const ActionButtons = styled.div`
    display: flex;
    gap: 1rem;
    padding: 1rem;
    border-top: 1px solid #eee;
`;

const Button = styled.button`
    flex: 1;
    padding: 0.8rem;
    border: none;
    border-radius: 5px;
    font-weight: 600;
    cursor: pointer;
    transition: opacity 0.2s;

    &:hover {
        opacity: 0.9;
    }
`;

const ConfirmButton = styled(Button)`
    background: #4caf50;
    color: white;
`;

const CancelButton = styled(Button)`
    background: #f44336;
    color: white;
`;

const EmptyMessage = styled.div`
    text-align: center;
    padding: 3rem;
    color: #666;
    background: white;
    border-radius: 10px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    margin-top: 2rem;
    font-size: 1.1rem;
`;

const ErrorMessage = styled.div`
    text-align: center;
    padding: 1rem;
    color: #f44336;
    background: #ffebee;
    border-radius: 5px;
    margin: 1rem;
`;

const TabContainer = styled.div`
    display: flex;
    gap: 1rem;
    margin-bottom: 2rem;
    border-bottom: 2px solid #eee;
    padding-bottom: 1rem;
`;

const TabButton = styled.button`
    padding: 0.8rem 1.5rem;
    border: none;
    background: ${props => props.active ? '#3498db' : 'transparent'};
    color: ${props => props.active ? 'white' : '#666'};
    border-radius: 25px;
    cursor: pointer;
    font-weight: 600;
    transition: all 0.3s ease;
    
    &:hover {
        background: ${props => props.active ? '#2980b9' : '#f0f0f0'};
    }
`;

const HistoryFilter = styled.div`
    display: flex;
    justify-content: center;
    gap: 1rem;
    margin-bottom: 1rem;
    padding: 0.5rem;
`;

const FilterButton = styled.button`
    padding: 0.5rem 1rem;
    border: 2px solid #4f9e9d;
    border-radius: 20px;
    background: ${props => props.selected ? '#4f9e9d' : 'transparent'};
    color: ${props => props.selected ? 'white' : '#4f9e9d'};
    cursor: pointer;
    font-size: 0.9rem;
    transition: all 0.3s ease;

    &:hover {
        background: ${props => props.selected ? '#3d7d7c' : '#e6f3f3'};
    }
`;

const HistoryStatus = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 12px;
    border-radius: 6px;
    background: ${props => props.arrived ? '#e8f5e9' : '#ffebee'};
    color: ${props => props.arrived ? '#2e7d32' : '#c62828'};
    margin-top: 10px;
    font-weight: 500;
    font-size: 0.9rem;

    i {
        font-size: 16px;
    }
`;

export default PhysioAppointments;