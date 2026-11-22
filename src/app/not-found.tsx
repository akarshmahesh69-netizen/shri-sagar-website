import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="bg-cream text-charcoal on-cream min-h-[70svh] flex items-center">
      <div className="container py-32">
        <p className="text-terracotta font-semibold mb-4">Wrong turn</p>
        <h1 className="display display-lg max-w-[12ch]">That page is not on the route.</h1>
        <p className="lede mt-6 text-charcoal/70">Head back to the start, or go straight to the menu.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/" variant="dark" arrow>Back home</Button>
          <Button href="/menu" variant="outline" onLight>See the menu</Button>
        </div>
      </div>
    </section>
  );
}
