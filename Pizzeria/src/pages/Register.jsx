import { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";


function validPasword(password){
  let valid = false
  if (password.length >= 6) {
    valid = true
  }
  return valid
}

function validarInputs(email, password, passwordConfirm) {
  let valid = false
  if (email && password && passwordConfirm) { // Si no estan vacios
    if (validPasword(password)) {  //Contraseña valida (>6)
      if (password == passwordConfirm) {  //y si las contraseñas son iguales
        valid = true
      }
    }  
  }
  return valid
}

function Register() {
  const { register } = useContext(UserContext);
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [passwordConfirm, setPasswordConfirm] = useState("")

  const handleSubmit = (e) => {
    if (validarInputs(email, password, passwordConfirm)){
      register(e, email, password);
    } else {
      e.preventDefault();
      alert("Error al validar datos o hay datos faltantes")
    }
  }

  return (
    <div className="container-fluid m-4">
      <div className="card shadow p-4 mx-auto w-50">
        <h2 className="text-center mb-4">Crear cuenta</h2>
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
          <div className="mb-3">
            <p>Confirma tu contraseña</p>
            <input
              type="password"
              id="password_confirm"
              placeholder="Confira tu contraseña"
              className="form-control"
              onChange={(e) => setPasswordConfirm(e.target.value)}
            />
            <p
              className={
                password !== passwordConfirm ? "text-danger" : "d-none"
              }
            >
              *Las contraseñas no coinciden
            </p>
          </div>
          <button
            type="submit"
            className="btn btn-primary w-100"
          >
            Enviar
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;
