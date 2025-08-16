import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
  Tab,
  Tabs,
  Typography,
  useTheme,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
} from '@mui/material';
import {
  Code as CodeIcon,
  ExpandMore as ExpandMoreIcon,
  CheckCircle as CheckCircleIcon,
  RadioButtonUnchecked as RadioButtonUncheckedIcon,
  PlayArrow as PlayArrowIcon,
} from '@mui/icons-material';

// Mock data - Em um aplicativo real, isso viria de uma API
const contentSections = [
  {
    id: 'variables',
    title: 'Variáveis e Tipos de Dados',
    description: 'Aprenda sobre variáveis e os diferentes tipos de dados em Python',
    completed: true,
    lessons: [
      {
        id: 'vars-1',
        title: 'O que são variáveis?',
        content: 'Variáveis são como caixas que armazenam informações. Em Python, você pode criar uma variável simplesmente atribuindo um valor a um nome.',
        code: `# Criando variáveis
nome = "João"
idade = 25
altura = 1.75
aprovado = True

# Exibindo valores
print(nome)      # Saída: João
print(idade)     # Saída: 25
print(altura)    # Saída: 1.75
print(aprovado)  # Saída: True`,
        completed: true,
      },
      {
        id: 'vars-2',
        title: 'Tipos de Dados Básicos',
        content: 'Python tem vários tipos de dados embutidos. Os mais comuns são:',
        code: `# Números inteiros (int)
idade = 25

# Números de ponto flutuante (float)
preco = 19.99

# Strings (str)
nome = "Maria"

# Booleanos (bool)
aprovado = True
reprovado = False

# None (equivalente a null em outras linguagens)
valor = None

# Verificando tipos
type(idade)    # <class 'int'>
type(preco)    # <class 'float'>
type(nome)     # <class 'str'>
type(aprovado) # <class 'bool'>
type(valor)    # <class 'NoneType'>`,
        completed: true,
      },
    ],
  },
  {
    id: 'conditionals',
    title: 'Estruturas Condicionais',
    description: 'Aprenda a controlar o fluxo do seu programa com condicionais',
    completed: false,
    lessons: [
      {
        id: 'cond-1',
        title: 'If, elif, else',
        content: 'As estruturas condicionais permitem que você execute diferentes blocos de código com base em condições.',
        code: `# Exemplo básico de if
idade = 18

if idade >= 18:
    print("Você é maior de idade")
else:
    print("Você é menor de idade")

# Exemplo com elif
nota = 7.5

if nota >= 9:
    print("Excelente!")
elif nota >= 7:
    print("Bom!")
elif nota >= 5:
    print("Recuperação")
else:
    print("Reprovado")`,
        completed: false,
      },
    ],
  },
  {
    id: 'loops',
    title: 'Loops',
    description: 'Aprenda a repetir ações com loops',
    completed: false,
    lessons: [
      {
        id: 'loop-1',
        title: 'For Loop',
        content: 'O loop for é usado para iterar sobre uma sequência (como uma lista, tupla, dicionário, conjunto ou string).',
        code: `
          # Iterando sobre uma lista
          frutas = ["maçã", "banana", "laranja"]

          for fruta in frutas:
              print(fruta)

          # Usando range()
          for i in range(5):  # 0 a 4
              print(i)

          # Com início, fim e passo
          for i in range(0, 10, 2):  # 0, 2, 4, 6, 8
              print(i)
        `,
        completed: false,
      },
      {
        id: 'loop-2',
        title: 'While Loop',
        content: 'O loop while executa um bloco de código enquanto uma condição for verdadeira.',
        code: `
          # Contagem regressiva
          contador = 5

          while contador > 0:
              print(contador)
              contador -= 1  # contador = contador - 1

          # Loop com break e continue
          numero = 0

          while True:
              numero += 1
              if numero % 2 == 0:
                  continue  # Pula para a próxima iteração
              print(numero)
              if numero >= 5:
                  break  # Sai do loop
        `,
        completed: false,
      },
    ],
  },
  {
    id: 'functions',
    title: 'Funções',
    description: 'Aprenda a criar e usar funções para organizar seu código',
    completed: false,
    lessons: [
      {
        id: 'func-1',
        title: 'Funções Básicas',
        content: 'Funções são blocos de código reutilizáveis que realizam uma tarefa específica.',
        code: `
          # Definindo uma função
          def saudacao(nome):
              return f"Olá, {nome}! Bem-vindo ao Code Maestro!"

          # Chamando a função
          mensagem = saudacao("Carlos")
          print(mensagem)  # Saída: Olá, Carlos! Bem-vindo ao Code Maestro!

          # Função com parâmetros padrão
          def potencia(base, expoente=2):
              return base ** expoente

          print(potencia(3))      # 9 (3²)
          print(potencia(3, 3))   # 27 (3³)

          # Função com número variável de argumentos
          def soma(*numeros):
              total = 0
              for n in numeros:
                  total += n
              return total

          print(soma(1, 2, 3))        # 6
          print(soma(10, 20, 30, 40)) # 100
        `,
        completed: false,
      },
    ],
  },
];

