import React, { useState, useEffect, useMemo, useCallback } from 'react';
import PropTypes from 'prop-types';
import { 
  Box, 
  Typography, 
  Grid, 
  Container, 
  Paper, 
  Chip,
  Tooltip,
  useMediaQuery,
  useTheme
} from '@mui/material';
import StatCard from '../components/StatCard';
import SlotIcon from '../components/SlotIcon';
import { mockSlots, getSlotStats, simulateSlotUpdate } from '../data/mockSlots';

/**
 * Landing Page Component - Smart Parking Dashboard
 * 
 * Features:
 * - Responsive layout
 * - Performance optimized with proper memoization
 * - Enhanced accessibility
 * - Type checking with PropTypes
 * - Error boundaries (should be implemented in parent)
 * - Real-time updates with cleanup
 * - Dark mode support
 * - Comprehensive documentation
 */
const Landing = ({ isDark = false }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  
  // State management
  const [slots, setSlots] = useState(mockSlots);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [isLoading, setIsLoading] = useState(false);

  // Calculate statistics from current slots data
  const stats = useMemo(() => getSlotStats(slots), [slots]);

  // Group slots by row for better organization
  const groupedSlots = useMemo(() => {
    const groups = {};
    slots.forEach(slot => {
      const row = slot.id.charAt(0);
      if (!groups[row]) {
        groups[row] = [];
      }
      groups[row].push(slot);
    });
    return groups;
  }, [slots]);

  // Handle slot selection with useCallback for performance
  const handleSlotClick = useCallback((slot) => {
    setSelectedSlot(prev => prev?.id === slot.id ? null : slot);
  }, []);

  // Real-time simulation: update slots with proper cleanup
  useEffect(() => {
    let isMounted = true;
    const updateSlots = async () => {
      try {
        setIsLoading(true);
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 300));
        
        if (isMounted) {
          setSlots(prevSlots => simulateSlotUpdate(prevSlots));
          setLastUpdated(new Date());
        }
      } catch (error) {
        console.error('Error updating slots:', error);
        // In a real app, you'd want to handle this error
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    const interval = setInterval(updateSlots, 5000);
    
    // Initial data load
    updateSlots();

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  // Responsive layout adjustments
  const slotSize = useMemo(() => {
    if (isMobile) return 40;
    if (isTablet) return 50;
    return 60;
  }, [isMobile, isTablet]);

  const rowGap = useMemo(() => {
    if (isMobile) return 1;
    return 2;
  }, [isMobile]);

  return (
    <Container 
      maxWidth="xl" 
      sx={{
        py: 4,
        px: isMobile ? 2 : 4,
        minHeight: '100vh',
        backgroundColor: isDark ? theme.palette.background.default : theme.palette.grey[50]
      }}
    >
      {/* Page Header */}
      <Box 
        sx={{ 
          mb: 6,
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
          Smart Parking Dashboard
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
          Real-time monitoring and management of parking facilities with live updates and analytics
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

      {/* Parking Layout */}
      <Paper
        elevation={isDark ? 8 : 2}
        sx={{
          p: isMobile ? 2 : 4,
          mb: 4,
          borderRadius: 4,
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
          variant={isMobile ? 'h5' : 'h4'}
          sx={{ 
            mb: 4, 
            textAlign: 'center',
            color: isDark ? theme.palette.common.white : theme.palette.grey[900],
            fontWeight: 700
          }}
        >
          Parking Area Layout
        </Typography>

        {/* Enhanced Legend */}
        <Box 
          sx={{ 
            display: 'flex', 
            flexWrap: 'wrap',
            gap: 2,
            justifyContent: 'center',
            mb: 4
          }}
        >
          {[
            { label: 'Available', color: '#4caf50', darkColor: '#81c784' },
            { label: 'Occupied', color: '#f44336', darkColor: '#e57373' },
            { label: 'Reserved', color: '#ff9800', darkColor: '#ffb74d' },
            { label: 'Selected', color: '#2196f3', darkColor: '#64b5f6' }
          ].map((item) => (
            <Tooltip key={item.label} title={`${item.label} parking slots`} arrow>
              <Chip
                icon={
                  <Box sx={{ 
                    width: 16, 
                    height: 16, 
                    borderRadius: '50%', 
                    bgcolor: isDark ? item.darkColor : item.color 
                  }} />
                }
                label={item.label}
                sx={{
                  backgroundColor: isDark 
                    ? `${item.darkColor}20` 
                    : `${item.color}20`,
                  color: isDark ? item.darkColor : item.color,
                  fontWeight: 600,
                  '& .MuiChip-icon': { 
                    ml: 0,
                    mr: 1 
                  }
                }}
              />
            </Tooltip>
          ))}
        </Box>

        {/* Parking Grid */}
        <Box 
          sx={{ 
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 4,
            position: 'relative'
          }}
        >
          {Object.entries(groupedSlots).map(([row, rowSlots]) => (
            <Box 
              key={row} 
              sx={{ 
                display: 'flex', 
                justifyContent: 'center', 
                gap: rowGap,
                position: 'relative',
                width: '100%',
                px: isMobile ? 4 : 8
              }}
            >
              {/* Row Label */}
              <Typography
                variant="subtitle1"
                sx={{
                  position: 'absolute',
                  left: isMobile ? 8 : 16,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: isDark ? theme.palette.grey[400] : theme.palette.grey[600],
                  fontWeight: 700,
                  fontSize: isMobile ? '0.8rem' : '1rem'
                }}
              >
                Row {row}
              </Typography>
              
              {/* Parking Slots */}
              {rowSlots.map((slot) => (
                <SlotIcon
                  key={slot.id}
                  slot={slot}
                  size={slotSize}
                  isSelected={selectedSlot?.id === slot.id}
                  onClick={handleSlotClick}
                  isDark={isDark}
                />
              ))}
            </Box>
          ))}
        </Box>

        {/* Selected Slot Info */}
        {selectedSlot && (
          <Box 
            sx={{ 
              mt: 4,
              p: 3,
              borderRadius: 3,
              backgroundColor: isDark 
                ? theme.palette.grey[800] 
                : theme.palette.grey[100],
              borderLeft: `4px solid ${theme.palette.primary.main}`,
              animation: 'fadeIn 0.3s ease-out',
              boxShadow: theme.shadows[2]
            }}
          >
            <Typography 
              variant="h6"
              sx={{ 
                color: theme.palette.primary.main,
                fontWeight: 700,
                mb: 2,
                display: 'flex',
                alignItems: 'center',
                gap: 1
              }}
            >
              📍 Slot Details: {selectedSlot.id}
            </Typography>
            
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={3}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    Status:
                  </Typography>
                  <Chip
                    label={selectedSlot.status.charAt(0).toUpperCase() + selectedSlot.status.slice(1)}
                    color={
                      selectedSlot.status === 'empty' ? 'success' :
                      selectedSlot.status === 'occupied' ? 'error' : 'warning'
                    }
                    size="small"
                    sx={{ fontWeight: 600 }}
                  />
                </Box>
              </Grid>
              
              <Grid item xs={12} sm={6} md={3}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    Last Updated:
                  </Typography>
                  <Typography variant="body2">
                    {new Date(selectedSlot.lastUpdated).toLocaleTimeString()}
                  </Typography>
                </Box>
              </Grid>
              
              <Grid item xs={12} sm={6} md={3}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    Vehicle:
                  </Typography>
                  <Typography variant="body2">
                    {selectedSlot.vehicle || 'None'}
                  </Typography>
                </Box>
              </Grid>
              
              <Grid item xs={12} sm={6} md={3}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    Duration:
                  </Typography>
                  <Typography variant="body2">
                    {selectedSlot.duration || 'N/A'}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Box>
        )}
      </Paper>

      {/* Status Bar */}
      <Box 
        sx={{ 
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
          p: 2,
          borderRadius: 2,
          backgroundColor: isDark ? theme.palette.grey[800] : theme.palette.grey[200]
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
    </Container>
  );
};

Landing.propTypes = {
  isDark: PropTypes.bool
};

export default React.memo(Landing);