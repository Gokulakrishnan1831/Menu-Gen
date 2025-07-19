import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.hero}>
          <h1 className={styles.title}>
            MenuGen
          </h1>
          <p className={styles.subtitle}>
            AI-Powered Menu Generation and OCR Processing
          </p>
          <p className={styles.description}>
            Transform your restaurant menus with advanced AI technology. 
            Upload images, extract text, and generate beautiful menus instantly.
          </p>
        </div>

        <div className={styles.features}>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>📷</div>
            <h3>OCR Processing</h3>
            <p>Upload menu images and extract text with high accuracy</p>
            <Link href="/ocr-upload" className={styles.featureButton}>
              Try OCR
            </Link>
          </div>

          <div className={styles.feature}>
            <div className={styles.featureIcon}>🎨</div>
            <h3>AI Generation</h3>
            <p>Generate beautiful menu designs using Stable Diffusion</p>
            <Link href="/api/stable-diffusion" className={styles.featureButton}>
              Generate Menu
            </Link>
          </div>

          <div className={styles.feature}>
            <div className={styles.featureIcon}>⚡</div>
            <h3>Fast Processing</h3>
            <p>Quick and efficient menu processing with modern AI</p>
            <Link href="/ocr-upload" className={styles.featureButton}>
              Get Started
            </Link>
          </div>
        </div>

        <div className={styles.ctas}>
          <Link href="/ocr-upload" className={styles.primary}>
            Start Processing
          </Link>
          <Link href="/api/stable-diffusion" className={styles.secondary}>
            View API
          </Link>
        </div>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <p>© 2024 MenuGen - AI-Powered Menu Processing</p>
          <div className={styles.footerLinks}>
            <Link href="/ocr-upload">OCR Upload</Link>
            <Link href="/api/ocr">OCR API</Link>
            <Link href="/api/stable-diffusion">Generation API</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
