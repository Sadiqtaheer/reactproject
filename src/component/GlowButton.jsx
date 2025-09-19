import styled from "styled-components";

const GlowButton = styled.button`
  padding: 0.6rem 1.2rem;
  border-radius: 1rem;
  font-weight: 600;
  border: none;
  cursor: pointer;
  background: linear-gradient(90deg, #6b21a8, #1e3a8a);
  box-shadow: 0 0 10px rgba(139, 92, 246, 0.7), 
              0 0 20px rgba(59, 130, 246, 0.5);
  color: white;
  transition: all 0.3s;

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 0 20px rgba(139, 92, 246, 0.9), 
                0 0 30px rgba(59, 130, 246, 0.7);
  }
`;

export default GlowButton;