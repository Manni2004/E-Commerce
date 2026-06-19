// import { createContext, useContext, useState } from "react";

// const CartContext = createContext();

// export const CartProvider = ({ children }) => {
//   const [cartItems, setCartItems] = useState([]);

//   // Add item — agar already hai toh qty badhao
//   const addToCart = (product) => {
//     setCartItems((prev) => {
//       const exists = prev.find((item) => item.id === product.id);
//       if (exists) {
//         return prev.map((item) =>
//           item.id === product.id
//             ? { ...item, qty: item.qty + 1 }
//             : item
//         );
//       }
//       return [...prev, { ...product, qty: 1 }];
//     });
//   };

//   // Quantity change (+ ya -)
//   const changeQty = (id, delta) => {
//     setCartItems((prev) =>
//       prev
//         .map((item) =>
//           item.id === id ? { ...item, qty: item.qty + delta } : item
//         )
//         .filter((item) => item.qty > 0)
//     );
//   };

//   // Item remove
//   const removeFromCart = (id) => {
//     setCartItems((prev) => prev.filter((item) => item.id !== id));
//   };

//   // Cart clear
//   const clearCart = () => setCartItems([]);

//   // Total item count (badge ke liye)
//   const totalItems = cartItems.reduce((sum, item) => sum + item.qty, 0);

//   // Total price
//   const totalPrice = cartItems.reduce(
//     (sum, item) => sum + item.price * item.qty,
//     0
//   );

//   return (
//     <CartContext.Provider
//       value={{
//         cartItems,
//         addToCart,
//         changeQty,
//         removeFromCart,
//         clearCart,
//         totalItems,
//         totalPrice,
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// };

// // Custom hook — easy use ke liye
// export const useCart = () => {
//   const context = useContext(CartContext);
//   if (!context) throw new Error("useCart must be used inside CartProvider");
//   return context;
// };