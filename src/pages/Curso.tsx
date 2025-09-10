import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../api';
import { Card, CardContent, Typography, Button, Stack, Box } from '@mui/material';

export default function Curso() {
  const { cursoId } = useParams();
  const [lecciones, setLecciones] = useState<any[]>([]);

  useEffect(() => {
    if (cursoId) {
      API.get(`/cursos/${cursoId}/lecciones`).then(r => setLecciones(r.data));
    }
  }, [cursoId]);

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Lecciones del curso
      </Typography>

      <Stack spacing={3}>
        {lecciones.map(l => (
          <Card key={l.id} sx={{ boxShadow: 2 }}>
            <CardContent>
              <Typography variant="h6">{l.nombre}</Typography>
              <Typography variant="body2" color="text.secondary">
                {l.descripcion}
              </Typography>
              <Button
                variant="outlined"
                sx={{ mt: 2 }}
                component={Link}
                to={`/evaluacion/${l.id}`}
              >
                Iniciar evaluación
              </Button>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Box>
  );
}