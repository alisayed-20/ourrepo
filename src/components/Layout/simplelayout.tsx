import Header from "./header";
import { Outlet } from "react-router";
export default function SimpleLayout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
    </>
  );
}
