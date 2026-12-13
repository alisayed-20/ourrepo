import Header from "./header";
import Footer from "./footer";
import { Outlet } from "react-router";
export default function MasterLayout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
