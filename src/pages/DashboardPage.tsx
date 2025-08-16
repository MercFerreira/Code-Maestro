import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Container,
  Typography,
  useTheme,
  Grid,
} from '@mui/material';
import CodeIcon from '@mui/icons-material/Code';
import SchoolIcon from '@mui/icons-material/School';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';

// Mock data - Em um aplicativo real, isso viria de uma API
const challenges = [
  {
    id: 1,
    title: 'FizzBuzz',
    description: 'Implemente o clássico desafio FizzBuzz',
    difficulty: 'Iniciante',
    points: 100,
  },
  {
    id: 2,
    title: 'Soma de Lista',
    description: 'Crie uma função que some todos os números de uma lista',
    difficulty: 'Iniciante',
    points: 80,
  },
  {
    id: 3,
    title: 'Verificador de Palíndromo',
    description: 'Verifique se uma palavra é um palíndromo',
    difficulty: 'Intermediário',
    points: 150,
  },
];

const features = [
  {
    title: 'Aprenda Programação',
    description: 'Acesse nossos tutoriais interativos e aprenda programação do zero',
    icon: <SchoolIcon sx={{ fontSize: 60, color: 'primary.main' }} />,
  },
  {
    title: 'Desafios Práticos',
    description: 'Teste suas habilidades com desafios práticos de programação',
    icon: <CodeIcon sx={{ fontSize: 60, color: 'secondary.main' }} />,
  },
  {
    title: 'Competição',
    description: 'Suba no ranking e mostre suas habilidades para outros programadores',
    icon: <EmojiEventsIcon sx={{ fontSize: 60, color: 'warning.main' }} />,
  },
];

const DashboardPage: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Hero Section */}
      <Box
        sx={{
          textAlign: 'center',
          mb: 6,
          p: 4,
          borderRadius: 2,
          backgroundColor: theme.palette.background.paper,
          boxShadow: theme.shadows[2],
        }}
      >
        <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
          Bem-vindo ao Code Maestro
        </Typography>
        <Typography variant="h6" color="text.secondary" paragraph>
          Aprenda programação de forma interativa e divertida através de desafios práticos
        </Typography>
        <Button
          variant="contained"
          size="large"
          onClick={() => navigate('/content')}
          sx={{ mt: 2 }}
        >
          Começar a Aprender
        </Button>
      </Box>

      {/* Features */}
      <Grid container spacing={4} sx={{ mb: 6 }}>
        {features.map((feature, index) => (
          <Grid item xs={12} md={4} key={index} sx={{ display: 'flex' }}>
            <Card
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                p: 2,
              }}
            >
              <Box sx={{ my: 2 }}>{feature.icon}</Box>
              <Typography variant="h6" component="h3" gutterBottom>
                {feature.title}
              </Typography>
              <Typography color="text.secondary">{feature.description}</Typography>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Challenges Section */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" component="h2" gutterBottom sx={{ fontWeight: 'bold' }}>
          Desafios Recentes
        </Typography>
        <Grid container spacing={3}>
          {challenges.map((challenge) => (
            <Grid item xs={12} sm={6} md={4} key={challenge.id} sx={{ display: 'flex' }}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.3s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                  },
                }}
              >
                <CardActionArea
                  onClick={() => navigate(`/challenge/${challenge.id}`)}
                  sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}
                >
                  <CardContent sx={{ width: '100%' }}>
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        mb: 1,
                      }}
                    >
                      <Typography
                        variant="subtitle1"
                        sx={{
                          fontWeight: 'bold',
                          color: 'primary.main',
                        }}
                      >
                        {challenge.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {challenge.points} pts
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary" paragraph>
                      {challenge.description}
                    </Typography>
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        mt: 2,
                      }}
                    >
                      <Box
                        sx={{
                          px: 1.5,
                          py: 0.5,
                          borderRadius: 1,
                          bgcolor:
                            challenge.difficulty === 'Iniciante'
                              ? 'success.light'
                              : challenge.difficulty === 'Intermediário'
                              ? 'warning.light'
                              : 'error.light',
                          color: 'white',
                          fontSize: '0.75rem',
                          fontWeight: 'medium',
                        }}
                      >
                        {challenge.difficulty}
                      </Box>
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/challenge/${challenge.id}`);
                        }}
                      >
                        Iniciar
                      </Button>
                    </Box>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  );
};

export default DashboardPage;
