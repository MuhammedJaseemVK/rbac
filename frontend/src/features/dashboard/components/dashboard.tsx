'use client';
import { useQuery } from '@tanstack/react-query';
import { LogOut, ShieldCheck, Users } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { getCurrentUser, getPermissions, logout } from '@/features/auth/api/auth-api';
import { useAuthStore } from '@/features/auth/store/auth-store';
import { CreateUserForm } from '@/features/users/components/create-user-form';
import { UsersTable } from '@/features/users/components/users-table';
import { useRoles, useUsers } from '@/features/users/hooks/use-users';

export function Dashboard() {
  const router = useRouter();
  const setSession = useAuthStore((state) => state.setSession);
  const clear = useAuthStore((state) => state.clearSession);
  const {
    data: profile,
    isLoading,
    isError,
  } = useQuery({ queryKey: ['me'], queryFn: getCurrentUser, retry: false });
  const { data: permissions = [] } = useQuery({
    queryKey: ['permissions'],
    queryFn: getPermissions,
    retry: false,
  });
  const canManage = permissions.includes('users:create');
  const { data: users = [] } = useUsers(canManage);
  const { data: roles = [] } = useRoles(canManage);

  useEffect(() => {
    if (profile) setSession(profile, permissions);
  }, [profile, permissions, setSession]);

  useEffect(() => {
    if (isError) router.replace('/login');
  }, [isError, router]);

  if (isLoading || !profile) {
    return (
      <main className="mx-auto max-w-6xl p-6">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="mt-8 h-48 w-full" />
      </main>
    );
  }

  const signOut = async () => {
    await logout();
    clear();
    router.replace('/login');
  };

  return (
    <main className="min-h-screen">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div>
            <p className="text-lg font-semibold">Access Console</p>
            <p className="text-sm text-slate-500">{profile.name}</p>
          </div>
          <Button variant="outline" onClick={signOut}>
            <LogOut className="size-4" />
            Sign out
          </Button>
        </div>
      </header>
      <div className="mx-auto max-w-6xl space-y-8 p-5 md:p-8">
        <section className="grid gap-4 md:grid-cols-3">
          <Card className="p-5">
            <Users className="size-5 text-blue-700" />
            <p className="mt-4 text-2xl font-semibold">{canManage ? users.length : 'Profile'}</p>
            <p className="text-sm text-slate-500">{canManage ? 'Managed users' : profile.email}</p>
          </Card>
          <Card className="p-5">
            <ShieldCheck className="size-5 text-emerald-700" />
            <p className="mt-4 text-2xl font-semibold">{profile.roles.length}</p>
            <p className="text-sm text-slate-500">Assigned roles</p>
          </Card>
          <Card className="p-5">
            <ShieldCheck className="size-5 text-amber-700" />
            <p className="mt-4 text-2xl font-semibold">{permissions.length}</p>
            <p className="text-sm text-slate-500">Effective permissions</p>
          </Card>
        </section>
        <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <Card>
            {canManage ? (
              <>
                <div className="border-b p-5">
                  <h1 className="text-lg font-semibold">Users</h1>
                  <p className="mt-1 text-sm text-slate-500">
                    Create and manage access for your organization.
                  </p>
                </div>
                <div className="border-b p-5">
                  <CreateUserForm roles={roles} />
                </div>
                <UsersTable roles={roles} />
              </>
            ) : (
              <div className="p-6">
                <h1 className="text-lg font-semibold">Your profile</h1>
                <p className="mt-1 text-sm text-slate-500">Your account is active.</p>
              </div>
            )}
          </Card>
          <Card className="h-fit p-5">
            <h2 className="font-semibold">Your access</h2>
            <div className="mt-4">
              <p className="text-xs font-medium uppercase text-slate-500">Roles</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {profile.roles.map((role) => (
                  <span key={role.id} className="rounded bg-slate-100 px-2 py-1 text-sm">
                    {role.name}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-5">
              <p className="text-xs font-medium uppercase text-slate-500">Permissions</p>
              <ul className="mt-2 space-y-1 text-sm text-slate-700">
                {permissions.length ? (
                  permissions.map((permission) => <li key={permission}>{permission}</li>)
                ) : (
                  <li>No elevated permissions</li>
                )}
              </ul>
            </div>
          </Card>
        </section>
      </div>
    </main>
  );
}
