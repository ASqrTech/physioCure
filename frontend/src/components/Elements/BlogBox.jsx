import React from "react";
import styled from "styled-components";

export default function BlogBox({ tag, title, text, action, author }) {
  return (
    <WrapperBtn onClick={action}>
      <Wrapper>
        <Title>{title}</Title>
        <Text>{text}</Text>
        <Author>{author}</Author>
      </Wrapper>
    </WrapperBtn>
  );
}

const Wrapper = styled.div`
  width: 100%;
  text-align: left;
  padding: 20px 30px;
  margin-top: 30px;
  background-color: #f0f8ff;
  border-radius: 8px;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.1);
`;

const WrapperBtn = styled.button`
  border: none;
  outline: none;
  background-color: transparent;
  width: 100%;
  cursor: pointer;
  transition: opacity 0.3s ease;

  &:hover {
    opacity: 0.7;
  }
`;

const Title = styled.h3`
  font-size: 20px;
  font-weight: 800;
  margin: 0;
`;

const Text = styled.p`
  font-size: 13px;
  padding: 30px 0;
  margin: 0;
`;

const Author = styled.p`
  font-size: 13px;
  font-weight: 800;
  margin: 0;
`;
