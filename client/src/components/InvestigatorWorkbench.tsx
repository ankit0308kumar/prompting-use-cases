import React from 'react';
import { AlertCircle, ShieldAlert, CheckCircle2, Info, FileText } from 'lucide-react';

interface Props {
    transaction: any;
}

const InvestigatorWorkbench: React.FC<Props> = ({ transaction }) => {
    if (!transaction) {
        return (
            <div className="h-full glass rounded-2xl p-8 flex flex-col items-center justify-center text-center">
                <div className="p-4 bg-white/5 rounded-full mb-4">
                    <Search className="w-8 h-8 text-gray-500" />
                </div>
                <h3 className="text-lg font-bold mb-2">Workbench Idle</h3>
                <p className="text-sm text-gray-500 max-w-[200px]">
                    Select a transaction from the live feed to begin context validation.
                </p>
            </div>
        );
    }

    const isBlocked = transaction.status === 'BLOCKED';
    const isMfa = transaction.status === 'FLAGGED';

    return (
        <div className="h-full glass rounded-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="px-6 py-4 border-b border-white/5 bg-white/5 flex items-center gap-2">
                <ShieldAlert className={`w-5 h-5 ${isBlocked ? 'text-danger' : 'text-primary'}`} />
                <h2 className="text-sm font-bold uppercase tracking-wider">Investigator Workbench</h2>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {/* Profile Section */}
                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <span className="text-[10px] text-gray-500 uppercase font-black">Case Profile</span>
                        <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded font-mono">#{transaction.id.slice(0, 8)}</span>
                    </div>
                    <div className="p-4 glass rounded-xl border-l-2 border-primary">
                        <p className="text-xs text-gray-400 mb-1">Entity ID</p>
                        <p className="text-sm font-bold font-mono">{transaction.userId}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <div className="p-3 glass rounded-xl">
                            <p className="text-[10px] text-gray-500 mb-1">Amount</p>
                            <p className="text-sm font-bold">${transaction.amount.toLocaleString()}</p>
                        </div>
                        <div className="p-3 glass rounded-xl">
                            <p className="text-[10px] text-gray-500 mb-1">BTS Score</p>
                            <p className={`text-sm font-bold ${transaction.bts > 0.7 ? 'text-danger' : 'text-success'}`}>
                                {transaction.bts.toFixed(2)}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Gemini Engine Result */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
                        <span className="text-[10px] text-accent uppercase font-black">Gemini 1.5 Pro Reasoning</span>
                    </div>

                    <div className={`p-5 rounded-xl border ${isBlocked ? 'bg-danger/10 border-danger/30' : 'bg-primary/10 border-primary/30'}`}>
                        <div className="flex items-center gap-2 mb-3">
                            {isBlocked ? <AlertCircle className="w-4 h-4 text-danger" /> : <CheckCircle2 className="w-4 h-4 text-success" />}
                            <span className={`text-xs font-bold ${isBlocked ? 'text-danger' : 'text-success'}`}>
                                ACTION RECOMMENDED: {transaction.status}
                            </span>
                        </div>
                        <p className="text-sm text-gray-300 leading-relaxed italic">
                            "{transaction.reasoning}"
                        </p>
                    </div>
                </div>

                {/* Technical Artifacts */}
                <div className="space-y-4">
                    <span className="text-[10px] text-gray-500 uppercase font-black">Evidence Artifacts</span>
                    <div className="space-y-2">
                        <div className="flex items-center justify-between p-3 glass rounded-lg text-xs">
                            <span className="text-gray-400">Device Hash</span>
                            <span className="font-mono text-primary">{transaction.device.id}</span>
                        </div>
                        <div className="flex items-center justify-between p-3 glass rounded-lg text-xs">
                            <span className="text-gray-400">IP Geolocation</span>
                            <span className="text-gray-200">{transaction.location.city}</span>
                        </div>
                        <div className="flex items-center justify-between p-3 glass rounded-lg text-xs">
                            <span className="text-gray-400">Model Armor Status</span>
                            <span className="text-success flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3" /> SECURED
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-4 border-t border-white/5 bg-white/5 grid grid-cols-2 gap-3">
                <button className="py-2.5 glass rounded-lg text-[10px] font-bold uppercase tracking-wider hover:bg-white/10 transition-colors">
                    Dismiss Case
                </button>
                <button className="py-2.5 bg-danger text-white rounded-lg text-[10px] font-bold uppercase tracking-wider hover:bg-danger/80 transition-colors shadow-lg shadow-danger/20">
                    Confirm Block
                </button>
            </div>
        </div>
    );
};

export default InvestigatorWorkbench;
import { Search } from 'lucide-react';
