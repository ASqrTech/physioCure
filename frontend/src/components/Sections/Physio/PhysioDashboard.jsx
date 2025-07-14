import React, { useEffect, useState } from 'react';
import axios from 'axios';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import PhysioNavbar from '../../Nav/PhysioNavbar';

const Container = styled.div`
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
  background: linear-gradient(to bottom, #f8f9fa, #ffffff);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const PhysioGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  padding: 1rem;
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  justify-content: center;

  @media (min-width: 1024px) {
    grid-template-columns: minmax(300px, 450px);
  }
`;

const PhysioCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  border: 1px solid #eaeaea;
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  margin: 0 auto;
  width: 100%;
  max-width: 450px;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 6px 12px rgba(52, 152, 219, 0.2);
  }
`;

const PhysioName = styled.h3`
  color: #2c3e50;
  margin: 0 0 0.8rem 0;
  font-size: 1.3rem;
  font-weight: 600;
  border-bottom: 2px solid #eaeaea;
  padding-bottom: 0.6rem;
`;

const PhysioDetail = styled.p`
  color: #5a6c7d;
  margin: 0.3rem 0;
  font-size: 0.95rem;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.4rem 0;
  
  i {
    color: #3498db;
    font-size: 1rem;
    width: 18px;
  }

  &:hover {
    color: #2c3e50;
  }
`;

const Badge = styled.span`
  background: #3498db;
  color: white;
  padding: 0.3rem 0.8rem;
  border-radius: 16px;
  font-size: 0.85rem;
  display: inline-block;
  margin-bottom: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.5px;
  box-shadow: 0 2px 4px rgba(52, 152, 219, 0.2);
  
  &:hover {
    background: #2980b9;
    transform: scale(1.03);
  }
`;

const ErrorMessage = styled.p`
  color: #e74c3c;
  text-align: center;
  padding: 1rem;
  background: #fdf0ed;
  border-radius: 8px;
  margin: 1rem 0;
  font-size: 1rem;
  border: 1px solid #fadbd8;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
  padding-top: 1rem;
  border-top: 2px solid #e9ecef;
  position: sticky;
  bottom: 0;
  background: white;
  padding: 1rem 0;
  z-index: 1;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const ActionButton = styled.button`
  padding: 1rem 1.5rem;
  border-radius: 10px;
  border: none;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;

  &.edit {
    background: #4f9e9d;
    color: white;
    &:hover { 
      background: #3d7f7e;
      transform: translateY(-2px);
    }
  }

  &.delete {
    background: #e53e3e;
    color: white;
    &:hover { 
      background: #c53030;
      transform: translateY(-2px);
    }
  }

  @media (max-width: 768px) {
    width: 100%;
  }
`;

const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 2rem;
  overflow-y: auto;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: white;
  padding: 2.5rem;
  border-radius: 16px;
  width: 95%;
  max-width: 600px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  margin: 2rem auto;
  max-height: 90vh;
  overflow-y: auto;
  
  @media (max-width: 768px) {
    padding: 1.5rem;
    width: 90%;
    margin: 1rem auto;
  }

  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-track {
    background: #f8f9fa;
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: #4f9e9d;
    border-radius: 4px;
    
    &:hover {
      background: #3d7f7e;
    }
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  
  h3 {
    position: sticky;
    top: 0;
    background: white;
    padding: 1rem 0;
    margin: -1rem 0 1rem 0;
    border-bottom: 2px solid #4f9e9d;
    color: #2c3e50;
    font-size: 1.5rem;
    z-index: 1;
    text-align: center;
  }
`;

const Input = styled.input`
  padding: 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background-color: white;

  &:focus {
    border-color: #4f9e9d;
    outline: none;
    box-shadow: 0 0 0 4px rgba(79, 158, 157, 0.1);
  }

  &::placeholder {
    color: #a0aec0;
  }

  ${props => props.as === 'textarea' && `
    min-height: 100px;
    resize: vertical;
  `}
`;

const AvailabilitySection = styled.div`
  margin-top: 1rem;
  padding: 1.5rem;
  background: #f8f9fa;
  border-radius: 12px;
  border: 2px solid #e9ecef;
  transition: all 0.3s ease;

  &:hover {
    border-color: #4f9e9d;
  }

  h4 {
    color: #2c3e50;
    margin-bottom: 1.5rem;
    font-size: 1.2rem;
    text-align: center;
    position: relative;
    padding-bottom: 0.5rem;

    &:after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 50px;
      height: 2px;
      background: #4f9e9d;
    }
  }

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const DaySchedule = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 1rem;
  align-items: center;
  margin-bottom: 1rem;
  padding: 1rem;
  border-radius: 8px;
  background: white;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 4px 8px rgba(79, 158, 157, 0.15);
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    text-align: center;
  }
