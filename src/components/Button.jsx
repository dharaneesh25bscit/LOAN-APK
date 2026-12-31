const variantClasses = {
  primary: 'bg-brand-600 text-white hover:bg-brand-700 shadow-sm',
  secondary: 'bg-surface-100 text-ink-900 hover:bg-surface-200',
  outline: 'bg-white text-ink-900 ring-1 ring-surface-200 hover:bg-surface-50',
  ghost: 'bg-transparent text-ink-600 hover:bg-surface-100 hover:text-ink-900',
};

const sizeClasses = {
  sm: 'px-3 py-1.5 text-xs rounded-lg',
  md: 'px-5 py-2.5 text-sm rounded-xl',
  lg: 'px-6 py-3 text-base rounded-xl',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

  return (
    <button
      type={type}
      className={`${base} ${variantClasses[variant] || variantClasses.primary} ${
        sizeClasses[size] || sizeClasses.md
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
