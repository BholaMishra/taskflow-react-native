import { useState } from 'react';
import { useServices } from '../providers/AppProviders';
export function useLoginViewModel(onSuccess: () => void) {
  const { auth } = useServices();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const login = async () => {
    setError('');
    if (!username.trim() || !password.trim()) {
      setError('Enter both username and password.');
      return;
    }
    setLoading(true);
    try {
      await auth.login(username, password);
      onSuccess();
    } catch {
      setError('Unable to save your session. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  return {
    username,
    setUsername,
    password,
    setPassword,
    loading,
    error,
    login,
  };
}
