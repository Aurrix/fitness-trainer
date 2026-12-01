import type { ReactNode } from 'react'
import { AlertCircle } from 'lucide-react'
import BottomSheet from './BottomSheet'

/** A value a completed set still needs before the program can save the day. */
export type FinishWorkoutMissingInput = {
  key: string
  setLabel: string
  fieldLabel: string
  inputMode: 'decimal' | 'numeric'
  value: string
  onChange: (value: string) => void
}

type FinishWorkoutDialogProps = {
  children?:ReactNode
  busy?:boolean
  error?:string
  dayName: string | null
  missingInputs?: FinishWorkoutMissingInput[]
  onClose: () => void
  onConfirm: () => void
  programName: string | null
}

export default function FinishWorkoutDialog({
  children,
  busy,
  error,
  dayName,
  missingInputs = [],
  onClose,
  onConfirm,
  programName,
}: FinishWorkoutDialogProps) {
  return (
    <BottomSheet
      className="finish-workout-dialog"
      description={
        programName
          ? `Finish ${programName}${dayName ? ` / ${dayName}` : ''} and save it to your history?`
          : 'Finish this workout day and save it to your history?'
      }
      kicker="Finish Day"
      onClose={busy ? () => {} : onClose}
      title="Confirm completion"
    >
      {children}
      {error ? (
        <div className="banner banner--error finish-workout-dialog__error" role="alert">
          <span className="banner__icon" aria-hidden="true">
            <AlertCircle size={16} />
          </span>
          <p>{error}</p>
        </div>
      ) : null}
      {missingInputs.length ? (
        <section className="finish-workout-dialog__missing" aria-label="Missing set values">
          <p className="finish-workout-dialog__missing-title">
            {missingInputs.length === 1
              ? '1 completed set needs a value'
              : `${missingInputs.length} values needed on completed sets`}
          </p>
          <p className="finish-workout-dialog__missing-hint">
            This program uses them to plan your next workout. Fill them in here, then finish the day.
          </p>
          {missingInputs.map((input) => (
            <label className="finish-workout-dialog__missing-row" key={input.key}>
              <span>
                {input.setLabel}
                <small>{input.fieldLabel}</small>
              </span>
              <input
                type="text"
                inputMode={input.inputMode}
                aria-label={`${input.setLabel} ${input.fieldLabel}`}
                value={input.value}
                onChange={(event) => input.onChange(event.target.value)}
                disabled={busy}
              />
            </label>
          ))}
        </section>
      ) : null}
      <div className="row-actions finish-workout-dialog__actions">
        <button type="button" className="secondary-button" disabled={busy} onClick={onClose}>
          Keep training
        </button>
        <button type="button" className="primary-button" disabled={busy} onClick={onConfirm}>
          Finish day
        </button>
      </div>
    </BottomSheet>
  )
}
