import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Providers from "./providers/Providers";
import Layout from "./layout/Layout";
import Homepage from "./pages/Homepage";

function App() {
  return (
    <BrowserRouter>
      <Providers>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Homepage />} />
          </Route>
        </Routes>
        <ToastContainer position="top-right" autoClose={2000} />
      </Providers>
    </BrowserRouter>
  );
}

export default App;
