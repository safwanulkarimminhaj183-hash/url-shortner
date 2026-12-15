'use client';

import { useState, useEffect } from 'react';
import QRCode from 'qrcode';
import {
  Link2,
  Copy,
  Check,
  Loader2,
  AlertCircle,
  ExternalLink,
  QrCode,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  Database,
  Calendar,
  Trash2,
  Globe,
  Settings2,
  X,
  Share2,
} from 'lucide-react';

export default function Home() {
  const [url, setUrl] = useState('');
  const [customCode, setCustomCode] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);
  const [qrModalUrl, setQrModalUrl] = useState(null);
  const [qrDataUrl, setQrDataUrl] = useState(null);
  const [hostPrefix, setHostPrefix] = useState('trim.link/');
  const [youtubeVideoId, setYoutubeVideoId] = useState(null);

  // Initialize client host prefix
  useEffect(() => {
    if (typeof window !== 'undefined') {
      setHostPrefix(`${window.location.host}/`);
    }
  }, []);

  // Extract YouTube video ID from URL
  const extractYouTubeId = (url) => {
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/v\/|youtube\.com\/shorts\/)([^&\n?#]+)/,
      /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/
    ];
    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match && match[1] && match[1].length === 11) {
        return match[1];
      }
    }
    return null;
  };

  // Update YouTube video ID when URL changes
  useEffect(() => {
    if (url) {
      const videoId = extractYouTubeId(url);
      setYoutubeVideoId(videoId);
    } else {
      setYoutubeVideoId(null);
    }
  }, [url]);

  // Generate QR code modal
  const openQrModal = async (targetUrl) => {
    try {
      const dataUrl = await QRCode.toDataURL(targetUrl, {
        width: 320,
        margin: 2,
        color: {
          dark: '#07090E',
          light: '#FFFFFF',
        },
      });
      setQrDataUrl(dataUrl);
      setQrModalUrl(targetUrl);
    } catch (err) {
      console.error('Failed to generate QR code:', err);
    }
  };

  const handlePaste = async () => {
    try {
      if (navigator.clipboard) {
        const text = await navigator.clipboard.readText();
        if (text) setUrl(text);
      }
    } catch (e) {
      console.log('Clipboard paste unavailable:', e);
    }
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    if (!url || loading) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('/api/shorten', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          originalUrl: url.trim(),
          customCode: customCode.trim() || undefined,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to shorten URL');
        return;
      }

      setResult(data);
      // Pre-generate QR code for the new result
      openQrModal(data.shortUrl);
    } catch {
      setError('Could not connect to the backend server. Please ensure it is running on port 3001.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async (textToCopy) => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      console.error('Failed to copy');
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '1 month';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="relative min-h-screen bg-[#07090E] text-slate-100 bg-grid-pattern selection:bg-indigo-500/30 selection:text-indigo-200 overflow-x-hidden">
      {/* Background ambient light */}
      <div className="absolute inset-0 bg-radial-glow pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 border-b border-white/[0.06] backdrop-blur-md bg-[#07090E]/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-500 shadow-lg shadow-indigo-500/30">
              <Link2 className="w-5 h-5 text-white" />
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full ring-2 ring-[#07090E]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl tracking-tight text-white">Trim</span>
                <span className="px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  v2.0
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">Next.js + MongoDB Link Infrastructure</p>
            </div>
          </div>

          {/* Status & Actions */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Backend Online
            </div>
            <a
              href="http://localhost:3001/health"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-slate-400 hover:text-white transition-colors flex items-center gap-1 border border-white/[0.08] px-3 py-1.5 rounded-lg bg-white/[0.02] hover:bg-white/[0.06]"
            >
              <span>API Health</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 pt-12 pb-24">
        {/* Hero Section */}
        <div className="text-center space-y-4 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-medium shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>Smart URL Shortener with Video Preview</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Shorten links.{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400 bg-clip-text text-transparent">
              Amplify reach.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto font-normal">
            Transform bloated, messy URLs into clean, high-converting links in seconds. 
            Backed by Next.js and MongoDB.
          </p>
        </div>

        {/* The Trimmer Console Card */}
        <div className="relative rounded-2xl p-[1px] bg-gradient-to-b from-white/[0.15] via-white/[0.05] to-transparent shadow-2xl">
          <div className="relative rounded-2xl bg-[#0D111C]/90 backdrop-blur-2xl p-6 sm:p-8 space-y-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Main Destination Input */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-medium text-slate-300">
                  <label htmlFor="url" className="flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Destination URL</span>
                  </label>
                  <button
                    type="button"
                    onClick={handlePaste}
                    className="text-indigo-400 hover:text-indigo-300 transition-colors cursor-pointer flex items-center gap-1"
                  >
                    <span>Paste</span>
                  </button>
                </div>

                <div className="relative flex items-center">
                  <input
                    id="url"
                    type="url"
                    placeholder="https://example.com/very-long-article-or-campaign-link"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    disabled={loading}
                    required
                    className="w-full h-14 pl-4 pr-12 rounded-xl bg-[#080B12] border border-white/[0.08] text-white placeholder-slate-500 text-base focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all duration-200"
                  />
                  {url && (
                    <button
                      type="button"
                      onClick={() => setUrl('')}
                      className="absolute right-3 p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/[0.06] transition-colors"
                      title="Clear"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Advanced Options Bar Toggle */}
              <div>
                <button
                  type="button"
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-slate-200 transition-colors cursor-pointer py-1"
                >
                  <Settings2 className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{showAdvanced ? 'Hide Custom Code' : 'Customize Short Code (Optional)'}</span>
                </button>

                {showAdvanced && (
                  <div className="mt-3 p-4 rounded-xl bg-[#080B12] border border-white/[0.06] space-y-2 animate-in fade-in slide-in-from-top-2 duration-200">
                    <label htmlFor="customCode" className="block text-xs font-medium text-slate-300">
                      Custom Alias / Slug
                    </label>
                    <div className="flex items-center rounded-lg border border-white/[0.08] bg-[#07090E] overflow-hidden focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all">
                      <span className="px-3 py-2.5 text-xs font-mono text-slate-500 bg-white/[0.02] border-r border-white/[0.06] select-none">
                        {hostPrefix}
                      </span>
                      <input
                        id="customCode"
                        type="text"
                        placeholder="my-link"
                        value={customCode}
                        onChange={(e) => setCustomCode(e.target.value)}
                        disabled={loading}
                        pattern="[a-zA-Z0-9]{4,12}"
                        maxLength={12}
                        className="flex-1 px-3 py-2 text-sm text-white placeholder-slate-600 bg-transparent focus:outline-none font-mono"
                      />
                    </div>
                    <p className="text-[11px] text-slate-500">
                      4 to 12 alphanumeric characters (letters and numbers only)
                    </p>
                  </div>
                )}
              </div>

              {/* Action Button */}
              <button
                type="submit"
                disabled={loading || !url}
                className="w-full h-13 mt-2 rounded-xl bg-gradient-to-r from-indigo-500 via-indigo-600 to-purple-600 hover:from-indigo-600 hover:to-purple-700 active:scale-[0.99] text-white font-semibold text-base shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 disabled:opacity-50 disabled:pointer-events-none transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Processing Link...</span>
                  </>
                ) : (
                  <>
                    <span>Trim URL</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Error Message */}
            {error && (
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 flex items-start gap-3 animate-in fade-in duration-200 text-sm">
                <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-red-200">Unable to shorten link</p>
                  <p className="text-xs text-red-300/90 mt-0.5">{error}</p>
                </div>
              </div>
            )}

            {/* Success Result Card */}
            {result && (
              <div className="mt-6 rounded-xl border border-emerald-500/30 bg-gradient-to-b from-emerald-950/20 to-transparent p-5 space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300 shadow-xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400 ring-4 ring-emerald-500/20" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                      {result.isExisting ? 'Existing Link Refreshed' : 'Ready to Share'}
                    </span>
                  </div>
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    <span>Expires {formatDate(result.expiryDate)}</span>
                  </span>
                </div>

                {/* YouTube Video Preview in Result */}
                {youtubeVideoId && (
                  <div className="rounded-lg overflow-hidden border border-white/[0.08] bg-[#080B12]">
                    <div className="aspect-video w-full">
                      <iframe
                        src={`https://www.youtube.com/embed/${youtubeVideoId}`}
                        title="YouTube video preview"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full"
                      />
                    </div>
                  </div>
                )}

                {/* Short URL Banner */}
                <div className="p-4 rounded-xl bg-[#080B12] border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <a
                        href={result.shortUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xl sm:text-2xl font-bold text-indigo-400 hover:text-indigo-300 hover:underline tracking-tight break-all flex items-center gap-1.5"
                      >
                        <span>{result.shortUrl}</span>
                        <ExternalLink className="w-4 h-4 shrink-0 opacity-70" />
                      </a>
                    </div>
                    <p className="text-xs text-slate-500 truncate max-w-lg">
                      ↳ Destination: {result.originalUrl}
                    </p>
                  </div>

                  {/* Quick Action Buttons */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => handleCopy(result.shortUrl)}
                      className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                        copied
                          ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                          : 'bg-white/[0.08] hover:bg-white/[0.12] text-white border border-white/[0.1]'
                      }`}
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copy Link</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => openQrModal(result.shortUrl)}
                      className="p-2.5 rounded-lg bg-white/[0.08] hover:bg-white/[0.12] text-white border border-white/[0.1] transition-colors cursor-pointer"
                      title="View QR Code"
                    >
                      <QrCode className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => setResult(null)}
                      className="p-2.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 border border-red-500/20 transition-colors cursor-pointer"
                      title="Clear result"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Feature Highlights Grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="p-6 rounded-2xl bg-[#0C101A]/60 border border-white/[0.06] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-white text-base">Instant Processing</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Sub-millisecond route execution and direct dynamic 307 redirects powered by Next.js App Router.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0C101A]/60 border border-white/[0.06] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
              <Database className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-white text-base">SQLite Backed</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Indexed shortcodes with automatic 30-day lifecycle management and atomic click tracking.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0C101A]/60 border border-white/[0.06] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-white text-base">DNS & Protocol Shield</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Every link is verified with real DNS lookups and protected against private IP ranges and malicious schemes.
            </p>
          </div>
        </div>
      </main>

      {/* QR Code Modal */}
      {qrModalUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-sm rounded-2xl bg-[#0D111C] border border-white/[0.12] p-6 shadow-2xl space-y-5 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <QrCode className="w-5 h-5 text-indigo-400" />
                <h3 className="text-base font-semibold text-white">Scan QR Code</h3>
              </div>
              <button
                onClick={() => setQrModalUrl(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* QR Image Frame */}
            {qrDataUrl && (
              <div className="flex flex-col items-center justify-center p-4 bg-white rounded-xl shadow-inner">
                <img
                  src={qrDataUrl}
                  alt="Shortened URL QR Code"
                  className="w-56 h-56 rounded-lg"
                />
              </div>
            )}

            <div className="text-center space-y-1">
              <p className="text-xs font-mono text-indigo-300 break-all">{qrModalUrl}</p>
              <p className="text-[11px] text-slate-400">Scan with your camera to open instantly</p>
            </div>

            <div className="flex gap-2">
              <a
                href={qrDataUrl}
                download="trim-qr-code.png"
                className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold text-center transition-colors shadow-md shadow-indigo-600/30"
              >
                Download PNG
              </a>
              <button
                onClick={() => setQrModalUrl(null)}
                className="px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-slate-300 text-xs font-medium transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/[0.06] py-8 text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 Trim. Fast, reliable link shortening.</p>
          <div className="flex items-center gap-4 text-slate-400">
            <span>Next.js 16</span>
            <span>•</span>
            <span>SQLite</span>
            <span>•</span>
            <span>Tailwind CSS</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
