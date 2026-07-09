import { NavLink } from "react-router-dom";
import type { userstype } from "./types";
import { useAppDispatch } from "./hooks";
import { deleteRobot } from "./RobotSlice";

function RobotCard({ robot }: { robot: userstype }) {
  const dispatch = useAppDispatch();
  const robotImage = `https://robohash.org/${robot.id}?size=200x200`;

  const handleDelete = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(deleteRobot(robot.id));
  };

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
        <button onClick={handleDelete}>Delete</button>
      </div>
    </NavLink>
  );
}
export default RobotCard;