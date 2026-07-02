import { Controller, useFormContext } from 'react-hook-form';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';

/**
 * Bridges React Hook Form <-> MUI DatePicker (AdapterDayjs).
 *
 * Form state / Zod always store a NATIVE JS Date (or null).
 * The DatePicker itself always receives/returns a dayjs object.
 * Converting explicitly at this single boundary prevents:
 *  - "invalid input" Zod errors (dayjs is not `instanceof Date`)
 *  - runtime crashes when a raw Date is passed into the dayjs-powered picker
 */
export default function FormDatePicker({ name, label, ...rest }) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <DatePicker
          {...rest}
          label={label}
          value={field.value ? dayjs(field.value) : null}
          onChange={(newValue) => {
            if (!newValue || !newValue.isValid()) {
              field.onChange(null);
              return;
            }
            field.onChange(newValue.toDate());
          }}
          slotProps={{
            textField: {
              fullWidth: true,
              error: Boolean(error),
              helperText: error ? error.message : rest.helperText,
              onBlur: field.onBlur,
            },
          }}
        />
      )}
    />
  );
}