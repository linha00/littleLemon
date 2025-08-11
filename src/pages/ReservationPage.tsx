import {
  Box,
  Typography,
  TextField,
  MenuItem,
  Grid,
  Paper,
} from "@mui/material";
import Button from "../components/Button";
import { useState } from "react";

const ReservationPage = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    date: "",
    time: "",
    guests: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Reservation submitted:", form);
    // TODO: Send data to backend
  };

  return (
    <Box sx={{ py: 6, backgroundColor: "#f9f9f9" }}>
      <Grid container justifyContent="center">
        <Grid item xs={12} sm={8} md={6}>
          <Paper sx={{ p: 4, borderRadius: "10px" }} elevation={3}>
            <Typography variant="h4" fontWeight="bold" mb={3} color="#495E57">
              Reserve a Table
            </Typography>

            <Box component="form" onSubmit={handleSubmit}>
              <TextField
                fullWidth
                label="Full Name"
                name="name"
                value={form.name}
                onChange={handleChange}
                margin="normal"
                required
              />
              <TextField
                fullWidth
                label="Email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                margin="normal"
                required
              />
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
              />
              <TextField
                select
                fullWidth
                label="Number of Guests"
                name="guests"
                value={form.guests}
                onChange={handleChange}
                margin="normal"
                required
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                  <MenuItem key={num} value={num}>
                    {num}
                  </MenuItem>
                ))}
              </TextField>

              <Box sx={{ mt: 3, textAlign: "center" }}>
                <Button type="primary">Submit Reservation</Button>
              </Box>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ReservationPage;
