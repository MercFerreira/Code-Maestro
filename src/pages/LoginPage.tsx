import React, { useState, useEffect } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  Container,
  Divider,
  FormControlLabel,
  IconButton,
  InputAdornment,
  useTheme,
  useMediaQuery,
  Link,
  TextField,
  Typography,
  Fade,
  Alert,
  Grid,
  Paper,
  Zoom,
} from '@mui/material';
import {
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
  Google as GoogleIcon,
  GitHub as GitHubIcon,
  School as SchoolIcon,
  Code as CodeIcon,
} from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [encouragement, setEncouragement] = useState('');
  const [showEncouragement, setShowEncouragement] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  
  const encouragements = [
    'Você está indo bem! Tente novamente.',
    'Cada erro é uma oportunidade de aprendizado!',
    'Não desista! Grandes programadores já passaram por isso.',
    'Errar é humano, persistir é ser programador!',
    'Você está mais perto do que imagina!'
  ];
  
  const showRandomEncouragement = () => {
    const randomIndex = Math.floor(Math.random() * encouragements.length);
    setEncouragement(encouragements[randomIndex]);
    setShowEncouragement(true);
    
    setTimeout(() => {
      setShowEncouragement(false);
    }, 5000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('Por favor, preencha todos os campos.');
      return;
    }

    try {
      setIsLoading(true);
      await login(email, password);
      // O redirecionamento é tratado pelo AuthProvider após o login bem-sucedido
    } catch (err) {
      setError('E-mail ou senha incorretos. Por favor, tente novamente.');
      showRandomEncouragement();
      console.error('Erro no login:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    try {
      setIsLoading(true);
      // Usar credenciais de demonstração
      await login('demo@codemaestro.com', 'demo123');
    } catch (err) {
      setError('Não foi possível acessar a conta de demonstração.');
      console.error('Erro no login de demonstração:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
        py: { xs: 2, sm: 4, md: 8 },
        px: { xs: 1, sm: 2 },
      }}
    >
      <Container maxWidth="md">
        {/* Encouragement Message */}
        <Zoom in={showEncouragement}>
          <Paper 
            elevation={3} 
            sx={{ 
              mb: 3, 
              p: 2, 
              bgcolor: 'info.light',
              color: 'white',
              borderRadius: 2,
              textAlign: 'center',
              maxWidth: 600,
              mx: 'auto',
            }}
          >
            <Typography variant="body1">
              {encouragement} 💪
            </Typography>
          </Paper>
        </Zoom>
        <Fade in={true} timeout={800}>
          <Card 
            elevation={10} 
            sx={{ 
              borderRadius: 4,
              overflow: 'hidden',
              boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
              maxWidth: 800,
              mx: 'auto',
            }}
          >
            <Box 
              sx={{ 
                bgcolor: 'primary.main',
                color: 'white',
                p: 3,
                textAlign: 'center',
              }}
            >
              <Box 
                sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  mb: 2,
                }}
              >
                <CodeIcon sx={{ fontSize: 40, mr: 1 }} />
                <Typography 
                  variant="h4" 
                  component="h1" 
                  sx={{ 
                    fontWeight: 'bold',
                    background: 'linear-gradient(to right, #fff, #e0e0e0)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Code Maestro
                </Typography>
              </Box>
              <Typography variant="subtitle1">
                Aprenda programação de forma interativa e divertida
              </Typography>
            </Box>

            <CardContent sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
              <Typography variant="h5" component="h2" align="center" gutterBottom sx={{ mb: 4, fontWeight: 'bold' }}>
                Acesse sua conta
              </Typography>
              
              {error && (
                <Alert severity="error" sx={{ mb: 3 }}>
                  {error}
                </Alert>
              )}
              
              <Box component="form" onSubmit={handleSubmit} noValidate>
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  id="email"
                  label="E-mail"
                  name="email"
                  autoComplete="email"
                  autoFocus
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                  sx={{ 
                    mb: 2,
                    '& .MuiOutlinedInput-root': {
                      fontSize: { xs: '0.9rem', sm: '1rem' },
                      '& fieldset': {
                        borderRadius: 2,
                      },
                    },
                  }}
                  InputLabelProps={{
                    sx: { 
                      fontSize: { xs: '0.9rem', sm: '1rem' },
                    },
                  }}
                />
                
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  name="password"
                  label="Senha"
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      fontSize: { xs: '0.9rem', sm: '1rem' },
                      '& fieldset': {
                        borderRadius: 2,
                      },
                    },
                  }}
                  InputLabelProps={{
                    sx: { 
                      fontSize: { xs: '0.9rem', sm: '1rem' },
                    },
                  }}
                  InputProps={{
                    style: {
                      height: isMobile ? '48px' : '56px',
                      fontSize: isMobile ? '1rem' : '1.1rem',
                    },
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle password visibility"
                          onClick={() => setShowPassword(!showPassword)}
                          edge="end"
                          size={isMobile ? 'small' : 'medium'}
                        >
                          {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1, mb: 2 }}>
                  <FormControlLabel
                    control={
                      <Checkbox 
                        value="remember" 
                        color="primary" 
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        disabled={isLoading}
                      />
                    }
                    label="Lembrar de mim"
                  />
                  <Link component={RouterLink} to="/forgot-password" variant="body2">
                    Esqueceu a senha?
                  </Link>
                </Box>
                
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  size="large"
                  disabled={isLoading}
                  sx={{
                    mt: 1,
                    mb: 2,
                    py: { xs: 1.2, sm: 1.5 },
                    borderRadius: 2,
                    fontSize: { xs: '1rem', sm: '1.1rem' },
                    textTransform: 'none',
                    fontWeight: 'bold',
                    height: isMobile ? '48px' : '56px',
                    background: `linear-gradient(45deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: 3,
                    },
                    transition: 'all 0.2s ease-in-out',
                  }}
                >
                  {isLoading ? 'Carregando...' : 'Entrar'}
                </Button>
                
                <Button
                  fullWidth
                  variant="outlined"
                  size="large"
                  onClick={handleDemoLogin}
                  disabled={isLoading}
                  sx={{
                    mb: 3,
                    py: { xs: 1.2, sm: 1.5 },
                    borderRadius: 2,
                    textTransform: 'none',
                    fontWeight: 'medium',
                    height: isMobile ? '48px' : '56px',
                    fontSize: { xs: '0.95rem', sm: '1rem' },
                    '&:hover': {
                      backgroundColor: 'action.hover',
                      transform: 'translateY(-2px)',
                      boxShadow: 1,
                    },
                    transition: 'all 0.2s ease-in-out',
                  }}
                >
                  Entrar como Visitante
                </Button>
                
                <Divider sx={{ my: 3 }}>
                  <Typography variant="body2" color="text.secondary">
                    OU CONTINUE COM
                  </Typography>
                </Divider>
                
                <Grid container spacing={2} sx={{ mb: 3 }}>
                  <Grid item xs={12} sm={6}>
                    <Button
                      fullWidth
                      variant="outlined"
                      startIcon={<GoogleIcon />}
                      disabled={isLoading}
                      sx={{
                        py: { xs: 1, sm: 1.2 },
                        height: { xs: '44px', sm: '48px' },
                        borderRadius: 2,
                        textTransform: 'none',
                        fontSize: { xs: '0.85rem', sm: '0.9rem' },
                        '&:hover': {
                          backgroundColor: 'action.hover',
                        },
                      }}
                    >
                      Google
                    </Button>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Button
                      fullWidth
                      variant="outlined"
                      startIcon={<GitHubIcon />}
                      disabled={isLoading}
                      sx={{
                        py: { xs: 1, sm: 1.2 },
                        height: { xs: '44px', sm: '48px' },
                        borderRadius: 2,
                        textTransform: 'none',
                        fontSize: { xs: '0.85rem', sm: '0.9rem' },
                        '&:hover': {
                          backgroundColor: 'action.hover',
                        },
                      }}
                    >
                      GitHub
                    </Button>
                  </Grid>
                </Grid>
                
                <Box sx={{ textAlign: 'center', mt: 3, mb: 1 }}>
                  <Typography variant="body2" color="text.secondary">
                    Não tem uma conta?{' '}
                    <Link component={RouterLink} to="/signup" variant="body2">
                      Cadastre-se
                    </Link>
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Fade>
        
        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Typography variant="body2" color="white">
            © {new Date().getFullYear()} Code Maestro. Todos os direitos reservados.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default LoginPage;
