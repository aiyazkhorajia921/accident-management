import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getAccidents, deleteAccident } from '../store'

export default function AccidentList() {
  const [items, setItems] = useState(getAccidents())

  const remove = (id: string) => {
    if (!confirm('Delete this accident record?')) return
    deleteAccident(id)
    setItems(getAccidents())
  }

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-divider pb-4 mb-6 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-3xl sm:text-4xl font-bold text-heading-text">Accident Reporting</h1>
        <Link
          to="/new"
          className="inline-flex items-center justify-center rounded-lg bg-brand px-5 py-3 font-bold text-white shadow-sm transition hover:bg-brand-hover focus:outline-none focus:ring-2 focus:ring-brand/30"
        >
          + New Accident
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="rounded-xl border border-divider bg-white px-6 py-12 text-center">
          <p className="text-muted-text">No accidents recorded.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-divider bg-white">
          <table className="w-full text-left text-[15px]">
            <thead className="border-b border-divider bg-field text-sm text-heading-text">
              <tr>
                <th className="px-4 py-3 font-semibold">Date</th>
                <th className="px-4 py-3 font-semibold">Name</th>
                <th className="px-4 py-3 font-semibold">Location</th>
                <th className="px-4 py-3 font-semibold">Injury</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {items.map((a) => (
                <tr key={a.id} className="border-t border-divider text-heading-text transition-colors hover:bg-field/60">
                  <td className="px-4 py-4 whitespace-nowrap">{a.date} {a.time}</td>
                  <td className="px-4 py-4">{a.name}</td>
                  <td className="px-4 py-4">{a.location}</td>
                  <td className="px-4 py-4">{a.injury}</td>
                  <td className="px-4 py-4 whitespace-nowrap text-right">
                    <Link
                      to={`/edit/${a.id}`}
                      className="mr-3 inline-flex rounded-lg border border-field-border px-3 py-2 font-semibold text-heading-text transition hover:bg-field-hover"
                    >
                      Edit
                    </Link>
                    <button
                      type="button"
                      onClick={() => remove(a.id)}
                      className="rounded-lg px-3 py-2 font-semibold text-red-700 transition hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
