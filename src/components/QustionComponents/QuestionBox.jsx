import { useState } from "react";
import QuestionChoice from "./QuestionChoice";
import Timer from "../Timer";

const QuestionsBox = ({
  data,
  questionData,
  onAddingToScore,
  onShowNextQuestion,
}) => {
  const [isUserAnswer, setIsUserAnswer] = useState(false);

  const handleUserAnswer = (answer) => {
    if (isUserAnswer == true) return;
    setIsUserAnswer(true);
    if (answer === data[questionData].choices[data[questionData].rightAnswer]) {
      onAddingToScore(data[questionData].score);
    }
  };

  const handleClick = () => {
    onShowNextQuestion();
    setIsUserAnswer(false);
  };
  return (
    <div className="question text-left w-[500px] ml-auto mr-auto mt-[26px]">
      <h3>{data[questionData].question}</h3>
      <ul>
        {data[questionData].choices.map((choice) => (
          <QuestionChoice
            key={choice}
            choice={choice}
            rightAnswer={
              data[questionData].choices[data[questionData].rightAnswer]
            }
            isUserAnswer={isUserAnswer}
            onUserAnswer={() => handleUserAnswer(choice)}
          />
        ))}
      </ul>
      <Timer />
      {isUserAnswer ? (
        <button type="button" onClick={handleClick} className="">
          Next
        </button>
      ) : (
        ""
      )}
    </div>
  );
};

export default QuestionsBox;
