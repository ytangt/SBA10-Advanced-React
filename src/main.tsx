import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import 'bootstrap/dist/css/bootstrap.min.css'
import App from "./App.tsx";
import { BrowserRouter } from "react-router-dom";
import { FavoritesProvider } from "./context/FavoriteContext.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <FavoritesProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </FavoritesProvider>
  </StrictMode>,
);