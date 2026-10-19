'use client'

import { useState, useEffect, useRef } from 'react'
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  IconButton,
  Tooltip,
  Avatar,
  Skeleton,
} from '@mui/material'
import CloudIcon from '@mui/icons-material/Cloud'
import LaunchIcon from '@mui/icons-material/Launch'
import HomeIcon from '@mui/icons-material/Home'
import CheckIcon from '@mui/icons-material/Check'
import SavingsIcon from '@mui/icons-material/Savings'
import FlightIcon from '@mui/icons-material/Flight'
import MusicNoteIcon from '@mui/icons-material/MusicNote'
import ConstructionIcon from '@mui/icons-material/Construction'
import GitHubIcon from '@mui/icons-material/GitHub'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import LocalCafeIcon from '@mui/icons-material/LocalCafe'
import LibraryMusicIcon from '@mui/icons-material/LibraryMusic'
import AmbientBackground from './AmbientBackground'

export default function Home() {
  const [avatarLoaded, setAvatarLoaded] = useState(false)
  const avatarRef = useRef(null)

  useEffect(() => {
    const img = avatarRef.current?.querySelector('img')
    if (img?.complete && img.naturalWidth > 0) {
      setAvatarLoaded(true)
    }
  }, [])

  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: 'transparent',
        color: 'text.primary',
        pb: 8,
        position: 'relative',
      }}
    >
      <AmbientBackground />
      {/* Centered Navbar */}
      <Box
        sx={{
          borderBottom: '1px solid',
          borderColor: 'rgba(160, 110, 255, 0.12)',
          backdropFilter: 'blur(12px)',
          backgroundColor: 'rgba(12, 6, 22, 0.78)',
          position: 'sticky',
          top: 0,
          zIndex: 1100,
          py: 2,
        }}
      >
        <Container
          maxWidth="lg"
        >
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 1,
            }}
          >
            <CloudIcon
              sx={{
                fontSize: '1.8rem',
                color: 'primary.main',
              }}
            />
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                letterSpacing: '0.05em',
              }}
            >
              vanbueren.cloud
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* Main Content */}
      <Container
        maxWidth="md"
        sx={{
          mt: { xs: 4, sm: 6 },
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Bio Section */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: {
              xs: 'column',
              sm: 'row',
            },
            alignItems: 'center',
            justifyContent: 'center',
            gap: {
              xs: 2.5,
              sm: 4,
              md: 5,
            },
            mb: {
              xs: 4,
              sm: 6,
            },
          }}
        >
          {/* Circular Profile Picture */}
          <Box
            component="a"
            href="https://github.com/danvanbueren"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Dan Van Bueren on GitHub"
            sx={{
              position: 'relative',
              display: 'block',
              flexShrink: 0,
              borderRadius: '50%',
              width: {
                xs: 140,
                sm: 160,
                md: 180,
              },
              height: {
                xs: 140,
                sm: 160,
                md: 180,
              },
              textDecoration: 'none',
              transition: 'transform 0.2s ease-in-out',
              '&:hover': {
                transform: 'scale(1.04)',
              },
            }}
          >
            {!avatarLoaded && (
              <Skeleton
                variant="circular"
                animation="wave"
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  bgcolor: 'rgba(255, 255, 255, 0.08)',
                  border: '3px solid',
                  borderColor: 'divider',
                  boxSizing: 'border-box',
                }}
              />
            )}
            <Avatar
              ref={avatarRef}
              src="/profile.png"
              alt="Dan Van Bueren"
              slotProps={{
                img: {
                  loading: 'eager',
                  fetchPriority: 'high',
                  onLoad: () => setAvatarLoaded(true),
                  onError: () => setAvatarLoaded(true),
                },
              }}
              sx={{
                width: '100%',
                height: '100%',
                border: '3px solid',
                borderColor: 'divider',
                opacity: avatarLoaded ? 1 : 0,
                transition: 'opacity 0.25s ease-in-out',
              }}
            />
          </Box>

          {/* Bio Text Content */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: {
                xs: 'center',
                sm: 'flex-start',
              },
              textAlign: {
                xs: 'center',
                sm: 'left',
              },
              maxWidth: {
                xs: 500,
                sm: 520,
                md: 560,
              },
            }}
          >
            <Typography
              variant="h4"
              component="h1"
              sx={{
                fontWeight: 700,
                fontSize: {
                  xs: '1.6rem',
                  sm: '1.9rem',
                  md: '2.2rem',
                },
                lineHeight: 1.2,
                mb: 1,
                color: 'text.primary',
              }}
            >
              Dan Van Bueren
            </Typography>
            <Typography
              variant="body1"
              sx={{
                fontSize: {
                  xs: '0.95rem',
                  sm: '1rem',
                  md: '1.05rem',
                },
                lineHeight: 1.6,
                color: 'text.secondary',
              }}
            >
              Software engineer and musician building open-source web applications, creative tools, and music projects.
            </Typography>
          </Box>
        </Box>


        <Grid
          container
          spacing={4}
        >
          {/* Internal Links */}
          <Grid
            size={{
              xs: 12,
              sm: 6,
            }}
            sx={{
              minWidth: 0,
            }}
          >
            <Card
              sx={{
                height: '100%',
                minWidth: 0,
              }}
            >
              <CardContent
                sx={{
                  minWidth: 0,
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                    mb: 4,
                  }}
                >
                  Internal Links
                </Typography>
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 3,
                    minWidth: 0,
                  }}
                >
                  {/* Dashboard */}
                  <Box>
                    <Typography
                      variant="caption"
                      sx={{
                        color: 'text.secondary',
                        fontWeight: 600,
                        display: 'block',
                        mb: 1,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                      }}
                    >
                      Dashboard
                    </Typography>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'stretch',
                        gap: 1,
                        minWidth: 0,
                      }}
                    >
                      <Button
                        variant="contained"
                        href="/"
                        startIcon={
                          <HomeIcon />
                        }
                        endIcon={
                          <CheckIcon />
                        }
                        sx={{
                          flexGrow: 1,
                          minWidth: 0,
                          justifyContent: 'flex-start',
                          textTransform: 'none',
                          py: 1.5,
                          px: 2,
                          color: 'primary.contrastText',
                          fontWeight: 600,
                          backgroundColor: 'primary.main',
                          '&:hover': {
                            backgroundColor: 'primary.dark',
                          },
                          '& .MuiButton-startIcon': {
                            color: 'inherit',
                            mr: 1.5,
                            flexShrink: 0,
                          },
                          '& .MuiButton-endIcon': {
                            color: 'inherit',
                            marginLeft: 'auto',
                            flexShrink: 0,
                          },
                        }}
                      >
                        <Box
                          component="span"
                          sx={{
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            minWidth: 0,
                            mr: 1,
                          }}
                        >
                          vanbueren.cloud
                        </Box>
                      </Button>
                      <Tooltip
                        title="View source on GitHub"
                      >
                        <IconButton
                          href="https://github.com/danvanbueren/vanbueren-cloud"
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="View source code for vanbueren.cloud on GitHub"
                          sx={{
                            border: '1px solid',
                            borderColor: 'divider',
                            borderRadius: 1,
                            color: 'text.secondary',
                            aspectRatio: '1 / 1',
                            flexShrink: 0,
                            '&:hover': {
                              borderColor: 'primary.main',
                              color: 'primary.main',
                              backgroundColor: 'rgba(144, 202, 249, 0.08)',
                            },
                          }}
                        >
                          <GitHubIcon />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </Box>

                  {/* Airspace Sim */}
                  <Box>
                    <Typography
                      variant="caption"
                      sx={{
                        color: 'text.secondary',
                        fontWeight: 600,
                        display: 'block',
                        mb: 1,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                      }}
                    >
                      airspace-sim
                    </Typography>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'stretch',
                        gap: 1,
                        minWidth: 0,
                      }}
                    >
                      <Button
                        variant="outlined"
                        href="https://airspace-sim.vanbueren.cloud/"
                        target="_blank"
                        rel="noopener noreferrer"
                        startIcon={
                          <FlightIcon />
                        }
                        endIcon={
                          <LaunchIcon />
                        }
                        sx={{
                          flexGrow: 1,
                          minWidth: 0,
                          justifyContent: 'flex-start',
                          textTransform: 'none',
                          py: 1.5,
                          px: 2,
                          borderColor: 'divider',
                          color: 'text.primary',
                          fontWeight: 500,
                          '&:hover': {
                            borderColor: 'primary.main',
                            backgroundColor: 'rgba(144, 202, 249, 0.08)',
                          },
                          '& .MuiButton-startIcon': {
                            color: 'primary.main',
                            mr: 1.5,
                            flexShrink: 0,
                          },
                          '& .MuiButton-endIcon': {
                            color: 'text.secondary',
                            marginLeft: 'auto',
                            flexShrink: 0,
                          },
                        }}
                      >
                        <Box
                          component="span"
                          sx={{
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            minWidth: 0,
                            mr: 1,
                          }}
                        >
                          airspace-sim.vanbueren.cloud
                        </Box>
                      </Button>
                      <Tooltip
                        title="View source on GitHub"
                      >
                        <IconButton
                          href="https://github.com/danvanbueren/airspace-sim"
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="View source code for airspace-sim on GitHub"
                          sx={{
                            border: '1px solid',
                            borderColor: 'divider',
                            borderRadius: 1,
                            color: 'text.secondary',
                            aspectRatio: '1 / 1',
                            flexShrink: 0,
                            '&:hover': {
                              borderColor: 'primary.main',
                              color: 'primary.main',
                              backgroundColor: 'rgba(144, 202, 249, 0.08)',
                            },
                          }}
                        >
                          <GitHubIcon />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </Box>

                  {/* Tracklink */}
                  <Box>
                    <Typography
                      variant="caption"
                      sx={{
                        color: 'text.secondary',
                        fontWeight: 600,
                        display: 'block',
                        mb: 1,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                      }}
                    >
                      Tracklink
                    </Typography>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'stretch',
                        gap: 1,
                        minWidth: 0,
                      }}
                    >
                      <Button
                        variant="outlined"
                        href="https://tracklink.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        startIcon={
                          <MusicNoteIcon />
                        }
                        endIcon={
                          <LaunchIcon />
                        }
                        sx={{
                          flexGrow: 1,
                          minWidth: 0,
                          justifyContent: 'flex-start',
                          textTransform: 'none',
                          py: 1.5,
                          px: 2,
                          borderColor: 'divider',
                          color: 'text.primary',
                          fontWeight: 500,
                          '&:hover': {
                            borderColor: 'primary.main',
                            backgroundColor: 'rgba(144, 202, 249, 0.08)',
                          },
                          '& .MuiButton-startIcon': {
                            color: 'primary.main',
                            mr: 1.5,
                            flexShrink: 0,
                          },
                          '& .MuiButton-endIcon': {
                            color: 'text.secondary',
                            marginLeft: 'auto',
                            flexShrink: 0,
                          },
                        }}
                      >
                        <Box
                          component="span"
                          sx={{
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            minWidth: 0,
                            mr: 1,
                          }}
                        >
                          tracklink.app
                        </Box>
                      </Button>
                      <Tooltip
                        title="View source on GitHub"
                      >
                        <IconButton
                          href="https://github.com/danvanbueren/tracklink"
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="View source code for Tracklink on GitHub"
                          sx={{
                            border: '1px solid',
                            borderColor: 'divider',
                            borderRadius: 1,
                            color: 'text.secondary',
                            aspectRatio: '1 / 1',
                            flexShrink: 0,
                            '&:hover': {
                              borderColor: 'primary.main',
                              color: 'primary.main',
                              backgroundColor: 'rgba(144, 202, 249, 0.08)',
                            },
                          }}
                        >
                          <GitHubIcon />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </Box>

                  {/* Gasket Case */}
                  <Box>
                    <Typography
                      variant="caption"
                      sx={{
                        color: 'text.secondary',
                        fontWeight: 600,
                        display: 'block',
                        mb: 1,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                      }}
                    >
                      Gasket Case
                    </Typography>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'stretch',
                        gap: 1,
                        minWidth: 0,
                      }}
                    >
                      <Button
                        variant="outlined"
                        href="https://gasketcase.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        startIcon={
                          <ConstructionIcon />
                        }
                        endIcon={
                          <LaunchIcon />
                        }
                        sx={{
                          flexGrow: 1,
                          minWidth: 0,
                          justifyContent: 'flex-start',
                          textTransform: 'none',
                          py: 1.5,
                          px: 2,
                          borderColor: 'divider',
                          color: 'text.primary',
                          fontWeight: 500,
                          '&:hover': {
                            borderColor: 'primary.main',
                            backgroundColor: 'rgba(144, 202, 249, 0.08)',
                          },
                          '& .MuiButton-startIcon': {
                            color: 'primary.main',
                            mr: 1.5,
                            flexShrink: 0,
                          },
                          '& .MuiButton-endIcon': {
                            color: 'text.secondary',
                            marginLeft: 'auto',
                            flexShrink: 0,
                          },
                        }}
                      >
                        <Box
                          component="span"
                          sx={{
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            minWidth: 0,
                            mr: 1,
                          }}
                        >
                          gasketcase.app
                        </Box>
                      </Button>
                      <Tooltip
                        title="View source on GitHub"
                      >
                        <IconButton
                          href="https://github.com/danvanbueren/gasket-case"
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="View source code for Gasket Case on GitHub"
                          sx={{
                            border: '1px solid',
                            borderColor: 'divider',
                            borderRadius: 1,
                            color: 'text.secondary',
                            aspectRatio: '1 / 1',
                            flexShrink: 0,
                            '&:hover': {
                              borderColor: 'primary.main',
                              color: 'primary.main',
                              backgroundColor: 'rgba(144, 202, 249, 0.08)',
                            },
                          }}
                        >
                          <GitHubIcon />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </Box>

                  {/* Retirement Calculator */}
                  <Box>
                    <Typography
                      variant="caption"
                      sx={{
                        color: 'text.secondary',
                        fontWeight: 600,
                        display: 'block',
                        mb: 1,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                      }}
                    >
                      Retirement Calculator
                    </Typography>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'stretch',
                        gap: 1,
                        minWidth: 0,
                      }}
                    >
                      <Button
                        variant="outlined"
                        href="https://retirement.vanbueren.cloud/"
                        target="_blank"
                        rel="noopener noreferrer"
                        startIcon={
                          <SavingsIcon />
                        }
                        endIcon={
                          <LaunchIcon />
                        }
                        sx={{
                          flexGrow: 1,
                          minWidth: 0,
                          justifyContent: 'flex-start',
                          textTransform: 'none',
                          py: 1.5,
                          px: 2,
                          borderColor: 'divider',
                          color: 'text.primary',
                          fontWeight: 500,
                          '&:hover': {
                            borderColor: 'primary.main',
                            backgroundColor: 'rgba(144, 202, 249, 0.08)',
                          },
                          '& .MuiButton-startIcon': {
                            color: 'primary.main',
                            mr: 1.5,
                            flexShrink: 0,
                          },
                          '& .MuiButton-endIcon': {
                            color: 'text.secondary',
                            marginLeft: 'auto',
                            flexShrink: 0,
                          },
                        }}
                      >
                        <Box
                          component="span"
                          sx={{
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            minWidth: 0,
                            mr: 1,
                          }}
                        >
                          retirement.vanbueren.cloud
                        </Box>
                      </Button>
                      <Tooltip
                        title="View source on GitHub"
                      >
                        <IconButton
                          href="https://github.com/danvanbueren/retirement-calculator"
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="View source code for Retirement Calculator on GitHub"
                          sx={{
                            border: '1px solid',
                            borderColor: 'divider',
                            borderRadius: 1,
                            color: 'text.secondary',
                            aspectRatio: '1 / 1',
                            flexShrink: 0,
                            '&:hover': {
                              borderColor: 'primary.main',
                              color: 'primary.main',
                              backgroundColor: 'rgba(144, 202, 249, 0.08)',
                            },
                          }}
                        >
                          <GitHubIcon />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* External Links */}
          <Grid
            size={{
              xs: 12,
              sm: 6,
            }}
            sx={{
              minWidth: 0,
            }}
          >
            <Card
              sx={{
                height: '100%',
                minWidth: 0,
              }}
            >
              <CardContent
                sx={{
                  minWidth: 0,
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                    mb: 4,
                  }}
                >
                  External Links
                </Typography>
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 3,
                    minWidth: 0,
                  }}
                >
                  {/* Music Discography */}
                  <Box>
                    <Typography
                      variant="caption"
                      sx={{
                        color: 'text.secondary',
                        fontWeight: 600,
                        display: 'block',
                        mb: 1,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                      }}
                    >
                      Music Discography
                    </Typography>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'stretch',
                        gap: 1,
                        minWidth: 0,
                      }}
                    >
                      <Button
                        variant="outlined"
                        href="https://polybitmusic.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        startIcon={
                          <LibraryMusicIcon />
                        }
                        endIcon={
                          <LaunchIcon />
                        }
                        sx={{
                          flexGrow: 1,
                          minWidth: 0,
                          justifyContent: 'flex-start',
                          textTransform: 'none',
                          py: 1.5,
                          px: 2,
                          borderColor: 'divider',
                          color: 'text.primary',
                          fontWeight: 500,
                          '&:hover': {
                            borderColor: 'primary.main',
                            backgroundColor: 'rgba(144, 202, 249, 0.08)',
                          },
                          '& .MuiButton-startIcon': {
                            color: 'primary.main',
                            mr: 1.5,
                            flexShrink: 0,
                          },
                          '& .MuiButton-endIcon': {
                            color: 'text.secondary',
                            marginLeft: 'auto',
                            flexShrink: 0,
                          },
                        }}
                      >
                        <Box
                          component="span"
                          sx={{
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            minWidth: 0,
                            mr: 1,
                          }}
                        >
                          polybitmusic.com
                        </Box>
                      </Button>
                      <Tooltip
                        title="View source on GitHub"
                      >
                        <IconButton
                          href="https://github.com/danvanbueren/artist-discography"
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="View source code for Music Discography on GitHub"
                          sx={{
                            border: '1px solid',
                            borderColor: 'divider',
                            borderRadius: 1,
                            color: 'text.secondary',
                            aspectRatio: '1 / 1',
                            flexShrink: 0,
                            '&:hover': {
                              borderColor: 'primary.main',
                              color: 'primary.main',
                              backgroundColor: 'rgba(144, 202, 249, 0.08)',
                            },
                          }}
                        >
                          <GitHubIcon />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </Box>

                  {/* Professional Network */}
                  <Box>
                    <Typography
                      variant="caption"
                      sx={{
                        color: 'text.secondary',
                        fontWeight: 600,
                        display: 'block',
                        mb: 1,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                      }}
                    >
                      Professional Network
                    </Typography>
                    <Button
                      variant="outlined"
                      href="https://www.linkedin.com/in/danvanbueren/"
                      target="_blank"
                      rel="noopener noreferrer"
                      startIcon={
                        <LinkedInIcon />
                      }
                      endIcon={
                        <LaunchIcon />
                      }
                      sx={{
                        justifyContent: 'flex-start',
                        textTransform: 'none',
                        width: '100%',
                        minWidth: 0,
                        py: 1.5,
                        px: 2,
                        borderColor: 'divider',
                        color: 'text.primary',
                        fontWeight: 500,
                        '&:hover': {
                          borderColor: 'primary.main',
                          backgroundColor: 'rgba(144, 202, 249, 0.08)',
                        },
                        '& .MuiButton-startIcon': {
                          color: 'primary.main',
                          mr: 1.5,
                          flexShrink: 0,
                        },
                        '& .MuiButton-endIcon': {
                          color: 'text.secondary',
                          marginLeft: 'auto',
                          flexShrink: 0,
                        },
                      }}
                    >
                      <Box
                        component="span"
                        sx={{
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                          minWidth: 0,
                          mr: 1,
                        }}
                      >
                        /in/danvanbueren
                      </Box>
                    </Button>
                  </Box>

                  {/* Support Me */}
                  <Box>
                    <Typography
                      variant="caption"
                      sx={{
                        color: 'text.secondary',
                        fontWeight: 600,
                        display: 'block',
                        mb: 1,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                      }}
                    >
                      Support Me
                    </Typography>
                    <Button
                      variant="outlined"
                      href="https://ko-fi.com/danvanbueren"
                      target="_blank"
                      rel="noopener noreferrer"
                      startIcon={
                        <LocalCafeIcon />
                      }
                      endIcon={
                        <LaunchIcon />
                      }
                      sx={{
                        justifyContent: 'flex-start',
                        textTransform: 'none',
                        width: '100%',
                        minWidth: 0,
                        py: 1.5,
                        px: 2,
                        borderColor: 'divider',
                        color: 'text.primary',
                        fontWeight: 500,
                        '&:hover': {
                          borderColor: 'primary.main',
                          backgroundColor: 'rgba(144, 202, 249, 0.08)',
                        },
                        '& .MuiButton-startIcon': {
                          color: 'primary.main',
                          mr: 1.5,
                          flexShrink: 0,
                        },
                        '& .MuiButton-endIcon': {
                          color: 'text.secondary',
                          marginLeft: 'auto',
                          flexShrink: 0,
                        },
                      }}
                    >
                      <Box
                        component="span"
                        sx={{
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                          minWidth: 0,
                          mr: 1,
                        }}
                      >
                        /danvanbueren
                      </Box>
                    </Button>
                  </Box>

                  {/* Planning & Development */}
                  <Box>
                    <Typography
                      variant="caption"
                      sx={{
                        color: 'text.secondary',
                        fontWeight: 600,
                        display: 'block',
                        mb: 1,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                      }}
                    >
                      Planning & Development
                    </Typography>
                    <Button
                      variant="outlined"
                      href="https://github.com/danvanbueren"
                      target="_blank"
                      rel="noopener noreferrer"
                      startIcon={
                        <GitHubIcon />
                      }
                      endIcon={
                        <LaunchIcon />
                      }
                      sx={{
                        justifyContent: 'flex-start',
                        textTransform: 'none',
                        width: '100%',
                        minWidth: 0,
                        py: 1.5,
                        px: 2,
                        borderColor: 'divider',
                        color: 'text.primary',
                        fontWeight: 500,
                        '&:hover': {
                          borderColor: 'primary.main',
                          backgroundColor: 'rgba(144, 202, 249, 0.08)',
                        },
                        '& .MuiButton-startIcon': {
                          color: 'primary.main',
                          mr: 1.5,
                          flexShrink: 0,
                        },
                        '& .MuiButton-endIcon': {
                          color: 'text.secondary',
                          marginLeft: 'auto',
                          flexShrink: 0,
                        },
                      }}
                    >
                      <Box
                        component="span"
                        sx={{
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                          minWidth: 0,
                          mr: 1,
                        }}
                      >
                        /danvanbueren
                      </Box>
                    </Button>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}
