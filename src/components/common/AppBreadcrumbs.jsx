import { Breadcrumbs, Link, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import NavigateNextRoundedIcon from '@mui/icons-material/NavigateNextRounded';

/**
 * items: [{ label: 'Dashboard', to: '/dashboard' }, { label: 'Projects' }]
 * The last item is rendered as plain (non-clickable) text automatically.
 */
export default function AppBreadcrumbs({ items = [] }) {
  return (
    <Breadcrumbs
      separator={<NavigateNextRoundedIcon fontSize="small" sx={{ color: 'text.secondary' }} />}
      sx={{ mb: 3 }}
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        if (isLast || !item.to) {
          return (
            <Typography key={item.label} color="text.primary" variant="body2" fontWeight={600}>
              {item.label}
            </Typography>
          );
        }
        return (
          <Link
            key={item.label}
            component={RouterLink}
            to={item.to}
            underline="hover"
            color="text.secondary"
            variant="body2"
          >
            {item.label}
          </Link>
        );
      })}
    </Breadcrumbs>
  );
}
