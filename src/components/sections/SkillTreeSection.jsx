import { Box, Container, Typography, LinearProgress, Grid, Chip, Divider } from '@mui/material';
import CodeIcon from '@mui/icons-material/Code';

const SKILLS = [
  { name: 'React',       level: 80, color: '#1E9BD7' },
  { name: 'JavaScript',  level: 75, color: '#FFB800' },
  { name: 'HTML / CSS',  level: 85, color: '#4DB8E8' },
  { name: 'MUI',         level: 70, color: '#1578AA' },
];

const TAGS = ['React', 'JavaScript', 'TypeScript', 'Node.js', 'Git', 'Figma', 'SQL'];

const SkillTreeSection = () => (
  <Box sx={{ bgcolor: '#6B7D96', py: { xs: 8, md: 12 } }}>
    <Container maxWidth="lg">
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <Typography variant="overline" sx={{ color: '#FFB800', letterSpacing: 4, fontWeight: 600 }}>
          Skill Tree 섹션
        </Typography>
        <Typography variant="h2" sx={{ mt: 1, color: '#FFFFFF' }}>
          여기는 Skill Tree 섹션입니다.
        </Typography>
        <Divider sx={{ width: 60, mx: 'auto', mt: 2, borderColor: '#FFB800', borderWidth: 3 }} />
        <Typography variant="body2" sx={{ mt: 2, color: '#E0E4EA' }}>
          기술 스택을 트리나 프로그레스바로 시각화할 예정입니다.
        </Typography>
      </Box>

      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Box sx={{ bgcolor: 'rgba(255,255,255,0.1)', borderRadius: 3, p: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
              <CodeIcon sx={{ color: '#FFB800' }} />
              <Typography variant="h4" sx={{ color: '#FFFFFF' }}>기술 숙련도</Typography>
            </Box>
            {SKILLS.map(({ name, level, color }) => (
              <Box key={name} sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2" sx={{ color: '#E0E4EA', fontWeight: 600 }}>{name}</Typography>
                  <Typography variant="body2" sx={{ color: '#FFB800' }}>{level}%</Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={level}
                  sx={{
                    height: 8,
                    borderRadius: 4,
                    bgcolor: 'rgba(255,255,255,0.15)',
                    '& .MuiLinearProgress-bar': { bgcolor: color, borderRadius: 4 },
                  }}
                />
              </Box>
            ))}
          </Box>
        </Grid>

        <Grid item xs={12} md={6}>
          <Box sx={{ bgcolor: 'rgba(255,255,255,0.1)', borderRadius: 3, p: 4 }}>
            <Typography variant="h4" sx={{ color: '#FFFFFF', mb: 3 }}>기술 태그</Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
              {TAGS.map((tag) => (
                <Chip
                  key={tag}
                  label={tag}
                  sx={{
                    bgcolor: 'rgba(30,155,215,0.25)',
                    color: '#FFFFFF',
                    border: '1px solid #1E9BD7',
                    fontWeight: 600,
                    '&:hover': { bgcolor: '#1E9BD7' },
                  }}
                />
              ))}
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Container>
  </Box>
);

export default SkillTreeSection;
