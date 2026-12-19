
import { useParams, Link } from "react-router";
import courses from "../data/courses";

export default function CourseDetails() {
  const { id } = useParams();

  const index = courses.findIndex(
    (course) => course.id === Number(id)
  );

  const coursedata = courses[index];

  if (!coursedata) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800">
            Course Not Found
          </h1>
          <p className="mt-3 text-gray-500">
            Sorry, this course doesn't exist.
          </p>

          <Link
            to="/courses"
            className="inline-block mt-6 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl font-semibold transition duration-300"
          >
            Back to Courses
          </Link>
        </div>
      </div>
    );
  }

  const nextcourse = courses[index + 1];
  const prevcourse = courses[index - 1];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">

        {/* Course Details Card */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

          {/* Course Image */}
          <div className="w-full max-w-2xl mx-auto h-64 rounded-xl overflow-hidden">
            <img
              src={coursedata.img}
              alt={coursedata.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Course Content */}
          <div className="p-6 md:p-10">

            <span className="inline-block bg-purple-100 text-purple-700 px-4 py-1 rounded-full text-sm font-semibold">
              Course Details
            </span>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-5">
              {coursedata.title}
            </h1>

            <p className="text-gray-600 leading-8 mt-4 text-lg">
              {coursedata.description}
            </p>

            {/* Price */}
            <div className="mt-8 flex items-center justify-between flex-wrap gap-4 border-t border-gray-100 pt-6">

              <div>
                <p className="text-sm text-gray-500">
                  Course Price
                </p>

                <h2 className="text-3xl font-bold text-purple-700 mt-1">
                  ${coursedata.price}
                </h2>
              </div>

              <button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-xl font-semibold transition duration-300 shadow-md hover:shadow-lg">
                Enroll Now
              </button>

            </div>

            {/* Previous & Next Buttons */}
            <div className="flex items-center justify-between gap-4 mt-10 border-t border-gray-100 pt-6">

              {prevcourse ? (
                <Link
                  to={`/courses/${prevcourse.id}`}
                  className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-3 rounded-xl font-semibold transition duration-300"
                >
                  ← Previous Course
                </Link>
              ) : (
                <button
                  disabled
                  className="bg-gray-100 text-gray-400 px-6 py-3 rounded-xl font-semibold cursor-not-allowed"
                >
                  ← Previous Course
                </button>
              )}

              {nextcourse ? (
                <Link
                  to={`/courses/${nextcourse.id}`}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl font-semibold transition duration-300 shadow-md"
                >
                  Next Course →
                </Link>
              ) : (
                <button
                  disabled
                  className="bg-gray-100 text-gray-400 px-6 py-3 rounded-xl font-semibold cursor-not-allowed"
                >
                  Next Course →
                </button>
              )}

            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
