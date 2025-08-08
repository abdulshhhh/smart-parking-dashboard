import React, { useMemo, useState, useEffect } from 'react';
import { 
  Box, 
  Typography, 
  Paper, 
  ButtonGroup, 
  Button, 
  Chip, 
  IconButton,
  useTheme,
  useMediaQuery,
  Tooltip,
  Fade
} from '@mui/material';
import {
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  Timeline as TimelineIcon,
  Fullscreen as FullscreenIcon,
  GetApp as DownloadIcon
} from '@mui/icons-material';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip as ChartTooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  ChartTooltip,
  Legend,
  Filler
);

const OccupancyChart = ({ data, timeWindow = '1h', isDark = false, onTimeWindowChange }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [animationKey, setAnimationKey] = useState(0);

  // Calculate trend and statistics
  const stats = useMemo(() => {
    if (!data?.data?.length) return { trend: 0, avg: 0, max: 0, min: 0 };
    
    const values = data.data;
    const trend = values[values.length - 1] - values[0];
    const avg = Math.round(values.reduce((sum, val) => sum + val, 0) / values.length);
    const max = Math.max(...values);
    const min = Math.min(...values);
    
    return { trend, avg, max, min };
  }, [data]);

  // Enhanced chart data with gradient and glow effects
  const chartData = useMemo(() => {
    if (!data?.labels || !data?.data) return { labels: [], datasets: [] };

    const gradientColors = isDark 
      ? ['rgba(99, 102, 241, 0.8)', 'rgba(139, 69, 19, 0.8)', 'rgba(16, 185, 129, 0.8)']
      : ['rgba(59, 130, 246, 0.8)', 'rgba(236, 72, 153, 0.8)', 'rgba(34, 197, 94, 0.8)'];

    return {
      labels: data.labels,
      datasets: [
        {
          label: 'Occupancy Rate',
          data: data.data,
          borderColor: isDark ? '#6366f1' : '#3b82f6',
          backgroundColor: (context) => {
            const canvas = context.chart.canvas;
            const ctx = canvas.getContext('2d');
            const gradient = ctx.createLinearGradient(0, 0, 0, 300);
            gradient.addColorStop(0, isDark ? 'rgba(99, 102, 241, 0.3)' : 'rgba(59, 130, 246, 0.3)');
            gradient.addColorStop(0.7, isDark ? 'rgba(99, 102, 241, 0.1)' : 'rgba(59, 130, 246, 0.1)');
            gradient.addColorStop(1, 'transparent');
            return gradient;
          },
          borderWidth: 3,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: data.data.map((value, index) => {
            if (value >= 90) return '#ef4444'; // Red for high occupancy
            if (value >= 70) return '#f59e0b'; // Amber for medium-high
            if (value >= 40) return '#10b981'; // Green for medium
            return '#6366f1'; // Blue for low
          }),
          pointBorderColor: '#ffffff',
          pointBorderWidth: 3,
          pointRadius: 6,
          pointHoverRadius: 10,
          pointHoverBorderWidth: 4,
          shadowColor: isDark ? 'rgba(99, 102, 241, 0.5)' : 'rgba(59, 130, 246, 0.5)',
          shadowBlur: 15,
          shadowOffsetX: 0,
          shadowOffsetY: 5
        }
      ]
    };
  }, [data, isDark]);

  // Enhanced chart options
  const options = useMemo(() => ({
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
        align: 'end',
        labels: {
          color: isDark ? 'rgba(255, 255, 255, 0.9)' : 'rgba(15, 23, 42, 0.9)',
          font: { size: 14, weight: '600' },
          usePointStyle: true,
          pointStyle: 'rectRounded',
          padding: 20
        }
      },
      tooltip: {
        enabled: true,
        backgroundColor: isDark ? 'rgba(15, 23, 42, 0.95)' : 'rgba(255, 255, 255, 0.95)',
        titleColor: isDark ? '#f1f5f9' : '#0f172a',
        bodyColor: isDark ? '#e2e8f0' : '#334155',
        borderColor: isDark ? 'rgba(99, 102, 241, 0.5)' : 'rgba(59, 130, 246, 0.5)',
        borderWidth: 2,
        cornerRadius: 12,
        titleFont: { size: 14, weight: '700' },
        bodyFont: { size: 13, weight: '500' },
        padding: 16,
        displayColors: true,
        callbacks: {
          title: (tooltipItems) => `Time: ${tooltipItems[0].label}`,
          label: (context) => {
            const value = context.parsed.y;
            const status = value >= 90 ? '🔴 Critical' : value >= 70 ? '🟡 High' : value >= 40 ? '🟢 Normal' : '🔵 Low';
            return [`Occupancy: ${value}%`, `Status: ${status}`];
          }
        }
      }
    },
    scales: {
      x: {
        display: true,
        title: {
          display: true,
          text: `Time Window: ${timeWindow === '5m' ? '5 Minutes' : timeWindow === '15m' ? '15 Minutes' : '1 Hour'}`,
          color: isDark ? 'rgba(255, 255, 255, 0.8)' : 'rgba(15, 23, 42, 0.8)',
          font: { size: 13, weight: '600' }
        },
        ticks: {
          color: isDark ? 'rgba(255, 255, 255, 0.7)' : 'rgba(71, 85, 105, 0.8)',
          font: { size: 11, weight: '500' },
          maxTicksLimit: isMobile ? 5 : 10
        },
        grid: {
          color: isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(15, 23, 42, 0.08)',
          drawBorder: false,
          lineWidth: 1
        }
      },
      y: {
        display: true,
        title: {
          display: true,
          text: 'Occupancy Rate (%)',
          color: isDark ? 'rgba(255, 255, 255, 0.8)' : 'rgba(15, 23, 42, 0.8)',
          font: { size: 13, weight: '600' }
        },
        ticks: {
          color: isDark ? 'rgba(255, 255, 255, 0.7)' : 'rgba(71, 85, 105, 0.8)',
          font: { size: 11, weight: '500' },
          callback: (value) => `${value}%`
        },
        grid: {
          color: isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(15, 23, 42, 0.08)',
          drawBorder: false,
          lineWidth: 1
        },
        min: 0,
        max: 100
      }
    },
    interaction: {
      intersect: false,
      mode: 'index'
    },
    animation: {
      duration: 1500,
      easing: 'easeInOutCubic',
      delay: (context) => context.dataIndex * 50
    }
  }), [timeWindow, isDark, isMobile]);

  // Trigger animation on data change
  useEffect(() => {
    setAnimationKey(prev => prev + 1);
  }, [data, timeWindow]);

  const timeWindows = [
    { key: '5m', label: '5M', title: '5 Minutes' },
    { key: '15m', label: '15M', title: '15 Minutes' },
    { key: '1h', label: '1H', title: '1 Hour' }
  ];

  return (
    <Fade in={true} timeout={600}>
      <Paper
        elevation={0}
        sx={{
          position: 'relative',
          overflow: 'hidden',
          background: isDark 
            ? 'linear-gradient(135deg, rgba(15, 23, 42, 0.9) 0%, rgba(30, 41, 59, 0.9) 100%)'
            : 'linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(248, 250, 252, 0.9) 100%)',
          backdropFilter: 'blur(20px) saturate(180%)',
          border: `1px solid ${isDark ? 'rgba(99, 102, 241, 0.2)' : 'rgba(59, 130, 246, 0.2)'}`,
          borderRadius: 4,
          boxShadow: isDark 
            ? '0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.1)'
            : '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '3px',
            background: isDark 
              ? 'linear-gradient(90deg, #6366f1, #8b5cf6, #06b6d4)'
              : 'linear-gradient(90deg, #3b82f6, #ec4899, #10b981)',
            borderRadius: '16px 16px 0 0'
          }
        }}
      >
        {/* Header with controls and stats */}
        <Box sx={{ p: 3, pb: 1 }}>
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: 2,
            mb: 2
          }}>
            <Box>
              <Typography 
                variant="h6" 
                sx={{ 
                  color: isDark ? '#f1f5f9' : '#0f172a',
                  fontWeight: 700,
                  mb: 1,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1
                }}
              >
                <TimelineIcon sx={{ color: isDark ? '#6366f1' : '#3b82f6' }} />
                Parking Occupancy Analytics
              </Typography>
              
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                <Chip
                  icon={stats.trend > 0 ? <TrendingUpIcon /> : <TrendingDownIcon />}
                  label={`${stats.trend > 0 ? '+' : ''}${stats.trend.toFixed(1)}%`}
                  size="small"
                  sx={{
                    backgroundColor: stats.trend > 0 
                      ? 'rgba(239, 68, 68, 0.1)' 
                      : 'rgba(34, 197, 94, 0.1)',
                    color: stats.trend > 0 ? '#ef4444' : '#22c55e',
                    fontWeight: 600
                  }}
                />
                <Chip
                  label={`Avg: ${stats.avg}%`}
                  size="small"
                  sx={{
                    backgroundColor: isDark ? 'rgba(99, 102, 241, 0.1)' : 'rgba(59, 130, 246, 0.1)',
                    color: isDark ? '#a5b4fc' : '#3b82f6',
                    fontWeight: 600
                  }}
                />
                <Chip
                  label={`Peak: ${stats.max}%`}
                  size="small"
                  sx={{
                    backgroundColor: 'rgba(245, 158, 11, 0.1)',
                    color: '#f59e0b',
                    fontWeight: 600
                  }}
                />
              </Box>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <ButtonGroup size="small" variant="outlined">
                {timeWindows.map((window) => (
                  <Button
                    key={window.key}
                    onClick={() => onTimeWindowChange?.(window.key)}
                    variant={timeWindow === window.key ? 'contained' : 'outlined'}
                    sx={{
                      minWidth: 45,
                      fontWeight: 600,
                      borderColor: isDark ? 'rgba(99, 102, 241, 0.3)' : 'rgba(59, 130, 246, 0.3)',
                      '&.MuiButton-contained': {
                        background: isDark ? '#6366f1' : '#3b82f6',
                        color: '#ffffff'
                      },
                      '&.MuiButton-outlined': {
                        color: isDark ? 'rgba(255, 255, 255, 0.8)' : 'rgba(15, 23, 42, 0.8)'
                      }
                    }}
                  >
                    {window.label}
                  </Button>
                ))}
              </ButtonGroup>

              <Tooltip title="Download Chart">
                <IconButton 
                  size="small"
                  sx={{ 
                    color: isDark ? 'rgba(255, 255, 255, 0.7)' : 'rgba(71, 85, 105, 0.8)',
                    '&:hover': { 
                      backgroundColor: isDark ? 'rgba(99, 102, 241, 0.1)' : 'rgba(59, 130, 246, 0.1)' 
                    }
                  }}
                >
                  <DownloadIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </Box>
          </Box>
        </Box>

        {/* Chart Container */}
        <Box 
          key={animationKey}
          sx={{
            position: 'relative',
            height: isFullscreen ? 'calc(100vh - 200px)' : isMobile ? 300 : 420,
            width: '100%',
            px: 3,
            pb: 3,
            '& canvas': {
              borderRadius: 2
            }
          }}
        >
          <Line data={chartData} options={options} />
        </Box>

        {/* Status indicator */}
        <Box sx={{
          position: 'absolute',
          bottom: 16,
          right: 16,
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          px: 2,
          py: 1,
          borderRadius: 2,
          background: isDark ? 'rgba(15, 23, 42, 0.8)' : 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(10px)',
          border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'}`,
        }}>
          <Box sx={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            backgroundColor: '#22c55e',
            animation: 'pulse 2s infinite'
          }} />
          <Typography variant="caption" sx={{
            color: isDark ? 'rgba(255, 255, 255, 0.8)' : 'rgba(71, 85, 105, 0.8)',
            fontWeight: 500
          }}>
            Live Data
          </Typography>
        </Box>

        <style jsx global>{`
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
          }
        `}</style>
      </Paper>
    </Fade>
  );
};

export default OccupancyChart;