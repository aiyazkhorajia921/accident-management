export interface AccidentData {
  date: string
  time: string
  name: string
  location: string
  injury: string
  description: string
  actionTaken: string
  reportedBy: string
  address: string
  postcode: string
  occupation: string
  fillerName: string
  fillerAddress: string
  fillerPostcode: string
  fillerOccupation: string
  signature: string
  signDate: string
  consent: boolean
  employeeSignature: string
  employeeDate: string
  employerSignature: string
  employerDate: string
}

export interface Accident extends AccidentData {
  id: string
}

const KEY = 'accidents'

export function getAccidents(): Accident[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? 'null') || []
  } catch {
    return []
  }
}

function save(list: Accident[]) {
  localStorage.setItem(KEY, JSON.stringify(list))
}

export function getAccident(id: string): Accident | undefined {
  return getAccidents().find((a) => a.id === id)
}

export function addAccident(data: AccidentData) {
  const list = getAccidents()
  list.unshift({ ...data, id: crypto.randomUUID() })
  save(list)
}

export function updateAccident(id: string, data: AccidentData) {
  save(getAccidents().map((a) => (a.id === id ? { ...a, ...data, id } : a)))
}

export function deleteAccident(id: string) {
  save(getAccidents().filter((a) => a.id !== id))
}
