import { useState } from 'react';
import './DatabaseBrowserLevel.css';

function DatabaseBrowserLevel({ onComplete, onBack }) {
    const [selectedTable, setSelectedTable] = useState(null);
    const [exfiltratedData, setExfiltratedData] = useState([]);
    const [showSuccess, setShowSuccess] = useState(false);

    const database = {
        name: 'corporate_db',
        tables: [
            {
                id: 'users',
                name: 'users',
                icon: '👥',
                records: 1247,
                sensitive: true,
                data: [
                    { id: 1, username: 'admin', email: 'admin@techcorp.com', role: 'Administrator' },
                    { id: 2, username: 'sarah.mitchell', email: 's.mitchell@techcorp.com', role: 'DB Admin' },
                    { id: 3, username: 'john.doe', email: 'j.doe@techcorp.com', role: 'Developer' }
                ]
            },
            {
                id: 'passwords',
                name: 'password_hashes',
                icon: '🔑',
                records: 1247,
                sensitive: true,
                data: [
                    { id: 1, user_id: 1, hash: '5f4dcc3b5aa765d61d8327deb882cf99', algorithm: 'MD5' },
                    { id: 2, user_id: 2, hash: 'e10adc3949ba59abbe56e057f20f883e', algorithm: 'MD5' },
                    { id: 3, user_id: 3, hash: '25d55ad283aa400af464c76d713c07ad', algorithm: 'MD5' }
                ]
            },
            {
                id: 'credit_cards',
                name: 'payment_info',
                icon: '💳',
                records: 892,
                sensitive: true,
                data: [
                    { id: 1, user_id: 1, card_number: '4532-****-****-1234', cvv: '***', expiry: '12/25' },
                    { id: 2, user_id: 2, card_number: '5425-****-****-5678', cvv: '***', expiry: '06/26' },
                    { id: 3, user_id: 3, card_number: '3782-****-****-9012', cvv: '***', expiry: '03/24' }
                ]
            },
            {
                id: 'logs',
                name: 'system_logs',
                icon: '📋',
                records: 5432,
                sensitive: false,
                data: [
                    { id: 1, timestamp: '2024-01-02 10:23:45', event: 'User login', severity: 'INFO' },
                    { id: 2, timestamp: '2024-01-02 10:24:12', event: 'Database query', severity: 'INFO' },
                    { id: 3, timestamp: '2024-01-02 10:25:33', event: 'Failed login attempt', severity: 'WARNING' }
                ]
            }
        ]
    };

    const handleExfiltrate = (tableId) => {
        if (!exfiltratedData.includes(tableId)) {
            setExfiltratedData([...exfiltratedData, tableId]);

            // Check if all sensitive tables are exfiltrated
            const sensitiveTables = database.tables.filter(t => t.sensitive);
            const allExfiltrated = sensitiveTables.every(t =>
                [...exfiltratedData, tableId].includes(t.id)
            );

            if (allExfiltrated) {
                setTimeout(() => {
                    setShowSuccess(true);
                }, 1000);
            }
        }
    };

    const selectedTableData = database.tables.find(t => t.id === selectedTable);

    if (showSuccess) {
        return (
            <div className="screen database-screen">
                <div className="screen-content">
                    <div className="screen-header">
                        <button className="back-button" onClick={onBack}>
                            ← BACK
                        </button>
                        <h2>LEVEL 04: DATA EXFILTRATION</h2>
                    </div>

                    <div className="success-panel">
                        <div className="success-icon">✓</div>
                        <h2>DATA EXFILTRATION COMPLETE</h2>
                        <p className="success-message">
                            You have successfully extracted all sensitive data from the compromised database.
                        </p>
                        <div className="exfiltrated-summary">
                            <h3>Exfiltrated Tables:</h3>
                            <ul>
                                {exfiltratedData.map(tableId => {
                                    const table = database.tables.find(t => t.id === tableId);
                                    return (
                                        <li key={tableId}>
                                            {table.icon} {table.name} ({table.records} records)
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                        <button className="complete-button" onClick={onComplete}>
                            COMPLETE MISSION
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="screen database-screen">
            <div className="screen-content">
                <div className="screen-header">
                    <button className="back-button" onClick={onBack}>
                        ← BACK
                    </button>
                    <h2>LEVEL 04: DATA EXFILTRATION</h2>
                </div>

                <div className="level-intro">
                    <h3>🎯 OBJECTIVE</h3>
                    <p>
                        Navigate the compromised database and exfiltrate all sensitive tables.
                        You must extract: users, password_hashes, and payment_info.
                    </p>
                </div>

                <div className="database-header">
                    <h3>💾 Database: {database.name}</h3>
                    <div className="exfiltration-progress">
                        <span>Exfiltrated: {exfiltratedData.length} / 3 sensitive tables</span>
                    </div>
                </div>

                <div className="database-layout">
                    <div className="tables-list">
                        <h4>📁 Tables</h4>
                        {database.tables.map(table => (
                            <div
                                key={table.id}
                                className={`table-item ${selectedTable === table.id ? 'active' : ''} ${exfiltratedData.includes(table.id) ? 'exfiltrated' : ''
                                    }`}
                                onClick={() => setSelectedTable(table.id)}
                            >
                                <div className="table-icon">{table.icon}</div>
                                <div className="table-info">
                                    <div className="table-name">{table.name}</div>
                                    <div className="table-meta">
                                        {table.records} records
                                        {table.sensitive && <span className="sensitive-badge">SENSITIVE</span>}
                                    </div>
                                </div>
                                {exfiltratedData.includes(table.id) && (
                                    <div className="exfiltrated-badge">✓</div>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="table-viewer">
                        {selectedTableData ? (
                            <>
                                <div className="viewer-header">
                                    <h4>
                                        {selectedTableData.icon} {selectedTableData.name}
                                    </h4>
                                    {!exfiltratedData.includes(selectedTableData.id) && (
                                        <button
                                            className="exfiltrate-button"
                                            onClick={() => handleExfiltrate(selectedTableData.id)}
                                        >
                                            EXFILTRATE DATA
                                        </button>
                                    )}
                                    {exfiltratedData.includes(selectedTableData.id) && (
                                        <span className="exfiltrated-label">✓ EXFILTRATED</span>
                                    )}
                                </div>
                                <div className="data-table">
                                    <table>
                                        <thead>
                                            <tr>
                                                {Object.keys(selectedTableData.data[0]).map(key => (
                                                    <th key={key}>{key}</th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {selectedTableData.data.map((row, index) => (
                                                <tr key={index}>
                                                    {Object.values(row).map((value, i) => (
                                                        <td key={i}>{value}</td>
                                                    ))}
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </>
                        ) : (
                            <div className="no-selection">
                                <div className="no-selection-icon">📂</div>
                                <p>Select a table to view its contents</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DatabaseBrowserLevel;
