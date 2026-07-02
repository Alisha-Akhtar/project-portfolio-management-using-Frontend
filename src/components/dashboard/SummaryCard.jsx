import { Card, CardContent, Stack, Typography, Avatar } from '@mui/material';

/**
 * color: one of the theme palette keys ('primary' | 'success' | 'info' | 'warning' | 'secondary')
 * Every color reference below resolves through theme.palette[color], never a raw value.
 */
export default function SummaryCard({ icon: Icon, label, value, color = 'primary' }) {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Stack direction="row" spacing={2} alignItems="center">
          <Avatar
            variant="rounded"
            sx={{
              width: 46,
              height: 46,
              borderRadius: 2.5,
              bgcolor: (theme) => theme.palette[color].main + '1F',
              color: (theme) => theme.palette[color].main,
            }}
          >
            <Icon />
          </Avatar>
          <Stack spacing={0.25}>
            <Typography variant="h5" fontWeight={700} lineHeight={1.2}>
              {value}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {label}
            </Typography>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}
