import Link from 'next/link';
import Header from '@/components/header'; // @ defined in jsconfig.json

export default function Home() {
  return (
    <main>
      <Header />
      <p>🔥 Let&apos;s get started! 🔥</p>
      <p><Link href="/about">Go to About Page</Link></p>  
    </main>
    
  );
}
