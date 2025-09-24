import styled from "styled-components";

export default function QueueButton({ children, onClick }) {
  return <Button onClick={onClick}>{children}</Button>;
}

const Button = styled.button`
  padding: 10px 18px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  background-color: #457b9d;
  color: #fff;
  transition: all 0.15s ease;
  box-shadow: 0 2px 6px rgba(69,123,157,0.12);

  &:hover {
    background-color: #38607f;
    transform: translateY(-2px);
  }

  &:active {
    transform: scale(0.98);
  }
`;
