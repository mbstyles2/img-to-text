import React, { useState } from "react";

function Contain() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const allowedTypes = [
    "image/jpeg",
    "image/jpg",
    "image/png"
   
  ];

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;

    if (!allowedTypes.includes(selected.type)) {
      setError("❌ Unsupported file type. Please upload JPG, PNG, GIF, JFIF, HEIC, or PDF.");
      setFile(null);
      setPreview(null);
      return;
    }

    setError("");
    setFile(selected);

    // Only show preview for images
    if (selected.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = () => setPreview(reader.result);
      reader.readAsDataURL(selected);
    } else {
      setPreview(null);
    }
  };

  const handleRemove = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
    setError("");
  };

  const handleConvert = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    try {
      setLoading(true);
      setError("");
// fetch
      const response = await fetch(
        "https://pdf-toolkit-api.onrender.com/api/image-to-text",
        {
          method: "POST",
          body: formData,
        }
      );
      console.error(response);
        console.log(formData);
      if (!response.ok) {
        throw new Error("Server returned an error");
      }

      const data = await response.json();

      // ✅ Handle the API’s text output
      setResult(data.text || data);
    } catch (err) {
      console.error(err);
      setError("⚠️ Upload failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>Image to Text Converter</h1>
      <p>An online image to text converter to extract text from images.</p>

      <div className="file">
        <label>Drop, Upload or Paste Images</label>
        <p>Supported formats: JPG, PNG, GIF, JFIF, HEIC, PDF</p>

        <form>
          <input
            type="file"
            accept=".jpg,.jpeg,.png,.gif,.jfif,.heic,.pdf"
            onChange={handleFileChange}
          />
        </form>

        <p style={{ color: "red" }}>{error}</p>

        {preview && (
          <div className="preview">
            <img
              src={preview}
              alt="preview"
              style={{ width: "200px", height: "auto", borderRadius: "12px" }}
            />
          </div>
        )}

        {file && (
          <div className="up">
            <p>Selected: {file.name}</p>
            <button onClick={handleConvert} className="convert" disabled={loading}>
              {loading ? "Converting..." : "Convert"}
            </button>
            <button onClick={handleRemove} className="remove" style={{ marginLeft: "10px" }}>
              Remove
            </button>
          </div>
        )}

        {result && (
          <div className="result">
            <h3>Extracted Text:</h3>
            <pre
             style={{
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
              overflowWrap: "break-word",
              maxWidth: "100%",
            }}
            >{typeof result === "string" ? result : JSON.stringify(result, null, 2)}</pre>
          </div>
        )}
      </div>

      <div className="option">
        <span className="card">PDF to Word</span>
        <span className="card">PDF to Excel</span>
        <span className="card">Word to PDF</span>
      </div>
    </div>
  );
}

export default Contain;
