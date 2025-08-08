import React, { useState, useEffect, useRef } from 'react';
import { FiberManualRecord } from '@mui/icons-material';
import { 
  Box, 
  Typography, 
  Paper, 
  IconButton, 
  Chip, 
  Slider, 
  Menu, 
  MenuItem, 
  Tooltip,
  Badge,
  Fade,
  useTheme,
  Grid,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Avatar,
  LinearProgress,
  Button
} from '@mui/material';
import { 
  PlayArrow as PlayIcon, 
  Pause as PauseIcon, 
  Fullscreen as FullscreenIcon,
  FullscreenExit as FullscreenExitIcon,
  Videocam as CameraIcon,
  FiberManualRecord as LiveIcon,
  VolumeUp as VolumeIcon,
  VolumeOff as VolumeOffIcon,
  Settings as SettingsIcon,
  Refresh as RefreshIcon,
  Download as DownloadIcon,
  PhotoCamera as SnapshotIcon,
  Visibility as ViewIcon,
  SignalCellularAlt as SignalIcon,
  Speed as SpeedIcon,
  ErrorOutline as ErrorOutlineIcon,
  EventNote as EventIcon,
  Notifications as AlertIcon,
  History as HistoryIcon,
  Star as FavoriteIcon,
  Share as ShareIcon,
  Person as PersonIcon
} from '@mui/icons-material';
import DirectionsCar from '@mui/icons-material/DirectionsCar';


