import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { valorCL } from "../utils/valorCL";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router";


const cardPizza = ({ id, nombre, precio, ingredientes, img_url }) => {
  const { cart, setCart } = useContext(CartContext);

  const agregaPizza = (id) => {
    
    if (cart.some((item)=>item.id===id)) {
      setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, count: item.count + 1 }
          : item
      ))
      }
     else {
      setCart([
      ...cart,
      {
        id,
        name: nombre,
        price: precio,
        count: 1,
        img_url,
      },
    ]);
    }
    
  };
  
  return (
    <>
      <Card style={{ width: "25rem" }}>
        <Card.Img
          variant="top"
          src={img_url}
          style={{ height: "180px", objectFit: "cover" }}
        />
        <Card.Body>
          <Card.Title>{nombre}</Card.Title>
          <hr></hr>
          <div className="text-center">
            <p>Ingredientes:</p>
            <div className="text-start p-2">
              {ingredientes.map((ingrediente, index) => (
                <li key={index}>{ingrediente}</li>
              ))}
            </div>

            <hr></hr>
            <Card.Title>Precio ${valorCL(precio)}</Card.Title>
            <div className="d-flex justify-content-between">
             <Link to={`/pizza/${id}`} className="btn btn-light border-dark" >Ver más 👀</Link>
              <Button variant="dark" onClick={() => agregaPizza(id)}>
                Añadir 🛒
              </Button>
            </div>
          </div>
        </Card.Body>
      </Card>
    </>
  );
};

export default cardPizza;
