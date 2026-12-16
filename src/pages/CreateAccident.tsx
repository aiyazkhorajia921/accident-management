import { useNavigate } from "react-router-dom";
import AccidentForm from "../components/AccidentForm";
import {
  addAccident,
  deleteAccident,
  formatAccidentId,
  getNextRecordNumber,
} from "../store";
import { type AccidentPhoto, saveAccidentPhotos } from "../shared/photoStorage";

export default function CreateAccident() {
  const navigate = useNavigate();
  const recordNumber = getNextRecordNumber();

  const handleSubmit = async (values: any, photos: AccidentPhoto[]) => {
    const accident = addAccident(values);
    if (photos.length > 0) {
      try {
        await saveAccidentPhotos(accident.id, photos);
      } catch (error) {
        deleteAccident(accident.id);
        throw error;
      }
    }
    navigate("/");
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-start gap-3 border-b border-divider pb-4">
        <span className="font-semibold text-muted-text">Accident ID</span>
        <span className="rounded-lg bg-field px-3 py-1.5 font-semibold text-heading-text">
          {formatAccidentId(recordNumber)}
        </span>
      </div>
      <AccidentForm submitLabel="Save" onSubmit={handleSubmit} />
    </div>
  );
}
