import { createContext, useState } from "react";
import { useNavigate } from "react-router-dom";

/* En el UserContext, implementa los métodos para hacer login y register, consumiendo
las rutas /api/auth/login y /api/auth/register respectivamente. Estas rutas te
devolverán un token JWT y un email que debes almacenar sus respectivos estados. */

export const UserContext = createContext();

function UserProvider({ children }) {
  const [userAuth, setUserAuth] = useState(Boolean(localStorage.getItem("token"))); //Estado inicializado segun estado de del token en memoria
  const navigate = useNavigate();

  //metodo de login :::::::::::::::::::::::::::::::::::::::::::
  const login = async (e, email, password) => {
    try {
      console.log("Inicio login");
      e.preventDefault(); //impide la accion automatica del navegador
      const response = await fetch("http://localhost:5001/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();
      console.log("respuesta guardada en data");

      if (!response.ok || data.error) {
        throw new Error(data.error || `HTTP ${response.status}`);
      }

      localStorage.setItem("token", data.token);
      console.log("token guardado en localstore");
      setUserAuth(true);
      console.log("Usuario autenticado");
      navigate("/");
    } catch (error) {
      console.error("Error en login:", error.message);
    }
    };

  //Metodo register :::::::::::::::::::::::::::::::::::::::::::
  const register = async (e, email, password) => {
    try {
      console.log("Inicio registro");
      e.preventDefault(); //impide la accion automatica del navegador
      const response = await fetch("http://localhost:5001/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });
      const data = await response.json();

      if (!response.ok || data.error) {
        throw new Error(data.error || `HTTP ${response.status}`);
      }

      navigate("/login");
    } catch (error) {
      console.error("Error en register:", error.message);
    }
    };


    //Metodo logout:::::::::::::::::::::::::::::::::::::::::::
  const logout = () => {
    localStorage.removeItem("token"); // elimina el token
    console.log("token eliminado");

    setUserAuth(false); // actualiza el estado de auth
    console.log("Usuario autenticado = false");

    navigate("/login"); // redirige al login
  };


  //Metodo ObetenerPerfl :::::::::::::::::::::::::::::::::::::::::::
    const obtenerPerfil = async (e) => {
      try {
        console.log("Entra al metodo obtenerPerfil")
        const token = localStorage.getItem("token");  //Toma el token de la memoria local

        const response = await fetch("http://localhost:5001/api/auth/me", {
          method: "GET",
          headers: {
            authorization: `Bearer ${token}`,
            accept: "application/json",
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || `HTTP ${response.status}`);
        }

        console.log(data);
        return data;
      } catch (error) {
        console.error("Error al obtener perfil:", error.message);
      }
    };



  const valueProvider = { userAuth, logout, login, register, obtenerPerfil};
  return (
    <UserContext.Provider value={valueProvider}>
      {children}
    </UserContext.Provider>
  );
}

export default UserProvider;
