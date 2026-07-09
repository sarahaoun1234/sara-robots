import { useState, useEffect } from "react";
import "./App.css";
import RobotCard from "./RobotCard.tsx";
import { useAppSelector, useAppDispatch } from "./hooks.ts";
import { fetchRobot } from "./RobotSlice.ts";
import AddRobotForm from "./AddRobotForm.tsx";

function RobotList() {
  const [searchInput, setSearchInput] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const dispatch = useAppDispatch();
  const robots = useAppSelector((state) => state.robot.robots);

  useEffect(() => {
    dispatch(fetchRobot());
  }, [dispatch]);

  const filteredRobots = robots.filter((robot) => {
    const fullName = `${robot.firstName} ${robot.lastName}`.toLowerCase();
    return fullName.includes(searchInput.toLowerCase());
  });

  return (
    <div>
      <h1>Robot friends</h1>
      <button onClick={() => setShowAddForm(true)}>+ Add a new Robot</button>

      <input
        type="search"
        placeholder="search robot"
        onChange={(e) => setSearchInput(e.target.value)}
        className="sInput"
      />

      <div className="robotTable">
        {filteredRobots.map((robot) => (
          <RobotCard key={robot.id} robot={robot} />
        ))}
      </div>

      <AddRobotForm open={showAddForm} onClose={() => setShowAddForm(false)} />
    </div>
  );
}
export default RobotList;