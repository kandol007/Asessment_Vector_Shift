// conditionalNode.js
import { useState } from 'react';
import { BaseNode } from './baseNode';

export const ConditionalNode = ({ id, data }) => {
    const [condition, setCondition] = useState(data?.condition || 'Equals');

    const handleConditionChange = (e) => setCondition(e.target.value);

    return (
        <BaseNode
            id={id}
            title="Conditional"
            inputs={[
                { id: 'input', style: { top: '50%' } }
            ]}
            outputs={[
                { id: 'true', style: { top: '33%' } },
                { id: 'false', style: { top: '66%' } }
            ]}
        >
            <label>
                Condition:
                <select
                    value={condition}
                    onChange={handleConditionChange}
                    className="nodrag"
                >
                    <option value="Equals">Equals</option>
                    <option value="Contains">Contains</option>
                    <option value="Greater Than">Greater Than</option>
                    <option value="Less Than">Less Than</option>
                </select>
            </label>
            <div style={{ fontSize: '11px', color: '#64748b', marginTop: '4px' }}>
                If Input {condition} Value → True/False
            </div>
        </BaseNode>
    );
};
