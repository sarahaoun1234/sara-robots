import { NavLink } from "react-router-dom";
import type { userstype } from "./types";

function RobotCard({ robot }: { robot: userstype }) {
  const robotImage = `https://robohash.org/${robot.id}?size=200x200`;

  return (
    <NavLink to={`/robot/${robot.id}`} state={robot}>
      <div className="card">
        <img
          src={robotImage}
          alt={`${robot.firstName}${robot.lastName}`}
          className="robotAvatar"
        />
        <h2>
          {robot.firstName} {robot.lastName}
        </h2>
        <p>{robot.email}</p>
      </div>
    </NavLink>
  );
}
export default RobotCard;
