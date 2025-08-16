import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Divider,
  Paper,
  Tab,
  Tabs,
  Typography,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  TextField,
  InputAdornment,
  useTheme,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Chip,
  Button,
  Grid,
} from '@mui/material';
import {
  Search as SearchIcon,
  EmojiEvents as TrophyIcon,
  Person as PersonIcon,
  Group as GroupIcon,
  School as SchoolIcon,
  FilterList as FilterListIcon,
  ArrowUpward as ArrowUpwardIcon,
  ArrowDownward as ArrowDownwardIcon,
} from '@mui/icons-material';

// Mock data - Em um aplicativo real, isso viria de uma API
const users = [
  { id: 1, name: 'João Silva', score: 1250, level: 12, avatar: 'JS', rank: 1, school: 'Escola Estadual' },
  { id: 2, name: 'Maria Oliveira', score: 1180, level: 11, avatar: 'MO', rank: 2, school: 'Colégio Objetivo' },
  { id: 3, name: 'Carlos Santos', score: 1100, level: 10, avatar: 'CS', rank: 3, school: 'Escola Técnica' },
  { id: 4, name: 'Ana Pereira', score: 980, level: 9, avatar: 'AP', rank: 4, school: 'Colégio Dom Bosco' },
  { id: 5, name: 'Pedro Costa', score: 950, level: 9, avatar: 'PC', rank: 5, school: 'Escola Estadual' },
  { id: 6, name: 'Juliana Almeida', score: 920, level: 8, avatar: 'JA', rank: 6, school: 'Colégio Objetivo' },
  { id: 7, name: 'Lucas Fernandes', score: 890, level: 8, avatar: 'LF', rank: 7, school: 'Escola Técnica' },
  { id: 8, name: 'Fernanda Lima', score: 850, level: 7, avatar: 'FL', rank: 8, school: 'Colégio Dom Bosco' },
  { id: 9, name: 'Rafael Souza', score: 820, level: 7, avatar: 'RS', rank: 9, school: 'Escola Estadual' },
  { id: 10, name: 'Amanda Rocha', score: 800, level: 6, avatar: 'AR', rank: 10, school: 'Colégio Objetivo' },
];

const schools = [
  { id: 1, name: 'Colégio Objetivo', score: 3900, rank: 1, students: 42 },
  { id: 2, name: 'Escola Técnica', score: 3750, rank: 2, students: 38 },
  { id: 3, name: 'Colégio Dom Bosco', score: 3600, rank: 3, students: 35 },
  { id: 4, name: 'Escola Estadual', score: 3400, rank: 4, students: 40 },
];

