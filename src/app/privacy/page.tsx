import { Container } from '@/components/Container';

export default function Page() {
  return (
    <Container px py maxWidth='lg' className='mt-10 space-y-16 md:mt-0'>
      <header className='pt-20 text-center'>
        <h1 className='text-4xl font-extrabold md:text-5xl lg:text-6xl'>Privacy Policy</h1>
      </header>
    </Container>
  );
}
