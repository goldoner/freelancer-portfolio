import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ui/theme-provider";
import { LanguageProvider } from "@/components/ui/language-provider";
import { MotionProvider } from "@/components/ui/motion-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const BASE_URL = "https://aleksandr-grek.netlify.app";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: "Aleksandr Grek — Senior Software Engineer · Java / Spring Boot",
  description:
    "Senior Software Engineer in Vienna, Austria with 7 years in Java and Spring Boot. Microservices, Kafka-based event-driven architecture and OpenShift. Acting technical lead at Wüstenrot, formerly Porsche Informatik.",
  keywords: [
    "senior software engineer Vienna",
    "Java Spring Boot engineer Austria",
    "tech lead Java Vienna",
    "microservices architect Austria",
    "Apache Kafka event-driven architecture",
    "OpenShift Kubernetes engineer",
    "backend engineer Vienna",
    "full-stack engineer Austria",
    "Angular Java developer",
    "Aleksandr Grek",
  ],
  authors: [{ name: "Aleksandr Grek", url: BASE_URL }],
  creator: "Aleksandr Grek",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Aleksandr Grek — Senior Software Engineer · Java / Spring Boot",
    description:
      "Senior Software Engineer · Java · Spring Boot · Kafka · OpenShift. Acting technical lead. Vienna, Austria.",
    type: "website",
    url: BASE_URL,
    siteName: "Aleksandr Grek",
    locale: "en_US",
    images: [
      {
        url: "/Personal Icon.png",
        width: 400,
        height: 400,
        alt: "Aleksandr Grek",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Aleksandr Grek — Senior Software Engineer · Java / Spring Boot",
    description:
      "Senior Software Engineer · Java · Spring Boot · Kafka · OpenShift. Acting technical lead. Vienna, Austria.",
    images: ["/Personal Icon.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  verification: {
    google: "vWxtaCH0qX7htNhgc0pc7RpcKVQuh9KarUvUYCUqy74",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Aleksandr Grek",
  jobTitle: "Senior Software Engineer",
  description:
    "Senior Software Engineer in Vienna, Austria with 7 years in Java and Spring Boot. Microservices, Kafka-based event-driven architecture and OpenShift. Acting technical lead at Wüstenrot, formerly Porsche Informatik.",
  url: BASE_URL,
  email: "goldoner@gmail.com",
  sameAs: [
    "https://github.com/goldoner",
    "https://www.linkedin.com/in/aleksandr-grek-79137b1a8/",
    "https://t.me/goldoner",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Vienna",
    addressCountry: "AT",
  },
  knowsAbout: [
    "Java",
    "Spring Boot",
    "Microservices",
    "Event-Driven Architecture",
    "Apache Kafka",
    "RabbitMQ",
    "OpenShift",
    "Kubernetes",
    "Angular",
    "TypeScript",
    "Domain-Driven Design",
    "PostgreSQL",
    "CI/CD",
  ],
  knowsLanguage: ["en", "de", "ru"],
  worksFor: {
    "@type": "Organization",
    name: "Wüstenrot",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Vienna",
      addressCountry: "AT",
    },
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of Salzburg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <meta name="theme-color" content="#ffffff" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white dark:bg-black">
        <LanguageProvider>
          <ThemeProvider>
            <MotionProvider>{children}</MotionProvider>
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
