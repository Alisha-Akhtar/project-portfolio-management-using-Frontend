import { Stack } from '@mui/material';
import FormSelect from '../../../components/forms/FormSelect';
import FormTextField from '../../../components/forms/FormTextField';
import { PROJECT_CATEGORIES } from '../../../schemas/projectSchema';

export default function StepOneDetails() {
  return (
    <Stack spacing={2.5}>
      <FormSelect name="category" label="Category" options={PROJECT_CATEGORIES} />
      <FormTextField name="title" label="Project Title" placeholder="e.g. Personal Diary App" />
      <FormTextField
        name="description"
        label="Short Description"
        placeholder="What does this project do, in a sentence or two?"
        multiline
        rows={4}
      />
    </Stack>
  );
}
