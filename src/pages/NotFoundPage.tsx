import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Container,
  Typography,
  useTheme,
} from '@mui/material';
import { Home as HomeIcon, ArrowBack as ArrowBackIcon } from '@mui/icons-material';

const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();
  const theme = useTheme();

  return (
    <Container maxWidth="md">
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '80vh',
          textAlign: 'center',
          py: 8,
        }}
      >
        <Typography
          variant="h1"
          component="h1"
          sx={{
            fontSize: { xs: '6rem', sm: '8rem', md: '10rem' },
            fontWeight: 'bold',
            lineHeight: 1,
            mb: 2,
            background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          404
        </Typography>
        
        <Typography 
          variant="h4" 
          component="h2" 
          gutterBottom
          sx={{ 
            fontWeight: 'bold',
            mb: 2,
          }}
        >
          Página não encontrada
        </Typography>
        
        <Typography 
          variant="body1" 
          color="text.secondary"
          sx={{ 
            maxWidth: '600px',
            mb: 4,
          }}
        >
          A página que você está procurando pode ter sido removida, ter seu nome alterado ou está temporariamente indisponível.
        </Typography>
        
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Button
            variant="contained"
            size="large"
            startIcon={<HomeIcon />}
            onClick={() => navigate('/')}
            sx={{
              borderRadius: 8,
              px: 4,
              py: 1.5,
              textTransform: 'none',
              fontWeight: 'bold',
            }}
          >
            Ir para a Página Inicial
          </Button>
          
          <Button
            variant="outlined"
            size="large"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate(-1)}
            sx={{
              borderRadius: 8,
              px: 4,
              py: 1.5,
              textTransform: 'none',
              fontWeight: 'medium',
            }}
          >
            Voltar
          </Button>
        </Box>
        
        <Box sx={{ mt: 6, opacity: 0.6 }}>
          <Typography variant="caption" color="text.secondary">
            Se você acredita que isso é um erro, por favor entre em contato com o suporte.
          </Typography>
        </Box>
      </Box>
    </Container>
  );
};

export default NotFoundPage;
