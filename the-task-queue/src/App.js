import { useState } from "react";
import styled from "styled-components";
import QueueButton from "./components/QueueButton";
import QueueGrid from "./components/QueueGrid";
import QueueCard from "./components/QueueCard";
import QueueItem from "./components/QueueItem";
import QueueProgress from "./components/QueueProgress";

export default function App() {
  const [waitingTasks, setWaitingTasks] = useState([]);
  const [queues, setQueues] = useState({
    high: [],
    q1: [],
    q2: [],
    q3: [],
  });

  // Add random task
  const addTask = () => {
    const newTask = {
      id: Date.now(),
      load: Math.floor(Math.random() * 101) + 100, // 100–200
      isHighPriority: Math.random() < 0.2, // 20% chance
    };
    setWaitingTasks((prev) => [...prev, newTask]);
  };

  // Admit tasks into queues
  const admitTasks = () => {
    const newQueues = { ...queues };
    waitingTasks.forEach((task, idx) => {
      if (task.isHighPriority) {
        newQueues.high.push(task);
      } else {
        // round robin distribution to q1 → q2 → q3
        const q = ["q1", "q2", "q3"][idx % 3];
        newQueues[q].push(task);
      }
    });
    setQueues(newQueues);
    setWaitingTasks([]);
  };

  // Handle task completion (remove from queue)
  const handleTaskComplete = (queueKey) => {
    setQueues((prev) => {
      const updated = { ...prev };
      updated[queueKey] = updated[queueKey].slice(1);
      return updated;
    });
  };

  return (
    <AppContainer>
      <h1>Task Queue System</h1>

      <ButtonRow>
        <QueueButton onClick={addTask}>Add Task</QueueButton>
        <QueueButton onClick={admitTasks}>Admit Tasks</QueueButton>
      </ButtonRow>

      <h3>Waiting Tasks</h3>
      <TaskList>
        {waitingTasks.map((t) => (
          <QueueItem key={t.id} task={t} startProcessing={false} isActive={false} />
        ))}
      </TaskList>

      <QueueGrid>
        <QueueCard isHighPriority title="High Priority Queue">
          {queues.high.map((t, i) =>
            i === 0 ? (
              <QueueProgress
                key={t.id}
                task={t}
                onComplete={() => handleTaskComplete("high")}
              />
            ) : (
              <QueueItem key={t.id} task={t} startProcessing={false} isActive={false} />
            )
          )}
        </QueueCard>

        <QueueCard title="Queue 1">
          {queues.q1.map((t, i) =>
            i === 0 ? (
              <QueueProgress
                key={t.id}
                task={t}
                onComplete={() => handleTaskComplete("q1")}
              />
            ) : (
              <QueueItem key={t.id} task={t} startProcessing={false} isActive={false} />
            )
          )}
        </QueueCard>

        <QueueCard title="Queue 2">
          {queues.q2.map((t, i) =>
            i === 0 ? (
              <QueueProgress
                key={t.id}
                task={t}
                onComplete={() => handleTaskComplete("q2")}
              />
            ) : (
              <QueueItem key={t.id} task={t} startProcessing={false} isActive={false} />
            )
          )}
        </QueueCard>

        <QueueCard title="Queue 3">
          {queues.q3.map((t, i) =>
            i === 0 ? (
              <QueueProgress
                key={t.id}
                task={t}
                onComplete={() => handleTaskComplete("q3")}
              />
            ) : (
              <QueueItem key={t.id} task={t} startProcessing={false} isActive={false} />
            )
          )}
        </QueueCard>
      </QueueGrid>
    </AppContainer>
  );
}

// Styled
const AppContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
`;

const ButtonRow = styled.div`
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
`;

const TaskList = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
`;
