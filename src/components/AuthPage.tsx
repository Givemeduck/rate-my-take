'use client';

import { cn } from '@/lib/utils';
import { Loader2Icon, Mail, XCircle } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { Button } from './ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface School {
  id: string;
  name: string;
  domain: string;
  location: string;
}

export function AuthPage({ schools }: { schools: School[] }) {
  const [selectedSchool, setSelectedSchool] = useState<string>(schools[0].name || '');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [email, setEmail] = useState<string>('');
  const [error, setError] = useState<string>('');

  const schoolInfo = schools.find(school => school.name === selectedSchool);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!email.length) {
      setError('Oops — please enter your school email.');
      return;
    }

    if (!email.endsWith(`@${schoolInfo?.domain}`)) {
      setError(`That doesn't look right. Use your @${schoolInfo?.domain} email.`);
      return;
    }

    setIsLoading(true);
  };

  return (
    <Card className='mx-auto w-full max-w-[415px] space-y-2 md:max-w-md lg:max-w-lg'>
      <CardHeader className='grid gap-y-4 text-center'>
        <CardTitle className='text-lg font-bold md:text-2xl lg:text-3xl'>
          Login with your School Email
        </CardTitle>
        <CardDescription className='text-sm md:text-base'>
          Use your institution's Google or Microsoft account, or get a one-time link to your
          inbox.
        </CardDescription>
      </CardHeader>

      <CardContent className='space-y-4'>
        <div className='grid gap-3'>
          <Button
            variant='outline'
            className='flex w-full cursor-pointer items-center justify-center gap-2'
            disabled={isLoading}
          >
            {/* <SiGoogle /> */}
            Continue with Google
          </Button>

          <Button
            variant='outline'
            className='flex w-full cursor-pointer items-center justify-center gap-2'
            disabled={isLoading}
          >
            Continue with Microsoft
          </Button>
        </div>

        <div className='relative'>
          <div className='absolute inset-0 flex items-center'>
            <span className='w-full border-t'></span>
          </div>

          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card text-muted-foreground px-2">Or continue with</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className='space-y-4'>
          <div className='grid gap-y-4'>
            <Label htmlFor='school-select' className='text-base font-semibold md:text-lg'>
              Select your School
            </Label>

            <Select
              value={selectedSchool}
              disabled={isLoading}
              onValueChange={value => {
                setSelectedSchool(value);
                setError('');
              }}
            >
              <SelectTrigger id='school-select' className='w-full cursor-pointer'>
                <SelectValue placeholder='Choose your school.' />
              </SelectTrigger>

              <SelectContent>
                {schools.map(school => (
                  <SelectItem key={school.id} value={school.name} className='cursor-pointer'>
                    {school.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className='grid gap-y-4'>
            <Label htmlFor='email' className='text-base font-semibold md:text-lg'>
              Email
            </Label>

            <div className='relative'>
              <Input
                required
                id='email'
                name='email'
                type='email'
                value={email}
                disabled={isLoading}
                onChange={e => {
                  setEmail(e.target.value);
                  setError('');
                }}
                className={cn(
                  'transition-all duration-300 ease-in-out',
                  error &&
                    'text-destructive border-destructive focus-visible:ring-destructive',
                )}
                placeholder={
                  schoolInfo ? `your.email@${schoolInfo.domain}` : 'Enter your School Email'
                }
              />

              {error && (
                <button
                  className='text-destructive hover:text-destructive/80 absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer transition duration-300 ease-in-out'
                  onClick={e => {
                    setError('');
                    setEmail('');
                  }}
                >
                  <XCircle className='h-5 w-5' />
                </button>
              )}
            </div>

            {error && <p className='text-destructive mt-1 text-center text-sm'>{error}</p>}
          </div>
        </form>
      </CardContent>

      <CardFooter className='grid gap-y-6'>
        <Button
          className='w-full cursor-pointer'
          type='submit'
          disabled={isLoading}
          onClick={e => handleSubmit(e)}
        >
          {isLoading ? (
            <>
              <Loader2Icon className='animate-spin' /> {'Sending'}
            </>
          ) : (
            <>
              <Mail /> {'Send Authentication Link'}
            </>
          )}
        </Button>

        <p className='text-muted-foreground text-center text-xs md:text-sm'>
          We never store your plain email. A secure identifier is used only for authentication.
        </p>
      </CardFooter>
    </Card>
  );
}
