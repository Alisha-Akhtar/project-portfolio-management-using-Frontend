import { Box, CircularProgress, Typography, Skeleton, Stack } from '@mui/material';

/**
 * variant="spinner"  -> centered spinner + label, good for full-page/auth loads
 * variant="cards"    -> skeleton summary cards, good for dashboard
 * variant="table"    -> skeleton table rows, good for DataGrid loading
 */
export default function LoadingState({ variant = 'spinner', label = 'Loading…', rows = 5 }) {
  if (variant === 'cards') {
    return (
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton
            key={i}
            variant="rounded"
            height={110}
            sx={{ flex: 1, borderRadius: 2.5 }}
          />
        ))}
      </Stack>
    );
  }

  if (variant === 'table') {
    return (
      <Stack spacing={1}>
        <Skeleton variant="rounded" height={44} sx={{ borderRadius: 1.5 }} />
        {Array.from({ length: rows }).map((_, i) => (
          <Skeleton key={i} variant="rounded" height={52} sx={{ borderRadius: 1.5 }} />
        ))}
      </Stack>
    );
  }

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
        py: 8,
      }}
    >
      <CircularProgress size={36} thickness={4} color="primary" />
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
    </Box>
  );
}
