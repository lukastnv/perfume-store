export const ADMIN_PASSWORD = 'perfume123';

export interface AdminSession {
  isAuthenticated: boolean;
  timestamp: number;
}

export class AdminAuth {
  private static readonly SESSION_KEY = 'admin_session';
  private static readonly SESSION_DURATION = 24 * 60 * 60 * 1000; // 24 horas

  static login(password: string): boolean {
    if (password === ADMIN_PASSWORD) {
      const session: AdminSession = {
        isAuthenticated: true,
        timestamp: Date.now()
      };
      
      if (typeof window !== 'undefined') {
        localStorage.setItem(this.SESSION_KEY, JSON.stringify(session));
      }
      return true;
    }
    return false;
  }

  static logout(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(this.SESSION_KEY);
    }
  }

  static isAuthenticated(): boolean {
    if (typeof window === 'undefined') return false;
    
    try {
      const sessionData = localStorage.getItem(this.SESSION_KEY);
      if (!sessionData) return false;
      
      const session: AdminSession = JSON.parse(sessionData);
      
      // Verificar se a sessão ainda é válida
      const isValid = session.isAuthenticated && 
                     (Date.now() - session.timestamp) < this.SESSION_DURATION;
      
      if (!isValid) {
        this.logout();
        return false;
      }
      
      return true;
    } catch {
      return false;
    }
  }

  static requireAuth(): void {
    if (!this.isAuthenticated()) {
      window.location.href = '/admin/login';
    }
  }
}
