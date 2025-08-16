import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Grid,
  IconButton,
  Paper,
  Tab,
  Tabs,
  Typography,
  useTheme,
  Alert,
  Snackbar,
  Collapse,
  CardHeader,
  Chip,
  Tooltip,
} from '@mui/material';
import { 
  ArrowBack as ArrowBackIcon, 
  PlayArrow as RunIcon, 
  Lightbulb as HintIcon,
  Check as CheckIcon,
  Close as CloseIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
} from '@mui/icons-material';
import Editor from '@monaco-editor/react';
import { python } from '@codemirror/lang-python';
import { oneDark } from '@codemirror/theme-one-dark';

interface TestCase {
  input: any;
  expected: string;
}

interface Challenge {
  id: number;
  title: string;
  description: string;
  problem: string;
  testCases: TestCase[];
  hints: string[];
  difficulty: string;
  points: number;
}

type Challenges = {
  [key: number]: Challenge;
};

// Mock data - Em um aplicativo real, isso viria de uma API
const challenges: Challenges = {
  1: {
    id: 1,
    title: 'FizzBuzz',
    description: 'Implemente a função fizz_buzz que recebe um número inteiro e retorna:',
    problem: `# Implemente a função fizz_buzz que recebe um número inteiro e retorna:
# - "Fizz" se o número for divisível por 3
# - "Buzz" se o número for divisível por 5
# - "FizzBuzz" se o número for divisível por 3 e 5
# - O próprio número como string caso contrário

def fizz_buzz(n):
    # Seu código aqui
    pass

# Exemplos:
# fizz_buzz(3)  # Retorna "Fizz"
# fizz_buzz(5)  # Retorna "Buzz"
# fizz_buzz(15) # Retorna "FizzBuzz"
# fizz_buzz(7)  # Retorna "7"`,
    testCases: [
      { input: 3, expected: 'Fizz' },
      { input: 5, expected: 'Buzz' },
      { input: 15, expected: 'FizzBuzz' },
      { input: 7, expected: '7' },
      { input: 30, expected: 'FizzBuzz' },
      { input: 9, expected: 'Fizz' },
      { input: 10, expected: 'Buzz' },
      { input: 2, expected: '2' },
    ],
    hints: [
      'Use o operador % (módulo) para verificar a divisibilidade',
      'Verifique primeiro se o número é divisível por 15 (3 e 5)',
      'Lembre-se de converter o número para string quando necessário',
    ],
    difficulty: 'Iniciante',
    points: 100,
  },
  2: {
    id: 2,
    title: 'Soma de Lista',
    description: 'Crie uma função que some todos os números de uma lista',
    problem: `# Crie uma função chamada soma_lista que recebe uma lista de números e retorna a soma deles
# Se a lista estiver vazia, retorne 0

def soma_lista(numeros):
    # Seu código aqui
    pass

# Exemplos:
# soma_lista([1, 2, 3, 4])  # Retorna 10
# soma_lista([-1, 0, 1])    # Retorna 0
# soma_lista([])           # Retorna 0`,
    testCases: [
      { input: [1, 2, 3, 4], expected: '10' },
      { input: [-1, 0, 1], expected: '0' },
      { input: [], expected: '0' },
      { input: [5], expected: '5' },
      { input: [1, 1, 1, 1, 1], expected: '5' },
    ],
    hints: [
      'Use um loop para percorrer a lista',
      'Inicie uma variável com 0 e vá somando cada elemento',
      'Não se esqueça de tratar o caso da lista vazia',
    ],
    difficulty: 'Iniciante',
    points: 80,
  },
  3: {
    id: 3,
    title: 'Verificador de Palíndromo',
    description: 'Verifique se uma palavra é um palíndromo',
    problem: `# Crie uma função chamada eh_palindromo que recebe uma string e retorna True se for um palíndromo, False caso contrário
# Considere apenas caracteres alfanuméricos e ignore maiúsculas/minúsculas

def eh_palindromo(texto):
    # Seu código aqui
    pass

# Exemplos:
# eh_palindromo("Ame a ema")  # Retorna True
# eh_palindromo("Python")     # Retorna False
# eh_palindromo("A base do teto desce")  # Retorna True`,
    testCases: [
      { input: 'Ame a ema', expected: 'True' },
      { input: 'Python', expected: 'False' },
      { input: 'A base do teto desce', expected: 'True' },
      { input: 'Socorram-me, subi no ônibus em Marrocos', expected: 'True' },
      { input: 'Não é palíndromo', expected: 'False' },
    ],
    hints: [
      'Remova caracteres não alfanuméricos e converta para minúsculas',
      'Compare a string original com sua versão invertida',
      'Use fatiamento de strings para inverter a string',
    ],
    difficulty: 'Intermediário',
    points: 150,
  },
};

const ChallengePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const theme = useTheme();
  
  const challengeId = parseInt(id || '1', 10) as 1 | 2 | 3;
  const challenge = challenges[challengeId] || challenges[1];
  
  const [code, setCode] = useState(challenge.problem);
  const [activeTab, setActiveTab] = useState(0);
  const [showHints, setShowHints] = useState(false);
  const [usedHints, setUsedHints] = useState<number[]>([]);
  interface TestResult {
    input: any;
    expected: string;
    result?: string;
    error?: string;
    passed: boolean;
  }

  interface TestResult {
    input: any;
    expected: string;
    result?: string;
    error?: string;
    passed: boolean;
  }

  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({ 
    open: false, 
    message: '', 
    severity: 'success' 
  });

  const handleRunCode = () => {
    try {
      // Em um ambiente real, isso seria enviado para um servidor para execução segura
      const testResults: TestResult[] = challenge.testCases.map((testCase: TestCase) => {
        try {
          // Cria um escopo isolado para executar o código do usuário
          const userCode = `
${code}

# Teste
result = ${challenge.id === 1 ? 'fizz_buzz' : challenge.id === 2 ? 'soma_lista' : 'eh_palindromo'}(${JSON.stringify(testCase.input)})
result`;
          
          // Executa o código do usuário em um escopo isolado (simulação)
          // ATENÇÃO: Em produção, NUNCA use eval() com entrada do usuário
          // Esta é apenas uma simulação para fins de demonstração
          const result = (() => {
            try {
              // eslint-disable-next-line no-new-func
              return new Function(userCode)();
            } catch (e: unknown) {
              const error = e instanceof Error ? e.message : 'Erro desconhecido';
              return { error };
            }
          })();
          
          // Converte o resultado para string para comparação
          const resultStr = String(result);
          const passed = resultStr === testCase.expected;
          
          return {
            input: testCase.input,
            expected: testCase.expected,
            result: resultStr,
            passed,
          };
        } catch (e: unknown) {
          const error = e instanceof Error ? e.message : 'Erro desconhecido';
          return {
            input: testCase.input,
            expected: String(testCase.expected),
            error: error,
            passed: false,
          };
        }
      });

      setTestResults(testResults);
      setShowResults(true);
      
      // Verifica se todos os testes passaram
      const allPassed = testResults.every((test: TestResult) => test.passed);
      
      if (allPassed) {
        // Calcula a pontuação baseado nas dicas usadas
        const hintsPenalty = usedHints.length * (challenge.points * 0.1); // 10% por dica
        const score = Math.max(0, challenge.points - hintsPenalty);
        
        setSnackbar({
          open: true,
          message: `Parabéns! Você ganhou ${Math.round(score)} pontos!`,
          severity: 'success',
        });
      } else {
        setSnackbar({
          open: true,
          message: 'Alguns testes não passaram. Revise seu código e tente novamente.',
          severity: 'error',
        });
      }
    } catch (error) {
      setSnackbar({
        open: true,
        message: 'Erro ao executar o código. Verifique a sintaxe e tente novamente.',
        severity: 'error',
      });
    }
  };

  const handleHintClick = (hintIndex: number) => {
    if (!usedHints.includes(hintIndex)) {
      setUsedHints([...usedHints, hintIndex]);
    }
  };

  const handleResetCode = () => {
    setCode(challenge.problem);
    setUsedHints([]);
    setTestResults([]);
    setShowResults(false);
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const handleTabChange = (_: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  const handleCodeChange = (value: string | undefined) => {
    setCode(value || '');
  };

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ mb: 3 }}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate(-1)}
          sx={{ mb: 2 }}
        >
          Voltar
        </Button>
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Box>
            <Typography variant="h4" component="h1" gutterBottom>
              {challenge.title}
            </Typography>
            <Chip 
              label={challenge.difficulty} 
              color={
                challenge.difficulty === 'Iniciante' ? 'success' : 
                challenge.difficulty === 'Intermediário' ? 'warning' : 'error'
              } 
              size="small" 
              sx={{ mb: 1 }}
            />
            <Typography variant="body1" color="text.secondary">
              {challenge.points} pontos
            </Typography>
          </Box>
          
          <Box>
            <Button
              variant="contained"
              color="primary"
              startIcon={<RunIcon />}
              onClick={handleRunCode}
              sx={{ mr: 1 }}
            >
              Executar
            </Button>
            <Button
              variant="outlined"
              onClick={handleResetCode}
            >
              Reiniciar
            </Button>
          </Box>
        </Box>
        
        <Tabs 
          value={activeTab} 
          onChange={handleTabChange}
          sx={{ mb: 2 }}
        >
          <Tab label="Descrição" />
          <Tab label={`Dicas (${usedHints.length}/${challenge.hints.length})`} />
          {showResults && <Tab label="Resultados" />}
        </Tabs>
        
        <Box sx={{ mb: 3 }}>
          {activeTab === 0 && (
            <Card>
              <CardContent>
                <Typography variant="body1" paragraph>
                  {challenge.description}
                </Typography>
                <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 'bold' }}>
                  Exemplos de Entrada/Saída:
                </Typography>
                {challenge.testCases.slice(0, 3).map((testCase: TestCase, index: number) => (
                  <Box key={index} sx={{ mb: 1, fontFamily: 'monospace', fontSize: '0.9rem' }}>
                    <Typography component="div">
                      <span style={{ color: theme.palette.primary.main }}>Entrada:</span> {JSON.stringify(testCase.input)}
                    </Typography>
                    <Typography component="div">
                      <span style={{ color: theme.palette.success.main }}>Saída esperada:</span> {JSON.stringify(testCase.expected)}
                    </Typography>
                  </Box>
                ))}
              </CardContent>
            </Card>
          )}
          
          {activeTab === 1 && (
            <Card>
              <CardHeader 
                title="Dicas" 
                action={
                  <IconButton onClick={() => setShowHints(!showHints)}>
                    {showHints ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                  </IconButton>
                }
              />
              <Collapse in={showHints}>
                <CardContent>
                  {challenge.hints.map((hint: string, index: number) => (
                    <Box 
                      key={index} 
                      sx={{ 
                        mb: 2, 
                        p: 2, 
                        bgcolor: theme.palette.background.default,
                        borderRadius: 1,
                        display: 'flex',
                        alignItems: 'center',
                      }}
                    >
                      <Typography variant="body2" sx={{ flexGrow: 1 }}>
                        <strong>Dica {index + 1}:</strong> {hint}
                      </Typography>
                      <Tooltip title={usedHints.includes(index) ? 'Dica já usada' : 'Usar esta dica (-10% da pontuação)'}>
                        <span>
                          <Button
                            size="small"
                            startIcon={<HintIcon />}
                            onClick={() => handleHintClick(index)}
                            disabled={usedHints.includes(index)}
                            color={usedHints.includes(index) ? 'success' : 'primary'}
                          >
                            {usedHints.includes(index) ? 'Usada' : 'Usar'}
                          </Button>
                        </span>
                      </Tooltip>
                    </Box>
                  ))}
                  <Typography variant="caption" color="text.secondary">
                    Cada dica usada reduz 10% da pontuação máxima do desafio.
                  </Typography>
                </CardContent>
              </Collapse>
            </Card>
          )}
          
          {activeTab === 2 && showResults && (
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Resultados dos Testes
                </Typography>
                <Divider sx={{ mb: 2 }} />
                {testResults.map((test, index) => (
                  <Box 
                    key={index} 
                    sx={{ 
                      mb: 2, 
                      p: 2, 
                      bgcolor: test.passed ? 'success.light' : 'error.light',
                      color: 'white',
                      borderRadius: 1,
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    {test.passed ? <CheckIcon sx={{ mr: 1 }} /> : <CloseIcon sx={{ mr: 1 }} />}
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="body2">
                        <strong>Entrada:</strong> {JSON.stringify(test.input)}
                      </Typography>
                      {test.error ? (
                        <Typography variant="body2">
                          <strong>Erro:</strong> {test.error}
                        </Typography>
                      ) : (
                        <>
                          <Typography variant="body2">
                            <strong>Esperado:</strong> {JSON.stringify(test.expected)}
                          </Typography>
                          <Typography variant="body2">
                            <strong>Resultado:</strong> {JSON.stringify(test.result)}
                          </Typography>
                        </>
                      )}
                    </Box>
                  </Box>
                ))}
              </CardContent>
            </Card>
          )}
        </Box>
      </Box>
      
      <Paper 
        elevation={3} 
        sx={{ 
          flexGrow: 1, 
          display: 'flex', 
          flexDirection: 'column',
          borderRadius: 2,
          overflow: 'hidden',
        }}
      >
        <Box sx={{ p: 1, bgcolor: 'background.paper', borderBottom: 1, borderColor: 'divider' }}>
          <Typography variant="subtitle2" sx={{ fontFamily: 'monospace' }}>
            main.py
          </Typography>
        </Box>
        <Box sx={{ flexGrow: 1, height: 0, overflow: 'auto' }}>
          <Editor
            height="100%"
            defaultLanguage="python"
            value={code}
            onChange={handleCodeChange}
            theme="vs-dark"
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              wordWrap: 'on',
              automaticLayout: true,
              tabSize: 2,
            }}
          />
        </Box>
      </Paper>
      
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert 
          onClose={handleCloseSnackbar} 
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ChallengePage;
