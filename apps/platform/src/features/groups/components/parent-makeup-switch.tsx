import { Field, FieldContent, FieldDescription, FieldLabel } from '@repo/ui/components/field'
import { Switch } from '@repo/ui/components/switch'
import { useId } from 'react'

export function ParentMakeupSwitch({
  checked,
  onCheckedChange,
  disabled,
}: {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  disabled?: boolean
}) {
  const id = useId()
  return (
    <Field orientation="horizontal">
      <FieldContent>
        <FieldLabel id={`${id}-label`} htmlFor={id}>
          Разрешить запись на отработку
        </FieldLabel>
        <FieldDescription id={`${id}-description`}>
          Родители смогут выбрать эту группу в личном кабинете. На запись через менеджера настройка
          не влияет.
        </FieldDescription>
      </FieldContent>
      <Switch
        id={id}
        aria-labelledby={`${id}-label`}
        aria-describedby={`${id}-description`}
        checked={checked}
        onCheckedChange={onCheckedChange}
        disabled={disabled}
      />
    </Field>
  )
}
