import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../api';
import {
  Card,
  CardContent,
  Typography,
  Button,
  Alert,
  Stack,
} from '@mui/material';

type Pregunta = { id: number; enunciado: string; opciones: string[] };

export default function Evaluacion() {
  const { leccionId } = useParams();
  const [preguntas, setPreguntas] = useState<Pregunta[]>([]);
  const [idx, setIdx] = useState(0);
  const [resultado, setResultado] = useState<string | null>(null);

  useEffect(() => {
    if (leccionId) {
      API.get(`/lecciones/${leccionId}/preguntas`).then(r => setPreguntas(r.data));
    }
  }, [leccionId]);

  if (preguntas.length === 0) return <Typography>Cargando preguntas...</Typography>;

  const p = preguntas[idx];

  const responder = async (opcion: string) => {
    const res = await API.post('/evaluar', { preguntaId: p.id, respuesta: opcion });
    const { correcta, correctAnswer } = res.data;
    setResultado(correcta ? '✅ Respuesta correcta' : `❌ Incorrecta. Correcta: ${correctAnswer}`);

    setTimeout(() => {
      setResultado(null);
      if (idx + 1 < preguntas.length) setIdx(idx + 1);
      else alert('¡Has terminado la evaluación!');
    }, 1500);
  };

  return (
    <Card sx={{ maxWidth: 600, mx: 'auto' }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          {p.enunciado}
        </Typography>
        <Stack spacing={2}>
          {p.opciones.map((o, i) => (
            <Button
              key={i}
              fullWidth
              variant="outlined"
              onClick={() => responder(o)}
            >
              {o}
            </Button>
          ))}
        </Stack>
        {resultado && <Alert severity="info" sx={{ mt: 2 }}>{resultado}</Alert>}
        <Typography sx={{ mt: 2 }}>
          Pregunta {idx + 1} de {preguntas.length}
        </Typography>
      </CardContent>
    </Card>
  );
}