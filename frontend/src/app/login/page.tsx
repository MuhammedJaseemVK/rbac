import { Card } from '@/components/ui/card';
import { LoginForm } from '@/features/auth/components/login-form';

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-5">
      <Card className="w-full max-w-md p-7">
        <p className="text-sm font-medium text-blue-700">Access Console</p>
        <h1 className="mt-2 text-2xl font-semibold">Sign in</h1>
        <p className="mt-2 text-sm text-slate-600">
          Use your organization credentials to continue.
        </p>
        <div className="mt-7">
          <LoginForm />
        </div>
      </Card>
    </main>
  );
}
