import { useState, useEffect } from "react";
import {useParams} from "react-router-dom";


function Pizza() {
  const [pizza, setPizza] = useState([]);

  const {idPizza} = useParams();


  //Funcion que permite obtener las pizzas.
  const obtenerPizza = ()=>{
    //llamada a API
    try {
      const obtenerPizza = async () => {
        const res = await fetch(`http://127.0.0.1:5001/api/pizzas/${idPizza}`);

        const data = await res.json();
        setPizza(data); //Carga el objeto pizza
      };
      obtenerPizza();
    } catch (error) {
      alert("Error al cargar la informacion");
    }
  }

//hook para cargar una sola vez el obtenerPizzas
  useEffect(() => {
    obtenerPizza()
  }, [idPizza]);



 function ingredientes(ingredientes = []) {
  return ingredientes.map((ingrediente, index) => (
    <li key={index}>{ingrediente}</li>
  ));
}
    
 
  return(
    <div className="container my-5">
      <div className="card mx-auto shadow-sm" style={{ maxWidth: "700px" }}>
        <img
          src={pizza.img}
          alt={pizza.name}
          className="card-img-top"
          style={{ height: "300px", objectFit: "cover" }}
        />
        <div className="card-body">
          <h1 className="card-title text-capitalize">Pizza {pizza.name}</h1>
          <p className="card-text">{pizza.desc}</p>
          <h5>Ingredientes:</h5>
          <ul className="list-group ps-4">
            {ingredientes(pizza.ingredients)}
          </ul>
          <button className="btn btn-dark mt-4 w-100">
            Agregar al carrito
          </button>
        </div>
      </div>
    </div>
  );
}

export default Pizza
