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
      <div className="flex items-center justify-between border-b-4 border-double border-ink pb-3 mb-6">
        <h1 className="text-3xl sm:text-4xl font-bold uppercase tracking-wider">Accident Reporting</h1>
        <Link to="/new" className="bg-ink text-paper px-4 py-2 rounded-sm font-bold hover:opacity-90">
          + New Accident
        </Link>
      </div>

      {items.length === 0 ? (
        <p className="italic text-center py-10">No accidents recorded.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border border-ink">
            <thead className="bg-ink text-paper uppercase text-sm">
              <tr>
                <th className="p-2">Date</th>
                <th className="p-2">Name</th>
                <th className="p-2">Location</th>
                <th className="p-2">Injury</th>
                <th className="p-2"></th>
              </tr>
            </thead>
            <tbody>
              {items.map((a) => (
                <tr key={a.id} className="border-t border-rule italic">
                  <td className="p-2">{a.date} {a.time}</td>
                  <td className="p-2">{a.name}</td>
                  <td className="p-2">{a.location}</td>
                  <td className="p-2">{a.injury}</td>
                  <td className="p-2 whitespace-nowrap text-right not-italic">
                    <Link to={`/edit/${a.id}`} className="underline mr-3">Edit</Link>
                    <button onClick={() => remove(a.id)} className="underline text-red-700">Delete</button>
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
