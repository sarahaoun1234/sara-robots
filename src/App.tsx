import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import RobotList from "./RobotList.tsx";
import RobotInfo from "./RobotInfo.tsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RobotList />} />
        <Route path="/robot/:id" element={<RobotInfo />} />
      </Routes>
    </BrowserRouter>
  );
}
