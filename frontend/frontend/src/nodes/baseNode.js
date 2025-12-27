// BaseNode.js
import { Handle, Position } from 'reactflow';

export const BaseNode = ({ id, data, title, children, inputs = [], outputs = [] }) => {
  return (
    <div className="node-card">
      <div className="node-header">
        <span>{title}</span>
      </div>
      <div className="node-content">
        {children}
      </div>

      {/* Input Handles (Left) */}
      {inputs.map((input, index) => (
        <Handle
          key={`${id}-input-${input.id}`}
          type="target"
          position={Position.Left}
          id={input.id}
          style={input.style || { top: `${(index + 1) * 100 / (inputs.length + 1)}%` }}
          className="handle"
        />
      ))}

      {/* Output Handles (Right) */}
      {outputs.map((output, index) => (
        <Handle
          key={`${id}-output-${output.id}`}
          type="source"
          position={Position.Right}
          id={output.id}
          style={output.style || { top: `${(index + 1) * 100 / (outputs.length + 1)}%` }}
          className="handle"
        />
      ))}
    </div>
  );
};
