// mathNode.js
import { useState } from 'react';
import { BaseNode } from './baseNode';

export const MathNode = ({ id, data }) => {
    const [operation, setOperation] = useState(data?.operation || 'Add');

    const handleOperationChange = (e) => setOperation(e.target.value);

    return (
        <BaseNode
            id={id}
            title="Math"
            inputs={[
                { id: 'a', style: { top: '33%' } },
                { id: 'b', style: { top: '66%' } }
            ]}
            outputs={[
                { id: 'result' }
            ]}
        >
            <label>
                Operation:
                <select
                    value={operation}
                    onChange={handleOperationChange}
                    className="nodrag"
                >
                    <option value="Add">Add</option>
                    <option value="Subtract">Subtract</option>
                    <option value="Multiply">Multiply</option>
                    <option value="Divide">Divide</option>
                </select>
            </label>
            <div style={{ fontSize: '12px', color: '#64748b' }}>
                Result: A {operation === 'Add' ? '+' : operation === 'Subtract' ? '-' : operation === 'Multiply' ? '*' : '/'} B
            </div>
        </BaseNode>
    );
};
