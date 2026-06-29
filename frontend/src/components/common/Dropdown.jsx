import { ChevronDown } from 'lucide-react'
import { useDisclosure } from '../../hooks/useDisclosure.js'
import { Button } from './Button.jsx'

export function Dropdown({ label, items }) {
  const { isOpen, toggle, close } = useDisclosure()

  return (
    <div className="relative">
      <Button variant="outline" size="sm" onClick={toggle}>
        {label}
        <ChevronDown className="h-4 w-4" />
      </Button>
      {isOpen ? (
        <div className="absolute right-0 z-20 mt-2 w-48 rounded-lg border border-slate-200 bg-white p-1 shadow-soft dark:border-slate-800 dark:bg-slate-900">
          {items.map((item) => (
            <button
              key={item.label}
              className="block w-full rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              onClick={() => {
                item.onClick?.()
                close()
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
