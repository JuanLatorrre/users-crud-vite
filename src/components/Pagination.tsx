type Props = {
  page: number
  pages: number
  onChange: (p: number) => void
}

export default function Pagination({ page, pages, onChange }: Props) {
  if (pages <= 1) return null

  const prev = () => onChange(Math.max(1, page - 1))
  const next = () => onChange(Math.min(pages, page + 1))

  const max = 5
  let start = Math.max(1, page - Math.floor(max / 2))
  let end = Math.min(pages, start + max - 1)
  start = Math.max(1, end - max + 1)

  const range = Array.from({ length: end - start + 1 }, (_, i) => start + i)

  return (
    <div className="w-full flex flex-wrap items-center justify-center gap-2 text-sm">
      <button onClick={prev} className="px-2 py-1 border rounded-lg shrink-0">«</button>

      {start > 1 && (
        <>
          <button onClick={() => onChange(1)} className="px-2 py-1 border rounded-lg shrink-0">1</button>
          {start > 2 && <span className="px-1">…</span>}
        </>
      )}

      {range.map(n => (
        <button
          key={n}
          onClick={() => onChange(n)}
          className={`px-2 py-1 border rounded-lg shrink-0 ${
            n === page ? 'bg-brand-600 text-white border-brand-600' : ''
          }`}
        >
          {n}
        </button>
      ))}

      {end < pages && (
        <>
          {end < pages - 1 && <span className="px-1">…</span>}
          <button onClick={() => onChange(pages)} className="px-2 py-1 border rounded-lg shrink-0">{pages}</button>
        </>
      )}

      <button onClick={next} className="px-2 py-1 border rounded-lg shrink-0">»</button>
    </div>
  )
}
