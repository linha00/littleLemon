import { Box, Typography, TextField, MenuItem } from "@mui/material";
import Button from "../components/Button";
import { useState } from "react";

const ReservationPage = () => {
  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    date: "",
    time: "",
    guests: "",
    requests: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!form.firstname.trim()) newErrors.firstname = "First name is required";
    if (!form.lastname.trim()) newErrors.lastname = "Last name is required";
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Enter a valid email";
    }
    if (!form.date) newErrors.date = "Date is required";
    if (!form.time) newErrors.time = "Time is required";
    if (!form.guests) newErrors.guests = "Number of guests is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    validateForm();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (validateForm()) {
      console.log("Reservation submitted:", form);
      // ✅ You can send to backend here
    }
  };

  return (
    <Box className="p-6 bg-[#f9f9f9] max-w-5xl mx-auto">
      <Typography variant="h4" fontWeight="bold" mb={3} color="#495E57">
        Reserve a Table
      </Typography>

      <Box component="form" onSubmit={handleSubmit}>
        <Box className="flex flex-col gap-0 sm:flex-row sm:gap-3">
          <TextField
            fullWidth
            label="First Name"
            name="firstname"
            value={form.firstname}
            onChange={handleChange}
            margin="normal"
            required
            error={submitted && !!errors.firstname}
            helperText={submitted && errors.firstname}
          />
          <TextField
            fullWidth
            label="Last Name"
            name="lastname"
            value={form.lastname}
            onChange={handleChange}
            margin="normal"
            required
            error={submitted && !!errors.lastname}
            helperText={submitted && errors.lastname}
          />
        </Box>
        <TextField
          fullWidth
          label="Email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          margin="normal"
          required
          error={submitted && !!errors.email}
          helperText={submitted && errors.email}
        />
        <Box className="flex flex-col gap-0 sm:flex-row sm:gap-3">
          <TextField
            fullWidth
            label="Date"
            name="date"
            type="date"
            value={form.date}
            onChange={handleChange}
            margin="normal"
            InputLabelProps={{ shrink: true }}
            required
            error={submitted && !!errors.date}
            helperText={submitted && errors.date}
          />
          <TextField
            fullWidth
            label="Time"
            name="time"
            type="time"
            value={form.time}
            onChange={handleChange}
            margin="normal"
            InputLabelProps={{ shrink: true }}
            required
            error={submitted && !!errors.time}
            helperText={submitted && errors.time}
          />
        </Box>
        <TextField
          select
          fullWidth
          label="Number of Guests"
          name="guests"
          value={form.guests}
          onChange={handleChange}
          margin="normal"
          required
          error={submitted && !!errors.guests}
          helperText={submitted && errors.guests}
        >
          {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
            <MenuItem key={num} value={num}>
              {num}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          fullWidth
          label="Special Requests"
          name="requests"
          value={form.requests || ""}
          onChange={handleChange}
          margin="normal"
          multiline
          rows={4}
          placeholder="Any special requests?"
        />

        <Box sx={{ mt: 3, textAlign: "center" }}>
          <Button
            type="primary"
            onClick={() => {
              setSubmitted(true);
              if (validateForm()) {
                console.log("Reservation submitted:", form);
              }
            }}
          >
            Submit Reservation
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default ReservationPage;
