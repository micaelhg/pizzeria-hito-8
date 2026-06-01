import { valorCL } from "../utils/valorCL";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { UserContext } from "../context/UserContext";

function Cart() {
  const {cart, setCart, getTotal} = useContext(CartContext)
  const {userAuth}=useContext(UserContext)


  const disminuirCount = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id ? { ...item, count: item.count - 1 } : item
        )
        .filter((item) => item.count > 0)
    );
  };

  const incrementarCount = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, count: item.count + 1 } : item
      )
    );
  };

 const hacerPedido = async ()=>{
  try {
    const res = await fetch ("http://localhost:5001/api/checkouts",{
      method: "POST",
      headers: {
        "content-type":"application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`
      },
      body: JSON.stringify({})
    });

    if (!res.ok){
      const error = await redirect.json();
      throw new Error(error.error || "Error desconociedo");
    }

    const data = await res.json();
    alert("Haz realizado tu pedido con exito!")
  } catch (err) {
    console.error("Ups! Error al hacer pedido:", err);
  }
 }

  return (
    <div className="container m-4">
      <div className="card shadow p-4">
        <h2 className="mb-4">Detalle del pedido</h2>

        {cart.map((item) => (
          <div
            key={item.id}
            className="d-flex justify-content-between align-items-center border-bottom py-3"
          >
            <div className="d-flex align-items-center gap-3">
              <img
                src={item.img}
                alt={item.name}
                className="rounded"
                style={{ width: "70px", height: "70px", objectFit: "cover" }}
              />
              <div>
                <h3 className="h6 mb-1 text-capitalize">{item.name}</h3>
                <p className="mb-0">${valorCL(item.price)}</p>
              </div>
            </div>

            <div className="d-flex align-items-center gap-2">
              <button
                type="button"
                className="btn btn-outline-danger btn-sm"
                onClick={() => disminuirCount(item.id)}
              >
                -
              </button>
              <p className="mb-0">{item.count}</p>
              <button
                type="button"
                className="btn btn-outline-primary btn-sm"
                onClick={() => incrementarCount(item.id)}
              >
                +
              </button>
            </div>
          </div>
        ))}

        <div className="d-flex justify-content-between align-items-center mt-4">
          <h2 className="h4 mb-0">Total: ${valorCL(getTotal())}</h2>
          <button 
            type="button" 
            disabled={!userAuth} 
            className="btn btn-dark"
            onClick={hacerPedido}>
            Hacer Pedido
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
