import { Box, Typography } from "@mui/material";

interface ItemCardProps {
  children?: React.ReactNode;
  sx?: object;
}

const ItemCard = ({ children, sx }: ItemCardProps) => {
  return (
    <Box
      sx={{
        display: "inline-block",
        border: "1px solid #ccc",
        borderRadius: "10px",
        backgroundColor: "#fff",
        boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
        cursor: "pointer",
        "&:hover": {
          transform: "scale(1.03)",
          boxShadow: "0 6px 12px rgba(0,0,0,0.15)",
        },
        ...sx,
      }}
    >
      {children}
    </Box>
  );
};

interface HomePageCardProps {
  image: string;
  title: string;
  price: string;
  cardsPerRow?: number | { xs?: number; sm?: number; md?: number; lg?: number };
}

const HomePageCard = ({
  image,
  title,
  price,
  cardsPerRow = 4,
}: HomePageCardProps) => {
  return (
    <ItemCard
      sx={{
        width:
          typeof cardsPerRow === "number"
            ? `calc(100% / ${cardsPerRow} - 16px)`
            : {
                xs: `calc(100% / ${cardsPerRow.xs || 1} - 16px)`,
                sm: `calc(100% / ${
                  cardsPerRow.sm || cardsPerRow.xs || 1
                } - 16px)`,
                md: `calc(100% / ${
                  cardsPerRow.md || cardsPerRow.sm || cardsPerRow.xs || 1
                } - 16px)`,
              },
      }}
    >
      {/* Image */}
      <Box
        component="img"
        src={image}
        alt={title}
        sx={{
          width: "100%",
          height: "200px",
          objectFit: "cover",
          borderTopLeftRadius: "10px",
          borderTopRightRadius: "10px",
        }}
      />

      {/* Title & Price */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "8px 16px",
        }}
      >
        <Typography variant="subtitle1" fontWeight="bold">
          {title}
        </Typography>
        <Typography variant="subtitle1" color="primary">
          {price}
        </Typography>
      </Box>
    </ItemCard>
  );
};

export { ItemCard, HomePageCard };
