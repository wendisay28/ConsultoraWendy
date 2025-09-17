import Header from '../Header';

export default function HeaderExample() {
  return (
    <div className="min-h-screen bg-background">
      <Header onNavigate={(section) => console.log('Navigate to:', section)} />
      <div className="pt-20 p-8">
        <h2 className="text-2xl font-bold mb-4">Header Component Demo</h2>
        <p className="text-muted-foreground mb-4">
          Scroll down to see the header background change effect.
        </p>
        <div className="space-y-8">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="p-4 border rounded-lg">
              <h3 className="font-semibold">Content Block {i + 1}</h3>
              <p className="text-muted-foreground">This is sample content to demonstrate scrolling behavior.</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}