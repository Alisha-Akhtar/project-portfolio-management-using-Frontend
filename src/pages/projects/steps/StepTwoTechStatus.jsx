import { Stack, Grid } from '@mui/material';
import { useWatch, useFormContext } from 'react-hook-form';
import FormSelect from '../../../components/forms/FormSelect';
import FormTextField from '../../../components/forms/FormTextField';
import FormDatePicker from '../../../components/forms/FormDatePicker';
import FormAutocomplete from '../../../components/forms/FormAutocomplete';
import { PROJECT_STATUSES, TECH_STACK_OPTIONS } from '../../../schemas/projectSchema';

export default function StepTwoTechStatus() {
  const { control } = useFormContext();
  const category = useWatch({ control, name: 'category' });

  const techOptions = TECH_STACK_OPTIONS[category] || [];
  const isOtherCategory = category === 'Other';

  return (
    <Stack spacing={2.5}>
      <FormAutocomplete
        name="techStack"
        label="Tech Stack"
        options={techOptions}
        freeSolo={isOtherCategory}
      />

      <FormSelect name="status" label="Status" options={PROJECT_STATUSES} />

      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <FormDatePicker name="startDate" label="Start Date" />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <FormDatePicker name="endDate" label="End Date (optional)" />
        </Grid>
      </Grid>

      <FormTextField name="repoLink" label="Repository Link (optional)" placeholder="https://github.com/…" />
      <FormTextField name="demoLink" label="Demo Link (optional)" placeholder="https://…" />
    </Stack>
  );
}
