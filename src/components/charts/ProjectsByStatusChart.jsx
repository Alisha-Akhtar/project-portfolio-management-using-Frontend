import { useTheme } from '@mui/material/styles';
import { Card, CardContent, Typography, Box } from '@mui/material';
import { BarChart } from '@mui/x-charts/BarChart';
import EmptyState from '../common/EmptyState';
import BarChartRoundedIcon from '@mui/icons-material/BarChartRounded';

export default function ProjectsByStatusChart({ completed = 0, inProgress = 0, onHold = 0 }) {
  const theme = useTheme();
  const total = completed + inProgress + onHold;

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="subtitle1" fontWeight={700} gutterBottom>
          Projects per Status
        </Typography>
        {total === 0 ? (
          <EmptyState icon={BarChartRoundedIcon} title="No status data" description="Add a project to see this chart populate." />
        ) : (
          <Box>
            <BarChart
              height={280}
              dataset={[
                { status: 'Completed', count: completed },
                { status: 'In Progress', count: inProgress },
                { status: 'On Hold', count: onHold },
              ]}
              xAxis={[{ scaleType: 'band', dataKey: 'status' }]}
              series={[
                {
                  dataKey: 'count',
                  label: 'Projects',
                  color: theme.palette.primary.main,
                },
              ]}
              borderRadius={8}
              slotProps={{ legend: { hidden: true } }}
            />
          </Box>
        )}
      </CardContent>
    </Card>
  );
}
