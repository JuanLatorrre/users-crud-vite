import { ButtonHTMLAttributes } from 'react'
import { clsx } from 'clsx'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'ghost' | 'danger'
}

export default function Button({ variant = 'primary', className, ...props }: Props) {
  const base = 'inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm border transition'
  const styles = {
    primary: 'bg-brand-50 text-white ',
    ghost: 'bg-white text-gray-700 hover:bg-gray-50 border-gray-200',
    danger: 'bg-red-600 text-white hover:bg-red-700 border-red-600',
  }[variant]

  return <button className={clsx(base, styles, className)} {...props} />
}
