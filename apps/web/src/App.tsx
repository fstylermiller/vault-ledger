import { useState } from "react";

type UploadResult = {
  docId: string;
  fileName: string;
  chunkCount?: number;
  warning?: string;
};

type Message = {
  role: "user" | "assistant";
  content: string;
  sources?: string[];
};

const defaultMessage: Message = {
  role: "assistant",
  content:
    "Upload financial statements, reports, or notes, then ask questions. Answers stay on your machine."
};

const App = () => {
  const [uploads, setUploads] = useState<UploadResult[]>([]);
  const [messages, setMessages] = useState<Message[]>([defaultMessage]);
  const [question, setQuestion] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [isAsking, setIsAsking] = useState(false);

  const handleUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) {
      return;
    }

    setIsUploading(true);
    try {
      const formData = new FormData();
      Array.from(files).forEach((file) => {
        formData.append("files", file);
      });

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData
      });

      if (!response.ok) {
        throw new Error("Upload failed");
      }

      const data = await response.json();
      setUploads(data.results || []);
    } catch (error) {
      setMessages((current) => [
        ...current,
        { role: "assistant", content: "Upload failed. Check the API logs." }
      ]);
    } finally {
      setIsUploading(false);
    }
  };

  const handleAsk = async () => {
    if (!question.trim()) {
      return;
    }

    const prompt = question.trim();
    setQuestion("");
    setIsAsking(true);

    setMessages((current) => [
      ...current,
      { role: "user", content: prompt }
    ]);

    try {
      const response = await fetch("/api/query", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ question: prompt })
      });

      if (!response.ok) {
        throw new Error("Query failed");
      }

      const data = await response.json();
      setMessages((current) => [
        ...current,
        { role: "assistant", content: data.answer, sources: data.sources }
      ]);
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: "Something went wrong. Make sure the API and Ollama are running."
        }
      ]);
    } finally {
      setIsAsking(false);
    }
  };

  return (
    <div className="page">
      <header className="hero">
        <div>
          <p className="eyebrow">Local AI Financial Assistant</p>
          <h1>Private answers from your own financial files.</h1>
          <p className="subhead">
            Runs on your machine with Ollama + Qdrant. Upload statements, tax
            docs, or PDFs and ask questions in plain language.
          </p>
        </div>
        <div className="stats">
          <div>
            <span>Models</span>
            <strong>Ollama Local</strong>
          </div>
          <div>
            <span>Vector DB</span>
            <strong>Qdrant</strong>
          </div>
          <div>
            <span>Privacy</span>
            <strong>100% Local</strong>
          </div>
        </div>
      </header>

      <section className="panel">
        <div className="upload">
          <div>
            <h2>Upload</h2>
            <p>
              Supported: PDF, TXT, PNG, JPG. Scanned documents will use OCR and
              may take longer.
            </p>
          </div>
          <label className="upload-btn">
            <input
              type="file"
              multiple
              accept=".pdf,.txt,.png,.jpg,.jpeg"
              onChange={(event) => handleUpload(event.target.files)}
              disabled={isUploading}
            />
            {isUploading ? "Indexing..." : "Choose files"}
          </label>
          <div className="upload-list">
            {uploads.length === 0 && (
              <p className="muted">No files indexed yet.</p>
            )}
            {uploads.map((upload) => (
              <div key={upload.docId} className="upload-item">
                <div>
                  <strong>{upload.fileName}</strong>
                  <span>
                    {upload.warning
                      ? upload.warning
                      : `${upload.chunkCount || 0} chunks`}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="chat">
          <div className="chat-header">
            <h2>Ask</h2>
            <p>
              Questions stay local. Responses are informational and not
              financial advice.
            </p>
          </div>
          <div className="chat-body">
            {messages.map((message, index) => (
              <div key={index} className={`message ${message.role}`}>
                <p>{message.content}</p>
                {message.sources && message.sources.length > 0 && (
                  <div className="sources">
                    Sources: {message.sources.join(", ")}
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="chat-input">
            <input
              type="text"
              placeholder="Ask about cash flow, categories, trends..."
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              disabled={isAsking}
            />
            <button onClick={handleAsk} disabled={isAsking}>
              {isAsking ? "Thinking..." : "Ask"}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default App;
