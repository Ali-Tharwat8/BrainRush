import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

const root = createRoot(document.getElementById("root"));

root.render(
  // <StrictMode>
  // Keep StrictMode OFF for now if you are using Socket.io in Dev.
  // It causes components to mount twice, which connects 2 sockets.
  <App />
  // </StrictMode>,
);
