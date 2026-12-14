const QuestionChoice = ({
  choice,
  rightAnswer,
  isUserAnswer,
  onUserAnswer,
  index,
}) => {
  const activeStyle = { color: "blue" };
  console.log(isUserAnswer, index, rightAnswer);
  return (
    <li
      style={isUserAnswer && rightAnswer == choice ? activeStyle : {}}
      onClick={onUserAnswer}
    >
      {choice}
    </li>
  );
};

export default QuestionChoice;
