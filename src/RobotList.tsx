import { useState, useEffect } from "react";
import type { userstype } from "./types";
import "./App.css";
import RobotCard from "./RobotCard.tsx";


function RobotList() {
  const [robot, setRobot] = useState<userstype[]>([]);
  const [searchInput, setSearchInput] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/users")
      .then((res) => res.json())
      .then((data) => {
        setRobot(data.users);
      });
  }, []);

  const filteredRobots = robot.filter((robot) => {
    const fullName = `${robot.firstName}{" "} ${robot.lastName}`.toLowerCase();
    return fullName.includes(searchInput.toLowerCase());
  });
  return (
    <div>
      <h1> Robot friends </h1>

      <input
        type="search"
        placeholder="search robot "
        onChange={(e) => setSearchInput(e.target.value)}
        className="sInput"
      />

      <div className="robotTable">
        {filteredRobots.map((robot) => (
          <RobotCard key={robot.id} robot={robot} />
        ))}
      </div>
    </div>
  );
}
export default RobotList;
