import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
type QuizState = {
  form1: any;
  form2: Record<string, any>;
  form3: Record<string, any>;
  form4: Record<number, string>;
  answerType: string;
  audioCount: Record<string, number>;
  timeSpent: Record<string, number>;
};

const QuizContext = createContext<any>(null);

export const QuizProvider = ({ children }: { children: ReactNode }) => {
  const [quiz, setQuiz] = useState<QuizState>({
    form1: {},
    form2: {},
    form3: {},
    form4: {},
    answerType: "",
    audioCount: {},
    timeSpent: {},
  });

  return (
    <QuizContext.Provider value={{ quiz, setQuiz }}>
      {children}
    </QuizContext.Provider>
  );
};

export const useQuiz = () => useContext(QuizContext);