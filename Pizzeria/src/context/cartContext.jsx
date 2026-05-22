import {createContext, useState } from "react";

export const CartContext = createContext();

const CartProvider = ({ children }) => {
    //Crea variable que almacena array de pizzas por comprar
    const [ cart, setCart] = useState([]); 
    console.log("cartContext render", { cart });

    //Calcula y retorna el valor actual del carrito
  const getTotal = () => {
    const total = cart.reduce((acc, item) => acc + item.price * item.count, 0);
    console.log("cartContext getTotal", { cart, total });
    return total;
  };

  const valueProvider = { cart, setCart, getTotal };

  return (
    <CartContext.Provider value={valueProvider}>
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;