import { useState, useEffect } from "react";
import type { userstype } from "./types";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import { useParams } from "react-router-dom";

function RobotInfo() {
  const { id } = useParams();
  const [robot, setRobot] = useState<userstype>();

  useEffect(() => {
    const cached = localStorage.getItem(`robot-${id}`);
    fetch(`https://dummyjson.com/users/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setRobot(cached ? { ...data, ...JSON.parse(cached) } : data);
      });
  }, [id]);

  const handleChange = (field: keyof userstype, value: string) => {
    if (!robot) return;
    const updated = { ...robot, [field]: value };
    console.log("updated robot: ", updated);
    setRobot(updated);
    localStorage.setItem(`robot-${id}`, JSON.stringify(updated));

    fetch(`https://dummyjson.com/users/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [field]: value }),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
      });
  };

  return (
    <div className="info">
      <h2>
        {robot?.firstName} {robot?.lastName}
      </h2>
      <img src={`https://robohash.org/${robot?.id}?size=200x200`} />

      <Box
        component="form"
        sx={{ "& .MuiTextField-root": { m: 1, width: "25ch" } }}
        noValidate
        autoComplete="off"
      >
        <div>
          <TextField
            required
            id="outlined-required"
            label="Email"
            value={robot?.email ?? ""}
            onChange={(e) => handleChange("email", e.target.value)}
            slotProps={{
              inputLabel: {
                shrink: true,
              },
            }}
          />
          <TextField
            required
            id="outlined-required"
            label="Phone Number"
            value={robot?.phone ?? ""}
            onChange={(e) => handleChange("phone", e.target.value)}
            slotProps={{
              inputLabel: {
                shrink: true,
              },
            }}
          />
          <TextField
            required
            id="outlined-required"
            label="Gender"
            value={robot?.gender ?? ""}
            onChange={(e) => handleChange("gender", e.target.value)}
            slotProps={{
              inputLabel: {
                shrink: true,
              },
            }}
          />
          <TextField
            required
            id="outlined-required"
            label="Birthday"
            value={robot?.birthDate ?? ""}
            onChange={(e) => handleChange("birthDate", e.target.value)}
            slotProps={{
              inputLabel: {
                shrink: true,
              },
            }}
          />
        </div>
      </Box>
    </div>
  );
}

export default RobotInfo;
