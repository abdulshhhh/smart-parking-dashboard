import React, { useState, useEffect } from 'react';
import { Card, CardContent, Typography, Box, Chip, IconButton, Fade, useTheme } from '@mui/material';
import { 
  DirectionsCar as CarIcon,
  LocalParking as ParkingIcon,
  EventSeat as SeatIcon,
  Schedule as TimeIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  TrendingFlat as TrendingFlatIcon,
  InfoOutlined as InfoIcon,
  Autorenew as RefreshIcon
} from '@mui/icons-material';

const StatCard = ({ 
  title, 
  value, 
  icon, 
  color = 'primary', 
  isDark = false,
  trend = null,
  percentage = null,
  lastUpdate = null,
  isLoading = false,
  onClick = null,
  subtitle = null
}) => {
  const theme = useTheme();
  const [isHovered, setIsHovered] = useState(false);
  const [animationKey, setAnimationKey] = useState(0);
  const [prevValue, setPrevValue] = useState(value);

  // Animate value changes
  useEffect(() => {
    if (prevValue !== value) {
      setAnimationKey(prev => prev + 1);
      setPrevValue(value);
    }
  }, [value, prevValue]);

  // Enhanced icon mapping with gradient effects
  const getIcon = (iconType) => {
    const iconProps = {
      sx: { 
        fontSize: 52,
        filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))',
        transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
      }
    };

    switch (iconType) {
      case 'total':
        return <ParkingIcon {...iconProps} />;
      case 'occupied':
        return <CarIcon {...iconProps} />;
      case 'vacant':
        return <SeatIcon {...iconProps} />;
      case 'reserved':
        return <TimeIcon {...iconProps} />;
      default:
        return <ParkingIcon {...iconProps} />;
    }
  };

  // Enhanced color schemes with gradients
  const getColorScheme = (colorType) => {
    const schemes = {
      primary: {
        main: isDark ? '#6366f1' : '#3b82f6',
        gradient: isDark 
          ? 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)'
          : 'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)',
        background: isDark 
          ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)'
          : 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(30, 64, 175, 0.1) 100%)',
        glow: isDark ? 'rgba(99, 102, 241, 0.3)' : 'rgba(59, 130, 246, 0.3)'
      },
      success: {
        main: isDark ? '#22c55e' : '#16a34a',
        gradient: isDark
          ? 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)'
          : 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
        background: isDark
          ? 'linear-gradient(135deg, rgba(34, 197, 94, 0.1) 0%, rgba(22, 163, 74, 0.1) 100%)'
          : 'linear-gradient(135deg, rgba(22, 163, 74, 0.1) 0%, rgba(21, 128, 61, 0.1) 100%)',
        glow: isDark ? 'rgba(34, 197, 94, 0.3)' : 'rgba(22, 163, 74, 0.3)'
      },
      error: {
        main: isDark ? '#ef4444' : '#dc2626',
        gradient: isDark
          ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'
          : 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
        background: isDark
          ? 'linear-gradient(135deg, rgba(239, 68, 68, 0.1) 0%, rgba(220, 38, 38, 0.1) 100%)'
          : 'linear-gradient(135deg, rgba(220, 38, 38, 0.1) 0%, rgba(185, 28, 28, 0.1) 100%)',
        glow: isDark ? 'rgba(239, 68, 68, 0.3)' : 'rgba(220, 38, 38, 0.3)'
      },
      warning: {
        main: isDark ? '#f59e0b' : '#d97706',
        gradient: isDark
          ? 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'
          : 'linear-gradient(135deg, #d97706 0%, #b45309 100%)',
        background: isDark
          ? 'linear-gradient(135deg, rgba(245, 158, 11, 0.1) 0%, rgba(217, 119, 6, 0.1) 100%)'
          : 'linear-gradient(135deg, rgba(217, 119, 6, 0.1) 0%, rgba(180, 83, 9, 0.1) 100%)',
        glow: isDark ? 'rgba(245, 158, 11, 0.3)' : 'rgba(217, 119, 6, 0.3)'
      }
    };
    return schemes[colorType] || schemes.primary;
  };

  const colorScheme = getColorScheme(color);

  // Format time ago
  const formatTimeAgo = (timestamp) => {
    if (!timestamp) return '';
    const now = new Date();
    const updated = new Date(timestamp);
    const diffMinutes = Math.floor((now - updated) / (1000 * 60));
    
    if (diffMinutes < 1) return 'Just now';
    if (diffMinutes < 60) return `${diffMinutes}m ago`;
    const diffHours = Math.floor(diffMinutes / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${Math.floor(diffHours / 24)}d ago`;
  };

  // Get trend icon and color
  const getTrendInfo = () => {
    if (!trend) return null;
    
    if (trend > 0) {
      return {
        icon: <TrendingUpIcon sx={{ fontSize: 16 }} />,
        color: '#22c55e',
        text: `+${trend}%`
      };
    } else if (trend < 0) {
      return {
        icon: <TrendingDownIcon sx={{ fontSize: 16 }} />,
        color: '#ef4444',
        text: `${trend}%`
      };
    } else {
      return {
        icon: <TrendingFlatIcon sx={{ fontSize: 16 }} />,
        color: '#6b7280',
        text: '0%'
      };
    }
  };

  const trendInfo = getTrendInfo();

  return (
    <Fade in={true} timeout={800}>
      <Card 
        sx={{
          minWidth: 280,
          height: 200,
          background: isDark 
            ? 'linear-gradient(135deg, rgba(15, 23, 42, 0.9) 0%, rgba(30, 41, 59, 0.9) 100%)'
            : 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.95) 100%)',
          backdropFilter: 'blur(20px) saturate(180%)',
          border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)'}`,
          borderRadius: 5,
          boxShadow: isDark 
            ? '0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.1)'
            : '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
          transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
          position: 'relative',
          overflow: 'hidden',
          cursor: onClick ? 'pointer' : 'default',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '4px',
            background: colorScheme.gradient,
            borderRadius: '20px 20px 0 0'
          },
          '&::after': {
            content: '""',
            position: 'absolute',
            inset: 0,
            background: colorScheme.background,
            opacity: 0,
            transition: 'opacity 0.3s ease',
            borderRadius: 5,
            pointerEvents: 'none'
          },
          '&:hover': {
            transform: 'translateY(-12px) scale(1.02)',
            boxShadow: isDark 
              ? `0 32px 64px -12px rgba(0, 0, 0, 0.4), 0 0 40px ${colorScheme.glow}`
              : `0 32px 64px -12px rgba(0, 0, 0, 0.25), 0 0 40px ${colorScheme.glow}`,
            '&::after': {
              opacity: 1
            },
            '& .stat-icon': {
              transform: 'scale(1.15) rotate(-5deg)',
              color: colorScheme.main
            },
            '& .stat-value': {
              transform: 'scale(1.05)',
              color: colorScheme.main
            }
          }
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={onClick}
      >
        {/* Loading overlay */}
        {isLoading && (
          <Box sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: isDark ? 'rgba(15, 23, 42, 0.8)' : 'rgba(255, 255, 255, 0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10,
            backdropFilter: 'blur(4px)'
          }}>
            <RefreshIcon sx={{ 
              fontSize: 32, 
              color: colorScheme.main,
              animation: 'spin 1s linear infinite'
            }} />
          </Box>
        )}

        <CardContent sx={{ p: 3, height: '100%', position: 'relative', zIndex: 1 }}>
          {/* Header with trend and info */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
            <Box sx={{ flex: 1 }}>
              {trendInfo && (
                <Chip
                  icon={trendInfo.icon}
                  label={trendInfo.text}
                  size="small"
                  sx={{
                    height: 24,
                    backgroundColor: `${trendInfo.color}20`,
                    color: trendInfo.color,
                    fontWeight: 600,
                    fontSize: '0.75rem',
                    mb: 1,
                    '& .MuiChip-icon': {
                      fontSize: 14
                    }
                  }}
                />
              )}
              
              {percentage !== null && (
                <Typography variant="caption" sx={{
                  display: 'block',
                  color: isDark ? 'rgba(255, 255, 255, 0.6)' : 'rgba(15, 23, 42, 0.6)',
                  fontWeight: 500
                }}>
                  {percentage}% of total
                </Typography>
              )}
            </Box>

            <IconButton size="small" sx={{ 
              color: isDark ? 'rgba(255, 255, 255, 0.5)' : 'rgba(15, 23, 42, 0.5)',
              opacity: isHovered ? 1 : 0,
              transition: 'opacity 0.3s ease'
            }}>
              <InfoIcon fontSize="small" />
            </IconButton>
          </Box>

          {/* Icon and Value Section */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 2 }}>
            <Box 
              className="stat-icon"
              sx={{ 
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 72,
                height: 72,
                borderRadius: 4,
                background: colorScheme.background,
                border: `1px solid ${colorScheme.main}30`,
                color: colorScheme.main,
                transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                position: 'relative',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  inset: 0,
                  borderRadius: 4,
                  background: colorScheme.gradient,
                  opacity: 0,
                  transition: 'opacity 0.3s ease'
                },
                '&:hover::before': {
                  opacity: 0.1
                }
              }}
            >
              {getIcon(icon)}
            </Box>
            
            <Box sx={{ flex: 1 }}>
              <Typography 
                key={animationKey}
                className="stat-value"
                variant="h2" 
                component="div" 
                sx={{ 
                  fontWeight: 800,
                  color: isDark ? '#ffffff' : '#0f172a',
                  letterSpacing: '-0.02em',
                  fontSize: '3rem',
                  lineHeight: 1,
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  animation: 'valueChange 0.6s ease-out'
                }}
              >
                {value}
              </Typography>
            </Box>
          </Box>
          
          {/* Title and Subtitle */}
          <Box>
            <Typography 
              variant="h6" 
              sx={{ 
                color: isDark ? 'rgba(255, 255, 255, 0.9)' : 'rgba(15, 23, 42, 0.9)',
                fontWeight: 700,
                fontSize: '1.1rem',
                mb: subtitle ? 0.5 : 0
              }}
            >
              {title}
            </Typography>
            
            {subtitle && (
              <Typography variant="caption" sx={{
                color: isDark ? 'rgba(255, 255, 255, 0.6)' : 'rgba(15, 23, 42, 0.6)',
                fontWeight: 500,
                fontSize: '0.8rem'
              }}>
                {subtitle}
              </Typography>
            )}
          </Box>

          {/* Last Update */}
          {lastUpdate && (
            <Box sx={{
              position: 'absolute',
              bottom: 12,
              right: 16,
              opacity: isHovered ? 1 : 0.6,
              transition: 'opacity 0.3s ease'
            }}>
              <Typography variant="caption" sx={{
                color: isDark ? 'rgba(255, 255, 255, 0.5)' : 'rgba(15, 23, 42, 0.5)',
                fontSize: '0.7rem',
                fontWeight: 500
              }}>
                {formatTimeAgo(lastUpdate)}
              </Typography>
            </Box>
          )}
        </CardContent>

        <style jsx global>{`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          
          @keyframes valueChange {
            0% { transform: scale(1.2); opacity: 0.7; }
            50% { transform: scale(1.1); opacity: 0.9; }
            100% { transform: scale(1); opacity: 1; }
          }
        `}</style>
      </Card>
    </Fade>
  );
};

export default StatCard;