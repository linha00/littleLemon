import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  AppBar,
  Box,
  Toolbar,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

const Navbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Menu", path: "/menu" },
    { label: "Reservations", path: "/reservations" },
    { label: "Order Online", path: "/order" },
    { label: "Login", path: "/login" },
  ];

  return (
    <>
      <AppBar position="static" color="inherit" elevation={1}>
        <Toolbar className="flex justify-between items-center h-[80px] my-5 mx-10">
          {/* Logo - always visible */}
          <Box className="flex items-center" component={NavLink} to="/">
            <img
              className="h-[50px]"
              src="/navLogo.png"
              alt="Little Lemon Logo"
            />
          </Box>

          {/* Desktop Nav Links */}
          {!isMobile && (
            <Box className="flex justify-center gap-2">
              {navLinks.map(({ label, path }) => (
                <Button
                  key={label}
                  component={NavLink}
                  to={path}
                  color="inherit"
                  sx={{
                    "&.active": {
                      backgroundColor: theme.palette.primary.light,
                      fontWeight: "bold",
                    },
                    "&:hover": {
                      backgroundColor: theme.palette.secondary.main,
                      color: "#fff",
                    },
                  }}
                >
                  {label}
                </Button>
              ))}
            </Box>
          )}

          {/* Mobile Menu Icon */}
          {isMobile && (
            <IconButton
              edge="end"
              color="inherit"
              onClick={() => setDrawerOpen(true)}
            >
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      {/* Drawer for mobile */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Box
          className="w-[250px]"
          role="presentation"
          onClick={() => setDrawerOpen(false)}
          onKeyDown={() => setDrawerOpen(false)}
        >
          <List>
            {navLinks.map(({ label, path }) => (
              <ListItem key={label} disablePadding>
                <ListItemButton
                  component={NavLink}
                  to={path}
                  sx={{
                    "&.active .MuiListItemText-root": {
                      fontWeight: "bold",
                      color: theme.palette.primary.main,
                    },
                  }}
                >
                  <ListItemText primary={label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;
