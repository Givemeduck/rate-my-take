import { Container } from '@/components/Container';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { prisma } from '@/lib/prisma';
import { Heart, MailCheck, MapPin, School, Shield, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export const revalidate = false;

const steps = [
  {
    icon: MailCheck,
    title: 'Verify Email',
    description: 'Confirm your attendance at a featured community with a .edu email.',
  },
  {
    icon: School,
    title: 'Join your Campus Feed',
    description: 'See and engage with posts from students in your community.',
  },
  {
    icon: Heart,
    title: 'Rate & Share',
    description: 'Vote, comment, and share opinions safely and anonymously.',
  },
];

export default async function Home() {
  const schools = await prisma.school.findMany();

  return (
    <Container px py maxWidth='lg' className='bg-background mt-10 space-y-16 md:mt-0'>
      <header className='space-y-12 pt-20 text-center'>
        <div className='space-y-6'>
          <div className='bg-primary/10 border-primary/20 inline-flex items-center gap-x-2 rounded-full border px-4 py-2 text-sm backdrop-blur-sm'>
            <TrendingUp className='h-4 w-4' /> Join the hottest campus conversations
          </div>

          <h1 className='mt-5 text-4xl font-extrabold md:text-5xl lg:text-6xl'>
            Rate<span className='text-muted-foreground/95'>My</span>Take
          </h1>
          <p className='text-muted-foreground mx-auto max-w-xl text-base md:text-lg'>
            Discover and rate the{' '}
            <span className='text-primary font-semibold'>hottest takes</span> from your school
            community. Share your opinion, challenge others, and rise to the top!
          </p>
        </div>

        <Button className='mt-5 rounded-2xl px-8 py-6 text-lg font-semibold' size='lg' asChild>
          <Link href='/auth/signin'>Get Started Free</Link>
        </Button>

        <div className='flex justify-center gap-x-8 pt-6'>
          <div>
            <p className='text-2xl font-bold'>{schools.length}+</p>
            <p className='text-muted-foreground text-sm'>Universities</p>
          </div>

          <div>
            <p className='text-2xl font-bold'>100+</p>
            <p className='text-muted-foreground text-sm'>Students</p>
          </div>

          <div>
            <p className='text-2xl font-bold'>1K+</p>
            <p className='text-muted-foreground text-sm'>Hot Takes</p>
          </div>
        </div>
      </header>

      <section className='text-center'>
        <Card className='py-12'>
          <div className='flex items-center justify-center'>
            <div className='rounded-xl border p-4 backdrop-blur-sm'>
              <Shield className='h-8 w-8' />
            </div>
          </div>

          <CardHeader>
            <CardTitle className='text-2xl font-bold md:text-3xl lg:text-4xl'>
              Privacy Focused
            </CardTitle>
          </CardHeader>

          <CardContent className='mx-auto max-w-3xl text-base md:text-lg'>
            Interact with only those in your university community, all while keeping your data
            private and secure. Rate posts and engage without compromising your privacy.
          </CardContent>
        </Card>
      </section>

      <section className='space-y-6 text-center'>
        <h2 className='text-2xl font-bold md:text-3xl lg:text-4xl'>How It Works</h2>
        <p className='text-muted-foreground'>Get started in three simple steps.</p>
        <div className='grid grid-cols-1 gap-y-8 md:grid-cols-3 md:gap-x-6 md:gap-y-0'>
          {steps.map((step, index) => (
            <Card key={index} className="py-8">
              <div className='flex items-center justify-center'>
                <div className='rounded-xl border p-4 backdrop-blur-sm'>
                  <step.icon className='h-8 w-8' />
                </div>
              </div>

              <CardHeader>
                <CardTitle className='text-xl font-bold md:text-2xl'>{step.title}</CardTitle>
              </CardHeader>

              <CardContent className='text-muted-foreground'>{step.description}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      {schools.length > 0 && (
        <section className='space-y-6'>
          <h2 className='text-center text-2xl font-bold md:text-3xl lg:text-4xl'>
            Featured Communities
          </h2>
          <p className='text-muted-foreground text-center'>
            Join students in the campus-specific feed.
          </p>

          <div className='grid grid-cols-1 gap-6 backdrop-blur-sm md:grid-cols-2 lg:grid-cols-3'>
            {schools.map(school => (
              <Card key={school.id} className='border px-5 py-4'>
                <CardHeader className='p-0'>
                  <CardTitle className='text-lg font-semibold md:text-xl'>
                    {school.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className='p-0'>
                  <div className='text-muted-foreground inline-flex items-center gap-x-1 text-sm'>
                    <MapPin className='h-4 w-4' />
                    <p>{school.location}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}
    </Container>
  );
}
