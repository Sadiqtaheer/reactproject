import React, { useState } from "react";
import styled from "styled-components";
import GlowButton from "./GlowButton";

const Form = styled.form`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  justify-content: center;
`;

const Input = styled.input`
  padding: 0.6rem 1rem;
  border-radius: 0.75rem;
  border: none;
  outline: none;
  font-size: 1rem;
`;

function PlayerForm({ onAddPlayer }) {
  const [name, setName] = useState("");
  const [duration, setDuration] = useState("");
  const [score, setScore] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !duration || !score) return;
    onAddPlayer(name, parseInt(duration), parseInt(score));
    setName("");
    setDuration("");
    setScore("");
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Input
        type="text"
        placeholder="Player Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <Input
        type="number"
        placeholder="Duration"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
      />
      <Input
        type="number"
        placeholder="Score"
        value={score}
        onChange={(e) => setScore(e.target.value)}
      />
      <GlowButton type="submit">Add Player</GlowButton>
    </Form>
  );
}

export default PlayerForm;