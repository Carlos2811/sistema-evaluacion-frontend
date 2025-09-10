import { useState } from 'react';
import API from '../api'; // tu instancia de axios
import { TextField, Button, Card, CardContent, Typography, Stack } from '@mui/material';

export default function NuevoCurso() {
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await API.post('/cursos', { nombre, descripcion });
      alert('Curso agregado con éxito 🚀');
      setNombre('');
      setDescripcion('');
    } catch (error) {
      console.error(error);
      alert('Error al agregar el curso');
    }
  };

  return (
    <Card sx={{ maxWidth: 500, mx: 'auto' }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Agregar nuevo curso
        </Typography>
        <form onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <TextField
              label="Nombre del curso"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />
            <TextField
              label="Descripción"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              multiline
              rows={3}
            />
            <Button type="submit" variant="contained">
              Guardar
            </Button>
          </Stack>
        </form>
      </CardContent>
    </Card>
  );
}