import { Controller, useFormContext } from 'react-hook-form';
import { Autocomplete, TextField, Chip } from '@mui/material';

/**
 * Multi-select Autocomplete rendered as chips, bound to RHF.
 * When freeSolo is true, users can type custom values not in `options`
 * (used for the "Other" tech stack category).
 */
export default function FormAutocomplete({ name, label, options = [], freeSolo = false, ...rest }) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <Autocomplete
          multiple
          freeSolo={freeSolo}
          options={options}
          value={field.value || []}
          onChange={(_, newValue) => field.onChange(newValue)}
          renderTags={(value, getTagProps) =>
            value.map((option, index) => {
              const { key, ...tagProps } = getTagProps({ index });
              return <Chip key={key} label={option} size="small" color="primary" variant="outlined" {...tagProps} />;
            })
          }
          renderInput={(params) => (
            <TextField
              {...params}
              label={label}
              error={Boolean(error)}
              helperText={error ? error.message : rest.helperText}
              placeholder={freeSolo ? 'Type a technology and press Enter' : 'Select technologies'}
            />
          )}
          {...rest}
        />
      )}
    />
  );
}
