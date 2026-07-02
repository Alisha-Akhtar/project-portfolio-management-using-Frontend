import { Stack, Grid, Typography, Box, Chip, Divider, Link } from '@mui/material';
import { useFormContext } from 'react-hook-form';
import StatusChip from '../../../components/common/StatusChip';

function ReviewField({ label, children }) {
  return (
    <Box>
      <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: '0.06em' }}>
        {label}
      </Typography>
      <Box sx={{ mt: 0.5 }}>{children}</Box>
    </Box>
  );
}

export default function StepThreeReview() {
  const { getValues } = useFormContext();
  const values = getValues();

  const formatDate = (date) => (date ? new Date(date).toLocaleDateString() : '—');

  return (
    <Stack spacing={3}>
      <Typography variant="body2" color="text.secondary">
        Review your project details below before submitting. Use "Back" to make changes.
      </Typography>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <ReviewField label="Category">
            <Typography variant="body1">{values.category}</Typography>
          </ReviewField>
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <ReviewField label="Status">
            <StatusChip status={values.status} />
          </ReviewField>
        </Grid>

        <Grid size={12}>
          <ReviewField label="Title">
            <Typography variant="h6">{values.title}</Typography>
          </ReviewField>
        </Grid>

        <Grid size={12}>
          <ReviewField label="Description">
            <Typography variant="body1">{values.description}</Typography>
          </ReviewField>
        </Grid>

        <Grid size={12}>
          <ReviewField label="Tech Stack">
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {(values.techStack || []).map((tech) => (
                <Chip key={tech} label={tech} size="small" color="primary" variant="outlined" />
              ))}
            </Stack>
          </ReviewField>
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <ReviewField label="Start Date">
            <Typography variant="body1">{formatDate(values.startDate)}</Typography>
          </ReviewField>
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <ReviewField label="End Date">
            <Typography variant="body1">{formatDate(values.endDate)}</Typography>
          </ReviewField>
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <ReviewField label="Repository Link">
            {values.repoLink ? (
              <Link href={values.repoLink} target="_blank" rel="noopener">
                {values.repoLink}
              </Link>
            ) : (
              <Typography variant="body2" color="text.secondary">Not provided</Typography>
            )}
          </ReviewField>
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <ReviewField label="Demo Link">
            {values.demoLink ? (
              <Link href={values.demoLink} target="_blank" rel="noopener">
                {values.demoLink}
              </Link>
            ) : (
              <Typography variant="body2" color="text.secondary">Not provided</Typography>
            )}
          </ReviewField>
        </Grid>
      </Grid>

      <Divider />
    </Stack>
  );
}
