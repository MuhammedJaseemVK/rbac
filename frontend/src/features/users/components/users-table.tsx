'use client';
import { LoaderCircle, Save, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { ConfirmDialog } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import type { Role } from '@/features/auth/types/auth';
import { getApiError } from '@/lib/api-client';
import { useAuthStore } from '@/features/auth/store/auth-store';
import { useUserMutations, useUsers } from '../hooks/use-users';

export function UsersTable({ roles }: { roles: Role[] }) {
  const { data: users, isLoading, isError, error } = useUsers();
  const user = useAuthStore((state) => state.user);
  const permissions = useAuthStore((state) => state.permissions);
  const { remove, assign } = useUserMutations();
  const [target, setTarget] = useState<{ id: string; name: string } | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [roleIds, setRoleIds] = useState<string[]>([]);
  
  if (isLoading) {
    return (
      <div className="space-y-3 p-5">
        <Skeleton className="h-9 w-full" />
        <Skeleton className="h-9 w-full" />
        <Skeleton className="h-9 w-full" />
      </div>
    );
  }

  if (isError) {
    return (
      <p role="alert" className="p-5 text-sm text-red-700">
        {getApiError(error)}
      </p>
    );
  }

  if (!users?.length) {
    return (
      <p className="p-8 text-center text-sm text-slate-500">
        No users yet. Create the first account above.
      </p>
    );
  }

  const toggleRole = (id: string) => {
    setRoleIds((current) =>
      current.includes(id) ? current.filter((roleId) => roleId !== id) : [...current, id],
    );
  };

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-slate-50 text-slate-600">
            <tr>
              <th className="px-5 py-3 font-medium">User</th>
              <th className="px-5 py-3 font-medium">Roles</th>
              <th className="px-5 py-3 font-medium">Created</th>
              <th className="px-5 py-3">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {users.map((entry) => (
              <tr key={entry.id} className="border-b last:border-0">
                <td className="px-5 py-4">
                  <p className="font-medium">{entry.name}</p>
                  <p className="text-slate-500">{entry.email}</p>
                </td>
                <td className="px-5 py-4">
                  {editingId === entry.id ? (
                    <div className="flex flex-wrap items-center gap-2">
                      {roles.map((role) => (
                        <label key={role.id} className="flex items-center gap-1 text-xs">
                          <input
                            type="checkbox"
                            checked={roleIds.includes(role.id)}
                            onChange={() => toggleRole(role.id)}
                          />
                          {role.name}
                        </label>
                      ))}
                      <Button
                        className="h-7 px-2"
                        aria-label="Save roles"
                        title="Save roles"
                        disabled={!roleIds.length || assign.isPending}
                        onClick={() =>
                          assign.mutate(
                            { userId: entry.id, roleIds },
                            { onSuccess: () => setEditingId(null) },
                          )
                        }
                      >
                        {assign.isPending ? (
                          <LoaderCircle className="size-3 animate-spin" />
                        ) : (
                          <Save className="size-3" />
                        )}
                      </Button>
                    </div>
                  ) : (
                    <button
                      className="flex flex-wrap gap-1 text-left"
                      disabled={!permissions.includes('roles:assign')}
                      onClick={() => {
                        setEditingId(entry.id);
                        setRoleIds(entry.roles.map((role) => role.id));
                      }}
                    >
                      {entry.roles.map((role) => (
                        <span
                          key={role.id}
                          className="rounded bg-blue-50 px-2 py-0.5 text-xs text-blue-800"
                        >
                          {role.name}
                        </span>
                      ))}
                    </button>
                  )}
                </td>
                <td className="whitespace-nowrap px-5 py-4 text-slate-500">
                  {new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(
                    new Date(entry.createdAt),
                  )}
                </td>
                <td className="px-5 py-4 text-right">
                  {permissions.includes('users:delete') && entry.id !== user?.id && (
                    <Button
                      variant="ghost"
                      className="px-2 text-red-700"
                      aria-label={`Delete ${entry.name}`}
                      title={`Delete ${entry.name}`}
                      onClick={() => setTarget({ id: entry.id, name: entry.name })}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {remove.isError && (
          <p role="alert" className="p-4 text-sm text-red-700">
            {getApiError(remove.error)}
          </p>
        )}
      </div>
      <ConfirmDialog
        open={Boolean(target)}
        onOpenChange={(open) => !open && setTarget(null)}
        title="Delete user"
        description={`This will permanently delete ${target?.name ?? 'this user'}.`}
        pending={remove.isPending}
        onConfirm={() => target && remove.mutate(target.id, { onSuccess: () => setTarget(null) })}
      />
    </>
  );
}
