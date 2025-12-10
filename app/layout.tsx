import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { AppProvider } from "@/contexts/AppContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import ThemeToggle from "@/components/ThemeToggle";

export const metadata: Metadata = {
  title: "ボウリングスコア計算アプリ | 無料オンラインスコア管理ツール",
  description: "ボウリングのスコアを簡単に記録・管理できる無料Webアプリ。個人・チーム戦対応、統計機能付き。スマホ・PCで使えるオンラインスコアブック。ダークモード対応。",
  keywords: ["ボウリング", "スコア", "計算", "記録", "管理", "アプリ", "無料", "オンライン", "チーム", "統計", "bowling", "score"],
  authors: [{ name: "Bowling Score Tracker" }],
  creator: "Bowling Score Tracker",
  publisher: "Bowling Score Tracker",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://bowling-score.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "ボウリングスコア計算アプリ | 無料オンラインスコア管理ツール",
    description: "ボウリングのスコアを簡単に記録・管理。個人・チーム戦対応、統計機能付き。",
    url: 'https://bowling-score.app',
    siteName: 'Bowling Score Tracker',
    locale: 'ja_JP',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "ボウリングスコア計算アプリ",
    description: "ボウリングのスコアを簡単に記録・管理。個人・チーム戦対応、統計機能付き。",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'ボウリングスコア計算アプリ',
    alternateName: 'Bowling Score Tracker',
    description: 'ボウリングのスコアを簡単に記録・管理できる無料Webアプリ。個人・チーム戦対応、統計機能付き。',
    applicationCategory: 'SportsApplication',
    operatingSystem: 'Web Browser',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'JPY',
    },
    featureList: [
      '個人スコア記録',
      'チームスコア管理',
      '統計分析機能',
      'ダークモード対応',
      'レスポンシブデザイン'
    ],
    inLanguage: 'ja',
  };

  return (
    <html lang="ja">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {/* Google AdSense Script */}
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4018631256481428"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />

        <ThemeProvider>
          <AppProvider>
            <div className="min-h-screen flex flex-col">
              {/* ヘッダー */}
              <header className="sticky top-0 z-40 backdrop-blur-sm" style={{ background: 'var(--bg-primary)' }}>
                <div className="container mx-auto px-6 py-5">
                  <div className="card-clay-sm px-6 py-3">
                    <h1 className="text-2xl font-bold text-center text-gradient">
                      🎳 ボウリングスコア計算
                    </h1>
                  </div>
                </div>
              </header>

              {/* メインコンテンツ */}
              <main className="flex-1 container mx-auto px-6 py-6">
                {children}
              </main>

              {/* フッター */}
              <footer className="py-6" style={{ background: 'var(--bg-primary)' }}>
                <div className="container mx-auto px-6 text-center">
                  <p className="text-text-secondary text-sm">
                    Bowling Score Tracker - 無料オンラインボウリングスコア管理ツール
                  </p>
                </div>
              </footer>

              {/* Theme Toggle Button */}
              <ThemeToggle />
            </div>
          </AppProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
