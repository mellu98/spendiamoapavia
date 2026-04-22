import { Badge as ShadcnBadge, badgeVariants } from '@/components/ui/primitives/badge'
import { cn } from '@/lib/utils'
import type { VariantProps } from 'class-variance-authority'

interface BadgeProps {
  label: string;
  variant?: 'primary' | 'secondary' | 'accent' | 'premium';
  size?: 'sm' | 'md';
}

export default function Badge({ label, variant = 'primary', size = 'sm' }: BadgeProps) {
  const variantMap: Record<string, VariantProps<typeof badgeVariants>['variant']> = {
    primary: 'default',
    secondary: 'secondary',
    accent: 'outline',
    premium: undefined,
  };

  const sizes = { sm: 'text-xs px-2 py-0.5', md: 'text-sm px-3 py-1' };

  if (variant === 'premium') {
    return (
      <span className={cn('inline-block rounded-full bg-gradient-to-r from-secondary to-secondary-light text-primary-dark font-semibold', sizes[size])}>
        {label}
      </span>
    );
  }

  return (
    <ShadcnBadge variant={variantMap[variant]} className={cn(sizes[size])}>
      {label}
    </ShadcnBadge>
  );
}
