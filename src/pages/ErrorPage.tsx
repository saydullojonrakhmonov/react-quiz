import { Link, useRouteError } from "react-router-dom";
import { AiOutlineWarning, AiOutlineHome } from "react-icons/ai";

const ErrorPage = () => {
  const error: any = useRouteError();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 p-4">
      <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-8 text-center max-w-md w-full">
        {error?.status === 404 ? (
          <>
            <AiOutlineWarning className="text-6xl text-red-500 mx-auto mb-4" />
            <h1 className="text-3xl font-bold mb-2 text-gray-800 dark:text-gray-100">Oops! Page not found</h1>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              The page you are looking for might have been removed or doesn't exist.
            </p>
            <Link
              to="/"
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              <AiOutlineHome className="mr-2 text-xl" /> Return Home
            </Link>
          </>
        ) : (
          <>
            <AiOutlineWarning className="text-6xl text-yellow-500 mx-auto mb-4" />
            <h1 className="text-3xl font-bold mb-2 text-gray-800 dark:text-gray-100">Something went wrong</h1>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              An unexpected error has occurred. Please try again later.
            </p>
            <Link
              to="/"
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              <AiOutlineHome className="mr-2 text-xl" /> Return Home
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default ErrorPage;
