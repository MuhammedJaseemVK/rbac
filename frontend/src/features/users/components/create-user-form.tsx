'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { LoaderCircle, UserPlus } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { Role } from '@/features/auth/types/auth';
import { getApiError } from '@/lib/api-client';
import { userSchema, type UserInput } from '../schemas/user-schema';
import { useUserMutations } from '../hooks/use-users';

export function CreateUserForm({ roles }: { roles: Role[] }) {
  const form = useForm<UserInput>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      roleIds: roles.find((role) => role.name === 'user')
        ? [roles.find((role) => role.name === 'user')!.id]
        : [],
    },
  });
  const { create } = useUserMutations();
  const submit = form.handleSubmit((values) =>
    create.mutate(values, { onSuccess: () => form.reset({ roleIds: values.roleIds }) }),
  );
  
  return (
    <form onSubmit={submit} className="grid gap-3 md:grid-cols-2">
      <div>
        <label className="mb-1 block text-sm font-medium" htmlFor="new-name">
          Name
        </label>
        <Input id="new-name" {...form.register('name')} />
        <p className="text-xs text-red-700">{form.formState.errors.name?.message}</p>
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium" htmlFor="new-email">
          Email
        </label>
        <Input id="new-email" type="email" {...form.register('email')} />
        <p className="text-xs text-red-700">{form.formState.errors.email?.message}</p>
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium" htmlFor="new-password">
          Temporary password
        </label>
        <Input id="new-password" type="password" {...form.register('password')} />
        <p className="text-xs text-red-700">{form.formState.errors.password?.message}</p>
      </div>
      <fieldset>
        <legend className="mb-1 text-sm font-medium">Roles</legend>
        <div className="flex flex-wrap gap-3">
          {roles.map((role) => (
            <label key={role.id} className="flex items-center gap-1.5 text-sm">
              <input type="checkbox" value={role.id} {...form.register('roleIds')} />
              {role.name}
            </label>
          ))}
        </div>
        <p className="text-xs text-red-700">{form.formState.errors.roleIds?.message}</p>
      </fieldset>
      {create.isError && (
        <p role="alert" className="text-sm text-red-700 md:col-span-2">
          {getApiError(create.error)}
        </p>
      )}
      <div className="md:col-span-2">
        <Button type="submit" disabled={create.isPending}>
          {create.isPending ? (
            <LoaderCircle className="size-4 animate-spin" />
          ) : (
            <UserPlus className="size-4" />
          )}
          Create user
        </Button>
      </div>
    </form>
  );
}
