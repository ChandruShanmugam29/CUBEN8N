import React, { useCallback, useState } from 'react';
import { Handle, Position, useReactFlow } from 'reactflow';

export default function RagNode({ id, data }) {
  const { setNodes } = useReactFlow();
  const [uploadStatus, setUploadStatus] = useState("idle"); // idle | uploading | done | error
  const [aiResponse, setAiResponse] = useState("");
  const [loading, setLoading] = useState(false);

  // 1. INPUT CHANGE HANDLER
  const onChange = useCallback((evt) => {
    const query = evt.target.value;
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === id) {
          return { ...node, data: { ...node.data, query } };
        }
        return node;
      })
    );
  }, [setNodes, id]);

  // 2. FILE UPLOAD HANDLER (Connects to Python Backend)
  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setUploadStatus("uploading");
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("http://127.0.0.1:8000/upload", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        setUploadStatus("done");
        alert("File Uploaded & AI Trained Successfully! 🧠");
      } else {
        setUploadStatus("error");
        alert("Upload Failed!");
      }
    } catch (error) {
      console.error(error);
      setUploadStatus("error");
      alert("Error connecting to Backend!");
    }
  };

  // 3. ASK AI HANDLER (Testing)
  const handleTestRun = async () => {
    if (!data.query) return alert("Please type a query first!");
    setLoading(true);
    setAiResponse("");

    try {
      const response = await fetch("http://127.0.0.1:8000/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: data.query }),
      });
      
      const result = await response.json();
      setAiResponse(result.answer);
    } catch (error) {
      alert("Error asking AI");
    }
    setLoading(false);
  };

  return (
    // Style: Special AI Look (Glassmorphism + Glow)
    <div className="rag-node" style={{
      background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)',
      color: 'white',
      borderRadius: '12px',
      border: '1px solid #4338ca',
      minWidth: '280px',
      boxShadow: '0 4px 15px rgba(67, 56, 202, 0.4)'
    }}>
      
      {/* Header */}
      <div style={{
        padding: '10px 15px',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        fontWeight: 'bold',
        fontSize: '14px'
      }}>
        <span>🤖</span> AI Brain (RAG)
      </div>

      {/* Body */}
      <div style={{ padding: '15px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        
        {/* Knowledge Source Upload */}
        <div style={{ background: 'rgba(255,255,255,0.1)', padding: '10px', borderRadius: '8px' }}>
          <label style={{display: 'block', marginBottom: '8px', color: '#a5b4fc', fontSize: '12px', fontWeight: '500'}}>
            📚 Knowledge Source (PDF):
          </label>
          
          <input 
            type="file" 
            accept=".pdf,.txt"
            onChange={handleFileUpload}
            style={{ fontSize: '11px', color: '#c7d2fe', width: '100%' }}
          />

          {/* Status Indicator */}
          {uploadStatus === "uploading" && <div style={{color: '#fbbf24', fontSize: '11px', marginTop: '5px'}}>⏳ Uploading & Training...</div>}
          {uploadStatus === "done" && <div style={{color: '#4ade80', fontSize: '11px', marginTop: '5px'}}>✅ Knowledge Indexed!</div>}
          {uploadStatus === "error" && <div style={{color: '#f87171', fontSize: '11px', marginTop: '5px'}}>❌ Failed. Check Backend.</div>}
        </div>

        {/* Query Input */}
        <div>
          <label style={{ fontSize: '12px', color: '#c7d2fe', marginBottom: '5px', display: 'block' }}>
            System Prompt / Query:
          </label>
          <textarea 
            className="nodrag"
            onChange={onChange}
            value={data.query || ''}
            placeholder="Ex: Summarize this document..."
            style={{
              width: '90%',
              background: 'rgba(0,0,0,0.3)',
              border: '1px solid #6366f1',
              borderRadius: '6px',
              color: 'white',
              padding: '8px',
              fontSize: '12px',
              resize: 'none',
              height: '60px',
              fontFamily: 'inherit'
            }}
          />
        </div>

        {/* Quick Test Button */}
        <button 
          onClick={handleTestRun}
          disabled={loading}
          style={{
            background: loading ? '#4b5563' : '#4f46e5',
            color: 'white',
            border: 'none',
            padding: '8px',
            borderRadius: '6px',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontSize: '12px',
            fontWeight: '600',
            transition: 'background 0.2s'
          }}
        >
          {loading ? "Thinking..." : "▶ Test AI Response"}
        </button>

        {/* AI Result Display */}
        {aiResponse && (
          <div style={{
            marginTop: '5px',
            background: 'rgba(0,0,0,0.4)',
            padding: '8px',
            borderRadius: '6px',
            fontSize: '11px',
            color: '#e0e7ff',
            maxHeight: '100px',
            overflowY: 'auto',
            borderLeft: '3px solid #4ade80'
          }}>
            <strong>AI:</strong> {aiResponse}
          </div>
        )}

      </div>

      {/* Inputs & Outputs */}
      <Handle type="target" position={Position.Left} style={{background: '#a5b4fc'}} />
      <Handle type="source" position={Position.Right} style={{background: '#a5b4fc'}} />
    </div>
  );
}