export interface Colors {
  background: string;
  surface: string;
  text: string;
  muted: string;
  primary: string;
  onPrimary: string;
  border: string;
  danger: string;
}

export const lightColors: Colors = {
  background: '#FAF7F2',
  surface: '#FFFFFF',
  text: '#1F1B16',
  muted: '#6F675E',
  primary: '#C2410C',
  onPrimary: '#FFFFFF',
  border: '#E4DDD3',
  danger: '#B91C1C',
};

export const darkColors: Colors = {
  background: '#171412',
  surface: '#24201D',
  text: '#F5F0EA',
  muted: '#B3A99E',
  primary: '#FB923C',
  onPrimary: '#1F1B16',
  border: '#3B342E',
  danger: '#F87171',
};

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24 } as const;
export const radius = { sm: 8, md: 14 } as const;
export const typography = {
  title: { fontSize: 24, fontWeight: '700' },
  subtitle: { fontSize: 17, fontWeight: '600' },
  body: { fontSize: 15, fontWeight: '400' },
  caption: { fontSize: 13, fontWeight: '400' },
} as const;
