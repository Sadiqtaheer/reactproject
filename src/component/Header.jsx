import React from "react";
import styled from "styled-components";

const HeaderContainer = styled.header`
  text-align: center;
  margin-bottom: 2rem;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 800;
  background: linear-gradient(90deg, #a78bfa, #60a5fa);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

function Header() {
  return (
    <HeaderContainer>
      <Title>Horizine Gaming Tournament</Title>
    </HeaderContainer>
  );
}

export default Header;