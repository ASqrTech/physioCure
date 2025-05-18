import React from "react";
import styled from "styled-components";
// Assets
import QuoteIcon from "../../assets/svg/Quotes";

export default function TestimonialBox({ text, author }) {
  return (
    <Wrapper>
      <QuoteWrapper>
        <QuoteIcon />
      </QuoteWrapper>
      <Text>{text}</Text>
      <Author>
        <em>{author}</em>
      </Author>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  width: 100%;
  padding: 30px 40px;
  margin-top: 30px;
  background-color: rgb(64, 137, 137);
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 8px 15px rgba(0, 0, 0, 0.2);
  }
`;

const QuoteWrapper = styled.div`
  position: relative;
  top: -40px;
`;

const Text = styled.p`
  color: white;
  font-size: 13px;
  padding-bottom: 30px;
  font-style: italic;
`;

const Author = styled.p`
  color: orange;
  font-size: 13px;
  align-self: flex-end;
  font-weight: bold;
  margin-top: 10px;
`;
