import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn';

type Variant = 'primary' | 'ghost' | 'outline';

interface BaseProps {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
}

const styles: Record<Variant, string> = {
  primary:
    'bg-gradient-to-r from-aura to-arcane text-frost shadow-aura hover:shadow-arcane hover:brightness-110',
  ghost: 'bg-white/5 text-frost hover:bg-white/10 border border-white/10',
  outline: 'border border-aura/50 text-accent hover:bg-aura/10 hover:shadow-aura',
};

const base =
  'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 will-change-transform active:scale-[0.97]';

function Sheen() {
  return (
    <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
  );
}

export function LinkButton({
  to,
  variant = 'primary',
  className,
  children,
}: BaseProps & { to: string }) {
  return (
    <Link to={to} data-cursor="hover" className={cn(base, styles[variant], className)}>
      <Sheen />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </Link>
  );
}

const Button = forwardRef<HTMLButtonElement, BaseProps & ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ variant = 'primary', className, children, ...rest }, ref) => (
    <button ref={ref} data-cursor="hover" className={cn(base, styles[variant], className)} {...rest}>
      <Sheen />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  ),
);
Button.displayName = 'Button';
export default Button;
