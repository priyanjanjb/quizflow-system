import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuiz } from "../pages/QuizStore";

import audio1 from "../assets/Audio/audio2/21.mp3";
import audio2 from "../assets/Audio/audio2/22.mp3";
import audio3 from "../assets/Audio/audio2/23.mp3";
import audio4 from "../assets/Audio/audio2/24.mp3";
import audio5 from "../assets/Audio/audio2/25.mp3";

function Form4() {
  const navigate = useNavigate();
  const { quiz, setQuiz } = useQuiz();

  // QUESTIONS
  const questions = [
    { id: 1, audio: audio1, options: ["雨 - rain", "飴 - candies"], correct: "雨 - rain" },
    { id: 2, audio: audio2, options: ["橋 - bridge", "箸 - chopsticks"], correct: "橋 - bridge" },
    { id: 3, audio: audio3, options: ["神 - god", "髪 - hair"], correct: "神 - god" },
    { id: 4, audio: audio4, options: ["鮭 - salmon", "酒 - sake"], correct: "鮭 - salmon" },
    { id: 5, audio: audio5, options: ["牡蠣 - oyster", "柿 - persimmon"], correct: "牡蠣 - oyster" },
  ];

  // STATE
  const [name, setName] = useState(quiz.form1?.name || "");
  const [year, setYear] = useState(quiz.form1?.year || "");
  const [answers, setAnswers] = useState<Record<number, string>>(quiz.form4 || {});
  const [answerType, setAnswerType] = useState(quiz.answerType || "");
  const [loading, setLoading] = useState(false);

  // HANDLE ANSWERS
  const handleAnswer = (id: number, value: string) => {
    setAnswers(prev => ({ ...prev, [id]: value }));
  };

  // CALCULATE SCORE
  const calculateScore = () => {
    return questions.reduce((score, q) => {
      return answers[q.id] === q.correct ? score + 1 : score;
    }, 0);
  };

  // SUBMIT
  const handleSubmit = async () => {
    // VALIDATION
    if (!name.trim()) {
      alert("Please enter your name");
      return;
    }

    if (!year.trim()) {
      alert("Please enter academic year");
      return;
    }

    if (Object.keys(answers).length !== questions.length) {
      alert("Please answer all questions");
      return;
    }

    if (!answerType) {
      alert("Please select how you answered");
      return;
    }

    setLoading(true);

    const score = calculateScore();

    const payload = {
      name,
      academicYear: year,
      responses: {
        ...answers
      },
      answerType,
      score
    };

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) throw new Error("Failed");

      // SAVE TO GLOBAL STATE
      setQuiz((prev: any) => ({
        ...prev,
        form1: { name, year },
        form4: answers,
        answerType
      }));

      // REDIRECT
      navigate("/thank-you");

    } catch (err) {
      console.error(err);
      alert("Submission failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#2e7d86] flex items-center justify-center">
      <div className="w-full max-w-4xl bg-[#a9c2c9] rounded-[60px] p-10">

        {/* TITLE */}
        <h1 className="text-center text-5xl text-white mb-6">
          Audio Test - 02
        </h1>

        <p className="text-center mb-8">
          <b>This contains 5 audio files.Listening the audio file and choose the correct answer</b>
        </p>

        {/* NAME + YEAR */}
        <div className="mb-8 flex justify-center gap-4 flex-wrap">
  <input
    type="text"
    placeholder="Enter your name"
    value={name}
    onChange={(e) => setName(e.target.value)}
    className="w-72 p-3 rounded-full text-center outline-none"
  />

  <input
    type="text"
    placeholder="Academic Year"
    value={year}
    onChange={(e) => setYear(e.target.value)}
    className="w-72 p-3 rounded-full text-center outline-none"
  />
</div>

        {/* QUESTIONS */}
        <div className="space-y-10">
          {questions.map(q => (
            <div key={q.id} className="flex flex-col items-center gap-4">
              
              <audio controls>
                <source src={q.audio} type="audio/mpeg" />
              </audio>

              <div className="flex gap-6 items-center">
                <p className="font-bold">{q.id}</p>

                {q.options.map(option => (
                  <button
                    key={option}
                    onClick={() => handleAnswer(q.id, option)}
                    className={`bg-[#6aa0ab] w-44 h-12 rounded-full text-sm transition ${
                      answers[q.id] === option
                        ? "ring-4 ring-yellow-400 scale-105"
                        : "hover:scale-105"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>

            </div>
          ))}
        </div>

        {/* ANSWER TYPE */}
        <div className="mt-10 text-center">
          <p className="text-xl mb-4 font-semibold">How did you answer?</p>

          <div className="flex justify-center gap-4 flex-wrap">
            {["consciously", "unconsciously", "randomly", "unintentionally"].map(opt => (
              <button
                key={opt}
                onClick={() => setAnswerType(opt)}
                className={`px-5 py-2 rounded-full transition ${
                  answerType === opt
                    ? "bg-yellow-400 text-black"
                    : "bg-[#6aa0ab] text-white hover:scale-105"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* SUBMIT */}
        <div className="flex justify-end mt-12">
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-gray-300 px-12 py-3 rounded-full hover:bg-gray-400 disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Submit"}
          </button>
        </div>

      </div>
    </div>
  );
}

export default Form4;