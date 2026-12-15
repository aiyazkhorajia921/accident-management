import { useNavigate } from 'react-router-dom'
import AccidentForm from '../components/AccidentForm'
import { addAccident } from '../store'

export default function CreateAccident() {
  const navigate = useNavigate()
  return (
    <div>
      <h1 className="mb-6 border-b border-divider pb-4 text-3xl font-bold">
        New Accident
      </h1>
      <AccidentForm
        submitLabel="Save"
        onSubmit={(v) => {
          addAccident(v)
          navigate('/')
        }}
      />
    </div>
  )
}
