'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { KeyRound, LoaderCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getApiError } from '@/lib/api-client';
import { getPermissions, login } from '../api/auth-api';
import { loginSchema, type LoginInput } from '../schemas/login-schema';
import { useAuthStore } from '../store/auth-store';

export function LoginForm() {
  const router = useRouter();
  const setSession = useAuthStore((state) => state.setSession);
  const form = useForm<LoginInput>({ resolver: zodResolver(loginSchema) });
  const mutation = useMutation({
    mutationFn: login,
    onSuccess: async (user) => {
      const permissions = await getPermissions();
      setSession(user, permissions);
      router.replace('/dashboard');
    },
  });

  const submit = form.handleSubmit((values) => mutation.mutate(values));
  
  return (
    <form onSubmit={submit} className="space-y-5" noValidate>
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
          Email
        </label>
        <Input id="email" type="email" autoComplete="email" {...form.register('email')} />
        <p className="mt-1 text-sm text-red-700">{form.formState.errors.email?.message}</p>
      </div>
      <div>
        <label htmlFor="password" className="mb-1.5 block text-sm font-medium">
          Password
        </label>
        <Input
          id="password"
          type="password"
          autoComplete="current-password"
          {...form.register('password')}
        />
        <p className="mt-1 text-sm text-red-700">{form.formState.errors.password?.message}</p>
      </div>
      {mutation.isError && (
        <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-800">
          {getApiError(mutation.error)}
        </p>
      )}
      <Button className="w-full" type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? (
          <LoaderCircle className="size-4 animate-spin" />
        ) : (
          <KeyRound className="size-4" />
        )}
        Sign in
      </Button>
    </form>
  );
}
