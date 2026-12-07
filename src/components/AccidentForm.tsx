import type { ReactNode } from 'react'
import { useForm } from '@tanstack/react-form'
import { Link } from 'react-router-dom'
import type { AccidentData } from '../store'
import privacyPolicyUrl from '../docs/PrivacyPolicy.pdf?url'

const empty: AccidentData = {
  date: '',
  time: '',
  name: '',
  location: '',
  injury: '',
  description: '',
  actionTaken: '',
  reportedBy: '',
  address: '',
  postcode: '',
  occupation: '',
  fillerName: '',
  fillerAddress: '',
  fillerPostcode: '',
  fillerOccupation: '',
  signature: '',
  signDate: '',
  consent: false,
  employeeSignature: '',
  employeeDate: '',
  employerSignature: '',
  employerDate: '',
}

type Validator = (arg: { value: string }) => string | undefined

const required: Validator = ({ value }) => (value.trim() ? undefined : 'Required')
const postcode: Validator = ({ value }) =>
  !value || /^[A-Za-z]{1,2}\d[A-Za-z\d]?\s?\d[A-Za-z]{2}$/.test(value.trim()) ? undefined : 'Invalid postcode'
const notFuture: Validator = ({ value }) => {
  if (!value) return 'Required'
  return value > new Date().toISOString().slice(0, 10) ? 'Date cannot be in the future' : undefined
}
const optionalDate: Validator = (a) => (a.value ? notFuture(a) : undefined)
const minLen =
  (n: number): Validator =>
  ({ value }) =>
    value.trim().length >= n ? undefined : `Enter at least ${n} characters`
const all =
  (...vs: Validator[]): Validator =>
  (a) => {
    for (const v of vs) {
      const r = v(a)
      if (r) return r
    }
    return undefined
  }

const lineCls =
  'flex-1 min-w-0 bg-transparent border-0 border-b border-rule focus:border-band focus:outline-none px-1 py-0.5'

interface FieldProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  form: any
  name: keyof AccidentData
  label: ReactNode
  bold?: boolean
  type?: string
  rows?: number
  validate?: Validator
  className?: string
}

function Field({ form, name, label, bold, type = 'text', rows, validate, className = '' }: FieldProps) {
  return (
    <form.Field name={name} validators={validate ? { onChange: validate, onBlur: validate } : undefined}>
      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
      {(field: any) => {
        const err = field.state.meta.isTouched && field.state.meta.errors.length > 0
        return (
          <div className={className}>
            <label className={`flex gap-2 text-sm ${rows ? 'flex-col' : 'items-end'}`}>
              <span className={`shrink-0 ${bold ? 'font-bold' : ''}`}>{label}</span>
              {rows ? (
                <textarea
                  rows={rows}
                  className={lineCls}
                  style={{
                    backgroundImage: 'repeating-linear-gradient(transparent, transparent 25px, #9aa3b5 26px)',
                    lineHeight: '26px',
                  }}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                />
              ) : (
                <input
                  type={type}
                  className={lineCls}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                />
              )}
            </label>
            {err && <div className="text-red-700 text-xs mt-0.5">{[...new Set(field.state.meta.errors)].join(', ')}</div>}
          </div>
        )
      }}
    </form.Field>
  )
}

function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="mb-5">
      <h2 className="flex gap-3 mb-3">
        <span>{n}</span>
        <span>{title}</span>
      </h2>
      <div className="space-y-3 px-1">{children}</div>
    </section>
  )
}

const Note = ({ children }: { children: ReactNode }) => (
  <p className="flex items-center gap-2 text-xs italic">
    <span className="inline-flex w-5 h-5 shrink-0 rounded-full bg-band text-white not-italic font-bold items-center justify-center">
      i
    </span>
    {children}
  </p>
)

interface AccidentFormProps {
  initialValues?: Partial<AccidentData>
  onSubmit: (v: AccidentData) => void
  submitLabel: string
}

