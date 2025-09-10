import { Outlet, Link } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Container, Button } from '@mui/material';

export default function App() {
  return (
    <div>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Sistema de Evaluaciones
          </Typography>
          <Button color="inherit" component={Link} to="/">
            Cursos
          </Button>
          <Button color="inherit" component={Link} to="/nuevo-curso">
            Nuevo Curso
          </Button>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 4 }}>
        <Outlet />
      </Container>
    </div>
  );
}