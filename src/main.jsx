  import React from "react";
  import ReactDOM from "react-dom/client";
  import { BrowserRouter } from "react-router-dom";
  import { CartProvider } from "./CartContext.jsx";
  import App from "./App";
console.log("APP RUNNING");
  ReactDOM.createRoot(document.getElementById("root")).render(
    <CartProvider>
      <BrowserRouter basename="/bakery/">
        <App />
      </BrowserRouter>
    </CartProvider>
  );