'use client';

import { useState } from 'react';
import SubnetSplitter from './SubnetSplitter';

interface IpListProps {
    data: {
        asn: string;
        name: string;
        country: string;
        domain: string;
        prefixes: string[];
        prefixes6: string[];
    };
}

export default function IpList({ data }: IpListProps) {
    const [copiedType, setCopiedType] = useState<string | null>(null);
    const [expandedPrefix, setExpandedPrefix] = useState<string | null>(null);

    const copyToClipboard = (text: string, type: string) => {
        navigator.clipboard.writeText(text);
        setCopiedType(type);
        setTimeout(() => setCopiedType(null), 2000);
    };

    const exportData = (format: 'csv' | 'json') => {
        let content: string;
        let filename: string;
        let mimeType: string;

        if (format === 'json') {
            content = JSON.stringify(data, null, 2);
            filename = `${data.asn}_prefixes.json`;
            mimeType = 'application/json';
        } else {
            const allPrefixes = [
                ...data.prefixes.map(p => `${p},IPv4`),
                ...data.prefixes6.map(p => `${p},IPv6`)
            ];
            content = `Prefix,Type\n${allPrefixes.join('\n')}`;
            filename = `${data.asn}_prefixes.csv`;
            mimeType = 'text/csv';
        }

        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="fade-in space-y-6">
            {/* ASN Info Card */}
            <div className="glass-card p-6">
                <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                    ASN Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <p className="text-sm text-gray-400">ASN</p>
                        <p className="text-lg font-semibold">{data.asn}</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-400">Organization</p>
                        <p className="text-lg font-semibold">{data.name}</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-400">Country</p>
                        <p className="text-lg font-semibold">{data.country}</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-400">Domain</p>
                        <p className="text-lg font-semibold">{data.domain || 'N/A'}</p>
                    </div>
                </div>
            </div>

            {/* Export Buttons */}
            <div className="flex gap-3 flex-wrap">
                <button
                    onClick={() => exportData('json')}
                    className="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg font-medium hover:shadow-lg hover:scale-105 transition-all duration-300"
                >
                    📥 Export JSON
                </button>
                <button
                    onClick={() => exportData('csv')}
                    className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg font-medium hover:shadow-lg hover:scale-105 transition-all duration-300"
                >
                    📊 Export CSV
                </button>
            </div>

            {/* IPv4 Prefixes */}
            {data.prefixes.length > 0 && (
                <div className="glass-card p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold text-indigo-400">
                            IPv4 Prefixes ({data.prefixes.length})
                        </h3>
                        <button
                            onClick={() => copyToClipboard(data.prefixes.join('\n'), 'ipv4')}
                            className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-all duration-300 hover:scale-105"
                        >
                            {copiedType === 'ipv4' ? '✓ Copied!' : '📋 Copy All'}
                        </button>
                    </div>
                    <div className="max-h-96 overflow-y-auto space-y-2">
                        {data.prefixes.map((prefix, index) => (
                            <div key={index} className="border border-white/5 rounded-lg overflow-hidden">
                                <div
                                    className="p-3 bg-white/5 hover:bg-white/10 transition-all duration-200 cursor-pointer group flex items-center justify-between"
                                    onClick={() => copyToClipboard(prefix, `ipv4-${index}`)}
                                >
                                    <code className="text-sm font-mono text-gray-300 group-hover:text-white">
                                        {prefix}
                                    </code>
                                    <div className="flex items-center gap-2">
                                        {copiedType === `ipv4-${index}` && (
                                            <span className="text-xs text-green-400">✓ Copied</span>
                                        )}
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setExpandedPrefix(expandedPrefix === prefix ? null : prefix);
                                            }}
                                            className="px-2 py-1 bg-purple-500/20 hover:bg-purple-500/30 rounded text-xs transition-colors"
                                        >
                                            {expandedPrefix === prefix ? '▼ Hide' : '🔧 Split'}
                                        </button>
                                    </div>
                                </div>
                                {expandedPrefix === prefix && (
                                    <SubnetSplitter cidr={prefix} />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* IPv6 Prefixes */}
            {data.prefixes6.length > 0 && (
                <div className="glass-card p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold text-purple-400">
                            IPv6 Prefixes ({data.prefixes6.length})
                        </h3>
                        <button
                            onClick={() => copyToClipboard(data.prefixes6.join('\n'), 'ipv6')}
                            className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-all duration-300 hover:scale-105"
                        >
                            {copiedType === 'ipv6' ? '✓ Copied!' : '📋 Copy All'}
                        </button>
                    </div>
                    <div className="max-h-96 overflow-y-auto space-y-2">
                        {data.prefixes6.map((prefix, index) => (
                            <div
                                key={index}
                                className="p-3 bg-white/5 hover:bg-white/10 rounded-lg transition-all duration-200 cursor-pointer group"
                                onClick={() => copyToClipboard(prefix, `ipv6-${index}`)}
                            >
                                <code className="text-sm font-mono text-gray-300 group-hover:text-white">
                                    {prefix}
                                </code>
                                {copiedType === `ipv6-${index}` && (
                                    <span className="ml-2 text-xs text-green-400">✓ Copied</span>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {data.prefixes.length === 0 && data.prefixes6.length === 0 && (
                <div className="glass-card p-8 text-center">
                    <p className="text-gray-400">No IP prefixes found for this ASN.</p>
                </div>
            )}
        </div>
    );
}
