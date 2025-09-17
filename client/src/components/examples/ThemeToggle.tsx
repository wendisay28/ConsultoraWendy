import ThemeToggle from '../ThemeToggle';

export default function ThemeToggleExample() {
  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Theme Toggle Demo</h2>
          <p className="text-muted-foreground">Click the button to switch between light and dark mode</p>
        </div>
        <ThemeToggle />
      </div>
      
      <div className="grid gap-4">
        <div className="p-4 bg-card border rounded-lg">
          <h3 className="font-semibold mb-2">Sample Card</h3>
          <p className="text-muted-foreground">This card shows how content looks in different themes.</p>
        </div>
        
        <div className="p-4 bg-primary text-primary-foreground rounded-lg">
          <h3 className="font-semibold mb-2">Primary Card</h3>
          <p>This card uses primary colors that adapt to the theme.</p>
        </div>
      </div>
    </div>
  );
}