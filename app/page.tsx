"use client";

import { useEffect, useState } from "react";
import { useRouter } from 'next/navigation';
import { GalleryVerticalEnd } from "lucide-react";

export default function Home() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      setTimeout(() => {
        router.push('/feed');
      }, 500);
    }, 4500);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="flex w-full h-screen items-center justify-center bg-dark-300">
      <div className="flex flex-col items-center gap-4">
        <div className={`relative p-4 bg-blue-600 rounded-lg shadow-lg transition-all duration-700 ${isLoading ? 'scale-100' : 'scale-200 opacity-0'}`}>
          <GalleryVerticalEnd className="size-20 text-white animate-pulse" />
          <div className="absolute -inset-1 rounded-lg bg-blue-500 opacity-30 blur animate-pulse"></div>
        </div>
        
        <div className={`mt-6 transition-opacity duration-500 ${isLoading ? 'opacity-100' : 'opacity-0'}`}>
          <div className="flex gap-2">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}