import React, { useState } from 'react';
import { MCPClient } from '@modelcontextprotocol/sdk';

// Define the PlainObject interface based on what the server returns
interface PlainObject {
    id: number;
    name: string;
}

// Initialize the MCPClient with the server URL
const client = new MCPClient('http://localhost:3000');

const ListFetcher: React.FC = () => {
    const [from, setFrom] = useState<string>('');
    const [to, setTo] = useState<string>('');
    const [list, setList] = useState<PlainObject[]>([]);
    const [error, setError] = useState<string | null>(null);

    // Function to fetch the list from the MCP server
    const handleFetch = async () => {
        try {
            const result = await client.callTool('getList', { from, to });
            const parsedList: PlainObject[] = JSON.parse(result);
            setList(parsedList);
            setError(null);
        } catch (err) {
            setError('Failed to fetch list. Please check the server connection.');
            setList([]);
        }
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
            <h1>Fetch List from MCP Server</h1>
            <div style={{ marginBottom: '20px' }}>
                <input
                    type="text"
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                    placeholder="From (e.g., B)"
                    style={{ marginRight: '10px', padding: '5px' }}
                />
                <input
                    type="text"
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    placeholder="To (e.g., D)"
                    style={{ marginRight: '10px', padding: '5px' }}
                />
                <button
                    onClick={handleFetch}
                    style={{ padding: '5px 10px', cursor: 'pointer' }}
                >
                    Fetch List
                </button>
            </div>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {list.length > 0 ? (
                <ul style={{ listStyleType: 'none', padding: 0 }}>
                    {list.map((item) => (
                        <li key={item.id} style={{ margin: '5px 0' }}>
                            {item.name}
                        </li>
                    ))}
                </ul>
            ) : (
                <p>No items to display.</p>
            )}
        </div>
    );
};

export default ListFetcher;