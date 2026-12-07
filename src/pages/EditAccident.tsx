import { Link, useNavigate, useParams } from 'react-router-dom'
import AccidentForm from '../components/AccidentForm'
import { getAccident, updateAccident } from '../store'

export default function EditAccident() {
  const { id } = useParams()
  const navigate = useNavigate()
  const accident = getAccident(id ?? '')

  if (!accident) {
    return (
      <div>
        <p className="italic mb-4">Accident not found.</p>
        <Link to="/" className="underline">Back to list</Link>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-3xl font-bold uppercase tracking-wider border-b-4 border-double border-ink pb-3 mb-6">
        Edit Accident
      </h1>
      <AccidentForm
        initialValues={accident}
        submitLabel="Update"
        onSubmit={(v) => {
          updateAccident(id!, v)
          navigate('/')
        }}
      />
    </div>
  )
}
