import React from 'react';
import { AppBar, Toolbar, Typography, Button, IconButton, Box, useTheme, useMediaQuery } from '@mui/material';
import { LocalParking as ParkingIcon, Brightness4 as DarkIcon, Brightness7 as LightIcon } from '@mui/icons-material';

const Navbar = ({ isDark = false, onThemeToggle, currentPath = '/' }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <AppBar 
      position="static" 
      elevation={0}
      sx={{
        background: isDark 
          ? 'linear-gradient(135deg, rgba(15, 15, 35, 0.98) 0%, rgba(25, 25, 55, 0.98) 50%, rgba(15, 15, 35, 0.98) 100%)'
          : 'linear-gradient(135deg, rgba(13, 71, 161, 0.95) 0%, rgba(25, 118, 210, 0.95) 50%, rgba(63, 81, 181, 0.95) 100%)',
        backdropFilter: 'blur(25px) saturate(180%)',
        borderBottom: `2px solid ${isDark ? 'rgba(99, 102, 241, 0.3)' : 'rgba(255, 255, 255, 0.3)'}`,
        position: 'sticky',
        top: 0,
        zIndex: 1100,
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '100%',
          background: isDark 
            ? 'linear-gradient(45deg, transparent, rgba(99, 102, 241, 0.1), transparent)'
            : 'linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent)',
          animation: 'shimmer 3s ease-in-out infinite'
        }
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', py: 1.5, position: 'relative', zIndex: 1 }}>
        
        {/* Enhanced App Branding */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5 }}>
          <Box sx={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 56,
            height: 56,
            borderRadius: '16px',
            background: isDark 
              ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
              : 'linear-gradient(135deg, #ffffff 0%, #e3f2fd 100%)',
            boxShadow: isDark
              ? '0 8px 32px rgba(102, 126, 234, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.2)'
              : '0 8px 32px rgba(25, 118, 210, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.8)',
            '&::before': {
              content: '""',
              position: 'absolute',
              inset: '2px',
              borderRadius: '14px',
              padding: '2px',
              background: isDark 
                ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.8), rgba(139, 69, 19, 0.8))'
                : 'linear-gradient(135deg, rgba(25, 118, 210, 0.2), rgba(63, 81, 181, 0.2))',
              WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'exclude'
            },
            animation: 'float 6s ease-in-out infinite',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            '&:hover': {
              transform: 'scale(1.05) rotate(5deg)',
              boxShadow: isDark
                ? '0 12px 40px rgba(102, 126, 234, 0.6)'
                : '0 12px 40px rgba(25, 118, 210, 0.4)'
            }
          }}>
            <ParkingIcon sx={{ 
              fontSize: 32, 
              color: isDark ? '#ffffff' : '#1565c0',
              filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))'
            }} />
          </Box>
          
          <Box>
            <Typography 
              variant={isMobile ? "h6" : "h5"} 
              component="div"
              sx={{
                fontWeight: 800,
                background: isDark
                  ? 'linear-gradient(135deg, #ffffff 0%, #e0e7ff 100%)'
                  : 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '-0.02em',
                lineHeight: 1.1,
                textShadow: isDark 
                  ? '0 2px 8px rgba(0,0,0,0.3)'
                  : '0 2px 8px rgba(0,0,0,0.1)',
                position: 'relative',
                '&::after': {
                  content: '""',
                  position: 'absolute',
                  bottom: '-2px',
                  left: 0,
                  width: '100%',
                  height: '2px',
                  background: isDark
                    ? 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)'
                    : 'linear-gradient(90deg, #ffffff 0%, rgba(255,255,255,0.5) 100%)',
                  borderRadius: '1px'
                }
              }}
            >
              Smart Parking
            </Typography>
            <Typography 
              variant="caption" 
              sx={{
                color: isDark ? 'rgba(224, 231, 255, 0.8)' : 'rgba(255, 255, 255, 0.9)',
                fontWeight: 600,
                letterSpacing: '1px',
                fontSize: '0.75rem',
                textTransform: 'uppercase',
                textShadow: '0 1px 2px rgba(0,0,0,0.2)'
              }}
            >
              Management System
            </Typography>
          </Box>
        </Box>

        {/* Enhanced Navigation */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Button
            sx={{
              color: '#ffffff',
              fontWeight: currentPath === '/' ? 700 : 500,
              textTransform: 'none',
              fontSize: '0.95rem',
              borderRadius: 3,
              px: 2.5,
              py: 1,
              background: currentPath === '/' 
                ? 'rgba(255, 255, 255, 0.25)' 
                : 'transparent',
              backdropFilter: currentPath === '/' ? 'blur(10px)' : 'none',
              border: `1px solid ${currentPath === '/' ? 'rgba(255, 255, 255, 0.4)' : 'transparent'}`,
              '&:hover': {
                background: 'rgba(255, 255, 255, 0.2)',
                transform: 'translateY(-1px)',
                boxShadow: '0 6px 20px rgba(0, 0, 0, 0.15)'
              },
              transition: 'all 0.2s ease'
            }}
            href="/"
          >
            🏠 Landing
          </Button>

          <Button
            sx={{
              color: '#ffffff',
              fontWeight: currentPath === '/analytics' ? 700 : 500,
              textTransform: 'none',
              fontSize: '0.95rem',
              borderRadius: 3,
              px: 2.5,
              py: 1,
              background: currentPath === '/analytics' 
                ? 'rgba(255, 255, 255, 0.25)' 
                : 'transparent',
              backdropFilter: currentPath === '/analytics' ? 'blur(10px)' : 'none',
              border: `1px solid ${currentPath === '/analytics' ? 'rgba(255, 255, 255, 0.4)' : 'transparent'}`,
              '&:hover': {
                background: 'rgba(255, 255, 255, 0.2)',
                transform: 'translateY(-1px)',
                boxShadow: '0 6px 20px rgba(0, 0, 0, 0.15)'
              },
              transition: 'all 0.2s ease'
            }}
            href="/analytics"
          >
            📊 Analytics
          </Button>

          <IconButton
            onClick={onThemeToggle}
            sx={{
              color: '#ffffff',
              width: 44,
              height: 44,
              borderRadius: 3,
              background: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              '&:hover': {
                background: 'rgba(255, 255, 255, 0.25)',
                transform: 'scale(1.05)',
                '& svg': { transform: 'rotate(180deg)' }
              },
              '& svg': { 
                transition: 'transform 0.3s ease',
                filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.2))'
              },
              transition: 'all 0.2s ease'
            }}
          >
            {isDark ? <LightIcon /> : <DarkIcon />}
          </IconButton>
        </Box>
      </Toolbar>

      <style jsx global>{`
        @keyframes shimmer {
          0%, 100% { transform: translateX(-100%); }
          50% { transform: translateX(100%); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-3px); }
        }
      `}</style>
    </AppBar>
  );
};

export default Navbar;