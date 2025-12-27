// formatterNode.js
import { useState } from 'react';
import { BaseNode } from './baseNode';

export const FormatterNode = ({ id, data }) => {
    const [formatType, setFormatType] = useState(data?.formatType || 'Uppercase');

    return (
        <BaseNode
            id={id}
            title="Text Formatter"
            inputs={[
                { id: 'input' }
            ]}
            outputs={[
                { id: 'output' }
            ]}
        >
            <label>
                Format:
                <select
                    value={formatType}
                    onChange={(e) => setFormatType(e.target.value)}
                    className="nodrag"
                >
                    <option value="Uppercase">UPPERCASE</option>
                    <option value="Lowercase">lowercase</option>
                    <option value="TitleCase">Title Case</option>
                    <option value="JSON Stringify">JSON Stringify</option>
                </select>
            </label>
        </BaseNode>
    );
};
