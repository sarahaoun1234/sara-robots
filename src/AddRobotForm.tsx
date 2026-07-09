import { useState } from "react";
import { useAppDispatch } from "./hooks";
import { addRobot } from "./RobotSlice.ts";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import Typography from "@mui/material/Typography";
import type { userstype } from "./types";
import { nanoid } from "@reduxjs/toolkit";

interface AddRobotFormProps {
  open: boolean;
  onClose: () => void;
}

const modalStyle = {
  position: "absolute" as const,
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 500,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
};

const genderOptions = [
  { value: "female", label: "female" },
  { value: "male", label: "male" },
];

function AddRobotForm({ open, onClose }: AddRobotFormProps) {
  const dispatch = useAppDispatch();

  const [robot, setRobot] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    gender: "",
    birthDate: "",
  });

  const handleChange = (field: keyof typeof robot, value: string) => {
    setRobot({ ...robot, [field]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newRobot: userstype = {
      id: nanoid(),
      ...robot,
    };
    dispatch(addRobot(newRobot));

    setRobot({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      gender: "",
      birthDate: "",
    });
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} aria-labelledby="add-robot-title">
      <Box sx={modalStyle}>
        <Typography id="add-robot-title" variant="h6" component="h2">
          Add a new Robot
        </Typography>

        <Box
          component="form"
          sx={{ "& .MuiTextField-root": { m: 1, width: "40ch" }, mt: 2 }}
          noValidate
          autoComplete="off"
          onSubmit={handleSubmit}
        >
          <TextField
            required
            label="First Name"
            value={robot.firstName}
            onChange={(e) => handleChange("firstName", e.target.value)}
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <TextField
            required
            label="Last Name"
            value={robot.lastName}
            onChange={(e) => handleChange("lastName", e.target.value)}
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <TextField
            required
            label="Email"
            value={robot.email}
            onChange={(e) => handleChange("email", e.target.value)}
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <TextField
            required
            label="Phone Number"
            value={robot.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <TextField
            select
            required
            label="Gender"
            value={robot.gender}
            onChange={(e) => handleChange("gender", e.target.value)}
            helperText="Please select gender"
          >
            {genderOptions.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            required
            label="Birthday"
            value={robot.birthDate}
            onChange={(e) => handleChange("birthDate", e.target.value)}
            slotProps={{ inputLabel: { shrink: true } }}
          />

          <div>
            <button type="submit">Submit</button>
          </div>
        </Box>
      </Box>
    </Modal>
  );
}

export default AddRobotForm;