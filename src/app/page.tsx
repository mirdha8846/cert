import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { GraduationCap, ShieldCheck, Star } from 'lucide-react';
import { Logo } from '@/components/logo';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image');

  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Logo />
        <div className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Sign Up</Link>
          </Button>
        </div>
      </header>

      <main className="flex-grow">
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-primary">
                Solana Credentials
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                The future of academic verification is here. Securely mint, manage, and verify student credentials as NFTs on the Solana blockchain.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <Link href="/signup">Get Started for Free</Link>
                </Button>
                <Button size="lg" variant="outline">
                  Learn More
                </Button>
              </div>
            </div>
            <div className="relative h-64 md:h-auto md:aspect-[4/3] rounded-lg overflow-hidden shadow-2xl shadow-primary/20">
              {heroImage && (
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={heroImage.imageHint}
                />
              )}
               <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent"></div>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl font-bold">Why Solana Credentials?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Prevent fraud, streamline verification, and empower students with true ownership of their academic achievements.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="text-center">
                <CardContent className="p-8 space-y-4">
                  <div className="mx-auto bg-accent rounded-full h-16 w-16 flex items-center justify-center">
                    <ShieldCheck className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">Tamper-Proof Records</h3>
                  <p className="text-muted-foreground">
                    Leverage blockchain technology to create academic records that are immutable and permanently verifiable.
                  </p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-8 space-y-4">
                  <div className="mx-auto bg-accent rounded-full h-16 w-16 flex items-center justify-center">
                    <GraduationCap className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">Student Ownership</h3>
                  <p className="text-muted-foreground">
                    Issue credentials directly to students' wallets, giving them control and ownership of their achievements.
                  </p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-8 space-y-4">
                  <div className="mx-auto bg-accent rounded-full h-16 w-16 flex items-center justify-center">
                    <Star className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">Instant Verification</h3>
                  <p className="text-muted-foreground">
                    Employers and institutions can verify credentials in seconds, without needing to contact the issuing college.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Solana Credentials. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
