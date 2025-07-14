import React, { useState, useEffect } from 'react';
import axios from 'axios';
import styled from 'styled-components';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import LogoIcon from '../../assets/svg/Logo';
import LoadingSpinner from '../Elements/LoadingSpinner';

// Add this helper function at the top of the component
const isAppointmentPast = (appointmentDate) => {
    const today = new Date();
    const appDate = new Date(appointmentDate);
    return appDate < today;
};

// Update the getPastAppointments function
const getPastAppointments = (appointments) => {
    const today = new Date();
    return appointments.filter(app => {
        const appDate = new Date(app.date);
        return appDate < today && app.status === 'confirmed';
    });
};

const MyAppointments = () => {
    const navigate = useNavigate();
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [activeTab, setActiveTab] = useState('pending');
    const { user } = useAuth();
    const [historyFilter, setHistoryFilter] = useState('all'); // 'all', 'attended', 'missed'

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
                    console.log('Appointments data:', response.data.appointments);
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

    const handleCancel = async (id) => {
        try {
            const response = await axios.patch(
                `http://localhost:8080/api/appointment/cancel/${id}`,
                {},
                {
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('token')}`
                    }
                }
            );

            if (response.data.success) {
                setAppointments(prevAppointments =>
                    prevAppointments.map(app => 
                        app._id === id ? { ...app, status: 'cancelled' } : app
                    )
                );
            }
        } catch (err) {
            setError(err.response?.data?.msg || 'Failed to cancel appointment');
        }
    };

    const handleStatusUpdate = async (id, status) => {
        try {
            const response = await axios.patch(
                `http://localhost:8080/api/appointment/update-status/${id}`,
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
                        app._id === id ? { ...app, status } : app
                    )
                );
            }
        } catch (err) {
            setError(err.response?.data?.msg || 'Failed to update appointment status');
        }
    };

    // Add this function inside the MyAppointments component
    const handleArrivalUpdate = async (id, arrived) => {
        try {
            const response = await axios.patch(
                `http://localhost:8080/api/appointment/update-arrival/${id}`,
                { arrived },
                {
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('token')}`
                    }
                }
            );

            if (response.data.success) {
                setAppointments(prevAppointments =>
                    prevAppointments.map(app => 
                        app._id === id ? { ...app, physioArrived: arrived } : app
                    )
                );
            }
        } catch (err) {
            setError(err.response?.data?.msg || 'Failed to update arrival status');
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
            
            // Auto-cancel logic for past pending appointments
            if (app.status === 'pending' && appDate < today) {
                handleCancel(app._id); // Auto cancel past pending appointments
                return false;
            }

            if (app.status === activeTab) {
                // For confirmed appointments, only show future appointments
                if (activeTab === 'confirmed') {
                    return appDate >today;
                }
                return true;
            }
            return false;
        });

    // Add this before the return statement
    const sortedFilteredAppointments = [...filteredAppointments].sort((a, b) => {
        return new Date(b.date) - new Date(a.date);
    });

    if (loading) return <LoadingSpinner />;
    if (error) return <ErrorMessage>{error}</ErrorMessage>;

    return (
        <Wrapper>
            <LogoLink to="/" smooth={true}>
                <LogoIcon />
                <LogoText>PhysioCure</LogoText>
            </LogoLink>
            <Title>My Appointments</Title>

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
                <EmptyStateWrapper>
                    <NoAppointments>No {activeTab} appointments found</NoAppointments>
                    {activeTab === 'pending' && (
                        <BookButton onClick={() => navigate('/book-appointment')}>
                            Book an Appointment
                        </BookButton>
                    )}
                </EmptyStateWrapper>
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
                                {user?.role === 'user' ? (
                                    <Detail>
                                        <Label>Physiotherapist:</Label>
                                        <Value>
                                            {appointment.physiotherapistId?.name || 'Not assigned'}
                                            {appointment.physiotherapistId?.specialization && (
                                                <small style={{ display: 'block', color: '#666' }}>
                                                    Specialization: {appointment.physiotherapistId.specialization}
                                                </small>
                                            )}
                                            {appointment.physiotherapistId?.email && (
                                                <small style={{ display: 'block', color: '#666' }}>
                                                    Email: {appointment.physiotherapistId.email}
                                                </small>
                                            )}
                                            {appointment.physiotherapistId?.phone && (
                                                <small style={{ display: 'block', color: '#666' }}>
                                                    Phone: {appointment.physiotherapistId.phone}
                                                </small>
                                            )}
                                        </Value>
                                    </Detail>
                                ) : (
                                    <Detail>
                                        <Label>Patient:</Label>
                                        <Value>
                                            {appointment.userId?.name || 'Unknown'}
                                            <small style={{ display: 'block', color: '#666' }}>
                                                {appointment.userId?.email || 'No email provided'}
                                            </small>
                                        </Value>
                                    </Detail>
                                )}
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
                                {appointment.status === 'confirmed' && isAppointmentPast(appointment.date) && user?.role === 'user' && (
                                    <ArrivalSection>
                                        <Label>Did the physiotherapist arrive?</Label>
                                        <ArrivalButtons>
                                            <ArrivalButton 
                                                selected={appointment.physioArrived === true}
                                                positive
                                                onClick={() => handleArrivalUpdate(appointment._id, true)}
                                                disabled={appointment.physioArrived !== undefined}
                                            >
                                                <i className="fas fa-check"></i> Yes
                                            </ArrivalButton>
                                            <ArrivalButton 
                                                selected={appointment.physioArrived === false}
                                                negative
                                                onClick={() => handleArrivalUpdate(appointment._id, false)}
                                                disabled={appointment.physioArrived !== undefined}
                                            >
                                                <i className="fas fa-times"></i> No
                                            </ArrivalButton>
                                        </ArrivalButtons>
                                        {appointment.physioArrived !== undefined && (
                                            <ArrivalStatus arrived={appointment.physioArrived}>
                                                {appointment.physioArrived ? 
                                                    '✓ Physiotherapist arrived' : 
                                                    '✗ Physiotherapist did not arrive'}
                                            </ArrivalStatus>
                                        )}
                                    </ArrivalSection>
                                )}
                                {activeTab === 'history' && (
                                    <HistoryStatus arrived={appointment.physioArrived}>
                                        <i className={`fas fa-${appointment.physioArrived ? 'check-circle' : 'times-circle'}`}></i>
                                        {appointment.physioArrived ? 'Physiotherapist attended' : 'Physiotherapist did not attend'}
                                    </HistoryStatus>
                                )}
                            </CardBody>
                            {appointment.status === 'pending' && (
                                <ActionButtons>
                                    {user?.role === 'physio' ? (
                                        <>
                                            <ConfirmButton onClick={() => handleStatusUpdate(appointment._id, 'confirmed')}>
                                                Confirm
                                            </ConfirmButton>
                                            <CancelButton onClick={() => handleCancel(appointment._id)}>
                                                Decline
                                            </CancelButton>
                                        </>
                                    ) : (
                                        <CancelButton onClick={() => handleCancel(appointment._id)}>
                                            Cancel Appointment
                                        </CancelButton>
                                    )}
                                </ActionButtons>
                            )}
                        </AppointmentCard>
                    ))}
                </AppointmentsGrid>
            )}
        </Wrapper>
    );
};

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
    margin: 10px 0;
    display: flex;
    align-items: flex-start;
    gap: 8px;
    flex-direction: column;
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

const ConfirmButton = styled.button`
    background: #4caf50;
    color: white;
    border: none;
    border-radius: 5px;
    padding: 0.8rem;
    font-weight: 600;
    cursor: pointer;
    flex: 1;
    transition: opacity 0.2s;
    &:hover { opacity: 0.9; }
`;

const CancelButton = styled.button`
    background: #f44336;
    color: white;
    border: none;
    border-radius: 5px;
    padding: 0.8rem;
    font-weight: 600;
    cursor: pointer;
    flex: 1;
    transition: opacity 0.2s;
    &:hover { opacity: 0.9; }
`;

const EmptyStateWrapper = styled.div`
    text-align: center;
    padding: 3rem;
    color: #666;
    background: white;
    border-radius: 10px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    margin-top: 2rem;
    font-size: 1.1rem;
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

const ErrorMessage = styled.div`
    text-align: center;
    padding: 1rem;
    color: #f44336;
    background: #ffebee;
    border-radius: 5px;
    margin: 1rem;
`;

const ArrivalSection = styled.div`
    padding: 15px;
    border-top: 1px solid #eee;
    background: #f8f9fa;
`;

const ArrivalButtons = styled.div`
    display: flex;
    gap: 10px;
    margin-top: 8px;
`;

const ArrivalButton = styled.button`
    padding: 8px 16px;
    border: none;
    border-radius: 6px;
    cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
    font-weight: 600;
    opacity: ${props => props.disabled ? 0.6 : 1};
    transition: all 0.3s ease;
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    background: ${props => {
        if (props.disabled) return '#e0e0e0';
        if (props.selected) {
            return props.positive ? '#4caf50' : '#f44336';
        }
        return '#fff';
    }};
    color: ${props => props.selected ? '#fff' : props.positive ? '#4caf50' : '#f44336'};
    border: 2px solid ${props => props.positive ? '#4caf50' : '#f44336'};

    &:hover {
        background: ${props => props.disabled ? '#e0e0e0' : 
            props.positive ? '#4caf50' : '#f44336'};
        color: white;
    }

    i {
        font-size: 14px;
    }
`;

const ArrivalStatus = styled.div`
    margin-top: 12px;
    padding: 8px;
    border-radius: 4px;
    text-align: center;
    font-weight: 500;
    background: ${props => props.arrived ? '#e8f5e9' : '#ffebee'};
    color: ${props => props.arrived ? '#2e7d32' : '#c62828'};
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

const LogoLink = styled(Link)`
    display: flex;
    align-items: center;
    gap: 10px;
    text-decoration: none;
    margin-bottom: 2rem;
`;

const LogoText = styled.span`
    font-size: 2rem;
    font-weight: bold;
    color: #3498db;
`;

const NoAppointments = styled.div`
    font-size: 1.2rem;
    color: #888;
    margin-bottom: 1.5rem;
`;

const BookButton = styled.button`
    background: #3498db;
    color: white;
    border: none;
    border-radius: 8px;
    padding: 12px 28px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    margin-top: 1rem;
    transition: background 0.2s;
    &:hover {
        background: #217dbb;
    }
`;

export default MyAppointments;
