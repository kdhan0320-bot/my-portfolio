import { Box, Container, Typography, Divider } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';

const AboutPage = () => (
  <Box sx={{ bgcolor: '#8A9BB5', minHeight: '100vh', py: { xs: 8, md: 12 } }}>
    <Container maxWidth="md">
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <Typography variant="overline" sx={{ color: '#FFB800', letterSpacing: 4, fontWeight: 600 }}>
          About Me 페이지
        </Typography>
        <Typography variant="h1" sx={{ mt: 1, color: '#FFFFFF' }}>
          About Me
        </Typography>
        <Divider sx={{ width: 60, mx: 'auto', mt: 2, borderColor: '#FFB800', borderWidth: 3 }} />
      </Box>

      <Box
        sx={{
          bgcolor: 'rgba(255,255,255,0.15)',
          borderRadius: 3,
          p: { xs: 4, md: 8 },
          textAlign: 'center',
        }}
      >
        <PersonIcon sx={{ fontSize: 80, color: '#FFFFFF', opacity: 0.4, mb: 3 }} />
        <Typography variant="h3" sx={{ color: '#FFFFFF', mb: 2 }}>
          About Me 페이지가 개발될 공간입니다.
        </Typography>
        <Typography variant="body1" sx={{ color: '#E0E4EA', lineHeight: 2 }}>
          상세한 자기소개가 들어갈 예정입니다. 학력, 경력, 자격증, 관심 분야 등 나를 소개하는 내용이 이 페이지에 작성됩니다.
        </Typography>
      </Box>
    </Container>
  </Box>
);

export default AboutPage;
