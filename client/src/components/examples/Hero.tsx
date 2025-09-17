import Hero from '../Hero';

export default function HeroExample() {
  return (
    <Hero 
      onGetStarted={() => console.log('Get Started action triggered')}
      onWatchVideo={() => console.log('Watch Video action triggered')}
    />
  );
}