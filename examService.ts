import { ExamConfig, Question } from '../types';
import { questionBank } from '../data/questionBank';

// Function to shuffle an array
const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export const getExamQuestions = async (config: ExamConfig): Promise<Question[]> => {
  return new Promise((resolve, reject) => {
    const allQuestions = questionBank[config.title];

    if (!allQuestions || allQuestions.length === 0) {
      // Reject the promise if no questions are found for the topic
      return reject(new Error(`No questions found for topic: "${config.title}"`));
    }

    // Shuffle the questions to make each exam unique
    const shuffledQuestions = shuffleArray(allQuestions);

    // Get the requested number of questions
    const selectedQuestions = shuffledQuestions.slice(0, config.questionCount);

    // Resolve the promise with the selected questions
    resolve(selectedQuestions);
  });
};
