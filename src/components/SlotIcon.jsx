import React, { useState, useEffect } from 'react';
import { Box, Tooltip, Typography, Chip, Fade, Zoom, useTheme } from '@mui/material';
import { 
  DirectionsCar as CarIcon,
  EventSeat as SeatIcon,
  Schedule as ReservedIcon,
  CheckCircle as CheckIcon,
  Cancel as CancelIcon,
  AccessTime as ClockIcon,
  Person as PersonIcon
} from '@mui/icons-material';

const SlotIcon = ({ slot, isSelected = false, onClick, isDark = false, showAnimation = true }) => {
  const theme = useTheme();
  const [isHovered, setIsHovered] = useState(false);
  const [justUpdated, setJustUpdated] = useState(false);
  const [pulseKey, setPulseKey] = useState(0);

  // Trigger animation when slot status changes
  useEffect(() => {
    setJustUpdated(true);
    setPulseKey(prev => prev + 1);
    const timer = setTimeout(() => setJustUpdated(false), 2000);
    return () => clearTimeout(timer);
  }, [slot.status]);

  // Enhanced status-based styling with glassmorphism
  const getStatusStyles = (status) => {
    const baseStyles = {
      width: 80,
      height: 80,
      borderRadius: 4,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      position: 'relative',
      overflow: 'hidden',
      backdropFilter: 'blur(20px) saturate(180%)',
      border: '2px solid',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
      transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      willChange: 'transform, box-shadow, filter',
      '&::before': {
        content: '""',
        position: 'absolute',
        inset: 0,
        background: 'inherit',
        borderRadius: 'inherit',
        filter: 'blur(20px)',
        opacity: 0.3,
        zIndex: -1
      },
      '&::after': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: '-100%',
        width: '100%',
        height: '100%',
        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
        transition: 'left 0.6s ease-in-out',
        zIndex: 1
      },
      '&:hover::after': {
        left: '100%'
      }
    };

    const hoverStyles = {
      transform: 'translateY(-8px) scale(1.05)',
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.25)',
      filter: 'brightness(1.1)'
    };

    switch (status) {
      case 'empty':
        return {
          ...baseStyles,
          background: isDark 
            ? 'linear-gradient(135deg, rgba(34, 197, 94, 0.9) 0%, rgba(21, 128, 61, 0.9) 100%)'
            : 'linear-gradient(135deg, rgba(74, 222, 128, 0.9) 0%, rgba(34, 197, 94, 0.9) 100%)',
          borderColor: isDark ? 'rgba(34, 197, 94, 0.6)' : 'rgba(74, 222, 128, 0.6)',
          color: '#ffffff',
          '&:hover': hoverStyles
        };
      
      case 'occupied':
        return {
          ...baseStyles,
          background: isDark 
            ? 'linear-gradient(135deg, rgba(239, 68, 68, 0.9) 0%, rgba(185, 28, 28, 0.9) 100%)'
            : 'linear-gradient(135deg, rgba(248, 113, 113, 0.9) 0%, rgba(239, 68, 68, 0.9) 100%)',
          borderColor: isDark ? 'rgba(239, 68, 68, 0.6)' : 'rgba(248, 113, 113, 0.6)',
          color: '#ffffff',
          '&:hover': hoverStyles
        };
      
      case 'reserved':
        return {
          ...baseStyles,
          background: isDark 
            ? 'linear-gradient(135deg, rgba(245, 158, 11, 0.9) 0%, rgba(180, 83, 9, 0.9) 100%)'
            : 'linear-gradient(135deg, rgba(251, 191, 36, 0.9) 0%, rgba(245, 158, 11, 0.9) 100%)',
          borderColor: isDark ? 'rgba(245, 158, 11, 0.6)' : 'rgba(251, 191, 36, 0.6)',
          color: '#ffffff',
          '&:hover': hoverStyles
        };
      
      default:
        return {
          ...baseStyles,
          background: isDark 
            ? 'linear-gradient(135deg, rgba(71, 85, 105, 0.9) 0%, rgba(51, 65, 85, 0.9) 100%)'
            : 'linear-gradient(135deg, rgba(148, 163, 184, 0.9) 0%, rgba(100, 116, 139, 0.9) 100%)',
          borderColor: isDark ? 'rgba(71, 85, 105, 0.6)' : 'rgba(148, 163, 184, 0.6)',
          color: '#ffffff',
          '&:hover': hoverStyles
        };
    }
  };

  // Enhanced icon selection with animations
  const getStatusIcon = (status) => {
    const iconProps = {
      sx: { 
        fontSize: 28,
        filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))',
        transition: 'transform 0.3s ease',
        ...(isHovered && { transform: 'scale(1.1) rotate(5deg)' })
      }
    };

    switch (status) {
      case 'occupied':
        return <CarIcon {...iconProps} />;
      case 'reserved':
        return <ReservedIcon {...iconProps} />;
      case 'empty':
      default:
        return <CheckIcon {...iconProps} />;
    }
  };

  // Enhanced status information
  const getStatusInfo = (status) => {
    switch (status) {
      case 'empty':
        return { text: 'Available', color: '#22c55e', icon: '🟢' };
      case 'occupied':
        return { text: 'Occupied', color: '#ef4444', icon: '🔴' };
      case 'reserved':
        return { text: 'Reserved', color: '#f59e0b', icon: '🟡' };
      default:
        return { text: 'Unknown', color: '#6b7280', icon: '⚫' };
    }
  };

  // Format duration since last update
  const formatDuration = (timestamp) => {
    const now = new Date();
    const updated = new Date(timestamp);
    const diffMinutes = Math.floor((now - updated) / (1000 * 60));
    
    if (diffMinutes < 1) return 'Just now';
    if (diffMinutes < 60) return `${diffMinutes}m ago`;
    const diffHours = Math.floor(diffMinutes / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${Math.floor(diffHours / 24)}d ago`;
  };

  const statusInfo = getStatusInfo(slot.status);

  // Selection glow effect
  const selectionStyles = isSelected ? {
    transform: 'translateY(-4px) scale(1.02)',
    boxShadow: isDark 
      ? '0 0 0 3px rgba(99, 102, 241, 0.5), 0 20px 40px rgba(99, 102, 241, 0.3)'
      : '0 0 0 3px rgba(59, 130, 246, 0.5), 0 20px 40px rgba(59, 130, 246, 0.3)',
    zIndex: 10,
    '&::before': {
      opacity: 0.6
    }
  } : {};

  return (
    <Fade in={true} timeout={600}>
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
        <Tooltip
          title={
            <Box sx={{ p: 1.5, minWidth: 200 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#ffffff' }}>
                  Slot {slot.id}
                </Typography>
                <Chip 
                  label={statusInfo.text}
                  size="small"
                  sx={{ 
                    backgroundColor: statusInfo.color,
                    color: '#ffffff',
                    fontWeight: 600,
                    fontSize: '0.7rem'
                  }}
                />
              </Box>
              
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <ClockIcon sx={{ fontSize: 14, opacity: 0.8 }} />
                  <Typography variant="caption" sx={{ opacity: 0.9 }}>
                    Updated: {formatDuration(slot.lastUpdated)}
                  </Typography>
                </Box>
                
                {slot.occupiedBy && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <PersonIcon sx={{ fontSize: 14, opacity: 0.8 }} />
                    <Typography variant="caption" sx={{ opacity: 0.9 }}>
                      Occupied by: {slot.occupiedBy}
                    </Typography>
                  </Box>
                )}
                
                {slot.reservedUntil && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <ReservedIcon sx={{ fontSize: 14, opacity: 0.8 }} />
                    <Typography variant="caption" sx={{ opacity: 0.9 }}>
                      Reserved until: {new Date(slot.reservedUntil).toLocaleTimeString()}
                    </Typography>
                  </Box>
                )}
              </Box>
            </Box>
          }
          arrow
          placement="top"
          TransitionComponent={Zoom}
          sx={{
            '& .MuiTooltip-tooltip': {
              backgroundColor: 'rgba(15, 23, 42, 0.95)',
              backdropFilter: 'blur(20px) saturate(180%)',
              borderRadius: 3,
              border: '1px solid rgba(255, 255, 255, 0.1)',
              boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.4)'
            },
            '& .MuiTooltip-arrow': {
              color: 'rgba(15, 23, 42, 0.95)'
            }
          }}
        >
          <Box
            key={pulseKey}
            sx={{
              ...getStatusStyles(slot.status),
              ...selectionStyles,
              ...(justUpdated && showAnimation && {
                animation: 'statusChange 1s ease-out'
              })
            }}
            onClick={() => onClick && onClick(slot)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick && onClick(slot);
              }
            }}
            aria-label={`Parking slot ${slot.id}, ${statusInfo.text}`}
          >
            {/* Main icon */}
            <Box sx={{ position: 'relative', zIndex: 2 }}>
              {getStatusIcon(slot.status)}
            </Box>

            {/* Pulsing indicator for updates */}
            {justUpdated && (
              <Box
                sx={{
                  position: 'absolute',
                  top: 6,
                  right: 6,
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  backgroundColor: '#10b981',
                  animation: 'pulse 1s ease-in-out infinite',
                  zIndex: 3,
                  boxShadow: '0 0 10px rgba(16, 185, 129, 0.8)'
                }}
              />
            )}

            {/* Selection indicator */}
            {isSelected && (
              <Box
                sx={{
                  position: 'absolute',
                  top: -2,
                  left: -2,
                  right: -2,
                  bottom: -2,
                  borderRadius: 5,
                  border: '2px solid',
                  borderColor: isDark ? '#6366f1' : '#3b82f6',
                  animation: 'selectedGlow 2s ease-in-out infinite alternate',
                  pointerEvents: 'none'
                }}
              />
            )}
          </Box>
        </Tooltip>

        {/* Slot ID with enhanced styling */}
        <Box sx={{ textAlign: 'center', mt: 0.5 }}>
          <Typography
            variant="caption"
            sx={{
              fontSize: '0.8rem',
              fontWeight: 700,
              color: isDark ? 'rgba(255, 255, 255, 0.9)' : 'rgba(15, 23, 42, 0.9)',
              letterSpacing: '0.5px',
              textShadow: isDark 
                ? '0 1px 2px rgba(0, 0, 0, 0.8)' 
                : '0 1px 2px rgba(255, 255, 255, 0.8)',
              px: 1,
              py: 0.25,
              borderRadius: 1,
              backgroundColor: isDark 
                ? 'rgba(255, 255, 255, 0.05)' 
                : 'rgba(15, 23, 42, 0.05)',
              border: `1px solid ${isDark 
                ? 'rgba(255, 255, 255, 0.1)' 
                : 'rgba(15, 23, 42, 0.1)'}`,
              backdropFilter: 'blur(10px)'
            }}
          >
            #{slot.id}
          </Typography>
          
          {/* Status indicator dot */}
          <Box
            sx={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              backgroundColor: statusInfo.color,
              margin: '4px auto 0',
              boxShadow: `0 0 8px ${statusInfo.color}`,
              animation: slot.status === 'empty' ? 'breathe 3s ease-in-out infinite' : 'none'
            }}
          />
        </Box>

        <style jsx global>{`
          @keyframes pulse {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.7; transform: scale(1.2); }
          }
          
          @keyframes statusChange {
            0% { transform: scale(1); }
            50% { transform: scale(1.15); }
            100% { transform: scale(1); }
          }
          
          @keyframes selectedGlow {
            0% { opacity: 0.5; }
            100% { opacity: 1; }
          }
          
          @keyframes breathe {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.7; transform: scale(1.1); }
          }
        `}</style>
      </Box>
    </Fade>
  );
};

export default SlotIcon;