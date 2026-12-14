import { useState } from "react";
import reactLogo from "./assets/react.svg";
import Box from "./components/Helper/Box";
import Container from "./components/Helper/Container";
import QuestionsBox from "./components/QustionComponents/Question";
import "./App.css";

const Header = () => {
  return (
    <header className="flex gap-[10px] justify-center align-center">
      <img src={reactLogo} alt="react logo" />
      <h1>React Quiz App</h1>
    </header>
  );
};

function App() {
  const data = [
    {
      question: "What is React?",
      choices: [
        "A JavaScript library for building user interfaces",
        "A database management system",
        "A CSS framework",
        "A backend programming language",
      ],
      rightAnswer: 0,
      score: 10,
    },
    {
      question: "Which method is used to create a React component?",
      choices: [
        "createComponent()",
        "A JavaScript function or class",
        "React.createElementComponent()",
        "new Component()",
      ],
      rightAnswer: 1,
      score: 10,
    },
    {
      question: "What is JSX?",
      choices: [
        "A JavaScript testing framework",
        "A syntax extension that allows writing HTML-like code in JavaScript",
        "A React lifecycle method",
        "A JavaScript database",
      ],
      rightAnswer: 1,
      score: 10,
    },
    {
      question:
        "How do you pass data from a parent component to a child component?",
      choices: [
        "Using state",
        "Using props",
        "Using useEffect",
        "Using context automatically",
      ],
      rightAnswer: 1,
      score: 20,
    },
    {
      question: "What happens when you update state using the useState setter?",
      choices: [
        "The component is automatically deleted",
        "The component is scheduled to re-render",
        "The browser reloads the entire page",
        "The state becomes immutable permanently",
      ],
      rightAnswer: 1,
      score: 20,
    },
    {
      question: "Why should you provide a key when rendering a list in React?",
      choices: [
        "To apply CSS styles",
        "To identify elements between renders",
        "To prevent all re-renders",
        "To sort the list automatically",
      ],
      rightAnswer: 1,
      score: 20,
    },
    {
      question: "What is the primary purpose of useEffect?",
      choices: [
        "To manage component state",
        "To perform side effects after rendering",
        "To create reusable components",
        "To prevent component rendering",
      ],
      rightAnswer: 1,
      score: 30,
    },
    {
      question: "What does an empty dependency array in useEffect mean?",
      choices: [
        "The effect runs after every render",
        "The effect runs after the initial mount",
        "The effect never runs",
        "The effect runs only when state changes",
      ],
      rightAnswer: 1,
      score: 30,
    },
    {
      question: "What is the main purpose of useRef?",
      choices: [
        "To trigger a re-render whenever its value changes",
        "To store a mutable value without triggering a re-render",
        "To replace useEffect",
        "To automatically fetch API data",
      ],
      rightAnswer: 1,
      score: 40,
    },
    {
      question: "When should you use useReducer instead of useState?",
      choices: [
        "Whenever a component has any state",
        "When state logic involves multiple related transitions",
        "Only when working with API requests",
        "Whenever you want to avoid using props",
      ],
      rightAnswer: 1,
      score: 40,
    },
    {
      question: "What problem does React Context primarily help solve?",
      choices: [
        "Avoiding prop drilling across component levels",
        "Preventing all unnecessary re-renders",
        "Replacing the React rendering engine",
        "Automatically managing server requests",
      ],
      rightAnswer: 0,
      score: 40,
    },
    {
      question: "What is the purpose of React.memo?",
      choices: [
        "To cache API responses permanently",
        "To skip re-rendering when props are unchanged",
        "To prevent state updates",
        "To memoize every function inside a component",
      ],
      rightAnswer: 1,
      score: 40,
    },
    {
      question: "What is the main difference between useMemo and useCallback?",
      choices: [
        "useMemo memoizes a value, while useCallback memoizes a function",
        "useMemo handles state, while useCallback handles effects",
        "Both always prevent component re-renders",
        "useCallback memoizes values, while useMemo memoizes functions",
      ],
      rightAnswer: 0,
      score: 40,
    },
    {
      question: "What is a stale closure in React?",
      choices: [
        "A component that has been unmounted",
        "A callback that uses values captured from an older render",
        "A state update that always fails",
        "A component that renders without JSX",
      ],
      rightAnswer: 1,
      score: 40,
    },
    {
      question:
        "Why can an incorrect dependency array in useEffect cause bugs?",
      choices: [
        "It automatically destroys component state",
        "It can cause the effect to use outdated values or run unexpectedly",
        "It prevents React from compiling JSX",
        "It disables event handlers",
      ],
      rightAnswer: 1,
      score: 40,
    },
  ];

  // const [startQuiz, setStartQuiz] = useState(false);
  const [questionData, setQuestionData] = useState(0);
  const [yourScore, setYourScore] = useState(0);

  const totalScore = data
    .map((question) => question.score)
    .reduce((prevScore, score) => prevScore + score);

  const handleAddingToScore = (score) => {
    setYourScore((prev) => prev + score);
  };

  const handleShowNextQuestion = () => {
    setQuestionData((prev) => prev + 1);
  };

  return (
    <Container>
      <Header />
      {questionData == 0 ? (
        <Welcome>
          <button
            onClick={() => setQuestionData((prev) => prev + 1)}
            className=""
          >
            Let's start
          </button>
        </Welcome>
      ) : (
        ""
      )}
      {questionData > 0 && questionData <= data.length ? (
        <Box className="ml-auto mr-auto w-[500px]">
          <Progress>
            <div
              className="h-full rounded-md bg-orange-800"
              style={{ width: (questionData * 100) / 15 + "%" }}
            ></div>
            <div className="flex justify-between">
              <span>
                Question {questionData + 1} / {data.length}
              </span>
              <span>
                {yourScore} / {totalScore}
              </span>
            </div>
          </Progress>
          <QuestionsBox
            data={data}
            questionData={questionData}
            onAddingToScore={handleAddingToScore}
            onShowNextQuestion={handleShowNextQuestion}
          />
        </Box>
      ) : (
        <h2> your socred is {totalScore}</h2>
      )}
    </Container>
  );
}

const Progress = ({ children }) => {
  return <div className="w-full h-[10px] rounded-md bg-white ">{children}</div>;
};

const Welcome = ({ children }) => {
  return (
    <>
      <h2>Welcome to The React Quiz!</h2>
      <p>15 question to test your React mastery</p>
      {children}
    </>
  );
};

export default App;
