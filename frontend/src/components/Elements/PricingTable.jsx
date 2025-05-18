import React from "react";
import styled from "styled-components";
// Components
import FullButton from "../Buttons/FullButton";
// Assets
import RollerIcon from "../../assets/svg/Services/RollerIcon";
import MonitorIcon from "../../assets/svg/Services/MonitorIcon";
import BrowserIcon from "../../assets/svg/Services/BrowserIcon";
import PrinterIcon from "../../assets/svg/Services/PrinterIcon";
import CheckMark from "../../assets/svg/Checkmark";

export default function PricingTable({ icon, price, title, text, offers, action }) {
  const getIcon = {
    roller: <RollerIcon />,
    monitor: <MonitorIcon />,
    browser: <BrowserIcon />,
    printer: <PrinterIcon />,
  }[icon] || <RollerIcon />;

  return (
    <Wrapper>
      <TopSection>
        {getIcon}
        <Price>{price}</Price>
      </TopSection>

      <TitleSection>
        <Title>{title}</Title>
        <Text>{text}</Text>
      </TitleSection>

      <OffersSection>
        {offers?.map((item, index) => (
          <OfferItem key={index}>
            <CheckContainer>
              {item.cheked && <CheckMark />}
            </CheckContainer>
            <OfferName>{item.name}</OfferName>
          </OfferItem>
        ))}
      </OffersSection>

      <ButtonWrapper>
        <FullButton title="Buy" action={action} />
      </ButtonWrapper>
    </Wrapper>
  );
}

// Styled Components
const Wrapper = styled.div`
  width: 100%;
  padding: 20px 30px;
  margin-top: 30px;
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  text-align: center;
`;

const TopSection = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
`;

const Price = styled.p`
  font-size: 30px;
  font-weight: 800;
  margin: 0;
`;

const TitleSection = styled.div`
  margin: 30px 0;
`;

const Title = styled.h4`
  font-size: 30px;
  font-weight: 800;
  margin: 0 0 10px 0;
`;

const Text = styled.p`
  font-size: 13px;
  margin: 0;
`;

const OffersSection = styled.div`
  margin-top: 20px;
`;

const OfferItem = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  margin: 15px 0;
`;

const CheckContainer = styled.div`
  min-width: 20px;
  position: relative;
  top: -1px;
`;

const OfferName = styled.p`
  font-size: 20px;
  font-weight: 800;
  margin: 0;
`;

const ButtonWrapper = styled.div`
  max-width: 120px;
  margin: 30px auto 0 auto;
`;
