import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authConfig } from '@/auth';
import Button from '@/components/Button/Button';

export default async function InvestorDashboardPage() {
  const session = await getServerSession(authConfig);

  if (!session || !session.user) {
    redirect('/');
  }

  if (session.user.role !== 'INVESTOR') {
    redirect('/');
  }

  return (
    <main className="container">
      <h1 className="page-title">Investor dashboard</h1>
      <p>Here you can discover and analyze startups.</p>

      <section style={{ marginTop: '24px' }}>
        <Button as="a" href="/search" size="lg">
          Find startup
        </Button>
      </section>
    </main>
  );
}
