import { memo, useEffect, useRef, useState } from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Edit from '@mui/icons-material/Edit';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { cardStyle } from './about-styles';
import ContentEditor from './content-editor';

/**
 * 콘텐츠 섹션 아코디언 한 칸
 *
 * Props:
 * @param {string} id - 섹션 id [Required]
 * @param {string} title - 섹션 제목 [Required]
 * @param {string} content - 본문, 줄바꿈 유지 [Required]
 * @param {boolean} isExpanded - 펼침 여부 [Required]
 * @param {function} onToggle - 제목을 눌렀을 때 id 를 전달 [Required]
 * @param {function} onSave - 저장 시 (id, content) 를 전달 [Required]
 *
 * Example usage:
 * <ContentAccordion id="philosophy" title="개발 철학" content="..." isExpanded onToggle={toggle} onSave={save} />
 */
function ContentAccordion({ id, title, content, isExpanded, onToggle, onSave }) {
  const [isEditing, setIsEditing] = useState(false);

  const editButtonRef = useRef(null);
  const shouldRestoreFocus = useRef(false);

  /** 편집기가 닫히면 포커스를 '수정' 버튼으로 돌려줍니다. */
  useEffect(() => {
    if (isEditing || !shouldRestoreFocus.current) return;
    shouldRestoreFocus.current = false;
    editButtonRef.current?.focus();
  }, [isEditing]);

  const closeEditor = () => {
    shouldRestoreFocus.current = true;
    setIsEditing(false);
  };

  const handleSave = (draft) => {
    onSave(id, draft);
    closeEditor();
  };

  return (
    <Accordion
      expanded={isExpanded}
      onChange={() => onToggle(id)}
      disableGutters
      elevation={0}
      sx={{
        ...cardStyle,
        '&:first-of-type, &:last-of-type': { borderRadius: 2 },
        '&::before': { display: 'none' },
      }}
      slotProps={{ heading: { component: 'h3' } }}
    >
      <AccordionSummary
        id={`${id}-header`}
        aria-controls={`${id}-content`}
        expandIcon={<ExpandMoreIcon sx={{ color: 'var(--color-text-secondary)' }} />}
        sx={{ minHeight: 64, px: { xs: 2, md: 3 } }}
      >
        <Box component="span" sx={{ fontSize: { xs: '1.1rem', md: '1.25rem' }, fontWeight: 700 }}>
          {title}
        </Box>
      </AccordionSummary>
      <AccordionDetails sx={{ px: { xs: 2, md: 3 }, pt: 0, pb: 3 }}>
        {isEditing ? (
          <ContentEditor title={title} content={content} onSave={handleSave} onCancel={closeEditor} />
        ) : (
          <>
            <Box
              sx={{
                maxWidth: '40em',
                fontSize: { xs: '1rem', md: '1.05rem' },
                lineHeight: 1.6,
                color: 'var(--color-text-secondary)',
                whiteSpace: 'pre-line',
                wordBreak: 'keep-all',
                overflowWrap: 'anywhere',
              }}
            >
              {content}
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 1 }}>
              <Button
                ref={editButtonRef}
                startIcon={<Edit />}
                onClick={() => setIsEditing(true)}
                aria-label={`${title} 수정`}
                sx={{ color: 'var(--color-primary-dark)' }}
              >
                수정
              </Button>
            </Box>
          </>
        )}
      </AccordionDetails>
    </Accordion>
  );
}

/** 내용이 바뀐 아코디언만 다시 그립니다. */
export default memo(ContentAccordion);
