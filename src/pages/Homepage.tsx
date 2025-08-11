import { Box } from "@mui/material";
import HeroSection from "../components/HeroSection";
import SpecialSection from "../components/SpecialSection";

const Homepage = () => {
  return (
    <Box>
      <HeroSection />
      <SpecialSection />
      {/* Additional sections can be added here */}
    </Box>
  );
};

export default Homepage;
