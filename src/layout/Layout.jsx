import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
//import ScrollToTopButton from "./ScrollToTopButton";

function Layout() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <main className="flex-grow-1">
        <Outlet />
      </main>
      {/* <ScrollToTopButton /> */}
      <Footer />
    </div>
  );
}

export default Layout;
