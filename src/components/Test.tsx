import { useEffect, useState } from "react";
import { FaCheck, FaTimes } from "react-icons/fa";
import { useBlocker } from "react-router-dom";

interface Question {
  question: string;
  options: string[];
  answer: string;
}

interface TestProps {
  questions: Question[];
}

export const Test = ({ questions }: TestProps) => {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false); // ✅ NEW
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const current = questions[index];
  const progress = ((index + 1) / questions.length) * 100;
  const letters = ["A", "B", "C", "D"];

  /* 🚫 Block navigation */
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      !completed && currentLocation.pathname !== nextLocation.pathname
  );

  useEffect(() => {
    if (blocker.state === "blocked") {
      window.confirm("Quiz not finished. Leave anyway?")
        ? blocker.proceed()
        : blocker.reset();
    }
  }, [blocker]);

  /* ✅ Submit */
  const submit = () => {
    if (!selected) return;
    setSubmitted(true);

    if (selected === current.answer) {
      setScore((s) => s + 1);
    }
  };

  /* ➡️ Next */
  const next = () => {
    if (index < questions.length - 1) {
      setIndex((i) => i + 1);
      setSelected(null);
      setSubmitted(false); // ✅ RESET
    } else {
      setCompleted(true);
    }
  };

  /* ✅ Helpers (safe now) */
  const isCorrect = (o: string) => submitted && o === current.answer;
  const isWrong = (o: string) => submitted && o === selected && o !== current.answer;

  /* 🏁 Finished */
  if (completed) {
    return (
      <div className="max-w-xl mx-auto mt-24 text-center">
        <h1 className="text-4xl font-semibold mb-4">Quiz Completed 🎉</h1>
        <p className="text-2xl mb-6">
          {score} / {questions.length} correct
        </p>
        <a
          href="/"
          className="inline-block px-8 py-4 bg-blue-500 text-white rounded-xl text-lg hover:bg-blue-600"
        >
          Play Again
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto mt-16 grid lg:grid-cols-2 gap-10">
      {/* QUESTION */}
      <div>
        <p className="italic text-gray-500 mb-2">
          Question {index + 1} of {questions.length}
        </p>

        <h2 className="text-3xl font-medium mb-8">{current.question}</h2>

        <div className="h-2 rounded bg-gray-200">
          <div
            className="h-2 bg-blue-400 rounded transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* OPTIONS */}
      <div>
        <ul className="space-y-4">
          {current.options.map((o, i) => (
            <li key={o}>
              <label
                className={`flex items-center gap-5 p-4 rounded-xl border-2 cursor-pointer transition
                  ${
                    !submitted && selected === o
                      ? "border-blue-400"
                      : "border-transparent"
                  }
                  ${
                    isCorrect(o)
                      ? "border-green-500"
                      : isWrong(o)
                      ? "border-red-500"
                      : ""
                  }`}
              >
                <input
                  type="radio"
                  className="hidden"
                  checked={selected === o}
                  disabled={submitted}
                  onChange={() => setSelected(o)}
                />

                <span
                  className={`w-10 h-10 flex items-center justify-center rounded-lg font-semibold
                    ${
                      isCorrect(o)
                        ? "bg-green-500 text-white"
                        : isWrong(o)
                        ? "bg-red-500 text-white"
                        : selected === o
                        ? "bg-blue-500 text-white"
                        : "bg-gray-200"
                    }`}
                >
                  {letters[i]}
                </span>

                <span className="text-lg flex-1">{o}</span>

                {isCorrect(o) && <FaCheck className="text-green-600" />}
                {isWrong(o) && <FaTimes className="text-red-600" />}
              </label>
            </li>
          ))}
        </ul>

        {!submitted ? (
          <button
            disabled={!selected}
            onClick={submit}
            className="w-full mt-6 py-4 bg-blue-500 text-white rounded-xl text-lg disabled:opacity-50"
          >
            Submit Answer
          </button>
        ) : (
          <button
            onClick={next}
            className="w-full mt-6 py-4 bg-blue-600 text-white rounded-xl text-lg"
          >
            {index < questions.length - 1 ? "Next Question" : "See Results"}
          </button>
        )}
      </div>
    </div>
  );
};
