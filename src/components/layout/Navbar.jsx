import { AppBar, Toolbar, Typography, Button, Box, Container } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';

const NAV_ITEMS = [
  { label: 'Home',       path: '/' },
  { label: 'About Me',   path: '/about' },
  { label: 'Projects',   path: '/projects' },
];

const Navbar = () => {
  const location = useLocation();

  return (
    <AppBar position="sticky" elevation={0}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{
              color: '#FFB800',
              textDecoration: 'none',
              fontWeight: 700,
              letterSpacing: 1,
            }}
          >
            PORTFOLIO
          </Typography>

          <Box sx={{ display: 'flex', gap: 1 }}>
            {NAV_ITEMS.map(({ label, path }) => {
              const isActive = location.pathname === path;
              return (
                <Button
                  key={path}
                  component={Link}
                  to={path}
                  sx={{
                    color: isActive ? '#FFB800' : '#FFFFFF',
                    borderBottom: isActive ? '2px solid #FFB800' : '2px solid transparent',
                    borderRadius: 0,
                    px: 2,
                    '&:hover': { color: '#4DB8E8', backgroundColor: 'transparent' },
                  }}
                >
                  {label}
                </Button>
              );
            })}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;
