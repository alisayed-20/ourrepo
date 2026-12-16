import { Link } from "react-router";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-2xl rounded-xl border border-gray-300 bg-white p-8 text-center shadow-md">
        <h1 className="mb-4 text-3xl font-bold text-gray-800">
          Welcome to Our Platform
        </h1>

        <p className="mb-6 text-gray-600">
          Learn new skills with our collection of free and paid courses, at
          your own pace.
        </p>

        <Link
          to="/courses"
          className="inline-block rounded-xl border border-amber-300 bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 px-5 py-3 text-sm font-bold text-amber-950 shadow-lg transition hover:shadow-xl"
        >
          Browse Courses
        </Link>
      </div>
    </div>
  );
}