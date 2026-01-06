import React, { useCallback } from 'react';
import { Handle, Position, useReactFlow } from 'reactflow';

export default function MessageNode({ id, data }) {
  const { setNodes } = useReactFlow();

  // Input change aana udane state update agura logic
  const onChange = useCallback((evt) => {
    const text = evt.target.value;
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === id) {
          return {
            ...node,
            data: { ...node.data, text },
          };
        }
        return node;
      })
    );
  }, [setNodes, id]);

  return (
    <div className="message-node">
      {/* Node Header */}
      <div className="node-header">
        <span style={{ fontSize: '16px' }}>💬</span> Send Slack Message
      </div>

      {/* Node Body with Input */}
      <div className="node-body">
        <label>Message Text:</label>
        <input 
          id="text" 
          name="text" 
          onChange={onChange} 
          className="nodrag" 
          value={data.text || ''} 
          placeholder="Type your message..." 
        />
      </div>

      {/* Connecting Dots (Handles) with enhanced styling */}
      <Handle 
        type="target" 
        position={Position.Left} 
        style={{
          width: '10px',
          height: '10px',
          background: '#666666',
          border: '2px solid white',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.2)'
        }}
      />
      <Handle 
        type="source" 
        position={Position.Right} 
        style={{
          width: '10px',
          height: '10px',
          background: '#666666',
          border: '2px solid white',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.2)'
        }}
      />
    </div>
  );
}