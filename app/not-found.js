import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="relative min-h-[80vh] flex items-center justify-center px-4 pt-20">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-primary/10 blur-[120px]" />
      <div className="relative text-center">
        <h1 className="text-[10rem] md:text-[14rem] font-black leading-none text-gradient-yellow select-none">404</h1>
        <p className="-mt-6 text-2xl md:text-3xl font-bold">This page took a detour</p>
        <p className="mt-3 text-muted-foreground max-w-md mx-auto">
          Even field reps get lost sometimes. Let&apos;s get you back on track.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/">
            <Button size="lg" className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 shadow-xl shadow-primary/30 h-12 px-8">
              <Home className="mr-2 h-4 w-4" /> Back Home
            </Button>
          </Link>
          <Link href="/contact">
            <Button size="lg" variant="outline" className="w-full sm:w-auto glass border-white/20 hover:bg-white/5 h-12 px-8">
              <ArrowLeft className="mr-2 h-4 w-4" /> Contact Support
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
