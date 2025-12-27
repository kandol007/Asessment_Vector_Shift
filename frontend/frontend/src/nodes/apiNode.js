// apiNode.js
import { useState } from 'react';
import { BaseNode } from './baseNode';

export const APINode = ({ id, data }) => {
    const [url, setUrl] = useState(data?.url || 'https://api.example.com');
    const [method, setMethod] = useState(data?.method || 'GET');

    return (
        <BaseNode
            id={id}
            title="API Request"
            inputs={[
                { id: 'trigger' }
            ]}
            outputs={[
                { id: 'response' }
            ]}
        >
            <label>
                Method:
                <select
                    value={method}
                    onChange={(e) => setMethod(e.target.value)}
                    className="nodrag"
                >
                    <option value="GET">GET</option>
                    <option value="POST">POST</option>
                    <option value="PUT">PUT</option>
                </select>
            </label>
            <label>
                URL:
                <input
                    type="text"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://..."
                    className="nodrag"
                />
            </label>
        </BaseNode>
    );
};
