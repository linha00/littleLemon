import { Box, Typography, Link, Container, Stack } from "@mui/material";

const Footer = () => {
  return (
    <Box
      className="py-5 mt-4"
      component="footer"
      sx={{
        backgroundColor: "#495E57",
        color: "#fff",
      }}
    >
      {/* Content */}
      <Container maxWidth="lg">
        <Stack alignItems="center" spacing={1}>
          {/* Navigation Links */}
          <Stack direction="row" spacing={3}>
            <Link href="/" color="inherit" underline="hover">
              Home
            </Link>
            <Link href="/about" color="inherit" underline="hover">
              About
            </Link>
            <Link href="/menu" color="inherit" underline="hover">
              Menu
            </Link>
            <Link href="/contact" color="inherit" underline="hover">
              Contact
            </Link>
          </Stack>

          {/* Copyright */}
          <Typography variant="body2" sx={{ opacity: 0.5 }}>
            © {new Date().getFullYear()} Little Lemon. All rights reserved.
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
};

export default Footer;
