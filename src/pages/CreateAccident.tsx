import { useNavigate } from 'react-router-dom'
import AccidentForm from '../components/AccidentForm'
import { addAccident } from '../store'

export default function CreateAccident() {
  const navigate = useNavigate()
  return (
    <div>
      <h1 className="text-3xl font-bold uppercase tracking-wider border-b-4 border-double border-ink pb-3 mb-6">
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
