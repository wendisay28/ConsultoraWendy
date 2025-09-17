import Footer from '../Footer';

export default function FooterExample() {
  return (
    <div className="min-h-screen bg-background">
      <div className="p-8">
        <h2 className="text-2xl font-bold mb-4">Footer Component Demo</h2>
        <p className="text-muted-foreground mb-4">
          This shows the footer component. Scroll down to see it in context.
        </p>
        <div className="space-y-8">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="p-4 border rounded-lg">
              <h3 className="font-semibold">Content Section {i + 1}</h3>
              <p className="text-muted-foreground">Sample content to show page length before footer.</p>
            </div>
          ))}
        </div>
      </div>
      <Footer onScrollToTop={() => console.log('Scroll to top from footer')} />
    </div>
  );
}