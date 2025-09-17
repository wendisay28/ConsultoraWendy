import Services from '../Services';

export default function ServicesExample() {
  return (
    <Services onServiceSelect={(serviceId) => console.log('Service selected:', serviceId)} />
  );
}