const ContentPage: React.FC = () => {
  const [expandedSection, setExpandedSection] = useState<string | false>(false);
  const [activeLesson, setActiveLesson] = useState<string | null>(null);
  const theme = useTheme();
  const navigate = useNavigate();

  const handleSectionChange = (sectionId: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpandedSection(isExpanded ? sectionId : false);
  };

  const handleLessonClick = (lessonId: string) => {
    setActiveLesson(lessonId);
  };

  const currentLesson = contentSections
    .flatMap(section => section.lessons)
    .find(lesson => lesson.id === activeLesson) || contentSections[0].lessons[0];

  return (
    <Box sx={{ display: 'flex', height: '100%' }}>
      {/* Sidebar com lições */}
      <Paper 
        elevation={3} 
        sx={{ 
          width: 300, 
          minWidth: 300, 
          height: '100%', 
          overflowY: 'auto',
          borderRadius: 2,
          mr: 3,
          p: 2,
        }}
      >
        <Typography variant="h6" gutterBottom>
          Conteúdo do Curso
        </Typography>
        
        {contentSections.map((section) => (
          <Accordion 
            key={section.id} 
            expanded={expandedSection === section.id}
            onChange={handleSectionChange(section.id)}
            sx={{ 
              mb: 1,
              '&:before': { display: 'none' },
              borderRadius: '8px !important',
              boxShadow: 'none',
              border: `1px solid ${theme.palette.divider}`,
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              sx={{
                backgroundColor: expandedSection === section.id 
                  ? theme.palette.action.selected 
                  : 'transparent',
                borderRadius: '8px',
                '&:hover': {
                  backgroundColor: theme.palette.action.hover,
                },
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                {section.completed ? (
                  <CheckCircleIcon color="success" sx={{ mr: 1 }} />
                ) : (
                  <RadioButtonUncheckedIcon color="disabled" sx={{ mr: 1 }} />
                )}
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="subtitle1">{section.title}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {section.description}
                  </Typography>
                </Box>
                <Chip 
                  label={`${section.lessons.length} ${section.lessons.length === 1 ? 'lição' : 'lições'}`} 
                  size="small" 
                  variant="outlined"
                />
              </Box>
            </AccordionSummary>
            <AccordionDetails sx={{ p: 0 }}>
              <List dense disablePadding>
                {section.lessons.map((lesson) => (
                  <ListItem 
                    key={lesson.id} 
                    disablePadding
                    onClick={() => handleLessonClick(lesson.id)}
                    sx={{
                      cursor: 'pointer',
                      backgroundColor: activeLesson === lesson.id 
                        ? theme.palette.action.selected 
                        : 'transparent',
                      '&:hover': {
                        backgroundColor: theme.palette.action.hover,
                      },
                    }}
                  >
                    <ListItemButton>
                      <ListItemIcon sx={{ minWidth: 32 }}>
                        {lesson.completed ? (
                          <CheckCircleIcon color="success" fontSize="small" />
                        ) : (
                          <RadioButtonUncheckedIcon color="disabled" fontSize="small" />
                        )}
                      </ListItemIcon>
                      <ListItemText 
                        primary={
                          <Typography variant="body2">
                            {lesson.title}
                          </Typography>
                        } 
                      />
                    </ListItemButton>
                  </ListItem>
                ))}
              </List>
            </AccordionDetails>
          </Accordion>
        ))}
      </Paper>
      
      {/* Conteúdo da lição */}
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Paper 
          elevation={3} 
          sx={{ 
            flexGrow: 1, 
            p: 3, 
            borderRadius: 2,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {currentLesson && (
            <>
              <Box sx={{ mb: 3 }}>
                <Typography variant="h5" component="h1" gutterBottom>
                  {currentLesson.title}
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <Typography variant="body1" paragraph>
                  {currentLesson.content}
                </Typography>
              </Box>
              
              {currentLesson.code && (
                <Box sx={{ flexGrow: 1, mb: 3 }}>
                  <Paper 
                    elevation={2} 
                    sx={{ 
                      p: 2, 
                      bgcolor: theme.palette.mode === 'dark' ? '#1e1e1e' : '#f5f5f5',
                      borderRadius: 1,
                      overflow: 'auto',
                      fontFamily: 'monospace',
                      whiteSpace: 'pre',
                      position: 'relative',
                    }}
                  >
                    <Button
                      variant="contained"
                      size="small"
                      startIcon={<PlayArrowIcon />}
                      sx={{ 
                        position: 'absolute', 
                        top: 8, 
                        right: 8,
                        textTransform: 'none',
                      }}
                      onClick={() => {
                        // Em um aplicativo real, isso abriria um editor para executar o código
                        navigate('/challenge/1'); // Exemplo: redireciona para o desafio
                      }}
                    >
                      Executar Código
                    </Button>
                    <pre style={{ margin: 0, fontFamily: 'inherit' }}>{currentLesson.code}</pre>
                  </Paper>
                </Box>
              )}
              
              <Box sx={{ mt: 'auto', pt: 2, display: 'flex', justifyContent: 'space-between' }}>
                <Button 
                  variant="outlined" 
                  onClick={() => navigate(-1)}
                >
                  Voltar
                </Button>
                <Box>
                  <Button 
                    variant="contained" 
                    color="primary" 
                    sx={{ ml: 1 }}
                    onClick={() => {
                      // Marcar a lição como concluída
                      // Em um aplicativo real, isso seria salvo no backend
                      alert('Lição marcada como concluída!');
                    }}
                  >
                    Marcar como Concluído
                  </Button>
                </Box>
              </Box>
            </>
          )}
        </Paper>
      </Box>
    </Box>
  );
};

export default ContentPage;
