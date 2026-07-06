import {keyframes} from '@emotion/react';
import styled from '@emotion/styled';
import {Box, Button, Card, CardContent, Grid, Typography} from '@mui/material';
import React, {useEffect, useState} from 'react';

const popInCard = keyframes`
  0% { opacity: 0; transform: scale(0.92) translateY(25px); }
  100% { opacity: 1; transform: scale(1) translateY(0); }
`;

const screamKeyframes = keyframes`
  0% { opacity: 0; transform: scale(0.1); }
  20% { opacity: 1; transform: scale(2); }
  100% { opacity: 1; transform: scale(200); }
`;

const ShakeCard = styled(Card)<{shake?: boolean}>`
  animation: ${props =>
    props.shake
      ? 'shakeCard 0.7s cubic-bezier(.36,.07,.19,.97) both'
      : `${popInCard} 0.8s cubic-bezier(0.19, 1, 0.22, 1) forwards`};
  transition: all 0.3s ease;

  @keyframes shakeCard {
    10%,
    90% {
      transform: translate3d(-3px, 0, 0);
    }
    20%,
    80% {
      transform: translate3d(5px, 0, 0);
    }
    30%,
    50%,
    70% {
      transform: translate3d(-8px, 0, 0);
    }
    40%,
    60% {
      transform: translate3d(8px, 0, 0);
    }
  }
`;

const spinLoader = keyframes`
  0% { transform: rotate(0deg) scale(1); }
  50% { transform: rotate(180deg) scale(1.1); }
  100% { transform: rotate(360deg) scale(1); }
`;

const LoaderWrapper = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 10;

  .kiwi-svg {
    animation: ${spinLoader} 3s linear infinite;
  }
`;

const introTextFadeInOut = keyframes`
  0% { opacity: 0; transform: translateY(25px); filter: blur(6px); }
  12% { opacity: 1; transform: translateY(0); filter: blur(0); }
  88% { opacity: 1; transform: translateY(0); filter: blur(0); }
  100% { opacity: 0; transform: translateY(-25px); filter: blur(6px); }
`;

const BigIntroName = styled(Typography)`
  font-size: 5rem;
  font-weight: 800;
  letter-spacing: -1px;
  text-align: center;
  margin: 0 auto;
  z-index: 10;
  animation: ${introTextFadeInOut} 5s cubic-bezier(0.25, 1, 0.5, 1) forwards;

  @media (max-width: 600px) {
    font-size: 3.5rem;
  }
`;

const MediumIntroText = styled(Typography)`
  font-size: 2.2rem;
  font-weight: 500;
  color: #f1f8e9;
  line-height: 1.4;
  text-align: center;
  max-width: 85%;
  margin: 0 auto;
  z-index: 10;
  animation: ${introTextFadeInOut} 5s cubic-bezier(0.25, 1, 0.5, 1) forwards;

  @media (max-width: 600px) {
    font-size: 1.6rem;
  }
`;

const SweetIntroText = styled(Typography)`
  font-size: 2.6rem;
  font-weight: 600;
  color: #ffb7b2;
  text-align: center;
  margin: 0 auto;
  z-index: 10;
  animation: ${introTextFadeInOut} 5s cubic-bezier(0.25, 1, 0.5, 1) forwards;

  @media (max-width: 600px) {
    font-size: 1.9rem;
  }
