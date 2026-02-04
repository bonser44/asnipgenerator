'use client';

import { useState } from 'react';
import { splitCidr, getCidrInfo } from '@/lib/ipUtils';

interface SubnetSplitterProps {
    cidr: string;
}

export default function SubnetSplitter({ cidr }: SubnetSplitterProps) {
    const [newPrefix, setNewPrefix] = useState('');
    const [subnets, setSubnets] = useState<string[]>([]);
    const [error, setError] = useState('');
    const [showInfo, setShowInfo] = useState(false);

    const currentPrefix = parseInt(cidr.split('/')[1]);

    const handleSplit = () => {
        setError('');
        setSubnets([]);

        const newPrefixNum = parseInt(newPrefix);

        if (!newPrefix || isNaN(newPrefixNum)) {
            setError('Please enter a valid prefix length');
            return;
        }

        if (newPrefixNum <= currentPrefix) {
            setError(`New prefix must be larger than current (/${currentPrefix})`);
            return;
        }

        if (newPrefixNum > 32) {
            setError('Prefix length cannot exceed /32');
            return;
        }

        try {
            const result = splitCidr(cidr, newPrefixNum);
            setSubnets(result);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to split subnet');
        }
    };

    const cidrInfo = getCidrInfo(cidr);
    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
    };

    return (
        <div className="mt-4 p-4 bg-white/5 rounded-lg border border-white/10">
            <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-semibold text-purple-400">🔧 Subnet Splitter</h4>
                <button
                    onClick={() => setShowInfo(!showInfo)}
                    className="text-xs text-gray-400 hover:text-gray-300"
                >
                    {showInfo ? '▼ Hide Info' : '▶ Show Info'}
                </button>
            </div>

            {showInfo && (
                <div className="mb-3 p-3 bg-black/20 rounded text-xs space-y-1">
                    <div className="grid grid-cols-2 gap-2">
                        <div>
                            <span className="text-gray-500">Network:</span>
                            <span className="ml-2 text-gray-300">{cidrInfo.network}</span>
                        </div>
                        <div>
                            <span className="text-gray-500">Broadcast:</span>
                            <span className="ml-2 text-gray-300">{cidrInfo.broadcast}</span>
                        </div>
                        <div>
                            <span className="text-gray-500">First Host:</span>
                            <span className="ml-2 text-gray-300">{cidrInfo.firstHost}</span>
                        </div>
                        <div>
                            <span className="text-gray-500">Last Host:</span>
                            <span className="ml-2 text-gray-300">{cidrInfo.lastHost}</span>
                        </div>
                        <div>
                            <span className="text-gray-500">Total IPs:</span>
                            <span className="ml-2 text-gray-300">{cidrInfo.totalHosts.toLocaleString()}</span>
                        </div>
                        <div>
                            <span className="text-gray-500">Usable Hosts:</span>
                            <span className="ml-2 text-gray-300">{cidrInfo.usableHosts.toLocaleString()}</span>
                        </div>
                    </div>
                </div>
            )}

            <div className="flex gap-2 items-start">
                <div className="flex-1">
                    <input
                        type="number"
                        value={newPrefix}
                        onChange={(e) => setNewPrefix(e.target.value)}
                        placeholder={`New prefix (>${currentPrefix})`}
                        min={currentPrefix + 1}
                        max={32}
                        className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded text-sm focus:outline-none focus:border-purple-500"
                    />
                </div>
                <button
                    onClick={handleSplit}
                    className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded text-sm font-medium hover:shadow-lg transition-all duration-300 hover:scale-105"
                >
                    Split
                </button>
            </div>

            {error && (
                <div className="mt-2 text-xs text-red-400">
                    ⚠️ {error}
                </div>
            )}

            {subnets.length > 0 && (
                <div className="mt-3">
                    <div className="flex items-center justify-between mb-2">
                        <p className="text-xs text-gray-400">
                            Generated {subnets.length} subnets (/{newPrefix})
                        </p>
                        <button
                            onClick={() => copyToClipboard(subnets.join('\n'))}
                            className="text-xs text-purple-400 hover:text-purple-300"
                        >
                            📋 Copy All
                        </button>
                    </div>
                    <div className="max-h-48 overflow-y-auto space-y-1">
                        {subnets.map((subnet, idx) => (
                            <div
                                key={idx}
                                onClick={() => copyToClipboard(subnet)}
                                className="px-2 py-1 bg-black/30 hover:bg-black/50 rounded text-xs font-mono cursor-pointer transition-colors"
                            >
                                {subnet}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
