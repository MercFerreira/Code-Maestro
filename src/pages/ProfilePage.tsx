import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Chip,
  Divider,
  IconButton,
  InputAdornment,
  ListItem,
  ListItemAvatar,
  ListItemSecondaryAction,
  ListItemText,
  Paper,
  List,
  Tab,
  Tabs,
  TextField,
  Typography,
  useTheme,
  Badge,
  CircularProgress,
  LinearProgress,
  Grid,
} from '@mui/material';
import {
  Edit as EditIcon,
  Save as SaveIcon,
  Cancel as CancelIcon,
  EmojiEvents as TrophyIcon,
  Code as CodeIcon,
  School as SchoolIcon,
  Person as PersonIcon,
  Email as EmailIcon,
  CalendarToday as CalendarIcon,
  School as SchoolOutlineIcon,
  Star as StarIcon,
  StarBorder as StarBorderIcon,
  CheckCircle as CheckCircleIcon,
  Lock as LockIcon,
  LockOpen as LockOpenIcon,
} from '@mui/icons-material';

// Mock data - Em um aplicativo real, isso viria de uma API
const userData = {
  id: 7,
  name: 'Victor Pereira',
  email: 'victor.pereira@example.com',
  joinDate: '15/03/2023',
  school: 'Escola Técnica',
  level: 8,
  experience: 2750,
  nextLevelExp: 3500,
  points: 920,
  rank: 7,
  completedChallenges: 18,
  totalChallenges: 24,
  achievements: [
    { id: 1, name: 'Primeiros Passos', description: 'Completou o primeiro desafio', earned: true, date: '16/03/2023' },
    { id: 2, name: 'Programador Iniciante', description: 'Completou 5 desafios', earned: true, date: '20/03/2023' },
    { id: 3, name: 'Mestre dos Loops', description: 'Resolveu 10 desafios com loops', earned: true, date: '05/04/2023' },
    { id: 4, name: 'Lendário', description: 'Ficou entre os 10 melhores do ranking', earned: true, date: '12/05/2023' },
    { id: 5, name: 'Perfeccionista', description: 'Resolveu um desafio sem usar dicas', earned: false },
    { id: 6, name: 'Mestre da Lógica', description: 'Resolveu 5 desafios de lógica', earned: false },
  ],
  recentActivity: [
    { id: 1, challenge: 'FizzBuzz', date: 'Hoje', points: 100, completed: true },
    { id: 2, challenge: 'Soma de Lista', date: 'Ontem', points: 80, completed: true },
    { id: 3, challenge: 'Palíndromo', date: '2 dias atrás', points: 0, completed: false },
    { id: 4, challenge: 'Ordenação', date: '3 dias atrás', points: 120, completed: true },
    { id: 5, challenge: 'Busca Binária', date: '1 semana atrás', points: 150, completed: true },
  ],
};

