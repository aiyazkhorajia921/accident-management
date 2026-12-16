import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import AccidentForm from '../components/AccidentForm'
import { getAccident, updateAccident } from '../store'
import { getAccidentPhotos, saveAccidentPhotos, type AccidentPhoto } from '../shared/photoStorage'

export default function EditAccident() {
  const { id } = useParams()
  const navigate = useNavigate()
  const accident = getAccident(id ?? '')
  const accidentId = accident?.id
  const [photos, setPhotos] = useState<AccidentPhoto[] | null>(null)
  const [photoLoadError, setPhotoLoadError] = useState('')

  useEffect(() => {
    if (!id || !accidentId) return

    let active = true
    setPhotos(null)
    setPhotoLoadError('')
    getAccidentPhotos(id)
      .then((savedPhotos) => {
        if (active) setPhotos(savedPhotos)
      })
      .catch((error: unknown) => {
        if (active) {
          setPhotoLoadError(
            error instanceof Error ? error.message : 'Unable to load accident photos.',
          )
        }
      })

    return () => {
      active = false
    }
  }, [id, accidentId])

  if (!accident) {
    return (
      <div>
        <p className="italic mb-4">Accident not found.</p>
        <Link to="/" className="underline">Back to list</Link>
      </div>
    )
  }

  if (photoLoadError) {
    return (
      <div>
        <p role="alert" className="mb-4 text-red-700">{photoLoadError}</p>
        <Link to="/" className="underline">Back to list</Link>
      </div>
    )
  }

  if (photos === null) {
    return <p className="text-muted-text">Loading accident photos...</p>
  }

  return (
    <div>
      <h1 className="mb-6 border-b border-divider pb-4 text-3xl font-bold">
        Edit Accident
      </h1>
      <AccidentForm
        initialValues={accident}
        initialPhotos={photos}
        submitLabel="Update"
        onSubmit={async (v, updatedPhotos) => {
          if (photos.length > 0 || updatedPhotos.length > 0) {
            await saveAccidentPhotos(id!, updatedPhotos)
          }
          updateAccident(id!, v)
          navigate('/')
        }}
      />
    </div>
  )
}
