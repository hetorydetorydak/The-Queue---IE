import styled from "styled-components";

export default function QueueItem({ task }) {
  return (
    <ItemRow isHigh={task.isHighPriority}>
      <span>Load: {task.load}</span>
      {task.isHighPriority && <HighBadge>High</HighBadge>}
    </ItemRow>
  );
}

const ItemRow = styled.div`
  padding: 6px 10px;
  border: 1px solid ${(p) => (p.isHigh ? "#ff6b6b" : "#ccc")};
  border-radius: 6px;
  background: ${(p) => (p.isHigh ? "#fff5f5" : "#f9f9f9")};
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const HighBadge = styled.span`
  color: #c92a2a;
  font-size: 12px;
  font-weight: bold;
`;