const RankingPage: React.FC = () => {
  const [tabValue, setTabValue] = useState(0);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [searchTerm, setSearchTerm] = useState('');
  const theme = useTheme();

  const handleChangeTab = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
    setPage(0);
  };

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.school.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredSchools = schools.filter(school =>
    school.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const currentData = tabValue === 0 ? filteredUsers : filteredSchools;
  const paginatedData = currentData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1: return '#FFD700';
      case 2: return '#C0C0C0';
      case 3: return '#CD7F32';
      default: return theme.palette.text.secondary;
    }
  };

  return (
    <Box>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold' }}>
          <TrophyIcon sx={{ verticalAlign: 'middle', mr: 1, color: 'gold' }} />
          Ranking
        </Typography>
        
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <TextField
            variant="outlined"
            size="small"
            placeholder="Buscar..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            sx={{ mr: 2, minWidth: 250 }}
          />
          <Button
            variant="outlined"
            startIcon={<FilterListIcon />}
            sx={{ mr: 1 }}
          >
            Filtros
          </Button>
        </Box>
      </Box>

      <Card sx={{ mb: 4, borderRadius: 2 }}>
        <Tabs
          value={tabValue}
          onChange={handleChangeTab}
          variant="fullWidth"
          sx={{
            '& .MuiTabs-indicator': {
              height: 4,
              borderTopLeftRadius: 2,
              borderTopRightRadius: 2,
            },
          }}
        >
          <Tab 
            label={
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <PersonIcon sx={{ mr: 1 }} />
                <span>Ranking Individual</span>
              </Box>
            } 
          />
          <Tab 
            label={
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <SchoolIcon sx={{ mr: 1 }} />
                <span>Ranking por Escola</span>
              </Box>
            } 
          />
        </Tabs>
        <Divider />
        
        <CardContent>
          <TableContainer component={Paper} elevation={0} sx={{ borderRadius: 2, overflow: 'hidden' }}>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: theme.palette.primary.main }}>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Posição</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                    {tabValue === 0 ? 'Jogador' : 'Escola'}
                  </TableCell>
                  {tabValue === 1 && (
                    <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Alunos</TableCell>
                  )}
                  <TableCell align="right" sx={{ color: 'white', fontWeight: 'bold' }}>
                    Pontuação
                    <IconButton size="small" sx={{ color: 'white', ml: 1, p: 0.5 }}>
                      <ArrowUpwardIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                  <TableCell align="right" sx={{ color: 'white', fontWeight: 'bold' }}>
                    Nível
                  </TableCell>
                  {tabValue === 0 && (
                    <TableCell align="right" sx={{ color: 'white', fontWeight: 'bold' }}>
                      Escola
                    </TableCell>
                  )}
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedData.length > 0 ? (
                  paginatedData.map((item: any) => (
                    <TableRow 
                      key={item.id}
                      hover
                      sx={{ 
                        '&:nth-of-type(odd)': {
                          backgroundColor: theme.palette.action.hover,
                        },
                        '&:last-child td, &:last-child th': { border: 0 },
                      }}
                    >
                      <TableCell>
                        <Box sx={{ 
                          display: 'flex', 
                          alignItems: 'center',
                          color: getRankColor(item.rank),
                          fontWeight: item.rank <= 3 ? 'bold' : 'normal',
                        }}>
                          {item.rank <= 3 ? (
                            <TrophyIcon sx={{ mr: 1 }} />
                          ) : (
                            <Typography variant="body2" sx={{ width: 24, textAlign: 'center' }}>
                              {item.rank}º
                            </Typography>
                          )}
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          {tabValue === 0 ? (
                            <>
                              <Avatar sx={{ bgcolor: theme.palette.primary.main, mr: 2 }}>
                                {item.avatar}
                              </Avatar>
                              <Box>
                                <Typography variant="body1">{item.name}</Typography>
                                <Typography variant="caption" color="text.secondary">
                                  Nível {item.level}
                                </Typography>
                              </Box>
                            </>
                          ) : (
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              <SchoolIcon sx={{ mr: 1, color: 'primary.main' }} />
                              <Typography variant="body1">{item.name}</Typography>
                            </Box>
                          )}
                        </Box>
                      </TableCell>
                      {tabValue === 1 && (
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <GroupIcon sx={{ mr: 1, color: 'text.secondary' }} />
                            <Typography>{item.students} alunos</Typography>
                          </Box>
                        </TableCell>
                      )}
                      <TableCell align="right">
                        <Chip 
                          label={item.score.toLocaleString()} 
                          color="primary"
                          variant="outlined"
                          size="small"
                        />
                      </TableCell>
                      <TableCell align="right">
                        {tabValue === 0 ? (
                          <Chip 
                            label={`Nível ${item.level}`}
                            color="secondary"
                            variant="outlined"
                            size="small"
                          />
                        ) : (
                          <Chip 
                            label={`#${item.rank}`}
                            color="default"
                            variant="outlined"
                            size="small"
                          />
                        )}
                      </TableCell>
                      {tabValue === 0 && (
                        <TableCell align="right">
                          <Typography variant="body2" color="text.secondary">
                            {item.school}
                          </Typography>
                        </TableCell>
                      )}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={tabValue === 0 ? 6 : 5} align="center" sx={{ py: 4 }}>
                      <Typography variant="body1" color="text.secondary">
                        Nenhum resultado encontrado para "{searchTerm}"
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
            
            <TablePagination
              rowsPerPageOptions={[5, 10, 25]}
              component="div"
              count={currentData.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              labelRowsPerPage="Itens por página:"
              labelDisplayedRows={({ from, to, count }) =>
                `${from}–${to} de ${count !== -1 ? count : `mais de ${to}`}`
              }
            />
          </TableContainer>
        </CardContent>
      </Card>

      {/* Seu perfil */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 2, height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                <PersonIcon sx={{ mr: 1 }} />
                Seu Desempenho
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Avatar sx={{ bgcolor: 'primary.main', width: 64, height: 64, mr: 3, fontSize: '1.5rem' }}>
                  VP
                </Avatar>
                <Box>
                  <Typography variant="h6">Victor Pereira</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Nível 8 • 920 pontos
                  </Typography>
                  <Box sx={{ display: 'flex', mt: 1 }}>
                    <Chip 
                      label={`#${7} no ranking`} 
                      size="small" 
                      color="primary"
                      variant="outlined"
                      sx={{ mr: 1 }}
                    />
                    <Chip 
                      label={`Top ${Math.round((7 / users.length) * 100)}%`} 
                      size="small" 
                      color="secondary"
                      variant="outlined"
                    />
                  </Box>
                </Box>
              </Box>
              
              <Grid container spacing={2} sx={{ mt: 1 }}>
                <Grid item xs={6}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h5" color="primary">24</Typography>
                    <Typography variant="body2" color="text.secondary">Desafios</Typography>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h5" color="success.main">18</Typography>
                    <Typography variant="body2" color="text.secondary">Concluídos</Typography>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h5" color="warning.main">4</Typography>
                    <Typography variant="body2" color="text.secondary">Em andamento</Typography>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h5" color="error.main">2</Typography>
                    <Typography variant="body2" color="text.secondary">Pendentes</Typography>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 2, height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                <SchoolIcon sx={{ mr: 1 }} />
                Sua Escola
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Avatar 
                  sx={{ 
                    bgcolor: 'secondary.main', 
                    width: 64, 
                    height: 64, 
                    mr: 3,
                    fontSize: '1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <SchoolIcon fontSize="large" />
                </Avatar>
                <Box>
                  <Typography variant="h6">Escola Técnica</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    #3 no ranking de escolas
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    <Chip 
                      label={`${3750} pontos`} 
                      size="small"
                      color="primary"
                      variant="outlined"
                    />
                    <Chip 
                      label={`${38} alunos`} 
                      size="small"
                      color="secondary"
                      variant="outlined"
                    />
                  </Box>
                </Box>
              </Box>
              
              <Typography variant="subtitle2" gutterBottom sx={{ mt: 2, fontWeight: 'bold' }}>
                Próximas escolas para ultrapassar:
              </Typography>
              
              <List dense disablePadding>
                {schools
                  .filter(s => s.rank < 3) // Apenas escolas à frente
                  .sort((a, b) => a.rank - b.rank) // Ordenar por ranking
                  .map((school) => (
                    <ListItem 
                      key={school.id} 
                      disablePadding 
                      sx={{ 
                        mb: 1,
                        p: 1,
                        borderRadius: 1,
                        bgcolor: theme.palette.action.hover,
                      }}
                    >
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: 'secondary.light', width: 32, height: 32, fontSize: '0.875rem' }}>
                          #{school.rank}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText 
                        primary={school.name}
                        secondary={`${school.score - 3750} pontos à frente`}
                      />
                      <ListItemSecondaryAction>
                        <Chip 
                          label={`${school.score.toLocaleString()} pts`} 
                          size="small"
                          color="primary"
                        />
                      </ListItemSecondaryAction>
                    </ListItem>
                  ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default RankingPage;
