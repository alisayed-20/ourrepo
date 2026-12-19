import Header from "./header";
import Footer from "./footer";
import { Outlet } from "react-router";
export default function MasterLayout({loggeduser}) {
  return (
    <>
      <Header loggeduser={loggeduser} />
      <main className="min-h-screen bg-[#F5F4ED]">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
