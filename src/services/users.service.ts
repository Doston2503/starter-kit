import { api } from '@/lib/axios';
import type { User, UserCreateInput, UserUpdateInput } from '@/types/user';

export const usersService = {
  list: async (): Promise<User[]> => {
    const { data } = await api.get<User[]>('/users');
    return data;
  },

  getById: async (id: number): Promise<User> => {
    const { data } = await api.get<User>(`/users/${id}`);
    return data;
  },

  create: async (payload: UserCreateInput): Promise<User> => {
    const { data } = await api.post<User>('/users', payload);
    return data;
  },

  update: async ({ id, ...payload }: UserUpdateInput): Promise<User> => {
    const { data } = await api.put<User>(`/users/${id}`, payload);
    return data;
  },

  remove: async (id: number): Promise<void> => {
    await api.delete(`/users/${id}`);
  },
};
