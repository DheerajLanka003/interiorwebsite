import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2",
    },
    secondary: {
      main: "#FEF6EE",
      contrastText:"#F9FAFB"
    },
    text: {
      primary: '#475467',
      secondary: '#555555',
      titleHighlightColor:"#194185"
    },
    background: {
      default: '#fff8f5',
      paper: '#ffffff',
      headerAndfooter:"#0D3464"
    },
  },
  typography: {
    fontFamily: 'Roboto, Arial, sans-serif',
    h1: {
      fontSize: '2.5rem',
      fontWeight: 700,
      color: '#1976d2',
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 600,
      color: '#9c27b0',
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 600,
      color: '#9c27b0',
    },
    body1: {
      fontSize: '1rem',
      color: '#333333', 
    },
    body2: {
      fontSize: '0.875rem',
      color: '#555555',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          textTransform: 'none',
          fontSize: '1rem',
          padding: '10px 20px',
        },
        containedPrimary: {
          backgroundColor: '#1976D2',
          '&:hover': {
            backgroundColor: '#155a9c',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          marginBottom: '1rem',
          '& .MuiOutlinedInput-root': {
            borderRadius: '8px',
          },
        },
      },
    },
    MuiTypography: {
      styleOverrides: {
        root: {
          color: '#333333',
        },
      },
    },
    MuiContainer: {
      styleOverrides: {
        root: {
          padding: '2rem',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '16px',
          boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
          padding: '1rem',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#1976D2',
          boxShadow: 'none',
          borderBottom: '1px solid #e0e0e0',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: '#f5f5f5',
          padding: '1rem',
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: '12px',
          padding: '1rem',
        },
      },
    },
    MuiTable: {
      styleOverrides: {
        root: {
          border: '1px solid #e0e0e0',
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: {
          fontWeight: 'bold',
          backgroundColor: '#f5f5f5',
        },
        body: {
          fontSize: '0.875rem',
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: '#1976D2',
          color: '#ffffff',
          fontSize: '0.875rem',
          borderRadius: '4px',
          padding: '8px 12px',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          fontSize: '0.875rem',
          padding: '0 8px',
          '& .MuiChip-deleteIcon': {
            color: '#757575',
            '&:hover': {
              color: '#000',
            },
          },
        },
      },
    },
    MuiAccordion: {
      styleOverrides: {
        root: {
          border: '1px solid #e0e0e0',
          boxShadow: 'none',
          '&:not(:last-child)': {
            borderBottom: 0,
          },
          '&:before': {
            display: 'none',
          },
        },
      },
    },
    MuiAccordionSummary: {
      styleOverrides: {
        root: {
          backgroundColor: '#f9f9f9',
          borderBottom: '1px solid #e0e0e0',
        },
      },
    },
    MuiAccordionDetails: {
      styleOverrides: {
        root: {
          padding: '16px',
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        root: {
          borderBottom: '1px solid #e0e0e0',
        },
        indicator: {
          backgroundColor: '#1976D2',
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontSize: '1rem',
          marginRight: '1rem',
          '&.Mui-selected': {
            color: '#1976D2',
          },
        },
      },
    },
  },
});

export default theme;
