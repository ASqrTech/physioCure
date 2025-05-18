import React from "react";
import styled from "styled-components";
import BlogBox from "../Elements/BlogBox";
import TestimonialSlider from "../Elements/TestimonialSlider";

export default function Blog() {
  return (
    <Wrapper id="blog">
      <Section>
        <div className="container">
          <HeaderInfo>
            <h1>Physio Tips & Recovery Stories</h1>
          </HeaderInfo>
          <BlogGrid>
            {blogData.map((item, index) => (
              <BlogCard key={index}>
                <BlogBox
                  title={item.title}
                  text={item.text}
                  tag={item.tag}
                  author={item.author}
                  action={() => alert("clicked")}
                />
              </BlogCard>
            ))}
          </BlogGrid>
        </div>
      </Section>

      <Testimonials>
        <div className="container">
          <HeaderInfo>
            <h1>What Our Clients Say</h1>
            <p>
              Hear from our patients—how physiotherapy changed their lives for the better.
              <br />
              Real stories. Real recoveries.
            </p>
          </HeaderInfo>
          <TestimonialSlider />
        </div>
      </Testimonials>
    </Wrapper>
  );
}

const blogData = [
  {
    title: "5 Simple Stretches for Office Workers",
    text: "Sitting all day? Try these stretches to relieve tension in your back and neck!",
    tag: "wellness",
    author: "Dr. Nisha Rao, 3 days ago",
  },
  {
    title: "Recovering from ACL Surgery",
    text: "A journey through the key stages of ACL rehab, from day one to full recovery.",
    tag: "rehab",
    author: "John D., 1 week ago",
  },
  {
    title: "Posture Correction at Home",
    text: "Discover easy posture-improving habits that can help reduce chronic pain.",
    tag: "posture",
    author: "Team PhysioCare, 5 days ago",
  },
  {
    title: "How to Ice an Injury Effectively",
    text: "Learn when and how to apply ice for maximum recovery after a strain or sprain.",
    tag: "first-aid",
    author: "Dr. Anil Kumar, 2 days ago",
  },
  {
    title: "Virtual Physio: What to Expect",
    text: "Your first virtual physio session? Here’s what you need to know and prepare.",
    tag: "telehealth",
    author: "Physio Team, 4 days ago",
  },
  {
    title: "Core Strength for Lower Back Pain",
    text: "Build a stronger core to support your spine and ease lower back discomfort.",
    tag: "core-training",
    author: "Sarah Lee, 1 week ago",
  },
];

// 🌟 Styled Components
const Wrapper = styled.section`
  width: 100%;
  background-color: #f9fafb;
`;

const Section = styled.div`
  padding: 80px 20px;
  background-color: #f0f4f8;
`;

const Testimonials = styled.div`
  background-color: #e6f4f1;
  padding: 80px 20px;
`;

const HeaderInfo = styled.div`
  text-align: center;
  margin-bottom: 50px;

  h1 {
    font-size: 2.8rem;
    color: #102a43;
    font-weight: 800;
    margin-bottom: 10px;
  }

  p {
    font-size: 1.1rem;
    color: #334e68;
    max-width: 700px;
    margin: 0 auto;
    line-height: 1.6;
  }

  @media (max-width: 768px) {
    h1 {
      font-size: 2rem;
    }

    p {
      font-size: 1rem;
    }
  }
`;

const BlogGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 35px;
`;

const BlogCard = styled.div`
  background: white;
  padding: 25px;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 16px 32px rgba(0, 0, 0, 0.1);
    background-color: #eef6fa;
  }
`;
