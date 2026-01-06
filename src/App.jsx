import React, { useState, useCallback } from 'react';
import ReactFlow, { 
  addEdge, 
  Background, 
  Controls, 
  useNodesState, 
  useEdgesState,
  MarkerType
} from 'reactflow';
import 'reactflow/dist/style.css';

import CustomNode from './CustomNode';

const nodeTypes = { custom: CustomNode };

// Initial Setup
const initialNodes = [
  { 
    id: '1', type: 'custom', position: { x: 250, y: 50 }, 
    data: { title: 'Trigger', desc: 'Agent starts when user sends a chat message', icon: '⚡' } 
  },
  { 
    id: '2', type: 'custom', position: { x: 250, y: 200 }, 
    data: { title: 'Plan & execute steps', desc: 'Let AI decide which actions to use to respond to the user', icon: '🤖', isHighlight: true } 
  },
  { 
    id: 'placeholder', type: 'custom', position: { x: 250, y: 350 }, 
    data: { title: 'Select step', desc: 'Choose an action...', icon: '➕', isPlaceholder: true } 
  },
];

const initialEdges = [
  { id: 'e1-2', source: '1', target: '2', markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e2-p', source: '2', target: 'placeholder', markerEnd: { type: MarkerType.ArrowClosed } },
];

export default function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [inputText, setInputText] = useState("");

  const onConnect = useCallback((params) => setEdges((eds) => addEdge(params, eds)), [setEdges]);

  // 🔥 CORE LOGIC: Creates Nodes based on text
  const processCommand = (command) => {
    const text = command.toLowerCase();
    let newNodeData = null;

    // 1. Detect Intent
    if (text.includes("email") || text.includes("gmail")) {
      newNodeData = { title: 'Send Email', desc: 'Send a formatted email via Gmail', icon: '📧' };
    } else if (text.includes("slack") || text.includes("message")) {
      newNodeData = { title: 'Slack Notification', desc: 'Post a message to #general channel', icon: '💬' };
    } else if (text.includes("pdf") || text.includes("read")) {
      newNodeData = { title: 'Read PDF', desc: 'Extract text from uploaded document', icon: '📄' };
    } else if (text.includes("approval")) {
      newNodeData = { title: 'Wait for Approval', desc: 'Pause workflow until manager approves', icon: 'yg' };
    }

    if (!newNodeData) return; // Command puriyala na return

    // 2. Insert Node Logic
    setNodes((nds) => {
      const placeholderNode = nds.find(n => n.id === 'placeholder');
      const lastRealNodeY = placeholderNode ? placeholderNode.position.y : 400;
      
      const newId = `${nds.length + 1}`;

      const newNode = {
        id: newId,
        type: 'custom',
        position: { x: 250, y: lastRealNodeY }, 
        data: newNodeData
      };

      const updatedPlaceholder = placeholderNode ? {
          ...placeholderNode,
          position: { x: 250, y: lastRealNodeY + 150 }
      } : null;

      const activeNodes = nds.filter(n => n.id !== 'placeholder');
      return updatedPlaceholder ? [...activeNodes, newNode, updatedPlaceholder] : [...activeNodes, newNode];
    });

    // 3. Connect Edges
    setEdges((eds) => {
      const activeEdges = eds.filter(e => e.target !== 'placeholder');
      const lastNodeId = nodes[nodes.length - 2].id;
      const newId = `${nodes.length + 1}`;

      return [
          ...activeEdges,
          { id: `e${lastNodeId}-${newId}`, source: lastNodeId, target: newId, markerEnd: { type: MarkerType.ArrowClosed } },
          { id: `e${newId}-p`, source: newId, target: 'placeholder', markerEnd: { type: MarkerType.ArrowClosed } }
      ];
    });
  };

  // Handle Enter Key
  const handleChatSubmit = (e) => {
    if (e.key === 'Enter' && inputText.trim() !== "") {
      processCommand(inputText);
      setInputText(""); // Clear box
    }
  };

  // Handle Chip Click
  const handleChipClick = (text) => {
    processCommand(text);
  };

  return (
    <div className="app-layout">
      
      {/* 1. SIDEBAR */}
      <div className="icon-sidebar">
        <div className="logo">🌀</div>
        <div className="nav-icon active">🏠</div>
        <div className="nav-icon">💬</div>
        <div className="nav-icon">🤖</div>
        <div className="nav-icon">👥</div>
      </div>

      {/* 2. CHAT BUILDER */}
      <div className="chat-builder">
        <div className="chat-header">
          <h2>Welcome back, Chandru</h2>
          <p>I'm here to help you modify your agent. Simply describe which steps you want to add.</p>
          
          {/* Helper Chips (Clickable Now) */}
          <div className="chip-container">
             <button className="chip-btn" onClick={() => handleChipClick("Add email step")}>+ Send Email</button>
             <button className="chip-btn" onClick={() => handleChipClick("Read PDF file")}>+ Read PDF</button>
             <button className="chip-btn" onClick={() => handleChipClick("Send Slack message")}>+ Slack Message</button>
          </div>
        </div>

        {/* Input Area (Fixed at Bottom) */}
        <div className="chat-input-area">
          <input 
            type="text" 
            className="chat-input-box" 
            placeholder="Describe what you want to build... (Press Enter)" 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleChatSubmit}
          />
        </div>
      </div>

      {/* 3. CANVAS */}
      <div className="canvas-area">
        <div className="top-bar">
          <span className="top-btn">Manage</span>
          <span className="top-btn">Preview</span>
          <span className="top-btn">Share</span>
          <span className="top-btn publish">Publish</span>
        </div>

        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
        >
          <Background color="#f8fafc" gap={20} size={1} />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  );
}