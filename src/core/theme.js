export const colors = {
  primary: '#FFC72C',
  primaryDark: '#F2A900',
  primaryLight: '#FFE07D',
  secondary: '#1A1A1A',
  secondarySoft: '#3A3A3A',
  background: '#FFFFFF',
  surface: '#FFFBEF',
  white: '#FFFFFF',
  textDark: '#1A1A1A',
  textGrey: '#767676',
  border: '#F1E9CE',
  danger: '#E24C4C',
  success: '#3CB371',
  overlay: 'rgba(26,26,26,0.55)',
};

export const gradients = {
  primary: ['#FFD35C', '#FFC72C'],
  dark: ['#2A2A2A', '#1A1A1A'],
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const radius = {
  sm: 12,
  md: 18,
  lg: 24,
  xl: 32,
  pill: 999,
};

export const typography = {
  h1: { fontSize: 28, fontWeight: '800', color: colors.textDark, letterSpacing: -0.5 },
  h2: { fontSize: 19, fontWeight: '800', color: colors.textDark, letterSpacing: -0.3 },
  h3: { fontSize: 16, fontWeight: '700', color: colors.textDark },
  body: { fontSize: 14, fontWeight: '400', color: colors.textDark },
  caption: { fontSize: 12, fontWeight: '500', color: colors.textGrey },
  price: { fontSize: 15, fontWeight: '800', color: colors.textDark },
};

export const shadow = {
  soft: {
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  card: {
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  button: {
    shadowColor: '#FFC72C',
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
  },
};
