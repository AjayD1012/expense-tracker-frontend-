import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import ExpenseForm from "./components/ExpenseForm.jsx";
import ExpenseList from "./components/ExpenseList.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
    <ExpenseForm />
    <ExpenseList />
  </StrictMode>,
);
