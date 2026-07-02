import { Chip } from '@mui/material';

const STATUS_COLOR_MAP = {
  Completed: 'success',
  'In Progress': 'info',
  'On Hold': 'warning',
};

/** Color-coded status pill — the single visual signature reused everywhere a status appears. */
export default function StatusChip({ status, size = 'small' }) {
  const color = STATUS_COLOR_MAP[status] || 'default';
  return <Chip label={status} color={color} size={size} variant="filled" />;
}
