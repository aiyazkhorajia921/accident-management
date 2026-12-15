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
      <h1 className="mb-6 border-b border-divider pb-4 text-3xl font-bold">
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
