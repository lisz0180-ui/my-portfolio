import { useState } from 'react';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';

/** 경력 이름별 한 줄 설명 (임시 문구) */
const DESCRIPTIONS = {
  시장조사: '시장 규모와 흐름을 읽었습니다.',
  바이어발굴: '해외·국내 바이어를 찾아 연결했습니다.',
  ESG컨설팅: '기업의 ESG 과제를 진단했습니다.',
  '중대재해처벌법 컨설팅': '안전보건 의무 이행을 점검했습니다.',
};

/** "시장조사 5년, ESG컨설팅 2년" -> [{ name, years }] */
const parseExperience = (text) => text.split(',').map((item) => item.trim()).filter(Boolean).map((item) => {
  const [, name, years] = item.match(/^(.*?)\s*(\d+년)$/) ?? [null, item, ''];
  return { name, years };
});

/**
 * 경력 칸. 가리키거나 선택한 칸이 넓어지며 설명이 나타납니다. 모바일은 설명을 항상 보여줍니다.
 *
 * Props:
 * @param {string} experience - 쉼표로 나눈 "이름 N년" 목록 [Required]
 *
 * Example usage:
 * <ExperienceBar experience={basicInfo.experience} />
 */
export default function ExperienceBar({ experience }) {
  const [openName, setOpenName] = useState(null);

  return (
    <Box
      onPointerLeave={() => setOpenName(null)}
      sx={{ display: 'flex', flexWrap: { xs: 'wrap', md: 'nowrap' }, borderTop: '1px solid rgba(255,255,255,0.18)', borderBottom: '1px solid rgba(255,255,255,0.18)' }}
    >
      {parseExperience(experience).map(({ name, years }) => {
        const isOpen = openName === name;
        return (
          <ButtonBase
            key={name}
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse') setOpenName(name);
            }}
            onClick={() => setOpenName(name)}
            onFocus={() => setOpenName(name)}
            sx={{
              flex: { xs: '1 1 50%', md: `${isOpen ? 2.2 : 1} 1 0` },
              minWidth: 0,
              height: { xs: 'auto', md: 112 },
              flexDirection: 'column',
              alignItems: 'flex-start',
              justifyContent: 'flex-start',
              gap: 0.5,
              p: 1.5,
              textAlign: 'left',
              fontFamily: 'inherit',
              wordBreak: 'keep-all',
              bgcolor: isOpen ? 'rgba(45,212,121,0.14)' : 'transparent',
              transition: 'flex-grow 0.3s, background-color 0.3s',
              '&:focus-visible': { outline: '2px solid #2DD479' },
            }}
          >
            <Box component="span" sx={{ fontSize: { xs: '1.5rem', md: '1.9rem' }, fontWeight: 700, lineHeight: 1.2, color: '#2DD479' }}>
              {years}
            </Box>
            <Box component="span" sx={{ fontSize: '0.85rem', fontWeight: 700, color: '#fff' }}>{name}</Box>
            <Box
              component="span"
              sx={{
                fontSize: '0.75rem',
                color: 'rgba(255,255,255,0.7)',
                opacity: { xs: 1, md: isOpen ? 1 : 0 },
                transition: 'opacity 0.3s',
              }}
            >
              {DESCRIPTIONS[name]}
            </Box>
          </ButtonBase>
        );
      })}
    </Box>
  );
}
