import React from "react";
import styled from "styled-components";
// Assets
import RollerIcon from "../../assets/svg/Services/RollerIcon";
import MonitorIcon from "../../assets/svg/Services/MonitorIcon";
import BrowserIcon from "../../assets/svg/Services/BrowserIcon";
import PrinterIcon from "../../assets/svg/Services/PrinterIcon";

export default function ServiceBox({ icon, title, subtitle }) {
  const renderIcon = () => {
    switch (icon) {
      case "roller":
        return <RollerIcon />;
      case "monitor":
        return <MonitorIcon />;
      case "browser":
        return <BrowserIcon />;
      case "printer":
        return <PrinterIcon />;
      default:
        return null;
    }
  };

  return (
    <Wrapper>
      <IconWrapper>{renderIcon()}</IconWrapper>
      <Title>{title}</Title>
      <Subtitle>{subtitle}</Subtitle>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;

const IconWrapper = styled.div`
  margin-bottom: 20px;
`;

const Title = styled.h2`
  font-size: 20px;
  font-weight: 800;
  margin: 20px 0;
  max-width: 300px;
`;

const Subtitle = styled.p`
  font-size: 13px;
  max-width: 300px;
  color: #666;
`;
