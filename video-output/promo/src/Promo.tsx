import React, { type CSSProperties } from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { PageCam, type CamKey } from './PageCam';

export const FPS = 30;
const BPM = 123;
const BEAT_SECONDS = 60 / BPM;
export const beatF = (beat: number) => Math.round(beat * BEAT_SECONDS * FPS);

const SHOTS = {
  open: { from: beatF(0), to: beatF(8) },
  hero: { from: beatF(8), to: beatF(16) },
  choice: { from: beatF(16), to: beatF(24) },
  projects: { from: beatF(24), to: beatF(36) },
  journal: { from: beatF(36), to: beatF(44) },
  about: { from: beatF(44), to: beatF(52) },
  archive: { from: beatF(52), to: beatF(64) },
  outro: { from: beatF(64), to: beatF(76) },
} as const;

export const TOTAL = SHOTS.outro.to;

const MONO = '"DM Mono", ui-monospace, SFMono-Regular, Menlo, monospace';
const SANS = 'Inter, Arial, sans-serif';
const SERIF = 'Georgia, "Times New Roman", serif';
const INK = '#090b0f';
const PAPER = '#f4f1e9';
const RED = '#ff3d25';
const TEAL = '#39b8ad';
const BLUE = '#4ea5c0';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const smooth = Easing.bezier(0.33, 0, 0.18, 1);
const landing = Easing.bezier(0.34, 1.4, 0.44, 1);

const fadeIn = (frame: number, start: number, end: number) => interpolate(frame, [start, end], [0, 1], clamp);
const fadeOut = (frame: number, start: number, end: number) => interpolate(frame, [start, end], [1, 0], clamp);

const Screen: React.FC<{ src: string; keys: CamKey[]; blur?: number; saturate?: number }> = ({ src, keys, blur = 0, saturate = 1 }) => (
  <PageCam src={`textures/${src}`} pageH={1080} keys={keys} blur={blur} saturate={saturate} />
);

const Meta: React.FC<{ children: React.ReactNode; left?: number; top?: number; color?: string; opacity?: number }> = ({
  children, left = 80, top = 70, color = PAPER, opacity = 1,
}) => (
  <div style={{ position: 'absolute', left, top, fontFamily: MONO, fontSize: 24, lineHeight: 1.2, letterSpacing: '0.16em', color, opacity, textTransform: 'uppercase', zIndex: 20 }}>
    {children}
  </div>
);

const Rule: React.FC<{ left?: number; top?: number; width?: number; color?: string; opacity?: number }> = ({ left = 80, top = 120, width = 160, color = RED, opacity = 1 }) => (
  <div style={{ position: 'absolute', left, top, width, height: 6, background: color, transformOrigin: 'left center', transform: `scaleX(${opacity})`, zIndex: 20 }} />
);

const MainCaption: React.FC<{ kicker: string; title: string; detail?: string; color?: string; dark?: boolean; align?: 'left' | 'right' }> = ({
  kicker, title, detail, color = RED, dark = false, align = 'left',
}) => {
  const f = useCurrentFrame();
  const enter = fadeIn(f, 8, 24);
  const x = (1 - enter) * (align === 'left' ? -42 : 42);
  return (
    <div style={{ position: 'absolute', left: align === 'left' ? 82 : undefined, right: align === 'right' ? 82 : undefined, bottom: 80, width: 820, textAlign: align, color: dark ? PAPER : INK, opacity: enter, transform: `translateX(${x}px)`, zIndex: 30 }}>
      <div style={{ fontFamily: MONO, fontSize: 22, letterSpacing: '0.16em', color, marginBottom: 16 }}>{kicker}</div>
      <div style={{ fontFamily: SANS, fontSize: 66, lineHeight: 0.98, fontWeight: 800, letterSpacing: '-0.06em' }}>{title}</div>
      {detail ? <div style={{ fontFamily: SANS, fontSize: 28, lineHeight: 1.35, marginTop: 22, opacity: 0.78 }}>{detail}</div> : null}
    </div>
  );
};

