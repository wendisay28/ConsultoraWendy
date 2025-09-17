import Process from '../Process';

export default function ProcessExample() {
  return (
    <Process onGetStarted={() => console.log('Get Started from Process section')} />
  );
}