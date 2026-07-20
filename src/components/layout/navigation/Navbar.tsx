'use client';

import { Container } from '@/components/Container';
import { Button } from '@/components/ui/button';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { FlameIcon, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ModeToggle } from './ModeToggle';
import { cn } from '@/lib/utils';

export function Navbar() {
  const [isMobile, setIsMobile] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const checkWidth = () => {
      if (containerRef.current) {
        const width = containerRef.current.offsetWidth;
        const isMobile = width < 768;

        if (!isMobile) {
          setIsOpen(false);
        }

        setIsMobile(isMobile);
      }
    };

    checkWidth();
    const resizeObserver = new ResizeObserver(checkWidth);
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <Container as='nav' px py className='w-full' ref={containerRef}>
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-x-4'>
          {isMobile && (
            <Popover open={isOpen} onOpenChange={setIsOpen}>
              <PopoverTrigger asChild>
                <Button variant='ghost' size='icon' className='h-9 w-9 cursor-pointer'>
                  <Menu
                    className={cn('h-5 w-5 absolute transition-all duration-200', isOpen ? 'opacity-0 rotate-90 scale-0' : 'opacity-100 rotate-0 scale-100')}
                  />
                  <X
                    className={cn('h-5 w-5 absolute transition-all duration-200', isOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 rotate-90 scale-0')}
                  />
                  <span className='sr-only'>Toggle menu</span>
                </Button>
              </PopoverTrigger>
              <PopoverContent align='start' className='w-[135px] p-2'>
                <div className='grid gap-1'>
                  <div className='text-muted-foreground px-3 py-1.5 text-xs font-medium'>
                    About
                  </div>
                  <Link
                    href='/about/communities'
                    className='hover:bg-accent hover:text-accent-foreground flex w-full items-center rounded-md px-3 py-2 text-sm font-medium transition-colors'
                    onClick={() => setIsOpen(false)}
                  >
                    Communities
                  </Link>
                  <Link
                    href='/about/purpose'
                    className='hover:bg-accent hover:text-accent-foreground flex w-full items-center rounded-md px-3 py-2 text-sm font-medium transition-colors'
                    onClick={() => setIsOpen(false)}
                  >
                    Purpose
                  </Link>

                  <div className='border-t my-1 h-px' />

                  <ModeToggle />
                </div>
              </PopoverContent>
            </Popover>
          )}

          <Link href='/' className='flex items-center gap-x-2'>
            <FlameIcon />
            <span className='text-lg font-semibold'>RateMyTake</span>
          </Link>

          {!isMobile && (
            <NavigationMenu viewport={false} className='z-50'>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>About</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className='grid w-[300px] gap-4'>
                      <li>
                        <NavigationMenuLink asChild>
                          <Link href='/about/communities'>
                            <div className='font-medium'>Communities</div>
                            <div className='text-muted-foreground'>
                              Browse all the schools and communities we support.
                            </div>
                          </Link>
                        </NavigationMenuLink>
                        <NavigationMenuLink asChild>
                          <Link href='/about/purpose'>
                            <div className='font-medium'>Purpose</div>
                            <div className='text-muted-foreground'>
                              Our mission and what we're building.
                            </div>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          )}
        </div>

        {!isMobile && <ModeToggle />}
      </div>
    </Container>
  );
}
