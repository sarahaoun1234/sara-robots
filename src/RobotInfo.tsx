import { useState, useEffect } from "react";
import type { userstype } from "./types";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import { useParams } from "react-router-dom";

function RobotInfo() {
  const { id } = useParams();
  const [robot, setRobot] = useState<userstype>();

  useEffect(() => {
    fetch(`https://dummyjson.com/users/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setRobot(data);
      });
  }, [id]);
///////////////////////////////////////////////////////////
 useEffect(()=>{
  fetch(`https://dummyjson.com/users/${id}`, {
  method: 'PUT', /* or PATCH */
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    lastName: 'Owais'
  })
})
.then(res => res.json())
.then((data)=>{
    setRobot(data);
});
  },[id]);

////////////////////////////////////////////////////////////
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
            id="standard-read-only-input"
            label="Email"
            defaultValue={robot?.email}
            variant="standard"
            slotProps={{
              input: {
                readOnly: true,
              },
              inputLabel: {
                shrink: true,
              },
            }}
          />
          <TextField
            id="standard-read-only-input"
            label="Phone Number"
            defaultValue={robot?.phone}
            variant="standard"
            slotProps={{
              input: {
                readOnly: true,
              },
              inputLabel: {
                shrink: true,
              },
            }}
          />
          <TextField
            id="standard-read-only-input"
            label="Gender"
            defaultValue={robot?.gender}
            variant="standard"
            slotProps={{
              input: {
                readOnly: true,
              },
              inputLabel: {
                shrink: true,
              },
            }}
          />
          <TextField
            id="standard-read-only-input"
            label="Birthday"
            defaultValue={robot?.birthDate}
            variant="standard"
            slotProps={{
              input: {
                readOnly: true,
              },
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
