'use client'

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

export default function Home() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: 'background.default',
        color: 'text.primary',
        pb: 8,
      }}
    >
      {/* Centered Navbar */}
      <Box
        sx={{
          borderBottom: '1px solid',
          borderColor: 'divider',
          backdropFilter: 'blur(12px)',
          backgroundColor: 'rgba(18, 18, 18, 0.7)',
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

      {/* Main Links Content */}
      <Container
        maxWidth="md"
        sx={{
          mt: 8,
        }}
      >
        <Grid
          container
          spacing={4}
        >
          {/* Card 1: Internal Links */}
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

          {/* Card 2: External Links */}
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
