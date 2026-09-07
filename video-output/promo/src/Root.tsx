import { Composition } from 'remotion';
import { PersonalBlogPromo, TOTAL } from './Promo';

export const Root: React.FC = () => {
  return (
    <Composition
      id="PersonalBlogPromo"
      component={PersonalBlogPromo}
      durationInFrames={TOTAL}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
