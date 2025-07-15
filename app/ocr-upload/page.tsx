"use client";
import React, { useState } from "react";

export default function OCRUploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFile(e.target.files?.[0] || null);
    setText("");
    setError("");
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
      <input type="file" accept="image/*" onChange={handleFileChange} />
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
        input[type='file'] {
          margin: 16px 0;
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