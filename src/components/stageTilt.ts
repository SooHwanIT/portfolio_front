import { createContext, useContext } from 'react';
import { motionValue, type MotionValue } from 'framer-motion';

/**
 * Stage 의 마우스 기울기 값(−1 … 1, spring 적용 후).
 * 패널 안에서 시차(parallax) 효과를 줄 때 useStageTilt() 로 읽는다.
 * 새 리스너를 달지 말고 이 값을 useTransform 으로 변환해 쓸 것.
 */
export type StageTilt = { x: MotionValue<number>; y: MotionValue<number> };

const fallback: StageTilt = { x: motionValue(0), y: motionValue(0) };

export const StageTiltContext = createContext<StageTilt>(fallback);

export function useStageTilt(): StageTilt {
  return useContext(StageTiltContext);
}
