import { Controller, useFormContext } from 'react-hook-form';
import { TextField } from '@mui/material';

/**
 * Reusable text field bound to React Hook Form via Controller.
 * Must be used inside a <FormProvider>.
 */
export default function FormTextField({ name, label, type = 'text', multiline = false, rows, ...rest }) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <TextField
          {...field}
          {...rest}
          type={type}
          label={label}
          multiline={multiline}
          rows={rows}
          fullWidth
          error={Boolean(error)}
          helperText={error ? error.message : rest.helperText}
        />
      )}
    />
  );
}
