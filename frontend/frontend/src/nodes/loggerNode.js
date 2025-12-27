// loggerNode.js
import { BaseNode } from './baseNode';

export const LoggerNode = ({ id, data }) => {
    return (
        <BaseNode
            id={id}
            title="Console Logger"
            inputs={[
                { id: 'input' }
            ]}
        >
            <div className="node-content" style={{ padding: '0' }}>
                <p style={{ margin: 0, fontSize: '11px', fontStyle: 'italic' }}>
                    Logs input data to the console for debugging.
                </p>
            </div>
        </BaseNode>
    );
};
