import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { motion } from 'framer-motion';
import {
    Wifi, WifiOff, Clock, Database, RefreshCw,
    Smartphone, Share, DownloadCloud, Trash2
} from 'lucide-react';

export default function Step6_Offline() {
    const { connectivity, setConnectivity, scenarios, setScenarios, advisories, predictions } = useAppContext();

    const handleClearCache = () => {
        if (window.confirm("Are you sure you want to clear your saved scenarios?")) {
            setScenarios([]);
        }
    };

    const pendingActions = advisories.filter(a => a.done).length;

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
        >
            <div className="mb-6">
                <h2 className="text-3xl font-serif font-bold text-soil mb-2">Works Even Without Internet</h2>
                <p className="text-muted">Your farm data is always available</p>
            </div>

            {/* Connectivity Banner */}
            <div className={`p-4 rounded-xl border flex items-center justify-between shadow-sm ${connectivity.isOnline
                    ? 'bg-sage/10 border-sage/30 text-green-900'
                    : 'bg-amber-50 border-amber-200 text-amber-900'
                }`}>
                <div className="flex items-center gap-3">
                    {connectivity.isOnline ? (
                        <>
                            <div className="w-10 h-10 bg-sage text-white rounded-full flex items-center justify-center shrink-0">
                                <Wifi className="w-5 h-5" />
                            </div>
                            <div>
                                <div className="font-bold">🟢 Connected</div>
                                <div className="text-sm opacity-80">All data synced 2 min ago</div>
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="w-10 h-10 bg-wheat text-white rounded-full flex items-center justify-center shrink-0">
                                <WifiOff className="w-5 h-5" />
                            </div>
                            <div>
                                <div className="font-bold">🟡 Offline Mode Active</div>
                                <div className="text-sm opacity-80">Showing cached predictions & saving changes locally</div>
                            </div>
                        </>
                    )}
                </div>

                {/* Toggle just for testing UI */}
                <button
                    onClick={() => setConnectivity(p => ({ ...p, isOnline: !p.isOnline }))}
                    className="text-xs font-bold underline opacity-50 hover:opacity-100"
                >
                    Toggle state (Test)
                </button>
            </div>

            {/* Grid of Cache Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* Card 1 - Last Predictions */}
                <div className="card flex flex-col items-center text-center">
                    <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 mb-4">
                        <Clock className="w-6 h-6" />
                    </div>
                    <h3 className="section-header text-lg text-soil mb-1">Last Predictions</h3>
                    <p className="text-sm text-gray-500 mb-4">
                        Synced: {new Date(connectivity.lastSynced).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>

                    <div className="w-full space-y-2 mt-auto">
                        <div className="flex justify-between items-center text-sm p-2 bg-gray-50 rounded-lg">
                            <span className="font-medium">Yield</span>
                            <span className="text-moss font-bold">{predictions?.yield ? 'Cached ✓' : 'Empty'}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm p-2 bg-gray-50 rounded-lg">
                            <span className="font-medium">Disease</span>
                            <span className="text-moss font-bold">{predictions?.disease ? 'Cached ✓' : 'Empty'}</span>
                        </div>
                    </div>

                    <div className="mt-6 text-xs text-amber-600 bg-amber-50 px-3 py-1.5 rounded-full font-bold">
                        Valid for 24 hours
                    </div>
                </div>

                {/* Card 2 - Saved Scenarios */}
                <div className="card flex flex-col items-center text-center">
                    <div className="w-12 h-12 bg-sky-50 rounded-xl flex items-center justify-center text-sky-500 mb-4 relative">
                        <Database className="w-6 h-6" />
                        <div className="absolute -top-1 -right-1 w-5 h-5 bg-sky-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                            {scenarios.length}
                        </div>
                    </div>
                    <h3 className="section-header text-lg text-soil mb-1">Saved Scenarios</h3>
                    <p className="text-sm text-gray-500 mb-6">Local what-if comparisons</p>

                    <div className="w-full bg-gray-100 h-2 rounded-full mb-2 overflow-hidden">
                        <div className="h-full bg-sky-400" style={{ width: `${Math.min(100, (scenarios.length * 0.1) * 100)}%` }} />
                    </div>
                    <p className="text-xs text-muted mb-auto">
                        Storage used: {(scenarios.length * 0.12).toFixed(2)} MB of 5 MB
                    </p>

                    <button
                        onClick={handleClearCache}
                        disabled={scenarios.length === 0}
                        className="mt-6 flex items-center gap-2 text-danger hover:bg-red-50 px-4 py-2 rounded-xl transition-colors text-sm font-bold w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <Trash2 className="w-4 h-4" /> Clear Cache
                    </button>
                </div>

                {/* Card 3 - Pending Sync */}
                <div className="card flex flex-col items-center text-center">
                    <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-amber-500 mb-4 relative">
                        <DownloadCloud className="w-6 h-6" />
                        {pendingActions > 0 && (
                            <div className="absolute -top-1 -right-1 w-5 h-5 bg-danger text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                                {pendingActions}
                            </div>
                        )}
                    </div>
                    <h3 className="section-header text-lg text-soil mb-1">Pending Sync</h3>
                    <p className="text-sm text-gray-500 mb-6">Actions waiting to upload</p>

                    {pendingActions > 0 ? (
                        <div className="w-full space-y-2 mt-auto">
                            <div className="text-sm p-3 bg-gray-50 rounded-lg text-left border border-gray-100 flex items-start gap-2">
                                <Check className="w-4 h-4 text-moss shrink-0 mt-0.5" />
                                <span className="text-gray-600 leading-tight">
                                    <span className="font-bold text-gray-800">{pendingActions} tracking updates</span> marked as done locally.
                                </span>
                            </div>
                        </div>
                    ) : (
                        <div className="mt-auto text-sm text-gray-400 italic">No pending actions</div>
                    )}

                    <button
                        disabled={!connectivity.isOnline || pendingActions === 0}
                        className={`mt-6 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl font-bold transition-all text-sm
              ${connectivity.isOnline && pendingActions > 0
                                ? 'bg-moss text-white hover:bg-green-700 shadow-md animate-pulse shadow-moss/20'
                                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                            }
            `}
                    >
                        <RefreshCw className={`w-4 h-4 ${connectivity.isOnline && pendingActions > 0 ? 'animate-spin-slow' : ''}`} />
                        Sync Now
                    </button>
                </div>

            </div>

            {/* PWA Install Prompt */}
            <div className="mt-8 bg-gradient-to-r from-soil to-moss rounded-2xl p-8 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center gap-8 justify-between">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] [mask-image:linear-gradient(to_bottom,white,transparent)]" />

                <div className="relative z-10 space-y-4 max-w-lg text-center md:text-left">
                    <h3 className="text-3xl font-serif font-bold text-sage">Install AgroMind</h3>
                    <p className="text-gray-200 leading-relaxed max-w-sm">
                        Access your farm dashboard instantly from your home screen, even with 2G or no signal.
                    </p>
                    <button className="bg-white text-moss hover:bg-gray-100 px-6 py-3 rounded-xl font-bold flex items-center justify-center md:justify-start gap-2 mx-auto md:mx-0 transition-colors shadow-lg shadow-black/10 mt-2">
                        <Share className="w-5 h-5" /> Add to Home Screen
                    </button>
                </div>

                <div className="relative z-10 shrink-0 hidden sm:block">
                    <div className="w-32 h-48 bg-gray-900 rounded-[2rem] border-[6px] border-gray-800 shadow-2xl flex flex-col items-center justify-center relative translate-y-4 shadow-black/50 rotate-[-5deg]">
                        <div className="w-16 h-16 bg-moss bg-opacity-20 rounded-2xl flex items-center justify-center border border-moss/30 mb-2">
                            <Smartphone className="w-8 h-8 text-sage" />
                        </div>
                        <div className="w-12 h-1 bg-gray-700 rounded-full mt-4" />
                    </div>
                </div>
            </div>

        </motion.div>
    );
}

// Temporary icon
function Check(props) {
    return (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
    );
}