export default function AccidentForm({ initialValues, onSubmit, submitLabel }: AccidentFormProps) {
  const form = useForm({
    defaultValues: { ...empty, ...initialValues, privacyAccepted: false },
    onSubmit: async ({ value }) => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { privacyAccepted, ...data } = value
      onSubmit(data)
    },
  })
  const f = { form }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        e.stopPropagation()
        form.handleSubmit()
      }}
    >
      <Section n={1} title="About the person who had the accident">
        <Field {...f} name="name" label="Name" validate={required} />
        <Field {...f} name="address" label="Address" validate={required} />
        <Field {...f} name="postcode" label="Postcode" validate={all(required, postcode)} className="sm:w-1/2 sm:ml-auto" />
        <Field {...f} name="occupation" label="Occupation" validate={required} />
      </Section>

      <Section n={2} title="About you, the person filling in this record">
        <Note>If you did not have the accident write your address and occupation.</Note>
        <Field {...f} name="fillerName" label="Name" validate={required} />
        <Field {...f} name="fillerAddress" label="Address" />
        <Field {...f} name="fillerPostcode" label="Postcode" validate={postcode} className="sm:w-1/2 sm:ml-auto" />
        <Field {...f} name="fillerOccupation" label="Occupation" />
      </Section>

      <Section n={3} title="About the accident">
        <Note>Continue on the back of this form if you need to.</Note>
        <div className="grid sm:grid-cols-[2fr_1fr] gap-4">
          <Field
            {...f}
            name="date"
            label={
              <>
                <b>When it happened.</b> Date
              </>
            }
            type="date"
            validate={notFuture}
          />
          <Field {...f} name="time" label="Time" type="time" validate={required} />
        </div>
        <Field
          {...f}
          name="location"
          label={
            <>
              <b>Where it happened.</b> State room or place
            </>
          }
          validate={required}
        />
        <Field
          {...f}
          name="description"
          label={
            <>
              <b>How the accident happened.</b> Give the cause if you can
            </>
          }
          rows={4}
          validate={all(required, minLen(10))}
        />
        <Field {...f} name="injury" label="If the person who had the accident suffered an injury, say what it was" />
        <div className="grid sm:grid-cols-[2fr_1fr] gap-4 pt-2">
          <Field
            {...f}
            name="signature"
            label={
              <>
                <b>Please sign the record and date it.</b> Signature
              </>
            }
            validate={required}
          />
          <Field {...f} name="signDate" label="Date" type="date" validate={notFuture} />
        </div>
      </Section>

      <div className="bg-[#e3e5ea] border border-rule p-3 mb-5">
        <Section n={4} title="For the employee only">
          <form.Field name="consent">
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            {(field: any) => (
              <label className="flex gap-3 items-start text-xs cursor-pointer">
                <input
                  type="checkbox"
                  className="check"
                  checked={field.state.value}
                  onChange={(e) => field.handleChange(e.target.checked)}
                />
                <span>
                  By ticking this box I give my consent to my employer to disclose my personal information and details of
                  the accident which appear on this form to safety representatives and representatives of employee
                  safety for them to carry out the health and safety functions given to them by law.
                </span>
              </label>
            )}
          </form.Field>
          <div className="grid sm:grid-cols-[2fr_1fr] gap-4">
            <Field {...f} name="employeeSignature" label="Signature" />
            <Field {...f} name="employeeDate" label="Date" type="date" validate={optionalDate} />
          </div>
        </Section>
      </div>

      <div className="bg-white border border-rule p-3 mb-5">
        <Section n={5} title="For the employer only">
          <p className="text-xs">
            Complete this box if the accident is reportable under the Reporting of Injuries, Diseases and Dangerous
            Occurrences Regulations (RIDDOR). To report, go to page 4 of this book or go to
            <a
              href="http://www.hse.gov.uk/riddor/report.htm"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold underline"
            >
              http://www.hse.gov.uk/riddor/report.htm
            </a>
          </p>
          <div className="grid sm:grid-cols-[2fr_1fr] gap-4">
            <Field
              {...f}
              name="employerSignature"
              label={
                <>
                  <b>Please sign the record and date it.</b> Signature
                </>
              }
            />
            <Field {...f} name="employerDate" label="Date" type="date" validate={optionalDate} />
          </div>
        </Section>
      </div>

      <form.Field
        name="privacyAccepted"
        validators={{
          onChange: ({ value }: { value: boolean }) => (value ? undefined : 'You must accept the privacy policy'),
        }}
      >
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        {(field: any) => (
          <div className="mb-4">
            <label className="flex gap-3 items-start text-sm cursor-pointer">
              <input
                type="checkbox"
                className="check"
                checked={field.state.value}
                onChange={(e) => field.handleChange(e.target.checked)}
                onBlur={field.handleBlur}
              />
              <span>
                I have read and accept the{' '}
                <a href={privacyPolicyUrl} target="_blank" rel="noopener noreferrer" className="underline">
                  privacy policy
                </a>
                .
              </span>
            </label>
            {field.state.meta.errors.length > 0 && (
              <div className="text-red-700 text-xs mt-0.5">{[...new Set(field.state.meta.errors)].join(', ')}</div>
            )}
          </div>
        )}
      </form.Field>

      <div className="flex gap-3 pt-2">
        <button type="submit" className="bg-ink text-paper px-5 py-2 font-bold hover:opacity-90">
          {submitLabel}
        </button>
        <Link to="/" className="border border-band px-5 py-2 hover:bg-band/10">
          Cancel
        </Link>
      </div>
    </form>
  )
}
