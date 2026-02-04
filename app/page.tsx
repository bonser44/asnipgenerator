'use client';

import { useState } from 'react';
import IpList from './components/IpList';
import { AsnApiResponse } from '@/types/ipinfo';

export default function Home() {
  const [asn, setAsn] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [data, setData] = useState<AsnApiResponse['data'] | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setData(null);

    if (!asn.trim()) {
      setError('Please enter an AS Number');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/asn', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ asn: asn.trim() }),
      });

      const result: AsnApiResponse = await response.json();

      if (!result.success) {
        setError(result.error || 'Failed to fetch ASN data');
        return;
      }

      setData(result.data || null);
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setAsn('');
    setData(null);
    setError('');
  };

  return (
    <main className="min-h-screen relative z-10 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 fade-in">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            ASN IP Blocker
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Retrieve IP address ranges (prefixes) for any Autonomous System Number using RIPEstat API
          </p>
        </div>

        {/* Search Form */}
        <div className="glass-card p-8 mb-8 fade-in">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="asn" className="block text-sm font-medium text-gray-300 mb-2">
                AS Number
              </label>
              <input
                id="asn"
                type="text"
                value={asn}
                onChange={(e) => setAsn(e.target.value)}
                placeholder="Enter AS Number (e.g., AS15169 or 15169)"
                className="input-field"
                disabled={loading}
              />
              <p className="mt-2 text-sm text-gray-500">
                Enter an Autonomous System Number to get its IP prefixes
              </p>
            </div>

            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-lg fade-in">
                <p className="text-red-400 text-sm">⚠️ {error}</p>
              </div>
            )}

            <div className="flex gap-3">
              <button
                type="submit"
                disabled={loading}
                className="btn-primary flex-1 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="spinner"></div>
                    <span>Fetching...</span>
                  </>
                ) : (
                  <>
                    <span>🔍</span>
                    <span>Get IP Prefixes</span>
                  </>
                )}
              </button>

              {data && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-lg font-medium transition-all duration-300 hover:scale-105"
                >
                  🔄 Reset
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Results */}
        {data && <IpList data={data} />}

        {/* Info Section */}
        {!data && !loading && (
          <div className="glass-card p-6 fade-in">
            <h3 className="text-lg font-semibold mb-3 text-indigo-400">💡 How to use</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>• Enter an AS Number (with or without "AS" prefix)</li>
              <li>• Click "Get IP Prefixes" to fetch the data</li>
              <li>• View IPv4 and IPv6 prefixes associated with the ASN</li>
              <li>• Click on any prefix to copy it to clipboard</li>
              <li>• Export data as JSON or CSV format</li>
            </ul>

            <div className="mt-6 pt-6 border-t border-white/10">
              <h4 className="text-sm font-semibold mb-2 text-purple-400">Example AS Numbers:</h4>
              <div className="flex flex-wrap gap-2">
                {['AS15169', 'AS13335', 'AS8075', 'AS16509'].map((example) => (
                  <button
                    key={example}
                    onClick={() => setAsn(example)}
                    className="px-3 py-1 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-medium transition-all duration-200 hover:scale-105"
                  >
                    {example}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-12 text-center text-sm text-gray-500">
          <p>Powered by <a href="https://stat.ripe.net" target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:text-indigo-300 transition-colors">RIPEstat API</a></p>
        </div>
      </div>
    </main>
  );
}
