import React, { useState, useEffect, useMemo, useCallback } from 'react';
import PropTypes from 'prop-types';
import { 
  Box, 
  Typography, 
  Grid, 
  Container, 
  Paper,
  ButtonGroup,
  Button,
  Stack,
  Chip,
  Tooltip,
  useMediaQuery,
  useTheme,
  LinearProgress
} from '@mui/material';
import StatCard from '../components/StatCard';
import OccupancyChart from '../components/OccupancyChart';
import VideoPlayer from '../components/VideoPlayer';
import { mockSlots, getSlotStats, generateChartData } from '../data/mockSlots';

const Analytics = ({ isDark = false }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  
  // State management
  const [slots, setSlots] = useState(mockSlots);
  const [timeWindow, setTimeWindow] = useState('1h');
  const [chartData, setChartData] = useState(generateChartData('1h'));
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Calculate statistics from current slots data
  const stats = useMemo(() => getSlotStats(slots), [slots]);

  // Calculate derived metrics
  const occupancyRate = useMemo(() => Math.round((stats.occupied / stats.total) * 100), [stats]);
  const availabilityRate = useMemo(() => Math.round((stats.vacant / stats.total) * 100), [stats]);

  // Handle time window change
  const handleTimeWindowChange = useCallback((window) => {
    setIsLoading(true);
    setTimeWindow(window);
    // Simulate data loading delay
    setTimeout(() => {
      setChartData(generateChartData(window));
      setIsLoading(false);
    }, 300);
  }, []);

  // Real-time simulation: update slots and chart data with proper cleanup
  useEffect(() => {
    let isMounted = true;
    
    const updateData = async () => {
      try {
        setIsLoading(true);
        
        // Simulate slot updates
        if (isMounted) {
          setSlots(prevSlots => {
            const updatedSlots = [...prevSlots];
            const randomIndex = Math.floor(Math.random() * updatedSlots.length);
            const statuses = ['empty', 'occupied', 'reserved'];
            const newStatus = statuses[Math.floor(Math.random() * statuses.length)];
            
            updatedSlots[randomIndex] = {
              ...updatedSlots[randomIndex],
              status: newStatus,
              lastUpdated: new Date().toISOString()
            };
            
            return updatedSlots;
          });

          // Update chart data
          setChartData(prevData => {
            const newData = [...prevData.data];
            newData.shift();
            newData.push(Math.floor(Math.random() * 40) + 10);
            
            const newLabels = [...prevData.labels];
            newLabels.shift();
            newLabels.push(new Date().toLocaleTimeString('en-US', { 
              hour: '2-digit', 
              minute: '2-digit' 
            }));
            
            return {
              labels: newLabels,
              data: newData
            };
          });

          setLastUpdated(new Date());
        }
      } catch (error) {
        console.error('Error updating data:', error);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    const interval = setInterval(updateData, 5000);
    
    // Initial data load
    updateData();

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  // Button group styles
  const buttonGroupStyles = useMemo(() => ({
    '& .MuiButton-root': {
      color: isDark ? theme.palette.common.white : theme.palette.primary.main,
      borderColor: isDark ? theme.palette.grey[600] : theme.palette.primary.light,
      fontWeight: 500,
      '&:hover': {
        backgroundColor: isDark ? theme.palette.grey[800] : theme.palette.primary.light,
        borderColor: isDark ? theme.palette.common.white : theme.palette.primary.main,
        transform: 'translateY(-1px)'
      },
      '&.Mui-disabled': {
        color: isDark ? theme.palette.grey[500] : theme.palette.grey[400],
        borderColor: isDark ? theme.palette.grey[700] : theme.palette.grey[300]
      }
    }
  }), [isDark, theme]);

  // Active button styles
  const activeButtonStyles = useMemo(() => ({
    backgroundColor: isDark 
      ? theme.palette.primary.dark 
      : theme.palette.primary.light,
    color: isDark 
      ? theme.palette.common.white 
      : theme.palette.primary.dark,
    fontWeight: 600,
    '&:hover': {
      backgroundColor: isDark 
        ? theme.palette.primary.main 
        : theme.palette.primary.light
    }
  }), [isDark, theme]);

  return (
    <Container 
      maxWidth="xl" 
      sx={{
        py: isMobile ? 3 : 4,
        px: isMobile ? 2 : 4,
        backgroundColor: isDark ? theme.palette.background.default : theme.palette.grey[50]
      }}
    >
      {/* Page Header */}
      <Box 
        sx={{ 
          mb: isMobile ? 4 : 6,
          textAlign: 'center',
          animation: 'fadeIn 0.5s ease-in'
        }}
      >
        <Typography 
          variant={isMobile ? 'h3' : 'h2'}
          component="h1"
          sx={{ 
            fontWeight: 800,
            color: isDark ? theme.palette.common.white : theme.palette.grey[900],
            mb: 2,
            background: isDark 
              ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
              : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            lineHeight: 1.2,
            letterSpacing: '-0.03em'
          }}
        >
          Analytics Dashboard
        </Typography>
        <Typography 
          variant={isMobile ? 'subtitle1' : 'h6'}
          sx={{ 
            color: isDark ? theme.palette.grey[400] : theme.palette.grey[600],
            maxWidth: '800px',
            margin: '0 auto',
            lineHeight: 1.6
          }}
        >
          Comprehensive parking analytics with real-time monitoring and historical trends
        </Typography>
      </Box>

      {/* Statistics Cards */}
      <Grid 
        container 
        spacing={3} 
        sx={{ 
          mb: 6,
          '& > .MuiGrid-item': {
            animation: 'slideUp 0.5s ease-out'
          }
        }}
      >
        {[
          { title: "Total Slots", value: stats.total, icon: "total", color: "primary" },
          { title: "Occupied", value: stats.occupied, icon: "occupied", color: "error" },
          { title: "Vacant", value: stats.vacant, icon: "vacant", color: "success" },
          { title: "Reserved", value: stats.reserved, icon: "reserved", color: "warning" }
        ].map((stat, index) => (
          <Grid 
            key={stat.title} 
            item 
            xs={12} 
            sm={6} 
            md={3}
            sx={{
              animationDelay: `${index * 0.1}s`
            }}
          >
            <StatCard
              title={stat.title}
              value={stat.value}
              icon={stat.icon}
              color={stat.color}
              isDark={isDark}
              loading={isLoading}
            />
          </Grid>
        ))}
      </Grid>

      {/* Main Content Grid */}
      <Grid container spacing={4} sx={{ mb: 4 }}>
        {/* Video Feed */}
        <Grid item xs={12} lg={6}>
          <Paper
            elevation={isDark ? 8 : 2}
            sx={{ 
              p: isMobile ? 2 : 3, 
              height: '100%',
              borderRadius: 3,
              backgroundColor: isDark ? theme.palette.grey[900] : theme.palette.common.white,
              position: 'relative',
              overflow: 'hidden',
              '&:before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 4,
                background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)'
              }
            }}
          >
            <Typography 
              variant={isMobile ? 'h6' : 'h5'}
              sx={{ 
                mb: 3,
                color: isDark ? theme.palette.common.white : theme.palette.grey[900],
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: 1
              }}
            >
              <Box 
                component="span" 
                sx={{ 
                  display: 'inline-flex',
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  backgroundColor: theme.palette.error.main,
                  animation: 'pulse 2s infinite'
                }}
              />
              Live Video Feed
            </Typography>
            <VideoPlayer isDark={isDark} loading={isLoading} />
          </Paper>
        </Grid>

        {/* Chart Controls and Chart */}
        <Grid item xs={12} lg={6}>
          <Stack spacing={3}>
            {/* Time Window Controls */}
            <Paper
              elevation={isDark ? 8 : 2}
              sx={{ 
                p: 3,
                borderRadius: 3,
                backgroundColor: isDark ? theme.palette.grey[900] : theme.palette.common.white
              }}
            >
              <Typography 
                variant={isMobile ? 'h6' : 'h5'}
                sx={{ 
                  mb: 3,
                  color: isDark ? theme.palette.common.white : theme.palette.grey[900],
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1
                }}
              >
                <Box 
                  component="span" 
                  sx={{ 
                    display: 'inline-flex',
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    backgroundColor: theme.palette.warning.main,
                  }}
                />
                Time Window Selection
              </Typography>
              
              {isLoading && <LinearProgress sx={{ mb: 2 }} />}
              
              <ButtonGroup 
                variant="outlined" 
                size={isMobile ? 'small' : 'medium'}
                fullWidth={isMobile}
                sx={buttonGroupStyles}
                disabled={isLoading}
              >
                {['5m', '15m', '1h', '24h'].map((window) => (
                  <Tooltip key={window} title={`View ${window === '5m' ? '5 minutes' : window === '15m' ? '15 minutes' : window === '1h' ? '1 hour' : '24 hours'} of data`} arrow>
                    <Button
                      onClick={() => handleTimeWindowChange(window)}
                      sx={timeWindow === window ? activeButtonStyles : {}}
                    >
                      {window === '5m' ? '5 Min' : window === '15m' ? '15 Min' : window === '1h' ? '1 Hour' : '24 Hours'}
                    </Button>
                  </Tooltip>
                ))}
              </ButtonGroup>
            </Paper>

            {/* Occupancy Chart */}
            <Paper
              elevation={isDark ? 8 : 2}
              sx={{ 
                p: 3,
                borderRadius: 3,
                backgroundColor: isDark ? theme.palette.grey[900] : theme.palette.common.white
              }}
            >
              <Typography 
                variant={isMobile ? 'h6' : 'h5'}
                sx={{ 
                  mb: 3,
                  color: isDark ? theme.palette.common.white : theme.palette.grey[900],
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1
                }}
              >
                <Box 
                  component="span" 
                  sx={{ 
                    display: 'inline-flex',
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    backgroundColor: theme.palette.success.main,
                  }}
                />
                Occupancy Trends
              </Typography>
              
              {isLoading ? (
                <Box sx={{ height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <LinearProgress sx={{ width: '100%' }} />
                </Box>
              ) : (
                <OccupancyChart 
                  data={chartData} 
                  timeWindow={timeWindow} 
                  isDark={isDark} 
                  height={isMobile ? 250 : 300}
                />
              )}
            </Paper>
          </Stack>
        </Grid>
      </Grid>

      {/* Metrics Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={6}>
          <Paper
            elevation={isDark ? 8 : 2}
            sx={{ 
              p: isMobile ? 2 : 4,
              borderRadius: 3,
              backgroundColor: isDark ? theme.palette.grey[900] : theme.palette.common.white,
              textAlign: 'center',
              height: '100%',
              position: 'relative',
              overflow: 'hidden',
              '&:before': {
                content: '""',
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: 4,
                background: 'linear-gradient(90deg, #4caf50 0%, #2e7d32 100%)'
              }
            }}
          >
            <Typography 
              variant={isMobile ? 'h6' : 'h5'}
              sx={{ 
                mb: 3,
                color: isDark ? theme.palette.common.white : theme.palette.grey[900],
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 1
              }}
            >
              <Box 
                component="span" 
                sx={{ 
                  display: 'inline-flex',
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  backgroundColor: theme.palette.success.main,
                }}
              />
              Occupancy Rate
            </Typography>
            
            <Typography 
              variant="h2" 
              sx={{ 
                color: theme.palette.success.main,
                fontWeight: 800,
                mb: 2,
                fontSize: isMobile ? '3rem' : '4rem',
                lineHeight: 1
              }}
            >
              {occupancyRate}%
            </Typography>
            
            <Box sx={{ mb: 3 }}>
              <LinearProgress 
                variant="determinate" 
                value={occupancyRate} 
                sx={{ 
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: isDark ? theme.palette.grey[800] : theme.palette.grey[200],
                  '& .MuiLinearProgress-bar': {
                    borderRadius: 4,
                    background: 'linear-gradient(90deg, #4caf50 0%, #2e7d32 100%)'
                  }
                }} 
              />
            </Box>
            
            <Chip
              label={`${stats.occupied} of ${stats.total} slots occupied`}
              variant="outlined"
              sx={{ 
                fontWeight: 600,
                borderColor: isDark ? theme.palette.success.dark : theme.palette.success.light,
                color: isDark ? theme.palette.success.light : theme.palette.success.dark
              }}
            />
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper
            elevation={isDark ? 8 : 2}
            sx={{ 
              p: isMobile ? 2 : 4,
              borderRadius: 3,
              backgroundColor: isDark ? theme.palette.grey[900] : theme.palette.common.white,
              textAlign: 'center',
              height: '100%',
              position: 'relative',
              overflow: 'hidden',
              '&:before': {
                content: '""',
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: 4,
                background: 'linear-gradient(90deg, #2196f3 0%, #1976d2 100%)'
              }
            }}
          >
            <Typography 
              variant={isMobile ? 'h6' : 'h5'}
              sx={{ 
                mb: 3,
                color: isDark ? theme.palette.common.white : theme.palette.grey[900],
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 1
              }}
            >
              <Box 
                component="span" 
                sx={{ 
                  display: 'inline-flex',
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  backgroundColor: theme.palette.primary.main,
                }}
              />
              Availability
            </Typography>
            
            <Typography 
              variant="h2" 
              sx={{ 
                color: theme.palette.primary.main,
                fontWeight: 800,
                mb: 2,
                fontSize: isMobile ? '3rem' : '4rem',
                lineHeight: 1
              }}
            >
              {availabilityRate}%
            </Typography>
            
            <Box sx={{ mb: 3 }}>
              <LinearProgress 
                variant="determinate" 
                value={availabilityRate} 
                sx={{ 
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: isDark ? theme.palette.grey[800] : theme.palette.grey[200],
                  '& .MuiLinearProgress-bar': {
                    borderRadius: 4,
                    background: 'linear-gradient(90deg, #2196f3 0%, #1976d2 100%)'
                  }
                }} 
              />
            </Box>
            
            <Chip
              label={`${stats.vacant} of ${stats.total} slots available`}
              variant="outlined"
              sx={{ 
                fontWeight: 600,
                borderColor: isDark ? theme.palette.primary.dark : theme.palette.primary.light,
                color: isDark ? theme.palette.primary.light : theme.palette.primary.dark
              }}
            />
          </Paper>
        </Grid>
      </Grid>

      {/* Status Bar */}
      <Paper
        elevation={isDark ? 8 : 2}
        sx={{ 
          p: 2,
          borderRadius: 3,
          backgroundColor: isDark ? theme.palette.grey[900] : theme.palette.common.white
        }}
      >
        <Box 
          sx={{ 
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box 
              sx={{ 
                width: 12,
                height: 12,
                borderRadius: '50%',
                backgroundColor: isLoading ? theme.palette.warning.main : theme.palette.success.main,
                animation: isLoading ? 'pulse 1.5s infinite' : 'none'
              }}
            />
            <Typography 
              variant="body2"
              sx={{ 
                fontWeight: 600,
                color: isDark ? theme.palette.grey[300] : theme.palette.grey[700]
              }}
            >
              {isLoading ? 'Updating data...' : 'System operational'}
            </Typography>
          </Box>
          
          <Typography 
            variant="body2"
            sx={{ 
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              color: isDark ? theme.palette.grey[400] : theme.palette.grey[600]
            }}
          >
            <Box 
              component="span" 
              sx={{ 
                display: 'inline-block',
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: theme.palette.primary.main,
                animation: 'pulse 2s infinite'
              }}
            />
            Real-time updates • Last refreshed: {lastUpdated.toLocaleTimeString()}
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

Analytics.propTypes = {
  isDark: PropTypes.bool
};

export default React.memo(Analytics);