import { useState } from "react";
import plus from "./images/icon-plus.svg";
import minus from "./images/icon-minus.svg";

function Question({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <article onClick={() => setIsOpen(!isOpen)}>
      <div className="question-headline">
        <h2>{question}</h2>
        <button>{isOpen ? <img src={minus} /> : <img src={plus} />}</button>
      </div>
      {isOpen && <p className="answer">{answer}</p>}
      <hr />
    </article>
  );
}

export default Question;
