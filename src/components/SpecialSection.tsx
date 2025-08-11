import { Box, Typography } from "@mui/material";

import { foodCards } from "../assets/foodCards";

import Button from "./Button";
import { HomePageCard } from "./ItemCard";

const SpecialSection = () => {
  return (
    <Box>
      {/* header */}
      <Box className="flex flex-col sm:flex-row justify-center gap-5 sm:gap-30 my-10 ">
        <Typography
          variant="h4"
          fontWeight="bold"
          color="#495E57"
          sx={{
            textAlign: { xs: "center", sm: "start" },
          }}
        >
          This Weeks Specials!
        </Typography>

        <Button type="primary">Online Menu</Button>
      </Box>

      {/* cards */}
      <Box className="flex flex-row justify-between gap-5 flex-wrap mx-[1%] sm:mx-[10%]">
        {foodCards.map((card, index) => (
          <HomePageCard
            key={index}
            image={card.image}
            title={card.title}
            price={card.price}
            cardsPerRow={{ xs: 1, sm: 3 }}
          />
        ))}
      </Box>
    </Box>
  );
};

export default SpecialSection;
