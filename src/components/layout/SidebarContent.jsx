import { Box, Stack, Typography, List, ListItemButton, ListItemIcon, ListItemText, Avatar } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import WorkspacePremiumRoundedIcon from '@mui/icons-material/WorkspacePremiumRounded';
import { navItems } from './navItems';

export default function SidebarContent({ onNavigate }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleClick = (path) => {
    navigate(path);
    if (onNavigate) onNavigate();
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Stack direction="row" spacing={1.5} alignItems="center" sx={{ px: 3, py: 2.5 }}>
        <Avatar
          variant="rounded"
          sx={{ bgcolor: 'primary.main', width: 36, height: 36, borderRadius: 2 }}
        >
          <WorkspacePremiumRoundedIcon fontSize="small" />
        </Avatar>
        <Box>
          <Typography variant="subtitle1" fontWeight={700} lineHeight={1.2}>
            PortfolioMS
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Project Evaluation
          </Typography>
        </Box>
      </Stack>

      <List sx={{ px: 1.5, flex: 1 }}>
        {navItems.map(({ label, path, icon: Icon }) => {
          const selected = location.pathname.startsWith(path);
          return (
            <ListItemButton
              key={path}
              selected={selected}
              onClick={() => handleClick(path)}
              sx={{
                borderRadius: 2,
                mb: 0.5,
                color: selected ? 'primary.main' : 'text.secondary',
                bgcolor: selected ? 'primary.50' : 'transparent',
                backgroundColor: (theme) =>
                  selected ? theme.palette.primary.light + '1F' : 'transparent',
                '&:hover': {
                  backgroundColor: (theme) => theme.palette.primary.light + '14',
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 38, color: 'inherit' }}>
                <Icon fontSize="small" />
              </ListItemIcon>
              <ListItemText
                primary={label}
                slotProps={{ primary: { fontWeight: selected ? 700 : 500, fontSize: '0.875rem' } }}
              />
            </ListItemButton>
          );
        })}
      </List>

      <Box sx={{ px: 3, py: 2 }}>
        <Typography variant="caption" color="text.secondary">
          v1.0.0 · Internship Build
        </Typography>
      </Box>
    </Box>
  );
}
