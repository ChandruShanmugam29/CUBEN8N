import React from 'react';
import { Handle, Position } from 'reactflow';

export default function CustomNode({ data }) {
  // Check if it's the "Highlight" node (Rainbow Border) or "Placeholder"
  const isHighlight = data.isHighlight;
  const isPlaceholder = data.isPlaceholder;

  return (
    <div 
      className={`custom-node-style ${isHighlight ? 'node-highlight' : ''}`}
      style={{ opacity: isPlaceholder ? 0.6 : 1, borderStyle: isPlaceholder ? 'dashed' : 'solid' }}
    >
      {/* Input Handle */}
      <Handle type="target" position={Position.Top} style={{ background: '#cbd5e1' }} />
      
      <div className="node-header">
        <span style={{ background: isHighlight ? '#e0e7ff' : '#f3f4f6', padding: '4px', borderRadius: '4px' }}>
          {data.icon}
        </span>
        <span>{data.title}</span>
      </div>
      
      <div className="node-desc">
        {data.desc}
      </div>

      {/* Output Handle */}
      <Handle type="source" position={Position.Bottom} style={{ background: '#cbd5e1' }} />
    </div>
  );
}