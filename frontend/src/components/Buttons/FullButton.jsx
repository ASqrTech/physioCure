import React from "react";
import styled from "styled-components";

export default function FullButton({ title, action, border }) {
  return (
    <Wrapper onClick={action} $border={border}>
      {title}
    </Wrapper>
  );
}

const Wrapper = styled.button`
  border: 1px solid ${(props) => (props.$border ? "#6c9a8b" : "#2e8b8e")};
  background-color: ${(props) => (props.$border ? "transparent" : "#2e8b8e")};
  width: 100%;
  padding: 15px;
  outline: none;
  color: ${(props) => (props.$border ? "#6c9a8b" : "#ffffff")};
  cursor: pointer;
  border-radius: 8px;
  transition: all 0.3s ease;

  &:hover {
    background-color: ${(props) => (props.$border ? "transparent" : "#256d70")};
    border: 1px solid #2e8b8e;
    color: ${(props) => (props.$border ? "#2e8b8e" : "#ffffff")};
  }
`;
