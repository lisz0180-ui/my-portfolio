import { Fragment } from 'react';
import Box from '@mui/material/Box';
import { HomeAboutSection } from '../components/about';
import { ContactSection } from '../components/contact';
import { HeroSection, SectionBand, WaveStage } from '../components/landing';
import { HomeProjectsSection } from '../components/projects';
import { HomeSkillSection } from '../components/skills';
import { useWaveEnabled } from '../hooks/use-wave-enabled';

const SECTIONS = [{ id: 'about' }, { id: 'skill-tree' }, { id: 'projects' }];

/** 실제 내용이 연결된 섹션 */
const LINKED_SECTIONS = {
  about: HomeAboutSection,
  'skill-tree': HomeSkillSection,
  projects: HomeProjectsSection,
};

/** 위/아래 이동 버튼이 쓰는 섹션 순서와 이름 */
const NAV_ORDER = [
  { id: 'hero', name: 'Hero' },
  { id: 'about', name: 'About Me' },
  { id: 'skill-tree', name: 'Skill Tree' },
  { id: 'projects', name: 'Projects' },
  { id: 'contact', name: 'Contact' },
];

/** 섹션 띠 배경을 번갈아 사용 */
const BACKGROUNDS = ['var(--color-bg-primary)', 'var(--color-bg-secondary)'];

/** 어두운 배경을 쓰는 섹션 (Hero 와 구분되도록 중성에 가까운 색) */
const DARK_BACKGROUNDS = { about: '#141417', 'skill-tree': '#0B1220' };

/**
 * Home 페이지 (5개 섹션)
 *
 * Example usage:
 * <Route path="/" element={<HomePage />} />
 */
export default function HomePage() {
  const isWave = useWaveEnabled();
  const bands = [
    ...SECTIONS.map(({ id }) => {
      const LinkedSection = LINKED_SECTIONS[id];
      return { id, content: <LinkedSection /> };
    }),
    { id: 'contact', content: <ContactSection /> },
  ].map(({ id, content }, index) => {
    const background = DARK_BACKGROUNDS[id] ?? BACKGROUNDS[index % 2];
    /** NAV_ORDER[0] 은 Hero 이므로 이 섹션의 위치는 index + 1 */
    const band = (
      <SectionBand background={background} isDark={id in DARK_BACKGROUNDS} previous={NAV_ORDER[index]} next={NAV_ORDER[index + 2]}>
        {content}
      </SectionBand>
    );
    return { id, background, content: band };
  });
  const items = [{ id: 'hero', background: '#10241F', content: <HeroSection /> }, ...bands];

  if (isWave) {
    return <WaveStage items={items} />;
  }

  return (
    <Box sx={{ width: '100%' }}>
      {items.map(({ id, content }) => (
        <Fragment key={id}>{content}</Fragment>
      ))}
    </Box>
  );
}
