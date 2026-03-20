import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollToTopButton from "../components/ScrollToTopButton";

function Layout() {
  return (
    <div className="flex flex-col h-screen justify-between">
      <Navbar />
      <main className="flex-grow-1">
        <Outlet />
      </main>
      <ScrollToTopButton />
      <Footer />
    </div>
  );
}

export default Layout;
