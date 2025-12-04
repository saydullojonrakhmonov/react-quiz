import { useEffect } from "react";
import { QuizLink } from "../components";

const DEFAULT_FAVICON = "/icons/image.png";

export function Main() {
    useEffect(() => {
        document.title = "Frontend Quiz";

        let link = document.querySelector<HTMLLinkElement>("link[rel='icon']");
        if (!link) {
            link = document.createElement("link");
            link.rel = "icon";
            document.head.appendChild(link);
        }
        link.href = DEFAULT_FAVICON;
    }, []);
    return (
        <section className="flex flex-col lg:flex-row  justify-between min-h-screen px-8 lg:px-16 py-12 gap-12 ">
            {/* Left Side - Welcome Content */}
            <div className="flex-1 max-w-xl space-y-6">
                <h1 className="text-4xl lg:text-6xl font-bold tracking-tight">
                    <span className="block text-gray-600 dark:text-gray-400 mb-2">Welcome to the</span>
                    <span className="block bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        Frontend Quiz!
                    </span>
                </h1>
                <p className="text-lg lg:text-xl text-gray-500 dark:text-gray-400 italic">
                    Pick a subject to get started.
                </p>
            </div>

            {/* Right Side - Quiz Links */}
            <div className="flex-1 flex-col w-full max-w-md">
                <QuizLink />
            </div>
        </section>
    );
}