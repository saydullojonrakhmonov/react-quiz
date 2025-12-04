import { useEffect, useMemo } from "react";
import { useParams } from "react-router-dom";
import { quizFavicons } from "../constants/quizFavicons";

import { Test } from "../components";
import db from "../../data/db.json";

export function Quiz() {
    const { title } = useParams<{ title: string }>();
    const { quizzes } = db;

    // Find the quiz that matches the title
    const currentQuiz = quizzes.find(q => q.title === title);

    // ✅ Get 10 random questions (memoized)
    const randomQuestions = useMemo(() => {
        if (!currentQuiz) return [];

        return [...currentQuiz.questions]
            .sort(() => Math.random() - 0.5)
            .slice(0, 10);
    }, [currentQuiz]);

    useEffect(() => {
        if (!title) return;

        document.title = `${title} - Quiz`;

        const favicon = quizFavicons[title] ?? quizFavicons.default;

        let link =
            document.querySelector<HTMLLinkElement>("link[rel='icon']");

        if (!link) {
            link = document.createElement("link");
            link.rel = "icon";
            document.head.appendChild(link);
        }

        link.href = `${favicon}?v=${Date.now()}`;
    }, [title]);

    if (!currentQuiz) {
        return (
            <div className="container max-w-6xl mx-auto px-6 md:px-12 py-20 text-center">
                <h1 className="text-4xl font-medium mb-4">Quiz not found</h1>
                <p className="text-[#626c7f]">
                    The quiz "{title}" doesn't exist.
                </p>
                <a
                    href="/"
                    className="inline-block mt-8 px-8 py-4 bg-[#a729f5] text-white rounded-xl"
                >
                    Go Home
                </a>
            </div>
        );
    }

    return (
        <main className="flex-grow">
            <Test questions={randomQuestions} />
        </main>
    );
}
