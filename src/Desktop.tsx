import { MotionConfig } from 'framer-motion';
import type { SectionId } from './data';
import { Sidebar } from './components/Sidebar';
import { Stage } from './components/Stage';

/**
 * 넓은 화면 전용 — 사이드바 + 탭 무대. framer-motion 과 탭 패널은 이 덩어리에만 들어간다.
 * 휴대폰 · 작은 화면(한 장 보기)과 이력서는 이 파일을 받지 않는다.
 */
export default function Desktop(props: {
  current: SectionId;
  index: number;
  dir: number;
  onSelect: (id: SectionId) => void;
  onOverview: () => void;
  onPdf: () => void;
}) {
  return (
    // 움직임 줄이기 설정이면 framer-motion 전환(노광 · 시차)을 건너뛴다
    <MotionConfig reducedMotion="user">
      <div className="app">
        <Sidebar current={props.current} onSelect={props.onSelect} onOverview={props.onOverview} onPdf={props.onPdf} />
        <Stage current={props.current} index={props.index} dir={props.dir} />
      </div>
    </MotionConfig>
  );
}
