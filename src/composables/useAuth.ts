// src/composables/useAuth.ts
import { ref, computed } from 'vue';
import type { User } from '@/types/user';

export function useAuth() {
  const users = ref<User[]>([
    { id: '1', name: 'Usuário Teste', email: 'admin@teste.com', password: '123456' }
  ]);
  const currentUser = ref<User | null>(null);
  const error = ref('');
  const success = ref('');  // <--- ISSO PRECISA EXISTIR

  const isAuthenticated = computed(() => !!currentUser.value);

  const login = (email: string, password: string): boolean => {
    error.value = '';
    const user = users.value.find(u => u.email === email && u.password === password);
    
    if (user) {
      currentUser.value = user;
      localStorage.setItem('currentUser', JSON.stringify(user));
      success.value = '✅ Login realizado com sucesso!';
      return true;
    }
    
    error.value = '❌ E-mail ou senha inválidos';
    return false;
  };

  const register = (name: string, email: string, password: string): boolean => {
    error.value = '';
    success.value = '';
    
    if (!name || !email || !password) {
      error.value = '❌ Preencha todos os campos';
      return false;
    }
    
    if (password.length < 6) {
      error.value = '❌ Senha deve ter pelo menos 6 caracteres';
      return false;
    }
    
    if (users.value.some(u => u.email === email)) {
      error.value = '❌ E-mail já cadastrado';
      return false;
    }
    
    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      password
    };
    
    users.value.push(newUser);
    currentUser.value = newUser;
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    success.value = '✅ Cadastro realizado com sucesso!';
    return true;
  };

  const resetPassword = (email: string): boolean => {
    const user = users.value.find(u => u.email === email);
    if (user) {
      success.value = `✅ Link de recuperação enviado para ${email}`;
      return true;
    }
    error.value = '❌ E-mail não encontrado';
    return false;
  };

  const logout = () => {
    currentUser.value = null;
    localStorage.removeItem('currentUser');
  };

  // Carregar usuário salvo
  const savedUser = localStorage.getItem('currentUser');
  if (savedUser) {
    currentUser.value = JSON.parse(savedUser);
  }

  return {
    users,
    currentUser,
    error,
    success,
    isAuthenticated,
    login,
    register,
    resetPassword,
    logout
  };
}