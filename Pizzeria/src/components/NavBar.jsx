import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import "./coloresInstitucionales.css";
import { valorCL } from "../utils/valorCL";
import { Link, NavLink } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { UserContext } from "../context/UserContext";

function Nbar() {
  const { getTotal } = useContext(CartContext);
  const {userAuth, logout}=useContext(UserContext);

  const total = getTotal();
  const token = userAuth;

  const activeClass =({isActive}, hidden=false)=>
   `
  ${isActive ? "text-warning" : "text-white"} text-decoration-none p-1 
  ${hidden ? "d-none" : ""}

  `;
  return (
    <>
      <Navbar className="red-1" data-bs-theme="dark">
        <Container>
          <Navbar.Brand 
          as={Link}
          to={"/home"}
          >
            <img src="/img/logo.png" alt="logo" width={50} />
          </Navbar.Brand>
          <Nav className="me-auto fw-bold fs-5">
            <NavLink  to="/home" className={activeClass}>
              🍕 Home
            </NavLink>
            <NavLink
            className={activeClass}
              to="/profile"
              className={(navData) => activeClass(navData, token == false)}>
              🔓 Profile
            </NavLink>{" "}
            <NavLink
            className={activeClass}
              to="/login"
              className={(navData) => activeClass(navData, token == false)}
              onClick={logout}
            >
              🔒 Logout
            </NavLink>
            <NavLink
className={activeClass}
              to="/login"
              className={(navData) => activeClass(navData, token == true)}>
              🔐 Login
            </NavLink>
            <NavLink
className={activeClass}              to="/register"
              className={(navData) => activeClass(navData, token == true)}>
              🔐 Register
            </NavLink>
          </Nav>
          <div className="fw-bold fs-5  ">
            <NavLink to="/cart" className=" text-decoration-none rounded yellowbg p-2 text-danger">
              🛒 Total: $ {valorCL(total)}
            </NavLink>
          </div>
        </Container>
      </Navbar>
    </>
  );
}

export default Nbar;
