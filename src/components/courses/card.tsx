import { useState } from "react";
import { Link } from "react-router";

type CardProps = {
  data: {
    title: string;
    description: string;
    price?: number;
    img: string;
    id: number;
  };
};

export default function Card({
  title,
  description,
  price = 0,
  img,
  id,
}: CardProps["data"]) {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div className="rounded-2xl border border-gray-200 bg-[#FBFAF6] p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="mb-5 flex items-start justify-between">
        <div className="h-12 w-12 overflow-hidden rounded-full bg-blue-100">
          <img src={img} alt="Course" className="h-full w-full object-cover" />
        </div>

        <span className="rounded-full bg-green-100 px-4 py-1.5 text-sm font-bold text-green-700">
          {price === 0 ? "Free" : `$${price}`}
        </span>
      </div>

      <h2 className="mb-3 text-xl font-bold text-gray-900">{title}</h2>

      {description && (
        <>
          {isVisible && (
            <p className="mb-4 text-sm leading-7 text-gray-600">
              {description}
            </p>
          )}

          <button
            onClick={() => setIsVisible(!isVisible)}
            className="cursor-pointer text-sm font-semibold text-blue-600 hover:underline"
          >
            {isVisible ? "Hide Description" : "Show Description"}
          </button>
        </>
      )}

      <div className="mt-5 border-t border-gray-100 pt-4">
        <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
          Course Price
        </p>
        <p className="mt-1 text-lg font-bold text-gray-900">
          {price === 0 ? "Free Course" : `$${price}`}
        </p>
      </div>

      <Link
        to={`/courses/${id}`}
        className="mt-5 flex w-full items-center justify-center rounded-xl bg-[#D97757] px-4 py-3 font-semibold text-white transition-all duration-300 hover:bg-[#C15F3C] active:scale-95"
      >
        View Course
      </Link>
    </div>
  );
}
