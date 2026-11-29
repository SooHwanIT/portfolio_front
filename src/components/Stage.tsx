import { useEffect, useRef, type ReactElement } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, type MotionStyle } from 'framer-motion';
import { sections, type SectionId } from '../data';
import { StageTiltContext } from './stageTilt';
import { Intro } from '../panels/Intro';
import { Projects } from '../panels/Projects';
import { Awards } from '../panels/Awards';
import { Activities } from '../panels/Activities';
import { Teaching } from '../panels/Teaching';

const PANELS: Record<SectionId, () => ReactElement> = {
  intro: Intro,
  projects: Projects,
  awards: Awards,
  activities: Activities,
  teaching: Teaching,
};

/* ── 노광(露光) 전환 ──────────────────────────────────────
   확대기의 빛 선이 무대를 가로질러 지나간다.
   · 선 앞쪽(아직 안 지나간 곳)에는 이전 화면이 남아 있고, 선 뒤쪽에는 새 화면이 드러난다.
     → 두 화면을 같은 속도의 clip-path 로 자르면 선이 하나의 경계가 된다.
   · 드러난 새 화면은 흐릿하고 옅은 상태에서 0.7초 동안 "현상"되어 또렷해진다.
   · 이전 화면은 빛이 닿은 쪽부터 어두워지며 살짝 안쪽(−Z)으로 물러난다.
   앞으로(dir=1)는 선이 오른쪽→왼쪽, 뒤로는 왼쪽→오른쪽. */
const EASE = [0.65, 0, 0.2, 1] as const;   // 선: 천천히 붙었다가 빠르게 지나가고 끝에서 멈춘다
const SWEEP = 0.55;                          // 선이 지나가는 시간 (0.9 → 0.55: 훑어보는 평가자가 기다리지 않게)
const DEVELOP = 0.4;                         // 현상 시간
const SOFT = [0.22, 1, 0.36, 1] as const;

const variants = {
  // 들어오는 화면: 선 뒤쪽부터 드러난다. 선과 같은 속도로 잘라낸다.
  enter: (d: number) => ({
    clipPath: d > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)',
    opacity: 0.35, // blur 를 빼고 투명도로 '현상'을 표현 — 큰 레이어 blur 는 저사양에서 끊긴다
    x: d * 28,
    z: 0,
    rotateY: 0,
  }),
  center: {
    clipPath: 'inset(0 0% 0 0%)',
    opacity: 1,
    x: 0,
    z: 0,
    rotateY: 0,
  },
  // 나가는 화면: 선이 지나간 쪽부터 사라지고, 전체적으로 어두워지며 뒤로 물러난다.
  exit: (d: number) => ({
    clipPath: d > 0 ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)',
    opacity: 0.25,
    x: d * -40,
    z: -180,
    rotateY: d * 6,
    transition: {
      clipPath: { duration: SWEEP, ease: EASE },
      x: { duration: SWEEP, ease: EASE },
      z: { duration: SWEEP, ease: EASE },
      rotateY: { duration: SWEEP, ease: EASE },
      opacity: { duration: 0.3, ease: 'easeOut' },
    },
  }),
};

export function Stage({ current, index, dir }: { current: SectionId; index: number; dir: number }) {
  const Panel = PANELS[current];
  const meta = sections[index];

  // 마우스 위치에 따른 아주 작은 기울기(깊이감)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const rotY = useTransform(sx, [-1, 1], [-1.6, 1.6]);
  const rotX = useTransform(sy, [-1, 1], [1.2, -1.2]);
  const ref = useRef<HTMLDivElement>(null);


  // 마우스 기울기 · 램프는 2026-11 가독성 정리에서 껐다(값은 0 으로 고정, 패널 시차도 함께 멈춘다).
  void mx; void my;

  return (
    <main className="stage" ref={ref}>
      {/* 배경 격자·바닥은 섹션이 바뀔 때마다 옆으로 밀려 카메라가 도는 느낌을 준다 */}
      <motion.div
        className="stage-grid"
        animate={{ backgroundPositionX: `${-index * 216}px` }}
        transition={{ duration: SWEEP, ease: EASE }}
      />
      <motion.div className="panel-wrap" style={{ rotateY: rotY, rotateX: rotX }}>
        <AnimatePresence custom={dir} initial={false} mode="sync">
          <motion.section
            key={current}
            className="panel"
            custom={dir}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              clipPath: { duration: SWEEP, ease: EASE },
              x: { duration: SWEEP, ease: EASE },
              z: { duration: SWEEP, ease: EASE },
              rotateY: { duration: SWEEP, ease: EASE },
              // 현상: 선이 어느 정도 지나간 뒤부터 또렷해진다. 나갈 때는 바로 어두워진다.
              opacity: { duration: DEVELOP, ease: SOFT, delay: 0.1 },
            }}
            style={{ transformOrigin: dir > 0 ? '100% 50%' : '0% 50%' }}
          >
            <header className="panel-head">
              <span className="no">{meta.no}</span>
              <h1>{meta.label}</h1>
              <span className="en">{meta.en}</span>
            </header>
            <div className="panel-body">
              <StageTiltContext.Provider value={{ x: sx, y: sy }}>
                <Panel />
              </StageTiltContext.Provider>
            </div>
          </motion.section>
        </AnimatePresence>
      </motion.div>

      {/* 노광 선: 전환마다 한 번, 무대를 가로질러 지나간다. 두 화면의 경계 위에 놓인다. */}
      <AnimatePresence initial={false}>
        <motion.div
          key={`sweep-${index}`}
          className={`stage-sweep${dir > 0 ? ' fwd' : ' back'}`}
          initial={{ left: dir > 0 ? '100%' : '-6%', opacity: 1 }}
          animate={{ left: dir > 0 ? '-6%' : '100%', opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0 } }}
          transition={{ left: { duration: SWEEP, ease: EASE } }}
        />
      </AnimatePresence>


    </main>
  );
}
