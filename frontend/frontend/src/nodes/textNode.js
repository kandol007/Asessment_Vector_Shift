// textNode.js
import { useState, useEffect, useRef } from 'react';
import { BaseNode } from './baseNode';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [inputs, setInputs] = useState([]);
  const textareaRef = useRef(null);

  // Auto-resize logic
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [currText]);

  // Variable parsing logic
  useEffect(() => {
    // Regex to match {{ variable }} with optional spaces
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const matches = [...currText.matchAll(regex)].map(match => match[1]);
    const uniqueVars = [...new Set(matches)]; // Deduplicate

    const newInputs = uniqueVars.map((v, i) => ({
      id: v,
      style: { top: `${(i + 1) * 20 + 10}px` } // Simple dynamic spacing
    }));

    setInputs(newInputs);
  }, [currText]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  return (
    <BaseNode
      id={id}
      title="Text"
      inputs={inputs}
      outputs={[{ id: 'output' }]}
    >
      <label>
        Text:
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={handleTextChange}
          className="nodrag"
          style={{
            minHeight: '60px',
            resize: 'none',
            overflow: 'hidden',
            width: '100%',
            boxSizing: 'border-box'
          }}
        />
      </label>
    </BaseNode>
  );
}
