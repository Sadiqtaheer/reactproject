import React from "react";
import styled from "styled-components";

const Toast = styled.div`
  position: fixed;
  top: 1rem;
  right: 1rem;
  background: ${({ type }) =>
    type === "success" ? "#10b981" : type === "error" ? "#ef4444" : "#3b82f6"};
  color: white;
  padding: 1rem 1.5rem;
  border-radius: 0.75rem;
  box-shadow: 0 0 10px rgba(0,0,0,0.3);
  font-weight: 600;
  z-index: 1000;
`;

function Notification({ message, type }) {
  return <Toast type={type}>{message}</Toast>;
}

export default Notification;