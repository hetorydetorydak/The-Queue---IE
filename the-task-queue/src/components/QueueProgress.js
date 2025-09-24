import { useState, useEffect } from "react";
import styled from "styled-components";

export default function QueueProgress({ task, onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!task) return;

    if (progress >= task.load) {
      onComplete();
      return;
    }

    const timer = setTimeout(() => {
      setProgress((prev) => prev + 10); // increase step
    }, 300);

    return () => clearTimeout(timer);
  }, [progress, task, onComplete]);

  return (
    <Wrapper>
      <ProgressBar style={{ width: `${(progress / task.load) * 100}%` }} />
      <Label>
        {progress < task.load ? `${task.load - progress} left` : "Done!"}
      </Label>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  width: 200px;
  height: 25px;
  background-color: #ddd;
  border-radius: 8px;
  overflow: hidden;
  margin: 6px 0;
  position: relative;
`;

const ProgressBar = styled.div`
  height: 100%;
  background-color: #06d6a0;
  transition: width 0.3s ease-in-out;
`;

const Label = styled.div`
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  font-size: 12px;
  font-weight: bold;
  color: #000;
`;
