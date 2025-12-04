import { ErrorBoundary } from "react-error-boundary";
import { Link } from "react-router-dom";
import { quizFavicons } from "../constants/quizFavicons";
import db from "../../data/db.json";

function ErrorFallback({ error, resetErrorBoundary }: { error: Error; resetErrorBoundary: () => void }) {
    return (
        <div className="flex flex-col items-center justify-center min-h-[200px] p-6 bg-red-50 dark:bg-red-900 rounded-lg">
            <h2 className="text-2xl font-bold text-red-600 mb-2">Something went wrong</h2>
            <p className="text-red-700 dark:text-red-300 mb-4">{error.message}</p>
            <button
                onClick={resetErrorBoundary}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
            >
                Try Again
            </button>
        </div>
    )
}
console.log(Error)


interface Question {
    question: string;
    options: string[];
    answer: string;
}

interface Quiz {
    title: string;
    color?: string;
    questions: Question[];
}

interface DB {
    quizzes: Quiz[];
}

const { quizzes } = db as DB;

export function QuizLinks() {
    return (
        <div className="flex flex-col gap-4">
            {quizzes.map((quiz, index) => (
                <Link to={`/quiz/${quiz.title}`} key={index}>
                    <div
                        className="flex items-center gap-4 p-4 bg-white text-black rounded-xl shadow-sm hover:shadow-md transition-all duration-200 border-black/10 border-2"
                    >
                        <div
                            className="flex items-center justify-center w-12 h-12 rounded-lg text-black text-2xl border border-black/10"
                            style={{ backgroundColor: quiz.color || '#f3f4f6' }}
                        >
                            <img
                                src={quizFavicons[quiz.title]}
                                alt={quiz.title}
                                className="w-8 h-8 object-contain"
                            />
                        </div>
                        <h3 className="font-medium text-lg text-gray-800">{quiz.title}</h3>
                    </div>
                </Link>
            ))}
        </div>
    )
}

export default function QuizLinksWithErrorBoundary() {
    return (
        <ErrorBoundary FallbackComponent={ErrorFallback}>
            <QuizLinks />
        </ErrorBoundary>
    )
}