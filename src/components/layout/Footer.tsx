import { SiInstagram } from '@icons-pack/react-simple-icons';
import Link from 'next/link';
import { Container } from '../Container';
import { Button } from '../ui/button';

export function Footer() {
  return (
    <Container as='footer' flex items='center' justify='center' px py className='w-full'>
      <div className='grid w-full grid-cols-1 items-center gap-y-3 md:grid-cols-3 md:gap-y-0'>
        <div className='flex justify-center gap-6 md:justify-start'>
          <Button asChild variant='link' className='text-foreground px-0'>
            <Link href='/privacy'>Privacy Policy</Link>
          </Button>
          <Button asChild variant='link' className='text-foreground px-0'>
            <Link href='/terms'>Terms of Use</Link>
          </Button>
        </div>

        <div className='text-center text-sm tracking-wide'>
          Made with
          <span className='hover:animate-left-right mx-1 inline-block transition-transform duration-300 hover:scale-110'>
            ❤️
          </span>
          &copy; {new Date().getFullYear()} <span>RateMyTake</span>
        </div>

        <div className='flex justify-center gap-6 md:justify-end'>
          <a
            href='https://instagram.com'
            target='_blank'
            rel='noopener noreferrer'
            className='hover:text-muted-foreground transition-colors'
          >
            <SiInstagram className='h-5 w-5' />
          </a>
        </div>
      </div>
    </Container>
  );
}
