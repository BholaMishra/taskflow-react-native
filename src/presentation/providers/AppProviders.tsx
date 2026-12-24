import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { AuthRepositoryImpl } from '../../data/repositories/AuthRepositoryImpl';
import { TaskRepositoryImpl } from '../../data/repositories/TaskRepositoryImpl';
import { TaskLocalDataSource } from '../../data/datasources/TaskLocalDataSource';
import { TaskRemoteDataSource } from '../../data/datasources/TaskRemoteDataSource';
import { lightTheme, darkTheme, AppTheme } from '../theme/theme';

type Services = { auth: AuthRepositoryImpl; tasks: TaskRepositoryImpl };
const ServicesContext = createContext<Services | null>(null);
const ThemeContext = createContext<{
  theme: AppTheme;
  isDark: boolean;
  toggleTheme: () => void;
}>({ theme: lightTheme, isDark: false, toggleTheme: () => undefined });
export const useServices = (): Services => {
  const value = useContext(ServicesContext);
  if (!value) throw new Error('AppProviders missing');
  return value;
};
export const useAppTheme = () => useContext(ThemeContext);
export function AppProviders({
  children,
}: React.PropsWithChildren): React.JSX.Element {
  const [isDark, setIsDark] = useState(false);
  const services = useMemo<Services>(
    () => ({
      auth: new AuthRepositoryImpl(),
      tasks: new TaskRepositoryImpl(
        new TaskRemoteDataSource(),
        new TaskLocalDataSource(),
      ),
    }),
    [],
  );
  const theme = isDark ? darkTheme : lightTheme;
  const themeValue = useMemo(
    () => ({ theme, isDark, toggleTheme: () => setIsDark(value => !value) }),
    [theme, isDark],
  );
  return (
    <ServicesContext.Provider value={services}>
      <ThemeContext.Provider value={themeValue}>
        {children}
      </ThemeContext.Provider>
    </ServicesContext.Provider>
  );
}