`;

const KiwiSliceLoader: React.FC = () => (
  <svg
    className="kiwi-svg"
    width="90"
    height="90"
    viewBox="0 0 100 100"
    style={{
      filter: 'drop-shadow(0 0 12px rgba(162, 217, 143, 0.6))',
      marginBottom: '24px',
    }}
  >
    <circle cx="50" cy="50" r="48" fill="#8d6e63" />
    <circle cx="50" cy="50" r="44" fill="#a2d98f" />
    <circle cx="50" cy="50" r="15" fill="#f1f8e9" />
    {Array.from({length: 16}).map((_, i) => {
      const angle = (i * 360) / 16;
      const rad = (angle * Math.PI) / 180;
      const x1 = 50 + 15 * Math.cos(rad);
      const y1 = 50 + 15 * Math.sin(rad);
      const x2 = 50 + 26 * Math.cos(rad);
      const y2 = 50 + 26 * Math.sin(rad);
      return (
        <line
          key={i}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke="#f1f8e9"
          strokeWidth="1.5"
          opacity="0.65"
        />
      );
    })}
    {Array.from({length: 16}).map((_, i) => {
      const angle = (i * 360) / 16 + 11.25;
      const rad = (angle * Math.PI) / 180;
      const cx = 50 + 21 * Math.cos(rad);
      const cy = 50 + 21 * Math.sin(rad);
      return <circle key={i} cx={cx} cy={cy} r="2.2" fill="#2d2d2d" />;
    })}
  </svg>
);

export const KiwiPage: React.FC = () => {
  const [phase, setPhase] = useState<
    'loading' | 'intro1' | 'intro2' | 'intro3' | 'main'
  >('loading');
  const [loaderStatus, setLoaderStatus] = useState('Waking up...');
  const [scream, setScream] = useState(false);
  const [cry, setCry] = useState(false);
  const [surprise, setSurprise] = useState(0);

  useEffect(() => {
    const statusTimers = [
      setTimeout(() => setLoaderStatus('Assembling noodles...'), 2000),
      setTimeout(() => setLoaderStatus('Pouring malibu cocktail...'), 4000),
      setTimeout(() => setLoaderStatus('Controlling hiccups...'), 6000),
      setTimeout(() => setLoaderStatus('All ready! 👎'), 8000),
    ];

    const phaseTimers = [
      setTimeout(() => setPhase('intro1'), 10000),
      setTimeout(() => setPhase('intro2'), 12000),
      setTimeout(() => setPhase('intro3'), 15000),
      setTimeout(() => setPhase('main'), 18000),
    ];

    return () => {
      statusTimers.forEach(clearTimeout);
      phaseTimers.forEach(clearTimeout);
    };
  }, []);

  const handleScream = () => {
    setScream(true);
    setTimeout(() => setScream(false), 1500);
  };

  const handleCry = () => {
    setCry(true);
    setTimeout(() => setCry(false), 3000);
  };

  const handleSurprise = () => {
    setSurprise(Math.floor(Math.random() * 3) + 1);
    setTimeout(() => setSurprise(0), 3000);
  };

  return (
    <Grid container justifyContent="center" alignItems="center" height="100%">
      {phase === 'loading' && (
        <LoaderWrapper>
          <KiwiSliceLoader />
          <Typography
            variant="body1"
            sx={{color: '#c7f9cc', letterSpacing: 1.5, fontWeight: 500}}
          >
            {loaderStatus}
          </Typography>
        </LoaderWrapper>
      )}

      {phase === 'intro1' && <BigIntroName>Kim</BigIntroName>}

      {phase === 'intro2' && (
        <MediumIntroText>This page is made just for you</MediumIntroText>
      )}

      {phase === 'intro3' && (
        <SweetIntroText>I hope you like it! &lt;3</SweetIntroText>
      )}

      {phase === 'main' && (
        <ShakeCard shake={scream}>
          <CardContent>
            <Box display="flex" flexDirection="column" gap={1}>
              <Button onClick={handleScream} variant="contained" fullWidth>
                Scream!!!
              </Button>

              <Button onClick={handleCry} variant="contained" fullWidth>
                Cry :&#39;&#40;
              </Button>

              <Button onClick={handleSurprise} variant="contained" fullWidth>
                Surprise me ;p
              </Button>
            </Box>
          </CardContent>
        </ShakeCard>
      )}

      {scream && (
        <Box
          position="absolute"
          top={0}
          left={0}
          width="100%"
          height="100%"
          display="flex"
          justifyContent="center"
          alignItems="center"
          sx={{
            animation: `${screamKeyframes} 1.5s ease`,
          }}
        >
          <Box>
            <Typography
              variant={'h1'}
              align="center"
              sx={{color: 'red', fontWeight: 800, userSelect: 'none'}}
            >
              AAAAAAAAAAAAAAA AAAAAAAAAAAAAAA AAAAAAAAAAAAAAA AAAAAAAAAAAAAAA
              AAAAAAAAAAAAAAA AAAAAAAAAAAAAAA AAAAAAAAAAAAAAA AAAAAAAAAAAAAAA
              AAAAAAAAAAAAAAA AAAAAAAAAAAAAAA AAAAAAAAAAAAAAA AAAAAAAAAAAAAAA
              AAAAAAAAAAAAAAA AAAAAAAAAAAAAAA AAAAAAAAAAAAAAA AAAAAAAAAAAAAAA
              AAAAAAAAAAAAAAA AAAAAAAAAAAAAAA AAAAAAAAAAAAAAA AAAAAAAAAAAAAAA
              AAAAAAAAAAAAAAA AAAAAAAAAAAAAAA AAAAAAAAAAAAAAA AAAAAAAAAAAAAAA
              AAAAAAAAAAAAAAA AAAAAAAAAAAAAAA AAAAAAAAAAAAAAA AAAAAAAAAAAAAAA
              AAAAAAAAAAAAAAA AAAAAAAAAAAAAAA AAAAAAAAAAAAAAA AAAAAAAAAAAAAAA
            </Typography>
          </Box>
        </Box>
      )}

      {cry && (
        <Box
          position="absolute"
          top={0}
          left={0}
          width="100%"
          height="100%"
          display="flex"
          justifyContent="center"
          alignItems="center"
        >
          <Box>
            <Typography
              variant={'h2'}
              align="center"
              sx={{color: 'pink', fontWeight: 800, userSelect: 'none'}}
            >
              Sending hugs and kisses your way! &lt;3
            </Typography>
          </Box>
        </Box>
      )}

      {surprise > 0 && (
        <Box
          position="absolute"
          top={0}
          left={0}
          width="100%"
          height="100%"
          display="flex"
          justifyContent="center"
          alignItems="center"
        >
          <Box>
            <Typography
              variant={'h2'}
              align="center"
              sx={{fontWeight: 800, userSelect: 'none'}}
            >
              {surprise === 1 && 'Horny mode activated... call me ;p'}
              {surprise === 2 && 'Activating self-destruct...'}
              {surprise === 3 && 'Good girl.'}
            </Typography>
          </Box>
        </Box>
      )}
    </Grid>
  );
};
