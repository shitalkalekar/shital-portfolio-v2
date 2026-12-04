import { Link } from "react-router-dom";
import useRobotsMeta from "../hooks/useRobotsMeta.js";

const NotFound = () => {
  useRobotsMeta("noindex, nofollow");

  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-4 py-16 text-gray-800 dark:bg-[#0f111a] dark:text-gray-100">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-gray-50 p-8 text-center shadow-sm dark:border-gray-800 dark:bg-[#161822]">
        <p className="text-sm font-semibold uppercase tracking-wider text-[#7C6CFB] dark:text-[#A58AEF]">
          404
        </p>
        <h1 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-400">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center justify-center rounded-lg bg-gradient-to-br from-[#7C6CFB] to-[#4F8CFF] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-95"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
