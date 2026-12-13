import data from "../../data/courses";

export default function CourseStats() {
  const totalCourses = data.length;

  const highestprice = data.filter((course) => course.price >= 1200).length;

  const freecourses = data.filter((course) => (course.price ?? 0) === 0).length;

  return (
    <div className="mx-auto max-w-5xl p-6">
      <h2 className="mb-6 text-2xl font-bold text-gray-800">
        Course Statistics
      </h2>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Total Courses</p>
          <h3 className="mt-3 text-3xl font-bold text-blue-600">
            {totalCourses}
          </h3>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-gray-500">
            Prices greater than or equal to $1200
          </p>
          <h3 className="mt-3 text-3xl font-bold text-orange-500">
            {highestprice}
          </h3>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Free Courses</p>
          <h3 className="mt-3 text-3xl font-bold text-green-600">
            {freecourses}
          </h3>
        </div>
      </div>
    </div>
  );
}