const VideoPlayer = ({ isDark = false, cameraName = "Main Entrance", streamQuality = "1080p" }) => {
  const theme = useTheme();
  const playerRef = useRef(null);
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [volume, setVolume] = useState(0.75);
  const [isLoading, setIsLoading] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [viewers, setViewers] = useState(8);
  const [connectionQuality, setConnectionQuality] = useState(95);
  const [settingsAnchor, setSettingsAnchor] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isHovered, setIsHovered] = useState(false);
  const [networkSpeed, setNetworkSpeed] = useState(12.4);
  const [activeTab, setActiveTab] = useState('events');

  // Sample data for side panel
  const events = [
    { id: 1, time: '10:42 AM', type: 'motion', camera: 'Camera 1', duration: '12s' },
    { id: 2, time: '10:30 AM', type: 'vehicle', camera: 'Main Entrance', duration: '45s' },
    { id: 3, time: '09:15 AM', type: 'person', camera: 'Rear Exit', duration: '1m 22s' },
    { id: 4, time: '08:50 AM', type: 'motion', camera: 'Parking Lot', duration: '8s' },
  ];

  const alerts = [
    { id: 1, time: '10:45 AM', type: 'Unauthorized Access', camera: 'Main Gate', priority: 'high' },
    { id: 2, time: '09:30 AM', type: 'Motion Detected', camera: 'Warehouse', priority: 'medium' },
  ];

  const recordings = [
    { id: 1, date: 'Today', time: '10:00 AM - 10:30 AM', camera: 'Main Entrance', size: '1.2GB' },
    { id: 2, date: 'Yesterday', time: '09:00 PM - 09:45 PM', camera: 'Parking Lot', size: '2.1GB' },
  ];

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
      setViewers(prev => Math.max(1, prev + Math.floor(Math.random() * 3) - 1));
      setConnectionQuality(prev => Math.max(85, Math.min(100, prev + Math.floor(Math.random() * 6) - 3)));
      setNetworkSpeed(prev => Math.max(5, Math.min(25, prev + (Math.random() - 0.5) * 2)));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Fullscreen handling
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  // Video element controls
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.play().catch(error => console.error("Autoplay was prevented:", error));
    } else {
      video.pause();
    }
  }, [isPlaying]);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.volume = volume;
      video.muted = isMuted;
    }
  }, [volume, isMuted]);

  const handlePlayPause = () => {
    const video = videoRef.current;
    if (video.paused) video.play();
    else video.pause();
  };

  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      playerRef.current?.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  };

  const getQualityColor = () => {
    if (connectionQuality >= 90) return '#22c55e';
    if (connectionQuality >= 70) return '#f59e0b';
    return '#ef4444';
  };

  const qualityOptions = ['4K', '1080p', '720p', '480p', '360p'];

  const getEventIcon = (type) => {
    switch(type) {
      case 'motion': return <FiberManualRecord color="warning" fontSize="small" />;
      case 'vehicle': return <DirectionsCar color="info" fontSize="small" />;
      case 'person': return <PersonIcon color="primary" fontSize="small" />;
      default: return <EventIcon color="inherit" fontSize="small" />;
    }
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return 'error';
      case 'medium': return 'warning';
      default: return 'info';
    }
  };

  return (
    <Fade in={true} timeout={800}>
      <Grid container spacing={3} sx={{ height: '100%' }}>
        {/* Main Video Column */}
        <Grid item xs={12} md={8}>
          <Paper
            ref={playerRef}
            elevation={0}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            sx={{
              position: 'relative',
              width: '100%',
              height: '100%',
              background: isDark 
                ? 'linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.95) 100%)'
                : 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.95) 100%)',
              backdropFilter: 'blur(20px) saturate(180%)',
              border: `1px solid ${isDark ? 'rgba(99, 102, 241, 0.2)' : 'rgba(59, 130, 246, 0.2)'}`,
              borderRadius: 4,
              boxShadow: isDark 
                ? '0 25px 50px -12px rgba(0, 0, 0, 0.4)'
                : '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
              overflow: 'hidden',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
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
            {/* Enhanced Header */}
            <Box sx={{ 
              p: 2.5,
              background: isDark 
                ? 'linear-gradient(135deg, rgba(30, 41, 59, 0.8) 0%, rgba(51, 65, 85, 0.8) 100%)'
                : 'linear-gradient(135deg, rgba(248, 250, 252, 0.8) 0%, rgba(241, 245, 249, 0.8) 100%)',
              backdropFilter: 'blur(10px)',
              borderBottom: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)'}`
            }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 3,
                    background: isDark 
                      ? 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)'
                      : 'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 8px 25px rgba(99, 102, 241, 0.3)',
                    animation: 'pulse 2s infinite'
                  }}>
                    <CameraIcon sx={{ fontSize: 24, color: '#ffffff' }} />
                  </Box>
                  
                  <Box>
                    <Typography 
                      variant="h6" 
                      sx={{ 
                        color: isDark ? '#f1f5f9' : '#0f172a',
                        fontWeight: 700,
                        mb: 0.5
                      }}
                    >
                      Camera Feed • {cameraName}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Chip
                        icon={<LiveIcon sx={{ fontSize: 12, animation: 'blink 1.5s infinite' }} />}
                        label="LIVE"
                        size="small"
                        sx={{
                          height: 22,
                          backgroundColor: '#ef4444',
                          color: '#ffffff',
                          fontWeight: 700,
                          fontSize: '0.7rem',
                          boxShadow: '0 0 20px rgba(239, 68, 68, 0.5)',
                          '& .MuiChip-icon': { color: '#ffffff' }
                        }}
                      />
                      <Badge badgeContent={viewers} color="primary" sx={{ '& .MuiBadge-badge': { fontSize: '0.6rem' } }}>
                        <ViewIcon sx={{ fontSize: 16, color: isDark ? 'rgba(255, 255, 255, 0.6)' : 'rgba(15, 23, 42, 0.6)' }} />
                      </Badge>
                      <Chip
                        icon={<SignalIcon sx={{ fontSize: 14 }} />}
                        label={`${connectionQuality}%`}
                        size="small"
                        sx={{
                          height: 22,
                          backgroundColor: `${getQualityColor()}20`,
                          color: getQualityColor(),
                          fontWeight: 600,
                          fontSize: '0.7rem'
                        }}
                      />
                    </Box>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Tooltip title="Stream Quality">
                    <Chip
                      label={streamQuality}
                      size="small"
                      sx={{
                        backgroundColor: isDark ? 'rgba(99, 102, 241, 0.1)' : 'rgba(59, 130, 246, 0.1)',
                        color: isDark ? '#a5b4fc' : '#3b82f6',
                        fontWeight: 600
                      }}
                    />
                  </Tooltip>
                  <Tooltip title="Network Speed">
                    <Chip
                      icon={<SpeedIcon sx={{ fontSize: 14 }} />}
                      label={`${networkSpeed.toFixed(1)} Mbps`}
                      size="small"
                      sx={{
                        backgroundColor: isDark ? 'rgba(34, 197, 94, 0.1)' : 'rgba(22, 163, 74, 0.1)',
                        color: isDark ? '#4ade80' : '#16a34a',
                        fontWeight: 600
                      }}
                    />
                  </Tooltip>
                </Box>
              </Box>
            </Box>

            {/* Enhanced Video Area */}
            <Box sx={{ position: 'relative', aspectRatio: '16/9' }}>
              {/* Main Video Display */}
              <Box
                sx={{
                  position: 'relative',
                  width: '100%',
                  height: '100%',
                  background: isDark 
                    ? 'linear-gradient(135deg, rgba(15, 23, 42, 0.9) 0%, rgba(30, 41, 59, 0.9) 100%)'
                    : 'linear-gradient(135deg, rgba(100, 116, 139, 0.3) 0%, rgba(71, 85, 105, 0.5) 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden'
                }}
              >
                <video
                  ref={videoRef}
                  src="https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onError={() => setVideoError(true)}
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'cover',
                    display: videoError ? 'none' : 'block'
                  }}
                />
                
                <Box sx={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: isDark 
                    ? 'radial-gradient(circle at 1px 1px, rgba(99, 102, 241, 0.15) 1px, transparent 0)'
                    : 'radial-gradient(circle at 1px 1px, rgba(59, 130, 246, 0.1) 1px, transparent 0)',
                  backgroundSize: '20px 20px',
                  pointerEvents: 'none'
                }}/>

                {/* Video Error Overlay */}
                {videoError && (
                  <Box sx={{
                    position: 'absolute',
                    inset: 0,
                    background: isDark ? 'rgba(15, 23, 42, 0.9)' : 'rgba(229, 231, 235, 0.9)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 10,
                    color: isDark ? '#f87171' : '#ef4444',
                    textAlign: 'center',
                    p: 2
                  }}>
                    <ErrorOutlineIcon sx={{ fontSize: 48, mb: 2 }} />
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      Video Unavailable
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.8 }}>
                      The video stream could not be loaded. Please try refreshing.
                    </Typography>
                  </Box>
                )}

                {/* Loading Overlay */}
                {isLoading && (
                  <Box sx={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(0, 0, 0, 0.7)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 10
                  }}>
                    <RefreshIcon sx={{ 
                      fontSize: 48, 
                      color: '#ffffff',
                      animation: 'spin 1s linear infinite'
                    }} />
                  </Box>
                )}

                {/* Floating Control Overlay */}
                <Fade in={isHovered} timeout={300}>
                  <Box sx={{
                    position: 'absolute',
                    bottom: 20,
                    right: 20,
                    display: 'flex',
                    gap: 1,
                    zIndex: 5
                  }}>
                    <Tooltip title="Take Snapshot">
                      <IconButton
                        size="small"
                        sx={{
                          backgroundColor: 'rgba(0, 0, 0, 0.7)',
                          color: '#ffffff',
                          backdropFilter: 'blur(10px)',
                          '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.8)' }
                        }}
                      >
                        <SnapshotIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Download Recording">
                      <IconButton
                        size="small"
                        sx={{
                          backgroundColor: 'rgba(0, 0, 0, 0.7)',
                          color: '#ffffff',
                          backdropFilter: 'blur(10px)',
                          '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.8)' }
                        }}
                      >
                        <DownloadIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </Fade>
              </Box>
            </Box>

            {/* Enhanced Control Panel */}
            <Box sx={{ 
              p: 2.5,
              background: isDark 
                ? 'linear-gradient(135deg, rgba(30, 41, 59, 0.8) 0%, rgba(51, 65, 85, 0.8) 100%)'
                : 'linear-gradient(135deg, rgba(248, 250, 252, 0.8) 0%, rgba(241, 245, 249, 0.8) 100%)',
              backdropFilter: 'blur(10px)',
              borderTop: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)'}`
            }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                {/* Playback Controls */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Tooltip title={isPlaying ? "Pause Stream" : "Resume Stream"}>
                    <IconButton
                      onClick={handlePlayPause}
                      sx={{
                        width: 48,
                        height: 48,
                        background: isDark 
                          ? 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)'
                          : 'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)',
                        color: '#ffffff',
                        boxShadow: '0 4px 15px rgba(99, 102, 241, 0.4)',
                        '&:hover': {
                          transform: 'scale(1.05)',
                          boxShadow: '0 6px 20px rgba(99, 102, 241, 0.6)'
                        },
                        transition: 'all 0.2s ease'
                      }}
                    >
                      {isPlaying ? <PauseIcon /> : <PlayIcon />}
                    </IconButton>
                  </Tooltip>

                  {/* Volume Control */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 120 }}>
                    <Tooltip title={isMuted ? "Unmute" : "Mute"}>
                      <IconButton
                        size="small"
                        onClick={() => setIsMuted(!isMuted)}
                        sx={{
                          color: isDark ? 'rgba(255, 255, 255, 0.8)' : 'rgba(15, 23, 42, 0.8)'
                        }}
                      >
                        {isMuted ? <VolumeOffIcon /> : <VolumeIcon />}
                      </IconButton>
                    </Tooltip>
                    <Slider
                      size="small"
                      value={isMuted ? 0 : volume * 100}
                      onChange={(_, newValue) => {
                        setVolume(newValue / 100);
                        if (isMuted && newValue > 0) setIsMuted(false);
                      }}
                      sx={{
                        color: isDark ? '#6366f1' : '#3b82f6',
                        '& .MuiSlider-thumb': {
                          width: 16,
                          height: 16,
                          boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
                        }
                      }}
                    />
                  </Box>
                </Box>

                {/* Action Buttons */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Tooltip title="Refresh Stream">
                    <IconButton
                      onClick={handleRefresh}
                      disabled={isLoading}
                      sx={{
                        color: isDark ? 'rgba(255, 255, 255, 0.8)' : 'rgba(15, 23, 42, 0.8)',
                        '&:hover': { backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(15, 23, 42, 0.1)' }
                      }}
                    >
                      <RefreshIcon sx={{ animation: isLoading ? 'spin 1s linear infinite' : 'none' }} />
                    </IconButton>
                  </Tooltip>

                  <Tooltip title="Settings">
                    <IconButton
                      onClick={(e) => setSettingsAnchor(e.currentTarget)}
                      sx={{
                        color: isDark ? 'rgba(255, 255, 255, 0.8)' : 'rgba(15, 23, 42, 0.8)',
                        '&:hover': { backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(15, 23, 42, 0.1)' }
                      }}
                    >
                      <SettingsIcon />
                    </IconButton>
                  </Tooltip>

                  <Tooltip title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}>
                    <IconButton
                      onClick={handleFullscreen}
                      sx={{
                        color: isDark ? 'rgba(255, 255, 255, 0.8)' : 'rgba(15, 23, 42, 0.8)',
                        '&:hover': { backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(15, 23, 42, 0.1)' }
                      }}
                    >
                      {isFullscreen ? <FullscreenExitIcon /> : <FullscreenIcon />}
                    </IconButton>
                  </Tooltip>
                </Box>
              </Box>
            </Box>

            {/* Status Bar */}
            <Box sx={{ 
              px: 2.5,
              py: 1.5,
              background: isDark 
                ? 'rgba(15, 23, 42, 0.5)'
                : 'rgba(248, 250, 252, 0.5)',
              borderTop: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.03)'}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <Typography 
                variant="caption" 
                sx={{ 
                  color: isDark ? 'rgba(255, 255, 255, 0.6)' : 'rgba(15, 23, 42, 0.6)',
                  fontWeight: 500,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1
                }}
              >
                🟢 Connected • {streamQuality} • 30fps • Last update: {currentTime.toLocaleTimeString()}
              </Typography>
              
              <Typography 
                variant="caption" 
                sx={{ 
                  color: isDark ? 'rgba(255, 255, 255, 0.6)' : 'rgba(15, 23, 42, 0.6)',
                  fontWeight: 500
                }}
              >
                {viewers} viewers watching
              </Typography>
            </Box>

            {/* Settings Menu */}
            <Menu
              anchorEl={settingsAnchor}
              open={Boolean(settingsAnchor)}
              onClose={() => setSettingsAnchor(null)}
              PaperProps={{
                sx: {
                  backgroundColor: isDark ? 'rgba(15, 23, 42, 0.95)' : 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(20px)',
                  border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'}`,
                  borderRadius: 2
                }
              }}
            >
              <Typography sx={{ px: 2, py: 1, fontWeight: 600, opacity: 0.7 }}>
                Video Quality
              </Typography>
              {qualityOptions.map((quality) => (
                <MenuItem 
                  key={quality}
                  selected={quality === streamQuality}
                  sx={{ 
                    color: isDark ? '#ffffff' : '#0f172a',
                    '&:hover': { 
                      backgroundColor: isDark ? 'rgba(99, 102, 241, 0.1)' : 'rgba(59, 130, 246, 0.1)' 
                    }
                  }}
                >
                  {quality}
                </MenuItem>
              ))}
            </Menu>
          </Paper>
        </Grid>

        {/* Side Panel Column */}
        <Grid item xs={12} md={4}>
          <Paper sx={{
            height: '100%',
            background: isDark 
              ? 'linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.95) 100%)'
              : 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.95) 100%)',
            backdropFilter: 'blur(20px) saturate(180%)',
            border: `1px solid ${isDark ? 'rgba(99, 102, 241, 0.2)' : 'rgba(59, 130, 246, 0.2)'}`,
            borderRadius: 4,
            boxShadow: isDark 
              ? '0 25px 50px -12px rgba(0, 0, 0, 0.4)'
              : '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column'
          }}>
            {/* Side Panel Header */}
            <Box sx={{ 
              p: 2.5,
              background: isDark 
                ? 'linear-gradient(135deg, rgba(30, 41, 59, 0.8) 0%, rgba(51, 65, 85, 0.8) 100%)'
                : 'linear-gradient(135deg, rgba(248, 250, 252, 0.8) 0%, rgba(241, 245, 249, 0.8) 100%)',
              backdropFilter: 'blur(10px)',
              borderBottom: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)'}`
            }}>
              <Typography variant="h6" sx={{ 
                color: isDark ? '#f1f5f9' : '#0f172a',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: 1
              }}>
                <EventIcon />
                Camera Activity              </Typography>
            </Box>

            {/* Side Panel Tabs */}
            <Box sx={{ 
              display: 'flex',
              borderBottom: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)'}`
            }}>
              <Button
                onClick={() => setActiveTab('events')}
                sx={{
                  flex: 1,
                  py: 1.5,
                  color: activeTab === 'events' 
                    ? (isDark ? '#6366f1' : '#3b82f6') 
                    : (isDark ? 'rgba(255, 255, 255, 0.6)' : 'rgba(15, 23, 42, 0.6)'),
                  fontWeight: activeTab === 'events' ? 700 : 500,
                  borderBottom: activeTab === 'events' 
                    ? `2px solid ${isDark ? '#6366f1' : '#3b82f6'}` 
                    : 'none',
                  '&:hover': {
                    backgroundColor: isDark ? 'rgba(99, 102, 241, 0.1)' : 'rgba(59, 130, 246, 0.1)'
                  }
                }}
              >
                Events
              </Button>
              <Button
                onClick={() => setActiveTab('alerts')}
                sx={{
                  flex: 1,
                  py: 1.5,
                  color: activeTab === 'alerts' 
                    ? (isDark ? '#6366f1' : '#3b82f6') 
                    : (isDark ? 'rgba(255, 255, 255, 0.6)' : 'rgba(15, 23, 42, 0.6)'),
                  fontWeight: activeTab === 'alerts' ? 700 : 500,
                  borderBottom: activeTab === 'alerts' 
                    ? `2px solid ${isDark ? '#6366f1' : '#3b82f6'}` 
                    : 'none',
                  '&:hover': {
                    backgroundColor: isDark ? 'rgba(99, 102, 241, 0.1)' : 'rgba(59, 130, 246, 0.1)'
                  }
                }}
              >
                Alerts
              </Button>
              <Button
                onClick={() => setActiveTab('recordings')}
                sx={{
                  flex: 1,
                  py: 1.5,
                  color: activeTab === 'recordings' 
                    ? (isDark ? '#6366f1' : '#3b82f6') 
                    : (isDark ? 'rgba(255, 255, 255, 0.6)' : 'rgba(15, 23, 42, 0.6)'),
                  fontWeight: activeTab === 'recordings' ? 700 : 500,
                  borderBottom: activeTab === 'recordings' 
                    ? `2px solid ${isDark ? '#6366f1' : '#3b82f6'}` 
                    : 'none',
                  '&:hover': {
                    backgroundColor: isDark ? 'rgba(99, 102, 241, 0.1)' : 'rgba(59, 130, 246, 0.1)'
                  }
                }}
              >
                Recordings
              </Button>
            </Box>

            {/* Side Panel Content */}
            <Box sx={{ 
              flex: 1,
              overflow: 'auto',
              p: 0
            }}>
              {activeTab === 'events' && (
                <List dense sx={{ p: 0 }}>
                  {events.map((event) => (
                    <ListItem
                      key={event.id}
                      sx={{
                        px: 2.5,
                        py: 1.5,
                        borderBottom: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)'}`,
                        '&:hover': {
                          backgroundColor: isDark ? 'rgba(99, 102, 241, 0.1)' : 'rgba(59, 130, 246, 0.1)'
                        }
                      }}
                    >
                      <ListItemIcon sx={{ minWidth: 36 }}>
                        {getEventIcon(event.type)}
                      </ListItemIcon>
                      <ListItemText
                        primary={
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {event.type.charAt(0).toUpperCase() + event.type.slice(1)} detected
                          </Typography>
                        }
                        secondary={
                          <Typography variant="caption" sx={{ 
                            color: isDark ? 'rgba(255, 255, 255, 0.6)' : 'rgba(15, 23, 42, 0.6)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1
                          }}>
                            {event.time} • {event.camera} • Duration: {event.duration}
                          </Typography>
                        }
                      />
                      <IconButton size="small" sx={{ 
                        color: isDark ? 'rgba(255, 255, 255, 0.6)' : 'rgba(15, 23, 42, 0.6)',
                        '&:hover': { color: isDark ? '#6366f1' : '#3b82f6' }
                      }}>
                        <VisibilityIcon fontSize="small" />
                      </IconButton>
                    </ListItem>
                  ))}
                </List>
              )}

              {activeTab === 'alerts' && (
                <List dense sx={{ p: 0 }}>
                  {alerts.map((alert) => (
                    <ListItem
                      key={alert.id}
                      sx={{
                        px: 2.5,
                        py: 1.5,
                        borderBottom: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)'}`,
                        '&:hover': {
                          backgroundColor: isDark ? 'rgba(99, 102, 241, 0.1)' : 'rgba(59, 130, 246, 0.1)'
                        }
                      }}
                    >
                      <ListItemIcon sx={{ minWidth: 36 }}>
                        <AlertIcon color={getPriorityColor(alert.priority)} fontSize="small" />
                      </ListItemIcon>
                      <ListItemText
                        primary={
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {alert.type}
                          </Typography>
                        }
                        secondary={
                          <Typography variant="caption" sx={{ 
                            color: isDark ? 'rgba(255, 255, 255, 0.6)' : 'rgba(15, 23, 42, 0.6)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1
                          }}>
                            {alert.time} • {alert.camera}
                          </Typography>
                        }
                      />
                      <Chip
                        label={alert.priority}
                        size="small"
                        sx={{
                          height: 20,
                          fontSize: '0.6rem',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          backgroundColor: isDark 
                            ? `${getPriorityColor(alert.priority)}30`
                            : `${getPriorityColor(alert.priority)}10`,
                          color: getPriorityColor(alert.priority)
                        }}
                      />
                    </ListItem>
                  ))}
                </List>
              )}

              {activeTab === 'recordings' && (
                <List dense sx={{ p: 0 }}>
                  {recordings.map((recording) => (
                    <ListItem
                      key={recording.id}
                      sx={{
                        px: 2.5,
                        py: 1.5,
                        borderBottom: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)'}`,
                        '&:hover': {
                          backgroundColor: isDark ? 'rgba(99, 102, 241, 0.1)' : 'rgba(59, 130, 246, 0.1)'
                        }
                      }}
                    >
                      <ListItemIcon sx={{ minWidth: 36 }}>
                        <HistoryIcon color="inherit" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText
                        primary={
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {recording.date} - {recording.time}
                          </Typography>
                        }
                        secondary={
                          <Typography variant="caption" sx={{ 
                            color: isDark ? 'rgba(255, 255, 255, 0.6)' : 'rgba(15, 23, 42, 0.6)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1
                          }}>
                            {recording.camera} • {recording.size}
                          </Typography>
                        }
                      />
                      <Box sx={{ display: 'flex', gap: 0.5 }}>
                        <IconButton size="small" sx={{ 
                          color: isDark ? 'rgba(255, 255, 255, 0.6)' : 'rgba(15, 23, 42, 0.6)',
                          '&:hover': { color: isDark ? '#6366f1' : '#3b82f6' }
                        }}>
                          <PlayIcon fontSize="small" />
                        </IconButton>
                        <IconButton size="small" sx={{ 
                          color: isDark ? 'rgba(255, 255, 255, 0.6)' : 'rgba(15, 23, 42, 0.6)',
                          '&:hover': { color: isDark ? '#6366f1' : '#3b82f6' }
                        }}>
                          <DownloadIcon fontSize="small" />
                        </IconButton>
                      </Box>
                    </ListItem>
                  ))}
                </List>
              )}
            </Box>

            {/* Side Panel Footer */}
            <Box sx={{ 
              p: 2,
              background: isDark 
                ? 'rgba(15, 23, 42, 0.5)'
                : 'rgba(248, 250, 252, 0.5)',
              borderTop: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)'}`,
              display: 'flex',
              justifyContent: 'space-between'
            }}>
              <Button
                startIcon={<FavoriteIcon />}
                size="small"
                sx={{
                  color: isDark ? 'rgba(255, 255, 255, 0.8)' : 'rgba(15, 23, 42, 0.8)',
                  '&:hover': {
                    backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(15, 23, 42, 0.1)'
                  }
                }}
              >
                Save View
              </Button>
              <Button
                startIcon={<ShareIcon />}
                size="small"
                sx={{
                  color: isDark ? 'rgba(255, 255, 255, 0.8)' : 'rgba(15, 23, 42, 0.8)',
                  '&:hover': {
                    backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(15, 23, 42, 0.1)'
                  }
                }}
              >
                Share
              </Button>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Fade>
  );
};

export default VideoPlayer;

// Add these global styles for animations
const globalStyles = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  @keyframes pulse {
    0% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.05); opacity: 0.8; }
    100% { transform: scale(1); opacity: 1; }
  }
  @keyframes blink {
    0% { opacity: 1; }
    50% { opacity: 0.3; }
    100% { opacity: 1; }
  }
`;

// Inject global styles
const styleElement = document.createElement('style');
styleElement.innerHTML = globalStyles;
document.head.appendChild(styleElement);