import Header from "../components/Header";
import CardPizza from "../components/CardPizza";
//import { pizzas } from "../utils/pizzas";
import { useState, useEffect } from "react";

function Home() {
  const [pizzas, setPizzas] = useState([]);

  useEffect(() => {
    //llamada a API
    try {
      const obtenerPizzas = async () => {
        const res = await fetch("http://127.0.0.1:5001/api/pizzas");

        const data = await res.json();
        setPizzas(data);
      };
      obtenerPizzas();
    } catch (error) {
      alert("Error al cargar la informacion");
    }
  }, []);

  const allCards = pizzas.map((pizza) => (
    <CardPizza
      //Estas son las props que le pasamos a CardPizza.jsx para que se rendericen en cada card, el metodo .map recorre el arreglo pizzas y por cada pizza crea una card con sus respectivas props
      key={pizza.id}
      id={pizza.id}
      nombre={pizza.name}
      precio={pizza.price}
      ingredientes={pizza.ingredients}
      img_url={pizza.img}
    />
  ));

  return (
    <>
      <div className="pb-5">
        <Header></Header>
        <div className="m-5 d-flex flex-wrap justify-content-center gap-5">
          {allCards}
        </div>
      </div>
    </>
  );
}
export default Home;
