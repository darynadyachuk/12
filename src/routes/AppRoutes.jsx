import { Routes, Route } from "react-router-dom";
import People from "../pages/People";
import TodoLab from "../pages/TodoLab";

export default function AppRoutes() {
  return (
    <Routes>
      <Route index handle={{ title: "People" }} path="/people" element={<People />} />
      <Route handle = {{ title: "Todo" }} path="/todo" element={<TodoLab />} />
      <Route path="/" element={<People />} />
    </Routes>
  );
}