import { Box, Typography } from "@mui/material";

import Button from "./Button";

const HeroSection = () => {
  return (
    <Box className="relative flex flex-row justify-center items-center bg-[#495E57] text-white px-4 py-6 gap-10">
      {/* background image (lemons watermark) */}
      <Box
        className="absolute top-0 left-0 w-full h-full opacity-50 object-cover"
        component="img"
        src="/background.png"
        alt="Background Lemon"
      />

      {/* Text Content */}
      <Box className="z-1 w-3/4 sm:w-1/3 flex flex-col items-center sm:items-start gap-3 sm:gap-1">
        <Typography variant="h3" fontWeight="bold" color="#F4CE14">
          Little Lemon
        </Typography>
        <Typography variant="h5" gutterBottom>
          Chicago
        </Typography>
        <Typography
          className="text-center sm:text-left"
          variant="h6"
          sx={{ mb: 3, width: { xs: "90%", sm: "80%" } }}
        >
          "We are a family owned Mediterranean restaurant, focused on
          traditional recipes served with a modern twist."
        </Typography>
        <Button type="primary" to="/reservations">
          Reserve a Table
        </Button>
      </Box>

      {/* Image */}
      <Box
        className="w-full max-w-[240px] h-auto object-cover rounded-md hidden sm:block"
        component="img"
        src="/dish.jpg"
        alt="Mediterranean Dish"
        sx={{
          zIndex: 1,
        }}
      />
    </Box>
  );
};

export default HeroSection;
