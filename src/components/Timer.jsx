import { useState, useEffect } from "react";

const Timer = ({ initialSeconds = 120 * 4 }) => {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    if (!isRunning || secondsLeft <= 0) return;

    const intervalId = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Cleanup the interval when the component unmounts or pauses
    return () => clearInterval(intervalId);
  }, [isRunning, secondsLeft]);

  // Format Time
  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const remainingTimeString = minutes + ":" + seconds;

  return <h1>{remainingTimeString}</h1>;
};

export default Timer;
