import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authConfig } from '@/auth';
import Button from '@/components/Button/Button';

export default async function StartupDashboardPage() {
  const session = await getServerSession(authConfig);

  if (!session || !session.user) {
    redirect('/');
  }

  if (session.user.role !== 'STARTUP') {
    redirect('/');
  }

  return (
    <main className="container">
      <h1 className="page-title">Startup dashboard</h1>
      <p>
        Here you can manage your startup profile and connect with investors.
      </p>

      <section style={{ marginTop: '24px' }}>
        <Button as="a" href="/profile" size="lg">
          Manage profile
        </Button>
      </section>
    </main>
  );
}
