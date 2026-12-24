import { AuthRepository } from '../repositories/AuthRepository';
export class Login {
  constructor(private readonly repository: AuthRepository) {}
  execute(username: string, password: string): Promise<void> {
    if (!username.trim() || !password.trim())
      return Promise.reject(new Error('Enter both username and password.'));
    return this.repository.login(username.trim(), password);
  }
}
