export type AppTheme = {
  dark: boolean;
  colors: {
    background: string;
    surface: string;
    surfaceAlt: string;
    text: string;
    muted: string;
    primary: string;
    success: string;
    border: string;
    danger: string;
  };
};
export const lightTheme: AppTheme = {
  dark: false,
  colors: {
    background: '#F5F7FB',
    surface: '#FFFFFF',
    surfaceAlt: '#EEF2F8',
    text: '#172033',
    muted: '#778197',
    primary: '#5267E8',
    success: '#169B72',
    border: '#E3E8F1',
    danger: '#D94C5C',
  },
};
export const darkTheme: AppTheme = {
  dark: true,
  colors: {
    background: '#101522',
    surface: '#1A2232',
    surfaceAlt: '#242E42',
    text: '#F2F5FC',
    muted: '#A2ADC2',
    primary: '#91A0FF',
    success: '#4DD4A7',
    border: '#303B50',
    danger: '#FF7886',
  },
};
