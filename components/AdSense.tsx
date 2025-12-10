"use client";

import { useEffect, useRef, useState } from "react";

interface AdSenseProps {
  /**
   * 広告スロットID（data-ad-slot）
   */
  adSlot?: string;
  /**
   * 広告フォーマット（data-ad-format）
   */
  adFormat?: string;
  /**
   * 全幅レスポンシブ広告かどうか（data-full-width-responsive）
   */
  fullWidthResponsive?: boolean;
  /**
   * 広告スタイル
   */
  style?: React.CSSProperties;
  /**
   * 広告の表示位置を示すクラス名
   */
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle: unknown[];
  }
}

/**
 * Google AdSense広告コンポーネント
 *
 * @example
 * ```tsx
 * <AdSense
 *   adSlot="1234567890"
 *   adFormat="auto"
 *   fullWidthResponsive={true}
 * />
 * ```
 */
export default function AdSense({
  adSlot = "",
  adFormat = "auto",
  fullWidthResponsive = true,
  style = { display: "block" },
  className = "",
}: AdSenseProps) {
  const isAdPushed = useRef(false);
  const [isLocalhost, setIsLocalhost] = useState(false);

  useEffect(() => {
    // localhost判定
    if (typeof window !== "undefined") {
      setIsLocalhost(
        window.location.hostname === "localhost" ||
        window.location.hostname === "127.0.0.1"
      );
    }

    // 既にpushされている場合はスキップ
    if (isAdPushed.current) return;

    try {
      if (typeof window !== "undefined") {
        // 少し遅延させて、DOMが完全にレンダリングされてから実行
        const timer = setTimeout(() => {
          (window.adsbygoogle = window.adsbygoogle || []).push({});
          isAdPushed.current = true;
        }, 100);

        return () => clearTimeout(timer);
      }
    } catch (error) {
      console.error("AdSense error:", error);
    }
  }, []);

  return (
    <div className={`adsense-container ${className}`} style={{ width: "100%", minWidth: "300px", position: "relative" }}>
      {/* 開発環境用プレースホルダー */}
      {isLocalhost && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(200, 200, 200, 0.2)",
            border: "2px dashed rgba(150, 150, 150, 0.5)",
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: style.minHeight || "90px",
            zIndex: 1,
            pointerEvents: "none",
          }}
        >
          <div style={{ textAlign: "center", color: "rgba(100, 100, 100, 0.7)", fontSize: "14px" }}>
            <div style={{ fontSize: "24px", marginBottom: "8px" }}>📢</div>
            <div>広告表示エリア（開発環境）</div>
            <div style={{ fontSize: "12px", marginTop: "4px" }}>本番環境で広告が表示されます</div>
          </div>
        </div>
      )}

      <ins
        className="adsbygoogle"
        style={style}
        data-ad-client="ca-pub-4018631256481428"
        data-ad-slot={adSlot}
        data-ad-format={adFormat}
        data-full-width-responsive={fullWidthResponsive ? "true" : "false"}
      />
    </div>
  );
}
