import type { JSX } from 'react';
import CodiN from '../contents/01_CodiN';
import 한걸음 from '../contents/02_한걸음';
import Attune from '../contents/03_Attune';
import 인천대학식앱 from '../contents/04_인천대학식앱';
import 도서관QR앱 from '../contents/05_도서관QR앱';
import Haluta from '../contents/06_Haluta';
import Etyvota from '../contents/07_etyvota';
import Relia from '../contents/08_Relia';
import 기타개인프로젝트 from '../contents/09_기타개인프로젝트';
import 학생설계공모전 from '../contents/10_학생설계공모전';
import AI버그대회 from '../contents/11_AI버그대회';
import KSC2025논문 from '../contents/12_KSC2025논문';
import 분산웹연구실 from '../contents/13_분산웹연구실';
import GDGoC from '../contents/14_GDGoC';
import 구름톤유니브 from '../contents/15_구름톤유니브';
import 교내스터디튜터링 from '../contents/16_교내스터디튜터링';
import 해커톤기타활동 from '../contents/17_해커톤기타활동';
import 컴세바강사 from '../contents/18_컴세바강사';
import 멘토링캠프 from '../contents/19_멘토링캠프';
import 진로특강 from '../contents/20_진로특강';
import 포토갤러리 from '../contents/21_포토갤러리';

const MODAL_CONTENTS: Record<string, () => JSX.Element> = {
  '01_CodiN': CodiN,
  '02_한걸음': 한걸음,
  '03_Attune': Attune,
  '04_인천대학식앱': 인천대학식앱,
  '05_도서관QR앱': 도서관QR앱,
  '06_Haluta': Haluta,
  '07_etyvota': Etyvota,
  '08_Relia': Relia,
  '09_기타개인프로젝트': 기타개인프로젝트,
  '10_학생설계공모전': 학생설계공모전,
  '11_AI버그대회': AI버그대회,
  '12_KSC2025논문': KSC2025논문,
  '13_분산웹연구실': 분산웹연구실,
  '14_GDGoC': GDGoC,
  '15_구름톤유니브': 구름톤유니브,
  '16_교내스터디튜터링': 교내스터디튜터링,
  '17_해커톤기타활동': 해커톤기타활동,
  '18_컴세바강사': 컴세바강사,
  '19_멘토링캠프': 멘토링캠프,
  '20_진로특강': 진로특강,
  '21_포토갤러리': 포토갤러리,
};

interface Props {
  id: string;
}

export function ModalContentRenderer({ id }: Props) {
  const ContentComponent = MODAL_CONTENTS[id];

  if (!ContentComponent) {
    return (
      <div className="py-12 text-center text-white/30">
        <p className="font-mono text-sm">ID: {id}</p>
        <p className="text-xs mt-2">콘텐츠를 준비 중입니다.</p>
      </div>
    );
  }

  return <ContentComponent />;
}
