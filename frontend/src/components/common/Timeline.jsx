export function Timeline({ items }) {
  return (
    <div className="space-y-5">
      {items.map((item, index) => (
        <div key={item.title} className="flex gap-4">
          <div className="flex flex-col items-center">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">{index + 1}</span>
            {index < items.length - 1 ? <span className="mt-2 h-full min-h-10 w-px bg-slate-200 dark:bg-slate-800" /> : null}
          </div>
          <div>
            <h3 className="font-bold text-slate-950 dark:text-white">{item.title}</h3>
            <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
