"use client";
import React, { useState, useRef } from "react";

export default function OCRUploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFile(e.target.files?.[0] || null);
    setText("");
    setError("");
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
      setText("");
      setError("");
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  };

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select an image file.");
      return;
    }
    setLoading(true);
    setError("");
    setText("");
    const formData = new FormData();
    formData.append("image", file);
    try {
      const res = await fetch("/api/ocr", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (res.ok) {
        setText(data.text);
      } else {
        setError(data.error || "Failed to extract text.");
      }
    } catch (err) {
      setError("An error occurred while uploading.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ocr-container">
      <h1>Image OCR Upload</h1>
      <div
        className={`drop-area${dragActive ? " drag-active" : ""}`}
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        tabIndex={0}
        role="button"
        aria-label="Upload image by drag and drop or click"
      >
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          ref={inputRef}
          style={{ display: "none" }}
        />
        {file ? (
          <span>Selected: {file.name}</span>
        ) : (
          <span>Drag & drop an image here, or click to select</span>
        )}
      </div>
      <button onClick={handleUpload} disabled={loading}>
        {loading ? "Processing..." : "Extract Text"}
      </button>
      {error && <div className="error">{error}</div>}
      {text && (
        <div className="result">
          <h2>Extracted Text:</h2>
          <pre>{text}</pre>
        </div>
      )}
      <style jsx>{`
        .ocr-container {
          max-width: 400px;
          margin: 40px auto;
          padding: 24px;
          border: 1px solid #ddd;
          border-radius: 8px;
          background: #fafafa;
          box-shadow: 0 2px 8px rgba(0,0,0,0.04);
          text-align: center;
        }
        .drop-area {
          border: 2px dashed #0070f3;
          border-radius: 8px;
          padding: 32px 16px;
          margin: 16px 0;
          background: #f0f8ff;
          color: #0070f3;
          cursor: pointer;
          transition: background 0.2s, border-color 0.2s;
          outline: none;
        }
        .drop-area.drag-active {
          background: #e6f7ff;
          border-color: #005bb5;
        }
        .drop-area:focus {
          border-color: #005bb5;
        }
        button {
          padding: 8px 20px;
          background: #0070f3;
          color: #fff;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          font-size: 16px;
        }
        button:disabled {
          background: #aaa;
          cursor: not-allowed;
        }
        .error {
          color: #c00;
          margin-top: 12px;
        }
        .result {
          margin-top: 24px;
          text-align: left;
        }
        pre {
          background: #f4f4f4;
          padding: 12px;
          border-radius: 4px;
          white-space: pre-wrap;
        }
      `}</style>
    </div>
  );
} 