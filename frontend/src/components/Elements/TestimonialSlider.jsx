import React from "react";
import Slider from "react-slick";
import styled from "styled-components";
// Components
import TestimonialBox from "../Elements/TestimonialBox";

export default function TestimonialSlider() {
  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    responsive: [
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <SliderWrapper>
      <Slider {...settings}>
        <TestimonialWrapper>
          <TestimonialBox
            text="The physiotherapy sessions have greatly improved my mobility. I can now walk without pain, something I thought I'd never be able to do again."
            author="John S., 2 weeks ago"
          />
        </TestimonialWrapper>
        <TestimonialWrapper>
          <TestimonialBox
            text="After months of suffering from back pain, the physiotherapy treatments have been a game-changer. I’m finally feeling relief!"
            author="Emily T., 1 month ago"
          />
        </TestimonialWrapper>
        <TestimonialWrapper>
          <TestimonialBox
            text="I never thought physiotherapy could help with my posture. The results have been amazing—I feel more aligned and comfortable than ever!"
            author="Mike W., 3 weeks ago"
          />
        </TestimonialWrapper>
        <TestimonialWrapper>
          <TestimonialBox
            text="The team here is so professional and understanding. They made sure I was comfortable throughout the treatment, and the results speak for themselves."
            author="Sophia L., 1 month ago"
          />
        </TestimonialWrapper>
        <TestimonialWrapper>
          <TestimonialBox
            text="I had my doubts about virtual physio, but after experiencing it, I’m a convert. The sessions were effective and convenient!"
            author="David H., 2 weeks ago"
          />
        </TestimonialWrapper>
        <TestimonialWrapper>
          <TestimonialBox
            text="Thanks to the physiotherapy exercises, my knee feels much stronger. I’m now able to get back to running pain-free!"
            author="Rachel P., 1 month ago"
          />
        </TestimonialWrapper>
      </Slider>
    </SliderWrapper>
  );
}

const SliderWrapper = styled.div`
  width: 100%;
  padding: 40px 0;
`;

const TestimonialWrapper = styled.div`
  width: 100%;
  padding: 0 15px;
  display: flex;
  justify-content: center;
  transition: transform 0.3s ease-in-out;

  &:hover {
    transform: translateY(-5px);
  }
`;
