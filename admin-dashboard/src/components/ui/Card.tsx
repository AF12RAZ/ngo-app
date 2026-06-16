import { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/cn';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'sm' | 'blue';
  children: ReactNode;
}

export function Card({ variant = 'default', children, className, ...rest }: CardProps) {
  const cls =
    variant === 'sm' ? 'card-sm' :
    variant === 'blue' ? 'card-blue' :
    'card';
  return (
    <div className={cn(cls, className)} {...rest}>
      {children}
    </div>
  );
}
