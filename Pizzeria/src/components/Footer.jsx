import "bootstrap/dist/css/bootstrap.min.css"; // Importamos CSS
import "bootstrap/dist/js/bootstrap.bundle";
import "./coloresInstitucionales.css";
import "./footerStyle.css"

function Footer() {
  return (
    <>
      <div className="red-1 p-2 ">
        <p className="text-white fs-6 text-center">
          © 2026 - PizzaNova - Todos los derechos reservados
        </p>
      </div>
    </>
  );
}
export default Footer;
