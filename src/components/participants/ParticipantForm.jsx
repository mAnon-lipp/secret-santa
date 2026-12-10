import { Button } from '../../ui/Button.jsx'
import { TextInput } from '../../ui/TextInput.jsx'

export function ParticipantForm({
  error,
  onChange,
  onSubmit,
  submitLabel = 'Ajouter',
  value,
}) {
  return (
    <form
      className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-2 sm:gap-4"
      onSubmit={onSubmit}
    >
      <TextInput
        autoComplete="off"
        className="min-w-0"
        error={error}
        label="Un prénom, un seul"
        onChange={onChange}
        placeholder="Prénom"
        value={value}
      />
      <Button
        className="min-h-16 w-auto whitespace-nowrap px-4 py-3 text-lg"
        size="md"
        type="submit"
      >
        {submitLabel}
      </Button>
    </form>
  )
}
