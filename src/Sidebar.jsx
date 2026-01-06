import React from 'react';

export default function Sidebar() {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside>
      {/* Brand Header Updated */}
      <div className="brand-header">
        <div className="brand-logo">C</div> {/* Logo changed to 'C' for Cube */}
        <div className="brand-name">CubeFlow</div> {/* Name Updated */}
      </div>

      <div className="menu-section">
        <div className="menu-label">Workflow Components</div>
        
        <div className="dndnode" onDragStart={(event) => onDragStart(event, 'input')} draggable>
          <span className="sidebar-icon">⚡</span> Trigger (Webhook)
        </div>
        
        <div className="dndnode" onDragStart={(event) => onDragStart(event, 'messageNode')} draggable>
          <span className="sidebar-icon">💬</span> Slack Message
        </div>
        
        <div className="dndnode" onDragStart={(event) => onDragStart(event, 'output')} draggable>
           <span className="sidebar-icon">✉️</span> Send Email
        </div>

        <div style={{ margin: '20px 0', borderTop: '1px solid var(--glean-border)' }}></div>
        <div className="menu-label">Intelligence</div>

        <div 
          className="dndnode ai-agent" 
          onDragStart={(event) => onDragStart(event, 'ragNode')} 
          draggable
        >
          <span className="sidebar-icon">🤖</span> AI RAG Agent
        </div>
      </div>
    </aside>
  );
}