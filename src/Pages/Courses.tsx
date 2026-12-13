import Card from "../components/courses/card";
import data from "../data/courses";
import CourseStats from "../components/courses/CouresStats";
import { useEffect, useState } from "react";

function Courses() {
  const [search, setsearch] = useState("");
  const [typefiltered, settypefiltered] = useState("");

  useEffect(()=>{
   document.title= search ==="" ? "courses" : `seraching for ${search}`
  },[search])


  const filteredcourse = data.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase()),
  );

  const typefilteredcourse = filteredcourse.filter((item) => {
    if (typefiltered === "Free") {
      return item.price === 0;
    } else if (typefiltered === "Paid") {
      return item.price > 0;
    } else {
      return true;
    }
  });
  return (
    <div className="flex min-h-screen flex-col">
      <input
        value={search}
        onChange={(event) => setsearch(event.currentTarget.value)}
        type="text"
        placeholder="Search courses..."
        className="mx-auto block w-full mt-4 max-w-md rounded-xl border border-gray-300 bg-white px-5 py-3 text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />

      <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 gap-6 px-6 py-10 sm:grid-cols-2 lg:grid-cols-3">
        {typefilteredcourse.map((item) => (
          <Card key={item.id} {...item} />
        ))}
        <CourseStats />

        <div className="flex gap-4 items-center">
          <label className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-slate-100 to-slate-300 border border-slate-300 shadow-md cursor-pointer transition hover:shadow-lg">
            <input
              type="checkbox"
              value="Free"
              checked={typefiltered === "Free"}
              onChange={(event) =>
                settypefiltered(event.target.checked ? "Free" : "")
              }
              className="w-4 h-4 accent-slate-700 cursor-pointer"
            />
            <span className="text-slate-800 font-bold text-sm">Free</span>
          </label>

          <label className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 border border-amber-300 shadow-lg cursor-pointer transition hover:shadow-xl">
            <input
              type="checkbox"
              value="Paid"
              checked={typefiltered === "Paid"}
              onChange={(event) =>
                settypefiltered(event.target.checked ? "Paid" : "")
              }
              className="w-4 h-4 accent-amber-900 cursor-pointer"
            />
            <span className="text-amber-950 font-bold text-sm">Paid</span>
          </label>
        </div>

        {}
      </div>
    </div>
  );
}

export default Courses;
