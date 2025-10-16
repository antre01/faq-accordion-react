import questions from "./Questions";
// import bgMobile from "./images/background-pattern-mobile.svg";
// import bgDesktop from "./images/background-pattern-desktop.svg";
import Question from "./Question";
import star from "./images/icon-star.svg";

function App() {
  return (
    <>
        <main>
          <header>
            <img src={star} alt="" />
            <h1>FAQs</h1>
          </header>
          <div className="questions-container">
            {questions.map((question, index) => (
              <Question key={index} {...question} />
            ))}
          </div>
        </main>
    </>
  );
}

export default App;
