import styled from "styled-components";

export default function QueueGrid({ children }) {
  return <Grid>{children}</Grid>;
}

const Grid = styled.div`
  max-width: 1100px;
  margin: 12px auto;
  display: grid;
  grid-template-columns: repeat(2, 1fr); /* 2 columns */
  grid-auto-rows: minmax(160px, auto);
  gap: 18px;
`;
