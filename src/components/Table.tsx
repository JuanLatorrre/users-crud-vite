import { ReactNode } from 'react'

export default function Table({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full overflow-x-auto border rounded-2xl">
      <table className="min-w-full text-sm">
        {children}
      </table>
    </div>
  )
}

