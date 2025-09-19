import React from "react";
import styled from "styled-components";
import GlowButton from "./GlowButton";

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 2rem;
`;

const Th = styled.th`
  padding: 0.75rem;
  text-align: left;
  border-bottom: 2px solid #4c1d95;
`;

const Td = styled.td`
  padding: 0.75rem;
  border-bottom: 1px solid #312e81;
`;

function PlayerTable({ players, onRemove }) {
  return (
    <Table>
      <thead>
        <tr>
          <Th>Name</Th>
          <Th>Duration</Th>
          <Th>Score</Th>
          <Th>Action</Th>
        </tr>
      </thead>
      <tbody>
        {players.map((player) => (
          <tr key={player.id}>
            <Td>{player.name}</Td>
            <Td>{player.duration} mins</Td>
            <Td>{player.score}</Td>
            <Td>
              <GlowButton onClick={() => onRemove(player.id)}>Remove</GlowButton>
            </Td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

export default PlayerTable;