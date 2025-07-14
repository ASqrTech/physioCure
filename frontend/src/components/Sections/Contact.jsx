import React, { useState } from "react";
import styled from "styled-components";
// Assets
import ContactImg2 from "../../assets/img/contact-2.png";

export default function Contact() {
  const [formData, setFormData] = useState({
    fname: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    let formErrors = {};
    if (!formData.fname) formErrors.fname = "Full name is required.";
    if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) {
      formErrors.email = "A valid email is required.";
    }
    if (!formData.message) formErrors.message = "Message cannot be empty.";
    return formErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formErrors = validateForm();
    if (Object.keys(formErrors).length === 0) {
      setIsSubmitting(true);
      alert("Message sent successfully! 😊");
      console.log("Submitted Form:", formData);
      // You can replace the next line with actual form submission logic
      setTimeout(() => {
        setIsSubmitting(false);
        setFormData({
          fname: "",
          email: "",
          subject: "",
          message: "",
        });
      }, 2000);
    } else {
      setErrors(formErrors);
    }
  };

  return (
    <Wrapper id="contact">
      <div className="lightBg">
        <div className="container">
          <HeaderInfo>
            <h1 className="font40 extraBold">Get in Touch With Our Experts</h1>
            <p className="font13">
              We're here to help you move better and live pain-free. Whether you need help booking a session or have a question,
              <br />our friendly team of physiotherapists is ready to assist you.
            </p>
          </HeaderInfo>
          <div className="row" style={{ paddingBottom: "30px" }}>
            <div className="col-xs-12 col-sm-12 col-md-6 col-lg-6">
              <Form onSubmit={handleSubmit}>
                <label className="font13">Full Name:</label>
                <input
                  type="text"
                  id="fname"
                  name="fname"
                  value={formData.fname}
                  onChange={handleChange}
                  className="font20"
                />
                {errors.fname && <ErrorText>{errors.fname}</ErrorText>}

                <label className="font13">Email Address:</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="font20"
                />
                {errors.email && <ErrorText>{errors.email}</ErrorText>}

                <label className="font13">Phone Number:</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="font20"
                />

                <label className="font13">Message:</label>
                <textarea
                  rows="4"
                  cols="50"
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="font20"
                  placeholder="Tell us about your condition or ask any question..."
                />
                {errors.message && <ErrorText>{errors.message}</ErrorText>}

                <SumbitWrapper className="flex">
                  <a
                    href={`mailto:keerthisuper99@gmail.com?subject=${encodeURIComponent(formData.subject || 'Contact from Physio App')}&body=${encodeURIComponent(
                      `Name: ${formData.fname}\nEmail: ${formData.email}\n\n${formData.message}`
                    )}`}
                    style={{
                      display: 'inline-block',
                      background: '#2e8b8e',
                      color: '#fff',
                      padding: '15px',
                      borderRadius: '8px',
                      textDecoration: 'none',
                      fontWeight: 'bold',
                      width: '100%',
                      textAlign: 'center'
                    }}
                    onClick={e => {
                      const formErrors = validateForm();
                      if (Object.keys(formErrors).length > 0) {
                        e.preventDefault();
                        setErrors(formErrors);
                      }
                    }}
                  >
                    Send Message
                  </a>
                </SumbitWrapper>
              </Form>
            </div>
            <div className="col-xs-12 col-sm-12 col-md-6 col-lg-6 flex">
              <ContactImgBox>
                <img src={ContactImg2} alt="physiotherapy" className="radius6" />
                <ContactDetails>
                  <h3>Visit Our Clinic</h3>
                  <p>123 PhysioCare Avenue, Wellness City</p>
                  <p>Email: contact@physiocare.com</p>
                  <p>Phone: +1 234 567 890</p>
                </ContactDetails>
              </ContactImgBox>
            </div>
            <div className="col-xs-12 col-sm-12 col-md-6 col-lg-6" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <a
                href="mailto:keerthisuper99@gmail.com?subject=Contact%20from%20Physio%20App&body=Hi, I would like to get in touch regarding..."
                style={{
                  display: 'inline-block',
                  background: '#2e8b8e',
                  color: '#fff',
                  padding: '18px 32px',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  fontWeight: 'bold',
                  fontSize: '1.2rem',
                  textAlign: 'center'
                }}
              >
                Email Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  width: 100%;
  background-color: #f9f9f9;
  padding: 50px 0;
`;

const HeaderInfo = styled.div`
  padding: 70px 0 30px 0;
  text-align: center;
  h1 {
    color: #333;
  }
  p {
    color: #555;
    line-height: 1.6;
  }
`;

const Form = styled.form`
  padding: 50px;
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0px 5px 15px rgba(0, 0, 0, 0.1);
  input,
  textarea {
    width: 100%;
    border: 1px solid #ddd;
    border-radius: 8px;
    height: 40px;
    margin-bottom: 20px;
    padding: 10px;
    font-size: 16px;
    outline: none;
    transition: border-color 0.3s;
  }
  input:focus,
  textarea:focus {
    border-color: rgb(0, 251, 255);
  }
  textarea {
    min-height: 120px;
  }
`;

const ButtonInput = styled.input`
  border: none;
  background-color: #2e8b8e;
  width: 100%;
  padding: 15px;
  color: #fff;
  font-weight: bold;
  border-radius: 8px;
  transition: 0.3s;
  cursor: pointer;
  :hover {
    background-color: #2e8b8e;
  }
  &:disabled {
    background-color: #a2c8c7;
    cursor: not-allowed;
  }
`;

const ErrorText = styled.p`
  color: red;
  font-size: 12px;
  margin: 5px 0;
`;

const ContactImgBox = styled.div`
  width: 100%;
  max-width: 500px;
  margin: 30px auto;
  img {
    width: 100%;
    height: auto;
    border-radius: 12px;
    box-shadow: 0px 5px 15px rgba(0, 0, 0, 0.1);
  }
`;

const ContactDetails = styled.div`
  margin-top: 20px;
  text-align: center;
  h3 {
    font-size: 1.5rem;
    font-weight: bold;
    margin-bottom: 10px;
    color: #333;
  }
  p {
    font-size: 1rem;
    margin: 5px 0;
    color: #555;
  }
`;

const SumbitWrapper = styled.div`
  margin-top: 20px;
  @media (max-width: 991px) {
    width: 100%;
    margin-bottom: 50px;
  }
`;
