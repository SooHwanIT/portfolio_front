import { createContext, useContext } from 'react';
import type { SectionId } from './data';

/**
 * 탭 사이 이동. 소개 탭 역량 지도의 근거를 누르면 그 탭으로, 프로젝트면 그 프로젝트를 고른 채로 연다.
 * focusProject 는 프로젝트 탭이 새로 열릴 때 처음 고를 항목으로만 읽는다.
 */
export type Nav = { open: (section: SectionId, project?: string) => void; focusProject: string | null };

export const NavContext = createContext<Nav>({ open: () => {}, focusProject: null });
export const useNav = () => useContext(NavContext);
