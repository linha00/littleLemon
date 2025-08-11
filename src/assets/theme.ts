import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light", // or "dark"
    primary: {
      main: "#f4ce14", // Lemon Yellow
      light: "#fff2b2",
    },
    secondary: {
      main: "#495e57", // Olive Green
    },
  },
  typography: {
    fontFamily: "Roboto, sans-serif",
  },
});

export default theme;