`;

const TimeInput = styled.input`
  padding: 0.8rem;
  border: 2px solid ${props => props.disabled ? '#e0e0e0' : '#cbd5e0'};
  border-radius: 8px;
  width: 100%;
  font-size: 0.95rem;
  color: ${props => props.disabled ? '#a0aec0' : '#2d3748'};
  background: ${props => props.disabled ? '#f7fafc' : 'white'};
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #4f9e9d;
    box-shadow: 0 0 0 3px rgba(79, 158, 157, 0.1);
  }

  @media (max-width: 768px) {
    max-width: 200px;
    margin: 0 auto;
  }
`;

const DayCheckbox = styled.input`
  margin-right: 0.8rem;
  width: 18px;
  height: 18px;
  cursor: pointer;
  accent-color: #4f9e9d;
`;

const DayLabel = styled.label`
  display: flex;
  align-items: center;
  font-weight: 500;
  color: #2d3748;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 6px;
  transition: all 0.3s ease;

  &:hover {
    background: #f7fafc;
  }

  @media (max-width: 768px) {
    justify-content: center;
    margin-bottom: 0.5rem;
  }
`;

const StyledHeader = styled.div`
  width: 100%;
  text-align: center;
  margin: 2rem 0;
`;

const validateTimeRange = (startTime, endTime) => {
  if (!startTime || !endTime) return true;
  const start = new Date(`2000-01-01T${startTime}`);
  const end = new Date(`2000-01-01T${endTime}`);
  return start < end;
};

const PhysioDashboard = () => {
  const navigate = useNavigate();
  const [physios, setPhysios] = useState([]);
  const [filteredPhysios, setFilteredPhysios] = useState([]);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPhysio, setEditingPhysio] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    specialization: '',
    consultationFee: '',
    city: '',
    bio: '',
    availabilitySchedule: [
      { day: 'Monday', startTime: '', endTime: '', isAvailable: false },
      { day: 'Tuesday', startTime: '', endTime: '', isAvailable: false },
      { day: 'Wednesday', startTime: '', endTime: '', isAvailable: false },
      { day: 'Thursday', startTime: '', endTime: '', isAvailable: false },
      { day: 'Friday', startTime: '', endTime: '', isAvailable: false },
      { day: 'Saturday', startTime: '', endTime: '', isAvailable: false },
      { day: 'Sunday', startTime: '', endTime: '', isAvailable: false }
    ]
  });
  const { user } = useAuth();

  useEffect(() => {
    const fetchPhysioByEmail = async () => {
      try {
        const token = localStorage.getItem('token');
        const userEmail = user?.email;

        // if (!token || !userEmail) {
        //   throw new Error('Authentication information missing!');
        // }

        const response = await axios.get(`http://localhost:8080/api/physio/profile/email/${userEmail}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.data.success) {
          setPhysios([response.data.physio]);
          setFilteredPhysios([response.data.physio]);
        }
      } catch (err) {
        console.error('Error fetching physio profile:', err);
        if (err.response?.status === 401) {
          navigate('/login');
        }
        setError(err.message || 'Failed to fetch physiotherapist profile');
      }
    };

    fetchPhysioByEmail();
  }, [navigate, user?.email]);

  const handleEdit = (physio) => {
    const defaultSchedule = [
      'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'
    ].map(day => ({
      day,
      startTime: '09:00',
      endTime: '17:00',
      isAvailable: false
    }));

    const existingSchedule = physio.availabilitySchedule || [];
    const availabilitySchedule = defaultSchedule.map(defaultDay => {
      const existingDay = existingSchedule.find(s => s.day === defaultDay.day);
      if (existingDay) {
        return {
          ...existingDay,
          isAvailable: true
        };
      }
      return defaultDay;
    });

    setEditingPhysio(physio);
    setFormData({
      name: physio.name || '',
      email: physio.email || '',
      phone: physio.phone || '',
      specialization: physio.specialization || '',
      consultationFee: physio.consultationFee || '',
      city: physio.location?.city || '',
      bio: physio.bio || '',
      availabilitySchedule
    });
    setIsModalOpen(true);
  };

  const handleAvailabilityChange = (index, field, value) => {
    const newSchedule = [...formData.availabilitySchedule];

    if (field === 'isAvailable' && !value) {
      newSchedule[index] = {
        ...newSchedule[index],
        isAvailable: false,
        startTime: '09:00',
        endTime: '17:00'
      };
    } else {
      newSchedule[index] = { ...newSchedule[index], [field]: value };

      if ((field === 'startTime' || field === 'endTime') &&
        !validateTimeRange(newSchedule[index].startTime, newSchedule[index].endTime)) {
        alert('End time must be after start time');
        return;
      }
    }

    setFormData({ ...formData, availabilitySchedule: newSchedule });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      };

      const updateData = {
        name: formData.name,
        email: formData.email,
        specialization: formData.specialization,
        phone: formData.phone,
        consultationFee: Number(formData.consultationFee),
        location: {
          city: formData.city
        },
        bio: formData.bio,
        availabilitySchedule: formData.availabilitySchedule
          .filter(schedule => schedule.isAvailable)
          .map(({ day, startTime, endTime }) => ({
            day,
            startTime,
            endTime
          }))
      };

      const response = await axios.put(
        `http://localhost:8080/api/physio/update/${editingPhysio._id}`,
        updateData,
        config
      );

      if (response.data.success) {
        setPhysios(physios.map(p =>
          p._id === editingPhysio._id ? response.data.physio : p
        ));
        alert('Updated successfully!');
        setIsModalOpen(false);
        setEditingPhysio(null);
      }
    } catch (err) {
      console.error('Update error:', err);
      alert(err.response?.data?.msg || 'Failed to update physiotherapist');
    }
  };

  if (error) return (
    <Container>
      <ErrorMessage>{error}</ErrorMessage>
    </Container>
  );

  return (
    <Container>
      <PhysioNavbar />
      <br></br>
      <br></br>
      <br></br>
      <StyledHeader>
        <h1>My Profile</h1>
      </StyledHeader>
      <PhysioGrid>
        {filteredPhysios.map((physio) => (
          <PhysioCard key={physio._id}>
            <PhysioName>{physio.name}</PhysioName>
            <Badge>{physio.specialization}</Badge>
            <PhysioDetail>
              <i className="fas fa-envelope"></i>
              {physio.email}
            </PhysioDetail>
            
            <PhysioDetail>
              <i className="fas fa-map-marker-alt"></i>
              {physio.location?.city || 'N/A'}
            </PhysioDetail>
            <PhysioDetail>
              <i className="fas fa-money-bill-wave"></i>
              ${physio.consultationFee || 'N/A'}/session
            </PhysioDetail>
            <PhysioDetail>
              <i className="fas fa-star"></i>
              {physio.rating?.average || 'No ratings'} ({physio.rating?.count || 0} reviews)
            </PhysioDetail>
            {physio.availabilitySchedule && physio.availabilitySchedule.length > 0 && (
              <PhysioDetail>
                <i className="fas fa-calendar"></i>
                Available: {physio.availabilitySchedule.map(schedule =>
                  `${schedule.day} (${schedule.startTime}-${schedule.endTime})`
                ).join(', ')}
              </PhysioDetail>
            )}
            <ActionButtons>
              <ActionButton
                className="edit"
                onClick={() => handleEdit(physio)}
              >
                <i className="fas fa-edit"></i> Edit Profile
              </ActionButton>
            </ActionButtons>
          </PhysioCard>
        ))}
      </PhysioGrid>


      {isModalOpen && (
        <Modal onClick={() => setIsModalOpen(false)}>
          <ModalContent onClick={e => e.stopPropagation()}>
            <Form onSubmit={handleSubmit}>
              <h3>{editingPhysio ? 'Edit Physiotherapist' : 'Add Physiotherapist'}</h3>

              <Input
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />

              <Input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />

              <Input
                type="text"
                placeholder="Phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />

              <Input
                type="text"
                placeholder="Specialization"
                value={formData.specialization}
                onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                required
              />

              <Input
                type="number"
                placeholder="Consultation Fee"
                value={formData.consultationFee}
                onChange={(e) => setFormData({ ...formData, consultationFee: e.target.value })}
              />

              <Input
                type="text"
                placeholder="City"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              />

              <Input
                as="textarea"
                placeholder="Bio"
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              />

              <AvailabilitySection>
                <h4>Availability Schedule</h4>
                {formData.availabilitySchedule.map((schedule, index) => (
                  <DaySchedule key={schedule.day}>
                    <DayLabel>
                      <DayCheckbox
                        type="checkbox"
                        checked={schedule.isAvailable}
                        onChange={(e) => handleAvailabilityChange(index, 'isAvailable', e.target.checked)}
                      />
                      {schedule.day}
                    </DayLabel>
                    <TimeInput
                      type="time"
                      value={schedule.startTime}
                      onChange={(e) => handleAvailabilityChange(index, 'startTime', e.target.value)}
                      disabled={!schedule.isAvailable}
                      required={schedule.isAvailable}
                    />
                    <TimeInput
                      type="time"
                      value={schedule.endTime}
                      onChange={(e) => handleAvailabilityChange(index, 'endTime', e.target.value)}
                      disabled={!schedule.isAvailable}
                      required={schedule.isAvailable}
                    />
                  </DaySchedule>
                ))}
              </AvailabilitySection>

              <ActionButtons>
                <ActionButton type="submit" className="edit">
                  {editingPhysio ? 'Update' : 'Add'}
                </ActionButton>
                <ActionButton
                  type="button"
                  className="delete"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </ActionButton>
              </ActionButtons>
            </Form>
          </ModalContent>
        </Modal>
      )}
    </Container>
  );
};

export default PhysioDashboard;
