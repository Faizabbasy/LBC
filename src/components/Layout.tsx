import type { ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollProgressLine } from './MotionPrimitives';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-white pb-[68px] text-[#111317] lg:pb-0">
      <ScrollProgressLine />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
