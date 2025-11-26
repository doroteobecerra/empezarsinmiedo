'use client';

import { useContext, useEffect, useMemo, useState, createContext } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline, useMediaQuery } from '@mui/material';

const ThemeContext = createContext({
  darkMode: false,
  toggleTheme: () => { },
});

export const useThemeContext = () => useContext(ThemeContext);

export default function Theme({
  children,
}: Readonly<{ children: React.ReactNode }>) {
//   const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark');
  const [darkMode, setDarkMode] = useState(false);

//   useEffect(() => {
//     setDarkMode(prefersDarkMode);
//   }, [prefersDarkMode]);

  const theme = useMemo(
    () =>
      createTheme({
        typography: {
          fontFamily: 'Poppins, Roboto, Helvetica, Arial',
        },
        components: {
          MuiButton: {
            styleOverrides: {
              root: ({ ownerState }) => ({ // <-- Se cambió a una función para recibir ownerState
                borderRadius: '1.25rem',
                textTransform: 'none',
                padding: '0.43rem 2.5rem',
                // Aplicar estilos de hover solo si el variant es 'contained'
                ...(ownerState.variant === 'contained' && {
                  '&:hover': {
                    backgroundColor: '#081754',
                  },
                }),
              }), // <-- Se cierra la función
            },
          },
          MuiOutlinedInput: {
          styleOverrides: {
            root: {
              borderRadius: '0.7rem',
            },
          },
        },
          MuiInputLabel: {
            styleOverrides: {
              root: {
                color: darkMode ? '#FFFFFF' : '#081754',
                marginBottom: '0.25rem',
              },
            },
          },
          MuiListItemIcon: {
            styleOverrides: {
              root: {
                justifyContent: 'center'
              },
            },
          },
          MuiDialog: {
            styleOverrides: {
              paper: {
                borderRadius: '1rem',
                padding: '1.5rem',
              },
            },
          },
          MuiDialogTitle: {
            styleOverrides: {
              root: {
                textAlign: 'center',
                fontWeight: '700',
              },
            },
          },
          MuiDialogContent: {
            styleOverrides: {
              root: {
                padding: 5,
              },
            },
          },
        },
        cssVariables: true,
        palette: {
          mode: darkMode ? 'dark' : 'light',
          primary: {
            main: darkMode ? '#E95420' : '#E95420',
          },
          action: {
            hover: darkMode ? '#373737' : '#FAFBFC',
          },
          text: {
            primary: darkMode ? '#ffffff' : '#081754'
          }
        },
      }),
    [darkMode]
  );

  //valor para cambiar el tema desde otro componente
  const contextValue = useMemo(
    () => ({
      darkMode,
      toggleTheme: () => setDarkMode(!darkMode),
    }),
    [darkMode]
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
}