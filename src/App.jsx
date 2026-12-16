import { Route, Routes } from "react-router";

//pages
import About from "./Pages/about";
import Courses from "./Pages/Courses";
import Home from "./Pages/home";
import NotFound from "./Pages/notfound";
import MasterLayout from "./components/Layout/masterlayout";
import SimpleLayout from "./components/Layout/simplelayout";
import CourseDetails from "./Pages/coursedetails";
import Users from "./Pages/users";
import Login from "./Pages/login";
import Weather from "./Pages/weather";

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Routes>
        <Route element={<MasterLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="courses" element={<Courses />} />
          <Route path="courses/:id" element={<CourseDetails />} />
          <Route path="users" element={<Users />} />
          <Route path="login" element={<Login />} />
          <Route path="weather" element={<Weather />} />




        </Route>

        <Route element={<SimpleLayout />}>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