const OpenShot: React.FC = () => {
  const f = useCurrentFrame();
  const imageOpacity = fadeIn(f, 82, 116);
  const maskScale = interpolate(f, [70, 118], [1, 18], { ...clamp, easing: Easing.bezier(0.4, 0, 0.2, 1) });
  const imageScale = interpolate(f, [0, 118], [1.12, 1.02], clamp);
  const titleOpacity = fadeOut(f, 92, 118);
  return (
    <AbsoluteFill style={{ background: INK, overflow: 'hidden' }}>
      <Img src={staticFile('textures/home-hero.png')} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.18 + imageOpacity * 0.82, transform: `scale(${imageScale})`, filter: 'brightness(.65) saturate(.82)' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(4,7,10,.56)' }} />
      <div style={{ position: 'absolute', inset: -900, transform: `scale(${maskScale})`, transformOrigin: '50% 52%', opacity: titleOpacity, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 4 }}>
        <div style={{ fontFamily: SANS, fontSize: 310, fontWeight: 900, letterSpacing: '-0.09em', lineHeight: 0.82, color: 'transparent', WebkitTextFillColor: 'transparent', backgroundImage: `url(${staticFile('textures/home-hero.png')})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundClip: 'text', WebkitBackgroundClip: 'text', whiteSpace: 'nowrap' } as CSSProperties}>ARCHIVE</div>
      </div>
      <Meta color={PAPER}>HCS / 2.5D / PERSONAL ARCHIVE</Meta>
      <div style={{ position: 'absolute', left: 82, bottom: 84, zIndex: 20, opacity: titleOpacity }}>
        <div style={{ fontFamily: SERIF, fontSize: 112, color: PAPER, letterSpacing: '-0.07em' }}>花辞树</div>
        <div style={{ fontFamily: MONO, fontSize: 22, color: RED, letterSpacing: '0.18em', marginTop: 12 }}>DIGITAL SPACE / 2026</div>
      </div>
      <Rule top={1000} width={430} color={RED} opacity={fadeIn(f, 10, 36)} />
    </AbsoluteFill>
  );
};

const HeroShot: React.FC = () => (
  <AbsoluteFill style={{ background: INK }}>
    <Screen src="home-hero.png" saturate={1.04} keys={[{ frame: 0, cx: 960, cy: 540, zoom: 0.92, rotY: 0, persp: 1500 }, { frame: 54, cx: 1010, cy: 540, zoom: 1.1, rotY: -4, persp: 1400 }, { frame: 116, cx: 960, cy: 540, zoom: 1.01, rotY: 0, persp: 1500 }]} />
    <AbsoluteFill style={{ background: 'linear-gradient(90deg, rgba(3,7,11,.72), rgba(3,7,11,0) 62%)' }} />
    <Meta>01 / HOME / ACTIVE</Meta><Rule />
    <MainCaption kicker="A PERSONAL DIGITAL SPACE" title="把选择，变成行动。" detail="代码、文字与实验，在同一个可进入的世界里相遇。" color={RED} dark />
  </AbsoluteFill>
);

const ChoiceShot: React.FC = () => {
  const f = useCurrentFrame();
  const panel = fadeIn(f, 10, 30);
  return (
    <AbsoluteFill style={{ background: INK }}>
      <Screen src="home-choice.png" keys={[{ frame: 0, cx: 960, cy: 540, zoom: 0.9, rotY: 3, persp: 1500 }, { frame: 56, cx: 970, cy: 530, zoom: 1.12, rotY: -2, persp: 1300 }, { frame: 116, cx: 960, cy: 540, zoom: 1.02, rotY: 0, persp: 1500 }]} />
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(3,5,8,.12), rgba(3,5,8,.72))' }} />
      <Meta color={RED}>02 / CHOICE / MINE</Meta>
      <div style={{ position: 'absolute', right: 82, top: 92, width: 440, padding: '26px 30px 30px', background: `rgba(7,10,14,${0.82 * panel})`, borderLeft: `6px solid ${RED}`, color: PAPER, opacity: panel, zIndex: 30 }}>
        <div style={{ fontFamily: MONO, fontSize: 20, letterSpacing: '0.16em', color: RED }}>THE CHOICE IS MINE</div>
        <div style={{ fontFamily: SANS, fontSize: 42, fontWeight: 800, lineHeight: 1.05, marginTop: 18, letterSpacing: '-0.05em' }}>不等别人把门打开。</div>
        <div style={{ fontFamily: SANS, fontSize: 28, lineHeight: 1.4, marginTop: 14, opacity: 0.78 }}>自己推。</div>
      </div>
    </AbsoluteFill>
  );
};

type ProjectCardData = { src: string; code: string; title: string; accent: string };
const PROJECTS: ProjectCardData[] = [
  { src: 'project-wsha.png', code: '01', title: 'W_SHA', accent: '#ef4735' },
  { src: 'project-jump.png', code: '02', title: 'JUMP PRO MAX', accent: '#d63b9c' },
  { src: 'project-bci.png', code: '03', title: 'BCI / EEG', accent: '#37b4aa' },
  { src: 'project-robot.png', code: '04', title: 'AI BRIEF', accent: '#5274ff' },
];

const ProjectCard: React.FC<{ data: ProjectCardData; width: number }> = ({ data, width }) => (
  <div style={{ width, height: width * 0.5625, background: PAPER, border: '1px solid rgba(255,255,255,.45)', boxShadow: '0 24px 60px rgba(0,0,0,.38)', overflow: 'hidden', position: 'relative', flexShrink: 0 }}>
    <Img src={staticFile(`textures/${data.src}`)} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
    <div style={{ position: 'absolute', left: 20, top: 18, padding: '7px 10px', background: data.accent, color: '#fff', fontFamily: MONO, fontSize: 17, letterSpacing: '0.12em' }}>FILE / {data.code} / LIVE</div>
    <div style={{ position: 'absolute', left: 20, bottom: 18, fontFamily: MONO, fontSize: 18, letterSpacing: '0.1em', color: '#fff', textShadow: '0 2px 8px rgba(0,0,0,.8)' }}>{data.title}</div>
  </div>
);

const ProjectWallShot: React.FC = () => {
  const f = useCurrentFrame();
  const wallScale = interpolate(f, [0, 170], [1.08, 1.16], clamp);
  const progress = interpolate(f, [0, 170], [0, 1], { ...clamp, easing: smooth });
  const columns = [[PROJECTS[0], PROJECTS[2]], [PROJECTS[1], PROJECTS[3]], [PROJECTS[2], PROJECTS[0]]];
  const moves = [-280 * progress, 240 * progress, -360 * progress];
  return (
    <AbsoluteFill style={{ background: '#0b0e11', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 48%, rgba(55,184,173,.16), transparent 48%), #0b0e11' }} />
      <div style={{ position: 'absolute', inset: -110, display: 'flex', gap: 28, justifyContent: 'center', alignItems: 'center', perspective: 1000, transform: `rotateX(18deg) scale(${wallScale})`, transformOrigin: 'center center' }}>
        {columns.map((column, index) => <div key={index} style={{ display: 'flex', flexDirection: 'column', gap: 28, transform: `translateY(${moves[index]}px)` }}>{[...column, ...column].map((data, i) => <ProjectCard key={`${data.code}-${i}`} data={data} width={560} />)}</div>)}
      </div>
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(7,9,12,.94) 0%, transparent 24%, transparent 75%, rgba(7,9,12,.95) 100%)' }} />
      <Meta color={TEAL}>03 / PROJECT ARCHIVE / 04 CASES</Meta>
      <div style={{ position: 'absolute', left: 82, bottom: 76, zIndex: 20, color: PAPER }}>
        <div style={{ fontFamily: MONO, fontSize: 22, letterSpacing: '0.16em', color: TEAL }}>CODE × STORIES × EXPERIMENTS</div>
        <div style={{ fontFamily: SANS, fontSize: 72, fontWeight: 800, letterSpacing: '-0.07em', lineHeight: 0.95, marginTop: 14 }}>让作品自己流动。</div>
      </div>
      <div style={{ position: 'absolute', right: 82, top: 84, color: TEAL, fontFamily: MONO, fontSize: 20, letterSpacing: '0.12em', writingMode: 'vertical-rl' }}>HCS / 2.5D / PROJECTS / ACTIVE</div>
    </AbsoluteFill>
  );
};

const JournalShot: React.FC = () => (
  <AbsoluteFill style={{ background: '#11161a' }}>
    <Screen src="journal-hero.png" keys={[{ frame: 0, cx: 960, cy: 540, zoom: 0.91, rotY: 4, rotX: 1, persp: 1500 }, { frame: 54, cx: 1000, cy: 400, zoom: 1.1, rotY: -4, rotX: 0, persp: 1400 }, { frame: 116, cx: 960, cy: 540, zoom: 1.0, rotY: 0, rotX: 0, persp: 1500 }]} saturate={1.02} />
    <AbsoluteFill style={{ background: 'linear-gradient(90deg, rgba(4,8,11,.7), rgba(4,8,11,0) 58%)' }} />
    <div style={{ position: 'absolute', left: 82, top: 200, height: 360, width: 8, background: BLUE, zIndex: 20 }} />
    <Meta color={BLUE}>04 / JOURNAL / ACTIVE</Meta>
    <MainCaption kicker="OBSERVE / WRITE / REFRAME" title="让技术变得可感知。" detail="关于智能界面、实时媒介，以及技术如何改变我们的感知方式。" color={BLUE} dark />
  </AbsoluteFill>
);

const AboutShot: React.FC = () => {
  const f = useCurrentFrame();
  const pulse = interpolate(f, [0, 48, 116], [0.94, 1.08, 1.02], { ...clamp, easing: smooth });
  return (
    <AbsoluteFill style={{ background: '#070708' }}>
      <Screen src="about-identity.png" keys={[{ frame: 0, cx: 980, cy: 540, zoom: 0.9, rotY: -3, persp: 1500 }, { frame: 55, cx: 1210, cy: 520, zoom: 1.14, rotY: 5, persp: 1300 }, { frame: 116, cx: 1020, cy: 540, zoom: 1.02, rotY: 0, persp: 1500 }]} saturate={1.18} />
      <AbsoluteFill style={{ background: 'linear-gradient(90deg, rgba(5,5,7,.86), rgba(5,5,7,.1) 64%)' }} />
      <Meta color={RED}>05 / PROFILE / ACTIVE</Meta>
      <div style={{ position: 'absolute', left: 82, top: 220, zIndex: 20, color: PAPER, width: 650, transform: `scale(${pulse})`, transformOrigin: 'left center' }}>
        <div style={{ fontFamily: MONO, fontSize: 22, letterSpacing: '0.16em', color: RED }}>IDENTITY / METHOD</div>
        <div style={{ fontFamily: SANS, fontSize: 74, fontWeight: 800, lineHeight: 0.95, letterSpacing: '-0.07em', marginTop: 18 }}>把抽象系统，变成有生命力的体验。</div>
        <div style={{ display: 'flex', gap: 12, marginTop: 32, flexWrap: 'wrap' }}>{['CREATIVE DEV', 'INTERACTION', 'GENERATIVE AI', 'REALTIME'].map((x) => <span key={x} style={{ border: `1px solid ${RED}`, color: PAPER, padding: '10px 14px', fontFamily: MONO, fontSize: 16, letterSpacing: '0.1em' }}>{x}</span>)}</div>
      </div>
    </AbsoluteFill>
  );
};

type FlyCard = { src: string; x: number; y: number; w: number; rot: number; dx: number; dy: number; cue: number; accent: string };
const FLY_CARDS: FlyCard[] = [
  { src: 'project-wsha.png', x: 210, y: 240, w: 430, rot: -6, dx: -480, dy: -310, cue: 8, accent: '#ef4735' },
  { src: 'project-jump.png', x: 1505, y: 230, w: 430, rot: 5, dx: 480, dy: -280, cue: 16, accent: '#d63b9c' },
  { src: 'project-bci.png', x: 270, y: 820, w: 430, rot: 4, dx: -460, dy: 300, cue: 24, accent: TEAL },
  { src: 'project-robot.png', x: 1500, y: 820, w: 430, rot: -5, dx: 500, dy: 300, cue: 32, accent: '#5274ff' },
  { src: 'journal-hero.png', x: 960, y: 180, w: 360, rot: 2, dx: 0, dy: -340, cue: 40, accent: BLUE },
  { src: 'about-identity.png', x: 960, y: 900, w: 360, rot: -2, dx: 0, dy: 340, cue: 48, accent: RED },
];

const Dust: React.FC<{ dark?: boolean }> = ({ dark = false }) => {
  const f = useCurrentFrame();
  const particles = Array.from({ length: 18 }, (_, i) => ({ x: (i * 421 + 91) % 1920, y: (((i * 607 + 183) - f * (0.25 + (i % 4) * 0.08)) % 1080 + 1080) % 1080, size: 2 + (i % 3), opacity: 0.12 + (i % 4) * 0.045 }));
  return <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 18 }}>{particles.map((p, i) => <div key={i} style={{ position: 'absolute', left: p.x + Math.sin(f * 0.02 + i) * 10, top: p.y, width: p.size, height: p.size, borderRadius: '50%', background: dark ? PAPER : RED, opacity: p.opacity }} />)}</AbsoluteFill>;
};

const ArchiveShot: React.FC = () => {
  const f = useCurrentFrame();
  const crane = interpolate(f, [0, 58], [1.08, 1], { ...clamp, easing: smooth });
  const recede = fadeIn(f, 68, 84);
  return (
    <AbsoluteFill style={{ background: PAPER, overflow: 'hidden' }}>
      <Img src={staticFile('textures/home-archive.png')} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.12, filter: 'blur(3px) saturate(.7)' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 42%, rgba(255,255,255,.72), rgba(244,241,233,.9) 58%, rgba(238,232,222,.98))' }} />
      <div style={{ position: 'absolute', inset: 0, transform: `perspective(1400px) rotateX(${4 * (1 - recede)}deg) scale(${crane})`, transformOrigin: '50% 46%' }}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', color: 'rgba(9,11,15,.08)', fontFamily: SANS, fontWeight: 900, fontSize: 172, letterSpacing: '-0.1em' }}>ARCHIVE / 04</div>
        {FLY_CARDS.map((card) => {
          const t = interpolate(f, [card.cue, card.cue + 18], [0, 1], { ...clamp, easing: landing });
          const op = fadeIn(f, card.cue, card.cue + 4);
          const x = card.x - card.w / 2 + card.dx * (1 - t);
          const y = card.y - card.w * 0.28125 + card.dy * (1 - t);
          return <div key={card.src} style={{ position: 'absolute', left: x, top: y, width: card.w, height: card.w * 0.5625, opacity: op * (1 - recede * 0.14), transform: `rotate(${card.rot * (2 - t)}deg) scale(${1.1 - 0.1 * t})`, transformOrigin: 'center', overflow: 'hidden', border: `3px solid ${card.accent}`, boxShadow: `0 ${12 + 30 * (1 - t)}px ${24 + 44 * (1 - t)}px rgba(29,23,16,${0.12 + 0.12 * (1 - t)})` }}><Img src={staticFile(`textures/${card.src}`)} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} /></div>;
        })}
      </div>
      <Dust />
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', zIndex: 30, pointerEvents: 'none' }}>
        <div style={{ textAlign: 'center', opacity: fadeIn(f, 52, 78), transform: `translateY(${interpolate(f, [52, 78], [28, 0], clamp)}px)` }}>
          <div style={{ fontFamily: SERIF, fontSize: 142, fontWeight: 700, color: INK, letterSpacing: '-0.08em' }}>花辞树</div>
          <div style={{ width: 260, height: 6, background: RED, margin: '30px auto 26px' }} />
          <div style={{ fontFamily: MONO, fontSize: 26, letterSpacing: '0.14em', color: '#55514b' }}>BUILD THROUGH CODE, WORDS, EXPERIMENTS</div>
        </div>
      </AbsoluteFill>
      <Meta color={RED} top={70}>06 / ARCHIVE / ALL ACTIONS, ONE PLACE</Meta>
    </AbsoluteFill>
  );
};

const OutroShot: React.FC = () => {
  const f = useCurrentFrame();
  const pull = interpolate(f, [0, 65, 175], [1.02, 1, 1.035], { ...clamp, easing: smooth });
  const logo = fadeIn(f, 62, 82);
  return (
    <AbsoluteFill style={{ background: INK, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 45%, rgba(57,184,173,.18), transparent 38%), #090b0f' }} />
      <div style={{ position: 'absolute', inset: 0, transform: `perspective(1400px) rotateX(${3 * (1 - logo)}deg) scale(${pull})`, transformOrigin: '50% 45%' }}>
        {FLY_CARDS.map((card, i) => {
          const localCue = 8 + i * 4;
          const t = interpolate(f, [localCue, localCue + 20], [0, 1], { ...clamp, easing: landing });
          const op = fadeIn(f, localCue, localCue + 4);
          const finalX = i % 2 === 0 ? 380 + (i % 3) * 110 : 1540 - (i % 3) * 110;
          const finalY = i < 2 ? 270 : i < 4 ? 810 : 530;
          const x = finalX - card.w * 0.35 + card.dx * (1 - t) * 0.75;
          const y = finalY - card.w * 0.28125 + card.dy * (1 - t) * 0.75;
          return <div key={`${card.src}-outro`} style={{ position: 'absolute', left: x, top: y, width: card.w * 0.72, height: card.w * 0.72 * 0.5625, overflow: 'hidden', border: `2px solid ${card.accent}`, opacity: op * (1 - logo * 0.12), transform: `rotate(${card.rot * (2 - t)}deg) scale(${1.08 - 0.08 * t})`, boxShadow: '0 16px 34px rgba(0,0,0,.45)' }}><Img src={staticFile(`textures/${card.src}`)} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} /></div>;
        })}
      </div>
      <Dust dark />
      <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle at 50% 44%, rgba(255,245,220,${logo * 0.36}), transparent 34%)`, pointerEvents: 'none' }} />
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', zIndex: 30, pointerEvents: 'none' }}>
        <div style={{ textAlign: 'center', color: PAPER, opacity: logo, transform: `translateY(${interpolate(f, [62, 82], [26, 0], clamp)}px)` }}>
          <div style={{ fontFamily: SERIF, fontSize: 154, fontWeight: 700, letterSpacing: '-0.08em' }}>花辞树</div>
          <div style={{ height: 5, width: 360, background: RED, margin: '28px auto 28px' }} />
          <div style={{ fontFamily: SANS, fontSize: 54, fontWeight: 700, letterSpacing: '-0.04em' }}>以代码、文字与实验构建。</div>
          <div style={{ fontFamily: MONO, fontSize: 24, letterSpacing: '0.18em', color: TEAL, marginTop: 26 }}>SHENYE.SPACE / 2026</div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Boundary: React.FC<{ color: string }> = ({ color }) => {
  const f = useCurrentFrame();
  const a = interpolate(f, [0, 3, 8], [0, 0.9, 0], clamp);
  return <AbsoluteFill style={{ background: color, opacity: a, zIndex: 100, pointerEvents: 'none' }} />;
};

const Sfx: React.FC = () => {
  const hit = (from: number, src: string, volume: number, duration = 46) => <Sequence key={`${src}-${from}`} from={from} durationInFrames={duration}><Audio src={staticFile(`audio/${src}`)} volume={volume} /></Sequence>;
  return <><Audio src={staticFile('audio/house-vibez.mp3')} volume={0.32} />{hit(beatF(0), 'riser-cine.mp3', 0.18, 50)}{hit(beatF(8) - 3, 'whoosh-fast.mp3', 0.32, 38)}{hit(beatF(16) - 3, 'impact-deep-whoosh.mp3', 0.34, 42)}{hit(beatF(24) - 4, 'whoosh-fast.mp3', 0.36, 40)}{hit(beatF(36) - 3, 'typewriter-digital.mp3', 0.2, 46)}{hit(beatF(44) - 3, 'impact-deep-whoosh.mp3', 0.35, 42)}{hit(beatF(52) - 4, 'riser-cine.mp3', 0.22, 60)}{hit(beatF(64) - 4, 'impact-deep-whoosh.mp3', 0.46, 48)}{hit(beatF(70), 'shimmer-sparkle-sweep.mp3', 0.24, 46)}</>;
};

export const PersonalBlogPromo: React.FC = () => (
  <AbsoluteFill style={{ background: INK }}>
    <Sequence from={SHOTS.open.from} durationInFrames={SHOTS.open.to - SHOTS.open.from}><OpenShot /></Sequence>
    <Sequence from={SHOTS.hero.from} durationInFrames={SHOTS.hero.to - SHOTS.hero.from}><HeroShot /></Sequence>
    <Sequence from={SHOTS.choice.from} durationInFrames={SHOTS.choice.to - SHOTS.choice.from}><ChoiceShot /></Sequence>
    <Sequence from={SHOTS.projects.from} durationInFrames={SHOTS.projects.to - SHOTS.projects.from}><ProjectWallShot /></Sequence>
    <Sequence from={SHOTS.journal.from} durationInFrames={SHOTS.journal.to - SHOTS.journal.from}><JournalShot /></Sequence>
    <Sequence from={SHOTS.about.from} durationInFrames={SHOTS.about.to - SHOTS.about.from}><AboutShot /></Sequence>
    <Sequence from={SHOTS.archive.from} durationInFrames={SHOTS.archive.to - SHOTS.archive.from}><ArchiveShot /></Sequence>
    <Sequence from={SHOTS.outro.from} durationInFrames={SHOTS.outro.to - SHOTS.outro.from}><OutroShot /></Sequence>
    {[SHOTS.hero.from, SHOTS.choice.from, SHOTS.projects.from, SHOTS.journal.from, SHOTS.about.from, SHOTS.archive.from, SHOTS.outro.from].map((at, i) => <Sequence key={at} from={Math.max(0, at - 2)} durationInFrames={9}><Boundary color={[RED, TEAL, BLUE, PAPER, RED, TEAL, PAPER][i]} /></Sequence>)}
    <Sfx />
  </AbsoluteFill>
);
