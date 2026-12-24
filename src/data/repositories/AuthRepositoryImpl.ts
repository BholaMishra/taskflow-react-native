import * as Keychain from 'react-native-keychain';
import { AuthRepository } from '../../domain/repositories/AuthRepository';
export const MOCK_JWT =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ0YXNrZmxvdy1kZW1vIiwicm9sZSI6ImVtcGxveWVlIn0.demo-signature';
export class AuthRepositoryImpl implements AuthRepository {
  async login(username: string, _password: string): Promise<void> {
    await Keychain.setGenericPassword(username, MOCK_JWT, {
      service: 'com.taskflow.auth',
      accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
    });
  }
  async logout(): Promise<void> {
    await Keychain.resetGenericPassword({ service: 'com.taskflow.auth' });
  }
  async hasSession(): Promise<boolean> {
    return Boolean(
      await Keychain.getGenericPassword({ service: 'com.taskflow.auth' }),
    );
  }
}
