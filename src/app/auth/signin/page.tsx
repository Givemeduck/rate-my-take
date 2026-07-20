import { AuthPage } from '@/components/AuthPage';
import { Container } from '@/components/Container';
import { prisma } from '@/lib/prisma';

export default async function Page() {
  const schools = await prisma.school.findMany();

  return (
    <div className='flex min-h-full items-center justify-center py-8'>
      <Container px maxWidth='md' className='w-full'>
        <AuthPage schools={schools} />
      </Container>
    </div>
  );
}
