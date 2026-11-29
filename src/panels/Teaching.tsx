import './Teaching.css';
import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useTransform } from 'framer-motion';
import { teaching, teachingExtra } from '../data';
import { useStageTilt } from '../components/stageTilt';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const NO = ['01', '02', '03'];

/** 正 자 획수 세기 — 5획마다 대각선 1획이 앞의 4획을 가로지른다. */
function Tally({ count, unit, start }: { count: number; unit: string; start: number }) {
  const groups: number[] = [];
  for (let left = count; left > 0; left -= 5) groups.push(Math.min(5, left));
  let k = 0;
  return (
    <span className="tc-tally" aria-label={`${count}${unit}`}>
      {groups.map((n, gi) => (
        <span className="tc-tally-g" key={gi}>
          {Array.from({ length: n }, (_, si) => {
            const cross = si === 4;
            const delay = start + k++ * 0.07;
            return (
              <motion.i
                key={si}
                className={cross ? 'x' : undefined}
                initial={{ scaleY: 0, rotate: cross ? -70 : 0 }}
                animate={{ scaleY: 1, rotate: cross ? -70 : 0 }}
                transition={{ delay, duration: 0.28, ease: EASE }}
              />
            );
          })}
        </span>
      ))}
      {/* 숫자는 아래 정의 목록에 이미 있다 — 머리줄 폭(1280px에서 열 267px)에 맞추려고 획만 보인다 */}
      <span className="tc-tally-n" aria-hidden="true">{count}{unit}</span>
    </span>
  );
}

export function Teaching() {
  const tilt = useStageTilt();
  const stripX = useTransform(tilt.x, [-1, 1], [-5, 5]);

  const { camps, lectureSchools, tally, photos, lines } = teachingExtra;
  const [academy, camp, lecture] = teaching;

  // 02 캠프 → '재능봉사 캠프', 03 특강 → '진로 특강'
  const campTally = tally.find((t) => t.label.includes('캠프') && !t.label.includes('팀장')) ?? tally[1];
  const lectureTally = tally.find((t) => t.label.includes('특강')) ?? tally[0];
  // 캠프 학교는 중복 없이, 모교 표시는 유지
  const campSchools = [...new Set(camps.map((c) => c.school.replace(/학교(?= \(|$)/, '')))];
  const leadCount = camps.filter((c) => c.role === '팀장').length;

  // 방문마다 어느 열의 획이 먼저 그어질지 섞는다.
  const tallyStart = useMemo(() => {
    const campFirst = Math.random() < 0.5;
    const campDur = campTally.count * 0.07;
    const lecDur = lectureTally.count * 0.07;
    return campFirst
      ? { camp: 0.3, lecture: 0.3 + campDur + 0.25 }
      : { lecture: 0.3, camp: 0.3 + lecDur + 0.25 };
  }, [campTally.count, lectureTally.count]);

  // 오늘의 한 줄: 처음은 무작위, 이후 10초마다 다음 문장
  const first = useMemo(() => Math.floor(Math.random() * lines.length), [lines.length]);
  const [li, setLi] = useState(first);
  useEffect(() => {
    const id = window.setInterval(() => setLi((i) => (i + 1) % lines.length), 10000);
    return () => window.clearInterval(id);
  }, [lines.length]);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="tc">
      {/* 1. 세 차시 */}
      <section className="tc-periods">
        {/* 01 학원 */}
        <div className="tc-col">
          <div className="tc-head">
            <span className="eyebrow">{NO[0]}차시</span>
            <span className="tc-period">{academy.period}</span>
          </div>
          <h3 className="tc-title">{academy.title}</h3>
          <dl className="tc-dl">
            <dt>대상</dt>
            <dd>{academy.sub}</dd>
            <dt>활동</dt>
            <dd>{academy.points.join(' · ')}</dd>
            <dt>장소</dt>
            <dd>컴세바 프로그래밍 학원</dd>
          </dl>
        </div>

        {/* 02 캠프 */}
        <div className="tc-col">
          <div className="tc-head">
            <span className="eyebrow">{NO[1]}차시</span>
            <Tally count={campTally.count} unit={campTally.unit} start={tallyStart.camp} />
            <span className="tc-period">{camp.period}</span>
          </div>
          <h3 className="tc-title">{camp.title}</h3>
          <dl className="tc-dl">
            <dt>대상</dt>
            <dd>중 · 고 캠프 참가 학생</dd>
            <dt>활동</dt>
            <dd>{camp.points[0]}</dd>
            <dt>장소</dt>
            <dd>
              {campSchools.join(' · ')}
              <div className="tc-sub-line">COHO 팀 · 팀장 {leadCount}회 · 팀원 {camps.length - leadCount}회</div>
            </dd>
          </dl>
        </div>

        {/* 03 특강 */}
        <div className="tc-col">
          <div className="tc-head">
            <span className="eyebrow">{NO[2]}차시</span>
            <Tally count={lectureTally.count} unit={lectureTally.unit} start={tallyStart.lecture} />
            <span className="tc-period">{lecture.period}</span>
          </div>
          <h3 className="tc-title">{lecture.title}</h3>
          <dl className="tc-dl">
            <dt>대상</dt>
            <dd>인천 중 · 고교 {lectureTally.count}개교</dd>
            <dt>활동</dt>
            <dd>{lecture.points.join(' · ')}</dd>
            <dt>장소</dt>
            <dd>
              {lectureSchools.host}
              <div className="tc-sub-line">고등학교 {lectureSchools.high.length} · 중학교 {lectureSchools.middle.length}개교</div>
            </dd>
          </dl>
        </div>
      </section>

      {/* 2. 사진 띠 */}
      <section className="tc-strip">
        <motion.div className="tc-strip-frames" style={{ x: stripX }}>
          {photos.map((p) => (
            <figure className="tc-cell" key={p.src}>
              <img src={encodeURI(p.src)} alt={p.caption} loading="lazy" decoding="async" />
            </figure>
          ))}
        </motion.div>
        <div className="tc-caps">
          {photos.map((p, i) => (
            <div className="tc-cap" key={p.src}>
              <span className="i">{pad(i + 1)}</span>{p.caption}
            </div>
          ))}
        </div>
      </section>

      {/* 3. 오늘의 한 줄 */}
      <section className="tc-line">
        <div className="tc-line-bar" />
        <div className="tc-line-body">
          <div className="eyebrow">수업에서 얻은 한 줄</div>
          <div className="tc-line-slot">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={li}
                className="tc-line-text"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                {lines[li]}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
}
