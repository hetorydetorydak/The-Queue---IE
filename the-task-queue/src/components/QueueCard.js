import styled from "styled-components";

export default function QueueCard({ children, title, isHighPriority = false, isPending = false }) {
  return (
    <Card isHighPriority={isHighPriority} isPending={isPending}>
      <CardHeader>
        <h3>{title}</h3>
        {isHighPriority && <PriorityBadge>HIGH</PriorityBadge>}
      </CardHeader>
      <CardBody>{children}</CardBody>
    </Card>
  );
}

const Card = styled.div`
  background: #fff;
  border-radius: 12px;
  padding: 14px;
  box-shadow: 0 6px 18px rgba(13, 38, 59, 0.03);
  border: ${(p) => (p.isHighPriority ? "2px solid #ff6b6b" : p.isPending ? "2px dashed #cbd5e1" : "1px solid #e6edf3")};
  display:flex;
  flex-direction:column;
  gap:10px;
  min-height: 140px;
`;

const CardHeader = styled.div`
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:10px;

  h3 {
    margin:0;
    font-size:16px;
  }
`;

const PriorityBadge = styled.div`
  background:#fff5f5;
  color:#c92a2a;
  border-radius:6px;
  padding:4px 8px;
  font-weight:700;
  font-size:12px;
`;

const CardBody = styled.div`
  display:flex;
  flex-direction:column;
  gap:8px;
  overflow:auto;
  max-height: 420px;
`;
