// submit.js
import { useState } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

const selector = (state) => ({
    nodes: state.nodes,
    edges: state.edges,
});

export const SubmitButton = () => {
    const { nodes, edges } = useStore(selector, shallow);
    const [modalData, setModalData] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async () => {
        setIsLoading(true);
        try {
            const response = await fetch('http://localhost:8000/pipelines/parse', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ nodes, edges }),
            });

            const data = await response.json();
            setModalData(data);
        } catch (error) {
            console.error(error);
            alert(`Failed to submit pipeline.\nError: ${error.message}`);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <button className="submit-button" onClick={handleSubmit} disabled={isLoading}>
                {isLoading ? 'Submitting...' : 'Submit'}
            </button>

            {modalData && (
                <div className="modal-overlay" onClick={() => setModalData(null)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <h3 className="modal-title">Pipeline Summary</h3>

                        <div className="modal-item">
                            <span>Number of Nodes:</span>
                            <span className="modal-value">{modalData.num_nodes}</span>
                        </div>

                        <div className="modal-item">
                            <span>Number of Edges:</span>
                            <span className="modal-value">{modalData.num_edges}</span>
                        </div>

                        <div className="modal-item">
                            <span>Is Directed Acyclic Graph (DAG):</span>
                            <span className="modal-value">
                                {modalData.is_dag ? 'Yes' : 'No'}
                            </span>
                        </div>

                        <button className="modal-close" onClick={() => setModalData(null)}>
                            Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

