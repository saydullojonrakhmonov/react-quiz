;import { FaHome } from "react-icons/fa";
import { Link, useParams } from "react-router-dom";

export function Header() {
    const { title } = useParams()
   


    return (
        <header className="sticky top-0 z-50 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between gap-3 h-16">
                    <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                            {title ? title : "DevQuiz"}
                        </span>
                    </div>
                    {title !&& <Link to="/"><FaHome /> </Link>}

                </div>
            </div>
        </header>
    );
}