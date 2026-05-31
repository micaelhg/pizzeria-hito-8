import { useState, useContext } from "react";
import { UserContext } from "../context/UserContext";

function validPasword(password){
  let valid = false
  if (password.length >= 6) {
    valid = true
  }
  return valid
}

function validarInputs(email, password) {
  let valid = false
  if (email && password ) { 
    if (validPasword(password)) {  
        valid = true
    }  
  }
  return valid
}

function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const {login} = useContext(UserContext)

  const handleSubmit=(e)=>{
    if (validarInputs(email, password)) {
      login(e, email, password)
    } else {
      e.preventDefault();
      alert("Error al validar datos o hay datos faltantes");
    }
  }

  return (
    <div className="container-fluid m-4">
      <div className="card shadow p-4 mx-auto w-50">
        <h2 className="text-center mb-4">Iniciar Sesion</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <p>Ingresa tu correo</p>
            <input
              type="email"
              id="email"
              placeholder="Ingresa tu correo"
              className="form-control"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="mb-3">
            <p>Ingresa tu contraseña</p>
            <input
              type="password"
              id="password"
              placeholder="Ingresa tu contraseña"
              className="form-control"
              onChange={(e) => setPassword(e.target.value)}
            />
            <p
              className={
                validPasword(password) || !password ? "d-none" : "text-danger"
              }
            >
              *La contraseña debe contener un mínimo de 6 caracteres
            </p>
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100"
          >
            Ingresar 
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;