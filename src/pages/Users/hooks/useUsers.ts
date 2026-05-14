import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { App as AntApp } from 'antd';
import { useTranslation } from 'react-i18next';
import { QUERY_KEYS } from '@/constants';
import { usersService } from '@/services/users.service';
import type { User, UserCreateInput, UserUpdateInput } from '@/types/user';

export function useUsersQuery() {
  return useQuery({
    queryKey: [QUERY_KEYS.users],
    queryFn: usersService.list,
  });
}

export function useCreateUser() {
  const qc = useQueryClient();
  const { message } = AntApp.useApp();
  const { t } = useTranslation();
  return useMutation({
    mutationFn: (payload: UserCreateInput) => usersService.create(payload),
    onSuccess: (newUser) => {
      qc.setQueryData<User[]>([QUERY_KEYS.users], (old) =>
        old ? [{ ...newUser, id: newUser.id || Date.now() }, ...old] : [newUser],
      );
      message.success(t('users.created'));
    },
    onError: () => message.error(t('common.error')),
  });
}

export function useUpdateUser() {
  const qc = useQueryClient();
  const { message } = AntApp.useApp();
  const { t } = useTranslation();
  return useMutation({
    mutationFn: (payload: UserUpdateInput) => usersService.update(payload),
    onSuccess: (updated) => {
      qc.setQueryData<User[]>([QUERY_KEYS.users], (old) =>
        old?.map((u) => (u.id === updated.id ? { ...u, ...updated } : u)),
      );
      message.success(t('users.updated'));
    },
    onError: () => message.error(t('common.error')),
  });
}

export function useDeleteUser() {
  const qc = useQueryClient();
  const { message } = AntApp.useApp();
  const { t } = useTranslation();
  return useMutation({
    mutationFn: (id: number) => usersService.remove(id),
    onSuccess: (_data, id) => {
      qc.setQueryData<User[]>([QUERY_KEYS.users], (old) => old?.filter((u) => u.id !== id));
      message.success(t('users.deleted'));
    },
    onError: () => message.error(t('common.error')),
  });
}
