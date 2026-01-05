import React from 'react';
import { ArrowUpRight, ArrowDownRight, Globe, Smartphone, Database, ShieldAlert } from 'lucide-react';

interface Props {
    transactions: any[];
    onSelect: (tx: any) => void;
}

export const TransactionFeed: React.FC<Props> = ({ transactions, onSelect }) => {
    return (
        <div className="overflow-y-auto h-full pb-10">
            <table className="w-full border-collapse">
                <thead className="sticky top-0 bg-[#141417] z-10">
                    <tr className="text-[10px] text-gray-500 uppercase font-black text-left border-b border-white/5">
                        <th className="px-6 py-3">Timestamp</th>
                        <th className="px-6 py-3">User / Entity</th>
                        <th className="px-6 py-3">Amount</th>
                        <th className="px-6 py-3">Context</th>
                        <th className="px-6 py-3">Status</th>
                    </tr>
                </thead>
                <tbody>
                    {transactions.map((tx) => (
                        <tr
                            key={tx.id}
                            onClick={() => onSelect(tx)}
                            className="border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer group"
                        >
                            <td className="px-6 py-4 font-mono text-[10px] text-gray-400">
                                {new Date(tx.timestamp * 1000).toLocaleTimeString()}
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex flex-col">
                                    <span className="text-sm font-bold">{tx.userId}</span>
                                    <span className="text-[10px] text-gray-500 font-mono">{tx.device.ip}</span>
                                </div>
                            </td>
                            <td className="px-6 py-4 font-bold text-sm">
                                ${tx.amount.toLocaleString()}
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-3 text-gray-400">
                                    <Globe className="w-3.5 h-3.5" title={tx.location.city || tx.location.name} />
                                    <Smartphone className="w-3.5 h-3.5" title={tx.device.type} />
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${tx.status === 'APPROVED' ? 'bg-success/20 text-success border border-success/30' :
                                    tx.status === 'BLOCKED' ? 'bg-danger/20 text-danger border border-danger/30' :
                                        'bg-warning/20 text-warning border border-warning/30'
                                    }`}>
                                    {tx.status}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export const KPICards: React.FC<{ stats: any }> = ({ stats }) => {
    return (
        <>
            <div className="p-5 glass rounded-2xl flex flex-col gap-2">
                <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Fraud Capture Rate</span>
                <div className="flex items-end justify-between">
                    <span className="text-2xl font-black text-primary">{stats.fraudCapture}%</span>
                    <ArrowUpRight className="text-success w-4 h-4 mb-1" />
                </div>
                <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                    <div className="bg-primary h-full" style={{ width: '98%' }} />
                </div>
            </div>
            <div className="p-5 glass rounded-2xl flex flex-col gap-2">
                <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">False Positives</span>
                <div className="flex items-end justify-between">
                    <span className="text-2xl font-black text-warning">{stats.falsePositive}%</span>
                    <ArrowDownRight className="text-success w-4 h-4 mb-1" />
                </div>
                <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                    <div className="bg-warning h-full" style={{ width: '15%' }} />
                </div>
            </div>
            <div className="p-5 glass rounded-2xl flex flex-col gap-2">
                <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Total Scanned</span>
                <div className="flex items-end justify-between">
                    <span className="text-2xl font-black text-white">{stats.totalScanned.toLocaleString()}</span>
                    <Database className="text-primary w-4 h-4 mb-1" />
                </div>
            </div>
            <div className="p-5 glass rounded-2xl flex flex-col gap-2 shadow-[0_4px_20px_rgba(239,68,68,0.1)] border-l-4 border-danger">
                <span className="text-[10px] text-danger uppercase font-bold tracking-widest">Attack Vectors Blocked</span>
                <div className="flex items-end justify-between">
                    <span className="text-2xl font-black text-danger">{stats.blocked}</span>
                    <ShieldAlert className="text-danger w-4 h-4 mb-1" />
                </div>
            </div>
        </>
    );
};

export default TransactionFeed;
