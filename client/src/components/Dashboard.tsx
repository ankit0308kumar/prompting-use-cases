import React, { useState, useEffect } from 'react';
import { Activity, Shield, AlertTriangle, Search, Map as MapIcon, Database } from 'lucide-react';
import TransactionFeed, { KPICards } from './FeedAndKPI';
import InvestigatorWorkbench from './InvestigatorWorkbench';
import AttackVectorMap from './AttackVectorMap';

const Dashboard: React.FC = () => {
    const [transactions, setTransactions] = useState<any[]>([]);
    const [selectedTx, setSelectedTx] = useState<any>(null);
    const [stats, setStats] = useState({
        fraudCapture: 98.4,
        falsePositive: 1.2,
        totalScanned: 0,
        blocked: 0
    });

    useEffect(() => {
        const ws = new WebSocket('ws://localhost:8000/stream');

        ws.onmessage = (event) => {
            const tx = JSON.parse(event.data);
            setTransactions(prev => [tx, ...prev].slice(0, 50));
            setStats(prev => ({
                ...prev,
                totalScanned: prev.totalScanned + 1,
                blocked: tx.status === 'BLOCKED' ? prev.blocked + 1 : prev.blocked
            }));
        };

        return () => ws.close();
    }, []);

    return (
        <div className="min-h-screen bg-background p-6">
            <header className="flex justify-between items-center mb-8 border-b border-white/5 pb-6">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/20 rounded-lg">
                        <Shield className="text-primary w-8 h-8" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">ANTIGRAVITY <span className="text-primary">FRAUD ENGINE</span></h1>
                        <p className="text-xs text-gray-500 uppercase tracking-widest font-medium">Real-Time Security Command Center</p>
                    </div>
                </div>
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
                        <span className="text-xs font-mono text-success">SYSTEM ONLINE</span>
                    </div>
                    <div className="px-4 py-2 glass rounded-full flex items-center gap-2">
                        <Search className="w-4 h-4 text-gray-400" />
                        <input type="text" placeholder="Search entity..." className="bg-transparent border-none outline-none text-sm w-48" />
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-12 gap-6">
                {/* KPI Row */}
                <div className="col-span-12 grid grid-cols-4 gap-6 mb-2">
                    <KPICards stats={stats} />
                </div>

                {/* Live Map & Feed */}
                <div className="col-span-8 flex flex-col gap-6">
                    <div className="h-[400px] glass rounded-2xl overflow-hidden relative">
                        <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3 py-1.5 glass rounded-lg">
                            <MapIcon className="w-4 h-4 text-primary" />
                            <span className="text-xs font-bold uppercase tracking-wider">Live Attack Vector Map</span>
                        </div>
                        <AttackVectorMap transactions={transactions} />
                    </div>

                    <div className="glass rounded-2xl overflow-hidden h-[400px]">
                        <div className="px-6 py-4 border-b border-white/5 flex justify-between items-center">
                            <div className="flex items-center gap-2">
                                <Activity className="w-4 h-4 text-primary" />
                                <h2 className="text-sm font-bold uppercase tracking-wider">Real-Time Transaction Stream</h2>
                            </div>
                            <span className="text-[10px] font-mono text-gray-500 underline underline-offset-4">LIVE UPDATES EVERY 2.5S</span>
                        </div>
                        <TransactionFeed transactions={transactions} onSelect={setSelectedTx} />
                    </div>
                </div>

                {/* Investigator Workbench */}
                <div className="col-span-4 h-full">
                    <InvestigatorWorkbench transaction={selectedTx} />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
