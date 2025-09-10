import { useEffect, useState } from 'react';
import API from '../api';
import { Link } from 'react-router-dom';
import { Card, CardContent, Typography, Button, Stack, Box } from '@mui/material';

export default function Home() {
  const [cursos, setCursos] = useState<any[]>([]);

  useEffect(() => {
    API.get('/cursos').then(r => setCursos(r.data));
  }, []);

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Cursos Disponibles
      </Typography>

      <Stack spacing={3}>
        {cursos.map(c => (
          <Card key={c.id} sx={{ boxShadow: 3 }}>
            <CardContent>
              <Typography variant="h6">{c.nombre}</Typography>
              <Typography variant="body2" color="text.secondary">
                {c.descripcion}
              </Typography>
              <Button
                variant="contained"
                sx={{ mt: 2 }}
                component={Link}
                to={`/curso/${c.id}`}
              >
                Ver lecciones
              </Button>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Box>
  );
}