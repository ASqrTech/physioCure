import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import LogoIcon from '../../assets/svg/Logo';
import axios from 'axios';



const generateTimeSlots = (startTime, endTime) => {
    const slots = [];
    const [startHour] = startTime.split(':').map(Number);
    const [endHour] = endTime.split(':').map(Number);

    for (let hour = startHour; hour < endHour; hour++) {
        slots.push(`${hour.toString().padStart(2, '0')}:00`);
        slots.push(`${hour.toString().padStart(2, '0')}:30`);
    }
    return slots;
};

const ConsultationBooking = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [physios, setPhysios] = useState([]);
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: '',
        date: '',
        time: '',
        condition: '',
        physiotherapistId: '', // Changed from physiotherapist
        notes: ''
    });
    const [availableSlots, setAvailableSlots] = useState([]);
    const [file, setFile] = useState(null); // Add to your formData state

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleFileChange = (e) => { // Add this handler
        setFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            const selectedDate = new Date(formData.date);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            
            // Date validation
            if (selectedDate < today) {
                alert('Please select a future date');
                return;
            }

            // Phone validation
            const phoneRegex = /^\+?[\d\s-]{10,}$/;
            if (!formData.phone || !phoneRegex.test(formData.phone)) {
                alert('Please enter a valid phone number (minimum 10 digits)');
                return;
            }

            const formPayload = new FormData();
            formPayload.append('physiotherapistId', formData.physiotherapistId);
            formPayload.append('date', formData.date);
            formPayload.append('time', formData.time);
            formPayload.append('condition', formData.condition);
            formPayload.append('notes', formData.notes);
            formPayload.append('phone', formData.phone.trim());
            formPayload.append('name', formData.name);
            formPayload.append('email', formData.email);
            if (file) {
                formPayload.append('prescription', file);
            }

            try {
                const response = await axios.post(
                    'http://localhost:8080/api/appointment/create',
                    formPayload,
                    {
                        headers: {
                            'Authorization': `Bearer ${localStorage.getItem('token')}`,
                            'Content-Type': 'multipart/form-data'
                        }
                    }
                );

                if (response.data.success) {
                    alert('Appointment booked successfully!');
                    navigate('/appointments');
                }
            } catch (error) {
                console.error('Appointment creation error:', error);
                const errorMessage = error.response?.data?.msg || 'Failed to book appointment';
                alert(errorMessage);
            }
        } catch (error) {
            console.error('Appointment creation error:', error);
            const errorMessage = error.response?.data?.msg || 'Failed to book appointment';
            alert(errorMessage);
        }
    };

    useEffect(() => {
        const checkAvailability = async () => {
            if (formData.physiotherapistId && formData.date) {
                try {
                    const response = await axios.get(
                        `http://localhost:8080/api/physio/availability/${formData.physiotherapistId}`,
                        {
                            params: {
                                date: formData.date
                            },
                            headers: {
                                'Authorization': `Bearer ${localStorage.getItem('token')}`
                            }
                        }
                    );

                    if (response.data.success) {
                        const { availabilitySchedule } = response.data;
                        const dayOfWeek = new Date(formData.date)
                            .toLocaleString('en-us', { weekday: 'long' });
                        
                        const daySchedule = availabilitySchedule
                            .find(schedule => schedule.day === dayOfWeek);

                        if (daySchedule) {
                            const slots = generateTimeSlots(daySchedule.startTime, daySchedule.endTime);
                            setAvailableSlots(slots);
                        } else {
                            setAvailableSlots([]);
                        }
                    }
                } catch (error) {
                    console.error('Error fetching availability:', error);
                    setAvailableSlots([]);
                }
            }
        };

        checkAvailability();
    }, [formData.physiotherapistId, formData.date]);

    useEffect(() => {
        const fetchPhysios = async () => {
            try {
                const response = await axios.get('http://localhost:8080/api/physio/all', {
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('token')}`
                    }
                });

                if (response.data.success) {
                    setPhysios(response.data.physios);
                }
            } catch (error) {
                console.error('Error fetching physiotherapists:', error);
                alert('Failed to load physiotherapists');
            }
        };

        fetchPhysios();
    }, []);

    const TimeSelectSection = () => (
        <FormGroup>
            <Label htmlFor="time">Preferred Time</Label>
            <Select
                id="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
                disabled={!formData.date || !formData.physiotherapistId}
            >
                <option value="">Select a time slot</option>
                {availableSlots.map(slot => (
                    <option key={slot} value={slot}>
                        {slot}
                    </option>
                ))}
            </Select>
        </FormGroup>
    );

    return (
        <BookingSection>
            <Container>
                <Brand to="/">
                    <LogoIcon />
                    <BrandText>PhysioCure</BrandText>
                </Brand>
                <Subtitle>Let's start your journey to recovery</Subtitle>

                <BookingForm onSubmit={handleSubmit}>
                    <FormRow>
                        <FormGroup>
                            <Label htmlFor="name">Full Name</Label>
                            <Input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label htmlFor="email">Email Address</Label>
                            <Input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                readOnly
                                disabled
                            />
                        </FormGroup>
                    </FormRow>

                    <FormGroup>
                        <Label htmlFor="phone">Phone Number*</Label>
                        <TextArea
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="Briefly describe your condition or symptoms"
                            required
                        />
                    </FormGroup>

                    <FormRow>
                        <FormGroup>
                            <Label htmlFor="date">Preferred Date</Label>
                            <Input
                                type="date"
                                id="date"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                min={new Date().toISOString().split('T')[0]}
                                required
                            />
                        </FormGroup>
                        <TimeSelectSection />
                    </FormRow>

                    <FormGroup>
                        <Label htmlFor="physiotherapistId">Select Physiotherapist</Label>
                        <Select
                            id="physiotherapistId"
                            name="physiotherapistId"
                            value={formData.physiotherapistId}
                            onChange={handleChange}
                            required
                        >
                            <option value="" disabled>Select a physiotherapist</option>
                            {physios.map(physio => (
                                <option key={physio._id} value={physio._id}>
                                    {physio.name} - {physio.specialization} (${physio.consultationFee}/session)
                                </option>
                            ))}
                        </Select>
                    </FormGroup>

                    <FormGroup>
                        <Label htmlFor="condition">Medical Condition</Label>
                        <TextArea
                            id="condition"
                            name="condition"
                            value={formData.condition}
                            onChange={handleChange}
                            placeholder="Briefly describe your condition or symptoms"
                            required
                        />
                    </FormGroup>

                    <FormGroup>
                        <Label htmlFor="notes">Additional Notes</Label>
                        <TextArea
                            id="notes"
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            placeholder="Any additional information you'd like to share"
                        />
                    </FormGroup>

                    <FormGroup>
                        <Label htmlFor="prescription">Upload Prescription (PDF/Image)</Label>
                        <Input
                            type="file"
                            id="prescription"
                            name="prescription"
                            accept=".pdf,image/*"
                            onChange={handleFileChange}
                        />
                    </FormGroup>

                    <SubmitButton type="submit">Book Consultation</SubmitButton>
                </BookingForm>
            </Container>
        </BookingSection>
    );
};

const BookingSection = styled.section`
    padding: 20px;
    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
`;

const Container = styled.div`
    max-width: 700px;
    margin: 0 auto;
    padding: 0 20px;
`;

const Subtitle = styled.p`
    text-align: center;
    color: #636e72;
    font-size: 1.1rem;
    margin-bottom: 40px;
`;

const BookingForm = styled.form`
    background: white;
    padding: 50px 40px;
    border-radius: 20px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.1);
`;

const FormGroup = styled.div`
    margin-bottom: 25px;
`;

const FormRow = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;

    @media (max-width: 768px) {
        grid-template-columns: 1fr;
    }
`;

const Label = styled.label`
    display: block;
    margin-bottom: 8px;
    color: #2d3436;
    font-weight: 500;
`;

const Input = styled.input`
    width: 100%;
    padding: 12px 15px;
    border: 2px solid #e0e0e0;
    border-radius: 10px;
    font-size: 16px;
    transition: all 0.3s ease;

    &:focus {
        border-color: #4f9e9d;
        outline: none;
        box-shadow: 0 0 0 4px rgba(79, 158, 157, 0.1);
    }

    &:disabled {
        background-color: #f8f9fa;
        cursor: not-allowed;
    }
`;

const TextArea = styled.textarea`
    width: 100%;
    padding: 12px 15px;
    border: 2px solid #e0e0e0;
    border-radius: 10px;
    font-size: 16px;
    min-height: 100px;
    resize: vertical;
    transition: all 0.3s ease;

    &:focus {
        border-color: #4f9e9d;
        outline: none;
        box-shadow: 0 0 0 4px rgba(79, 158, 157, 0.1);
    }
`;

const SubmitButton = styled.button`
    width: 100%;
    padding: 15px;
    background: #4f9e9d;
    color: white;
    border: none;
    border-radius: 10px;
    font-size: 18px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
        background: #3d7f7e;
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(79, 158, 157, 0.3);
    }

    &:active {
        transform: translateY(0);
    }
`;

const Brand = styled(Link)`
    display: flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    margin-bottom: 30px;

    svg {
        width: 45px;
        height: 45px;
    }
`;

const BrandText = styled.h1`
    margin-left: 15px;
    font-size: 24px;
    font-weight: 800;
    color: #4f9e9d;
    font-family: 'Poppins', sans-serif;
`;

const Select = styled.select`
    width: 100%;
    padding: 12px 15px;
    border: 2px solid #e0e0e0;
    border-radius: 10px;
    font-size: 16px;
    transition: all 0.3s ease;
    background-color: white;
    cursor: pointer;
    appearance: none;
    background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
    background-repeat: no-repeat;
    background-position: right 15px center;
    background-size: 1em;

    &:focus {
        border-color: #4f9e9d;
        outline: none;
        box-shadow: 0 0 0 4px rgba(79, 158, 157, 0.1);
    }

    &:hover {
        border-color: #4f9e9d;
    }

    option {
        padding: 10px;
        font-size: 16px;
        &:hover {
            background-color: #f5f5f5;
        }
        &:checked {
            background-color: #4f9e9d;
            color: white;
        }
    }
`;


export default ConsultationBooking;
