import "bootstrap/dist/css/bootstrap.min.css"; // Importamos CSS
import "bootstrap/dist/js/bootstrap.bundle";
import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import Register from "./pages/Register";
import LoginPage from "./pages/LoginPage";
import Cart from "./pages/Cart";
import Pizza from "./pages/Pizza";
import Profile from "./pages/profile";
import NotFound from "./pages/NotFound";
import { Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "./context/UserContext";

function App() {
  const {userAuth} = useContext(UserContext);
  return (
    <>
        <div>
          <NavBar></NavBar>
          <Routes>
            <Route path="/" element={<Home />}></Route>
            <Route path="/home" element={<Home />}></Route>
            <Route path="/register" element={<Register />}></Route>
            <Route path="/login" element={<LoginPage />}></Route>
            <Route path="/cart" element={<Cart />}></Route>
            <Route path="/pizza/:idPizza" element={<Pizza />}></Route>
            <Route path="/profile" element={userAuth?<Profile />:<Navigate to="/login" />}></Route>
            <Route path="*" element={<NotFound />}></Route>
          </Routes>
          <Footer className="d-flex align-items-end"></Footer>
        </div>
    </>
  );
}
export default App;
