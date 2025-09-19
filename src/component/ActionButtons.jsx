import React from "react";
import GlowButton from "./GlowButton";
import styled from "styled-components";

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;
`;

function ActionButtons({ sortByDuration, showTop3Players, resetTable }) {
  return (
    <ButtonGroup>
      <GlowButton onClick={sortByDuration}>Sort by Duration</GlowButton>
      <GlowButton onClick={showTop3Players}>Top 3 Players</GlowButton>
      <GlowButton onClick={resetTable}>Reset</GlowButton>
    </ButtonGroup>
  );
}

export default ActionButtons;