const ProfilePage: React.FC = () => {
  const [tabValue, setTabValue] = useState(0);
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(userData.name);
  const [editedSchool, setEditedSchool] = useState(userData.school);
  const theme = useTheme();
  const navigate = useNavigate();

  const handleChangeTab = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleSaveClick = () => {
    // Em um aplicativo real, aqui seria feita uma chamada à API para salvar as alterações
    setIsEditing(false);
    // Atualizar os dados locais (em um app real, isso viria da resposta da API)
    userData.name = editedName;
    userData.school = editedSchool;
  };

  const handleCancelClick = () => {
    setIsEditing(false);
    // Reverter para os valores originais
    setEditedName(userData.name);
    setEditedSchool(userData.school);
  };

  const progress = Math.round((userData.experience / userData.nextLevelExp) * 100);
  const nextLevelExpNeeded = userData.nextLevelExp - userData.experience;

  return (
    <Box>
      {/* Cabeçalho do perfil */}
      <Card sx={{ mb: 4, borderRadius: 2 }}>
        <CardContent>
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: 'center' }}>
            <Badge
              overlap="circular"
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              badgeContent={
                <IconButton
                  size="small"
                  sx={{
                    bgcolor: 'primary.main',
                    color: 'white',
                    '&:hover': { bgcolor: 'primary.dark' },
                  }}
                >
                  <EditIcon fontSize="small" />
                </IconButton>
              }
            >
              <Avatar
                sx={{
                  width: 120,
                  height: 120,
                  fontSize: '3rem',
                  bgcolor: 'primary.main',
                  mb: { xs: 2, md: 0 },
                }}
              >
                {userData.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </Avatar>
            </Badge>

            <Box sx={{ ml: { xs: 0, md: 4 }, mt: { xs: 2, md: 0 }, flexGrow: 1, textAlign: { xs: 'center', md: 'left' } }}>
              <Box sx={{ display: 'flex', justifyContent: { xs: 'center', md: 'space-between' }, flexWrap: 'wrap' }}>
                <Box>
                  {isEditing ? (
                    <TextField
                      value={editedName}
                      onChange={(e) => setEditedName(e.target.value)}
                      size="small"
                      sx={{ mb: 1 }}
                      InputProps={{
                        style: { fontSize: '1.5rem', fontWeight: 'bold' },
                      }}
                    />
                  ) : (
                    <Typography variant="h4" component="h1" gutterBottom>
                      {userData.name}
                    </Typography>
                  )}
                </Box>
                <Box>
                  {isEditing ? (
                    <Box>
                      <Button
                        variant="contained"
                        color="primary"
                        startIcon={<SaveIcon />}
                        onClick={handleSaveClick}
                        size="small"
                        sx={{ mr: 1 }}
                      >
                        Salvar
                      </Button>
                      <Button
                        variant="outlined"
                        startIcon={<CancelIcon />}
                        onClick={handleCancelClick}
                        size="small"
                      >
                        Cancelar
                      </Button>
                    </Box>
                  ) : (
                    <Button
                      variant="outlined"
                      startIcon={<EditIcon />}
                      onClick={handleEditClick}
                      size="small"
                    >
                      Editar Perfil
                    </Button>
                  )}
                </Box>
              </Box>

              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 2, justifyContent: { xs: 'center', md: 'flex-start' } }}>
                <Chip
                  icon={<SchoolIcon />}
                  label={
                    isEditing ? (
                      <TextField
                        value={editedSchool}
                        onChange={(e) => setEditedSchool(e.target.value)}
                        size="small"
                        variant="standard"
                        sx={{ width: '150px' }}
                      />
                    ) : (
                      userData.school
                    )
                  }
                  variant="outlined"
                  sx={{ '& .MuiChip-label': { display: 'flex', alignItems: 'center' } }}
                />
                <Chip
                  icon={<EmailIcon />}
                  label={userData.email}
                  variant="outlined"
                  sx={{ '& .MuiChip-label': { display: 'flex', alignItems: 'center' } }}
                />
                <Chip
                  icon={<CalendarIcon />}
                  label={`Membro desde ${userData.joinDate}`}
                  variant="outlined"
                  sx={{ '& .MuiChip-label': { display: 'flex', alignItems: 'center' } }}
                />
              </Box>

              <Box sx={{ mt: 3, maxWidth: 600 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                  <Typography variant="body2" color="text.secondary">
                    Nível {userData.level}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {userData.experience} / {userData.nextLevelExp} XP
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <LinearProgress
                    variant="determinate"
                    value={progress}
                    sx={{
                      height: 10,
                      borderRadius: 5,
                      flexGrow: 1,
                      mr: 1,
                      '& .MuiLinearProgress-bar': {
                        borderRadius: 5,
                      },
                    }}
                  />
                  <Typography variant="body2" color="text.secondary">
                    {progress}%
                  </Typography>
                </Box>
                <Typography variant="caption" color="text.secondary">
                  {nextLevelExpNeeded} XP necessários para o próximo nível
                </Typography>
              </Box>
            </Box>

            <Box sx={{ 
              ml: { xs: 0, md: 4 }, 
              mt: { xs: 3, md: 0 },
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              minWidth: 120,
            }}>
              <Box sx={{ 
                position: 'relative',
                display: 'inline-flex',
                mb: 1,
              }}>
                <CircularProgress 
                  variant="determinate" 
                  value={Math.round((userData.completedChallenges / userData.totalChallenges) * 100)}
                  size={80}
                  thickness={4}
                  sx={{ color: 'primary.main' }}
                />
                <Box
                  sx={{
                    top: 0,
                    left: 0,
                    bottom: 0,
                    right: 0,
                    position: 'absolute',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Typography variant="h6" component="div" color="text.primary">
                    {Math.round((userData.completedChallenges / userData.totalChallenges) * 100)}%
                  </Typography>
                </Box>
              </Box>
              <Typography variant="body2" color="text.secondary" align="center">
                {userData.completedChallenges} de {userData.totalChallenges} desafios concluídos
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Abas de navegação */}
      <Card sx={{ mb: 4, borderRadius: 2 }}>
        <Tabs
          value={tabValue}
          onChange={handleChangeTab}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            '& .MuiTabs-indicator': {
              height: 4,
              borderTopLeftRadius: 2,
              borderTopRightRadius: 2,
            },
          }}
        >
          <Tab label="Atividades Recentes" icon={<CodeIcon />} iconPosition="start" />
          <Tab label="Conquistas" icon={<TrophyIcon />} iconPosition="start" />
          <Tab label="Estatísticas" icon={<SchoolOutlineIcon />} iconPosition="start" />
          <Tab label="Configurações" icon={<PersonIcon />} iconPosition="start" />
        </Tabs>
        <Divider />
        
        <CardContent>
          {/* Conteúdo da aba Atividades Recentes */}
          {tabValue === 0 && (
            <List>
              {userData.recentActivity.map((activity) => (
                <ListItem 
                  key={activity.id}
                  sx={{ 
                    borderRadius: 2,
                    mb: 1,
                    bgcolor: activity.completed ? 'action.hover' : 'background.paper',
                    border: activity.completed ? 'none' : `1px solid ${theme.palette.divider}`,
                  }}
                >
                  <ListItemAvatar>
                    <Avatar sx={{ bgcolor: activity.completed ? 'success.main' : 'warning.main' }}>
                      {activity.completed ? <CheckCircleIcon /> : <LockIcon />}
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>
                        {activity.challenge}
                      </Typography>
                    }
                    secondary={`${activity.date} • ${activity.completed ? 'Concluído' : 'Em andamento'}`}
                  />
                  <ListItemSecondaryAction>
                    {activity.completed ? (
                      <Chip 
                        label={`+${activity.points} pts`} 
                        color="success"
                        variant="outlined"
                        size="small"
                      />
                    ) : (
                      <Button
                        variant="outlined"
                        size="small"
                        endIcon={<CodeIcon />}
                        onClick={() => navigate(`/challenge/${activity.id}`)}
                      >
                        Continuar
                      </Button>
                    )}
                  </ListItemSecondaryAction>
                </ListItem>
              ))}
            </List>
          )}

          {/* Conteúdo da aba Conquistas */}
          {tabValue === 1 && (
            <Grid container spacing={2}>
              {userData.achievements.map((achievement) => (
                <Grid component="div" xs={12} sm={6} md={4} key={achievement.id} sx={{ display: 'flex' }}>
                  <Paper 
                    elevation={achievement.earned ? 2 : 0}
                    sx={{
                      p: 2,
                      height: '100%',
                      borderRadius: 2,
                      border: `1px solid ${achievement.earned ? theme.palette.divider : theme.palette.action.disabledBackground}`,
                      opacity: achievement.earned ? 1 : 0.7,
                      transition: 'all 0.3s',
                      '&:hover': {
                        transform: achievement.earned ? 'translateY(-4px)' : 'none',
                        boxShadow: achievement.earned ? theme.shadows[4] : 'none',
                      },
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <Avatar 
                        sx={{ 
                          bgcolor: achievement.earned ? 'gold' : 'action.disabledBackground',
                          color: achievement.earned ? 'black' : 'text.secondary',
                          mr: 2,
                        }}
                      >
                        {achievement.earned ? <StarIcon /> : <StarBorderIcon />}
                      </Avatar>
                      <Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>
                          {achievement.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {achievement.description}
                        </Typography>
                      </Box>
                    </Box>
                    {achievement.earned && (
                      <Typography variant="caption" color="success.main" sx={{ display: 'flex', alignItems: 'center' }}>
                        <CheckCircleIcon fontSize="small" sx={{ mr: 0.5 }} />
                        Conquistado em {achievement.date}
                      </Typography>
                    )}
                    {!achievement.earned && (
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'flex', alignItems: 'center' }}>
                        <LockIcon fontSize="small" sx={{ mr: 0.5 }} />
                        Em progresso
                      </Typography>
                    )}
                  </Paper>
                </Grid>
              ))}
            </Grid>
          )}

          {/* Conteúdo da aba Estatísticas */}
          {tabValue === 2 && (
            <Grid container spacing={3}>
              <Grid component="div" xs={12} md={6} sx={{ display: 'flex' }}>
                <Card sx={{ mb: 3, borderRadius: 2 }}>
                  <CardHeader 
                    title="Desempenho Geral" 
                    titleTypographyProps={{ variant: 'h6', fontWeight: 'medium' }}
                  />
                  <CardContent>
                    <List>
                      <ListItem>
                        <ListItemText primary="Pontuação Total" secondary={userData.points} />
                      </ListItem>
                      <Divider component="li" />
                      <ListItem>
                        <ListItemText 
                          primary="Posição no Ranking" 
                          secondary={`#${userData.rank} de 1.245`} 
                        />
                      </ListItem>
                      <Divider component="li" />
                      <ListItem>
                        <ListItemText 
                          primary="Taxa de Conclusão" 
                          secondary={`${Math.round((userData.completedChallenges / userData.totalChallenges) * 100)}%`} 
                        />
                      </ListItem>
                      <Divider component="li" />
                      <ListItem>
                        <ListItemText 
                          primary="Média de Pontos por Desafio" 
                          secondary={userData.completedChallenges > 0 
                            ? Math.round(userData.points / userData.completedChallenges) 
                            : 0} 
                        />
                      </ListItem>
                    </List>
                  </CardContent>
                </Card>
              </Grid>
              <Grid component="div" xs={12} md={6} sx={{ display: 'flex' }}>
                <Card sx={{ mb: 3, borderRadius: 2 }}>
                  <CardHeader 
                    title="Habilidades" 
                    titleTypographyProps={{ variant: 'h6', fontWeight: 'medium' }}
                  />
                  <CardContent>
                    <Box sx={{ mb: 2 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                        <Typography variant="body2">Lógica de Programação</Typography>
                        <Typography variant="body2" color="text.secondary">85%</Typography>
                      </Box>
                      <LinearProgress 
                        variant="determinate" 
                        value={85} 
                        sx={{ height: 8, borderRadius: 4 }} 
                      />
                    </Box>
                    <Box sx={{ mb: 2 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                        <Typography variant="body2">Estruturas de Dados</Typography>
                        <Typography variant="body2" color="text.secondary">65%</Typography>
                      </Box>
                      <LinearProgress 
                        variant="determinate" 
                        value={65} 
                        sx={{ height: 8, borderRadius: 4 }} 
                      />
                    </Box>
                    <Box sx={{ mb: 2 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                        <Typography variant="body2">Algoritmos</Typography>
                        <Typography variant="body2" color="text.secondary">72%</Typography>
                      </Box>
                      <LinearProgress 
                        variant="determinate" 
                        value={72} 
                        sx={{ height: 8, borderRadius: 4 }} 
                      />
                    </Box>
                    <Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                        <Typography variant="body2">Resolução de Problemas</Typography>
                        <Typography variant="body2" color="text.secondary">78%</Typography>
                      </Box>
                      <LinearProgress 
                        variant="determinate" 
                        value={78} 
                        sx={{ height: 8, borderRadius: 4 }} 
                      />
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          )}

          {/* Conteúdo da aba Configurações */}
          {tabValue === 3 && (
            <Grid container spacing={3}>
              <Grid component="div" xs={12} md={6} sx={{ display: 'flex' }}>
                <Card sx={{ mb: 3, borderRadius: 2 }}>
                  <CardHeader 
                    title="Configurações de Conta" 
                    titleTypographyProps={{ variant: 'h6', fontWeight: 'medium' }}
                  />
                  <CardContent>
                    <Box sx={{ mb: 3 }}>
                      <Typography variant="subtitle2" gutterBottom>E-mail</Typography>
                      <TextField
                        fullWidth
                        value={userData.email}
                        variant="outlined"
                        size="small"
                        disabled
                        helperText="Entre em contato com o suporte para alterar seu e-mail"
                      />
                    </Box>
                    <Box sx={{ mb: 3 }}>
                      <Typography variant="subtitle2" gutterBottom>Senha</Typography>
                      <Button
                        variant="outlined"
                        startIcon={<LockOpenIcon />}
                        onClick={() => alert('Funcionalidade de redefinição de senha será implementada em breve')}
                      >
                        Alterar Senha
                      </Button>
                    </Box>
                    <Divider sx={{ my: 2 }} />
                    <Typography variant="subtitle2" gutterBottom>Preferências</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <Typography variant="body2" sx={{ flexGrow: 1 }}>
                        Receber notificações por e-mail
                      </Typography>
                      <Button size="small" variant="outlined">Ativado</Button>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Typography variant="body2" sx={{ flexGrow: 1 }}>
                        Tema escuro
                      </Typography>
                      <Button size="small" variant="outlined">Desativado</Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
              <Grid component="div" xs={12} md={6} sx={{ display: 'flex' }}>
                <Card sx={{ mb: 3, borderRadius: 2, borderColor: 'error.light' }} variant="outlined">
                  <CardHeader 
                    title="Zona de Perigo" 
                    titleTypographyProps={{ 
                      variant: 'h6', 
                      color: 'error.main',
                      fontWeight: 'medium',
                    }}
                  />
                  <CardContent>
                    <Typography variant="body2" color="text.secondary" paragraph>
                      Cuidado! As ações nesta seção não podem ser desfeitas.
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <Button
                        variant="outlined"
                        color="error"
                        onClick={() => {
                          if (window.confirm('Tem certeza que deseja exportar seus dados? Um link de download será gerado.')) {
                            alert('Exportação de dados solicitada. Você receberá um e-mail em breve.');
                          }
                        }}
                      >
                        Exportar meus dados
                      </Button>
                      <Button
                        variant="outlined"
                        color="error"
                        onClick={() => {
                          if (window.confirm('Tem certeza que deseja excluir sua conta? Esta ação é irreversível e todos os seus dados serão perdidos.')) {
                            alert('Sua conta será excluída em até 30 dias. Entre em contato com o suporte para cancelar esta ação.');
                          }
                        }}
                      >
                        Excluir minha conta
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default ProfilePage;
