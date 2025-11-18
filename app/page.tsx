'use client';

import { useState } from 'react';
import { Sparkles, TrendingUp, Video, Calendar, Hash, Mic, Eye, Zap } from 'lucide-react';

export default function Home() {
  const [niche, setNiche] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleGenerate = async () => {
    if (!niche.trim()) return;

    setLoading(true);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ niche }),
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error('Error:', error);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-12 h-12 text-purple-400" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              YouTube AI Agent
            </h1>
          </div>
          <p className="text-gray-300 text-lg">
            Apne YouTube content ko viral banao AI ke saath ✨
          </p>
        </div>

        <div className="max-w-3xl mx-auto mb-8">
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-purple-500/20">
            <label className="block text-gray-300 mb-3 text-lg font-semibold">
              Apna Niche/Topic batao:
            </label>
            <input
              type="text"
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
              placeholder="Jaise: Tech Reviews, Fitness, Gaming, Cooking, Comedy..."
              className="w-full px-6 py-4 bg-gray-900/80 border border-purple-500/30 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 transition-all text-lg"
              onKeyPress={(e) => e.key === 'Enter' && handleGenerate()}
            />
            <button
              onClick={handleGenerate}
              disabled={loading || !niche.trim()}
              className="w-full mt-6 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-xl hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-purple-500/50 text-lg"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Generate ho raha hai...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <Zap className="w-5 h-5" />
                  Viral Content Banao
                </span>
              )}
            </button>
          </div>
        </div>

        {result && (
          <div className="max-w-6xl mx-auto space-y-6 animate-fadeIn">
            {/* Trending Topics */}
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-purple-500/20 card-hover">
              <div className="flex items-center gap-3 mb-6">
                <TrendingUp className="w-8 h-8 text-green-400" />
                <h2 className="text-3xl font-bold text-purple-400">├─ Trending Topics</h2>
              </div>
              <div className="space-y-4">
                {result.topics?.map((topic: any, idx: number) => (
                  <div key={idx} className="bg-gray-900/70 p-6 rounded-xl border border-green-500/20">
                    <h3 className="font-bold text-xl text-green-400 mb-3">Topic {idx + 1}: {topic.title}</h3>
                    <div className="space-y-2 text-gray-300">
                      <p><span className="font-semibold text-purple-400">Virality Score:</span> {topic.viralityScore}/10 🔥</p>
                      <p><span className="font-semibold text-purple-400">Search Volume:</span> {topic.searchVolume}</p>
                      <p><span className="font-semibold text-purple-400">Competition:</span> {topic.competition}</p>
                      <p><span className="font-semibold text-purple-400">Why Viral:</span> {topic.reason}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* SEO Titles */}
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-purple-500/20 card-hover">
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="w-8 h-8 text-yellow-400" />
                <h2 className="text-3xl font-bold text-purple-400">├─ SEO Titles (3 Variations)</h2>
              </div>
              <div className="space-y-3">
                {result.titles?.map((title: string, idx: number) => (
                  <div key={idx} className="bg-gray-900/70 p-4 rounded-xl border border-yellow-500/20 hover:border-yellow-500/50 transition-all cursor-pointer">
                    <p className="text-lg text-gray-200">{idx + 1}. {title}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Hooks */}
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-purple-500/20 card-hover">
              <div className="flex items-center gap-3 mb-6">
                <Zap className="w-8 h-8 text-orange-400" />
                <h2 className="text-3xl font-bold text-purple-400">├─ Hooks (First 3 Seconds)</h2>
              </div>
              <div className="space-y-3">
                {result.hooks?.map((hook: string, idx: number) => (
                  <div key={idx} className="bg-gray-900/70 p-4 rounded-xl border border-orange-500/20 hover:border-orange-500/50 transition-all">
                    <p className="text-lg text-gray-200 font-semibold">{idx + 1}. {hook}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Script */}
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-purple-500/20 card-hover">
              <div className="flex items-center gap-3 mb-6">
                <Video className="w-8 h-8 text-blue-400" />
                <h2 className="text-3xl font-bold text-purple-400">├─ Short-Form Script (30-60 sec)</h2>
              </div>
              <div className="bg-gray-900/70 p-6 rounded-xl border border-blue-500/20">
                <pre className="whitespace-pre-wrap text-gray-200 leading-relaxed font-mono text-base">{result.script}</pre>
              </div>
            </div>

            {/* Visual Plan */}
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-purple-500/20 card-hover">
              <div className="flex items-center gap-3 mb-6">
                <Eye className="w-8 h-8 text-pink-400" />
                <h2 className="text-3xl font-bold text-purple-400">├─ Visual Plan & B-Roll</h2>
              </div>
              <div className="space-y-3">
                {result.visuals?.map((visual: string, idx: number) => (
                  <div key={idx} className="bg-gray-900/70 p-4 rounded-xl border border-pink-500/20">
                    <p className="text-gray-200">• {visual}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Voiceover */}
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-purple-500/20 card-hover">
              <div className="flex items-center gap-3 mb-6">
                <Mic className="w-8 h-8 text-red-400" />
                <h2 className="text-3xl font-bold text-purple-400">├─ Voiceover Script</h2>
              </div>
              <div className="bg-gray-900/70 p-6 rounded-xl border border-red-500/20">
                <pre className="whitespace-pre-wrap text-gray-200 leading-relaxed font-mono text-base">{result.voiceover}</pre>
              </div>
            </div>

            {/* Tags & Hashtags */}
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-purple-500/20 card-hover">
              <div className="flex items-center gap-3 mb-6">
                <Hash className="w-8 h-8 text-cyan-400" />
                <h2 className="text-3xl font-bold text-purple-400">├─ Tags + Hashtags</h2>
              </div>
              <div className="space-y-4">
                <div className="bg-gray-900/70 p-4 rounded-xl border border-cyan-500/20">
                  <h3 className="font-semibold text-cyan-400 mb-2">YouTube Tags:</h3>
                  <p className="text-gray-300">{result.tags?.join(', ')}</p>
                </div>
                <div className="bg-gray-900/70 p-4 rounded-xl border border-cyan-500/20">
                  <h3 className="font-semibold text-cyan-400 mb-2">Hashtags:</h3>
                  <p className="text-gray-300">{result.hashtags?.join(' ')}</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-purple-500/20 card-hover">
              <div className="flex items-center gap-3 mb-6">
                <Video className="w-8 h-8 text-indigo-400" />
                <h2 className="text-3xl font-bold text-purple-400">├─ Video Description</h2>
              </div>
              <div className="bg-gray-900/70 p-6 rounded-xl border border-indigo-500/20">
                <pre className="whitespace-pre-wrap text-gray-200 leading-relaxed">{result.description}</pre>
              </div>
            </div>

            {/* Posting Strategy */}
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-purple-500/20 card-hover">
              <div className="flex items-center gap-3 mb-6">
                <Calendar className="w-8 h-8 text-emerald-400" />
                <h2 className="text-3xl font-bold text-purple-400">├─ Posting Strategy</h2>
              </div>
              <div className="bg-gray-900/70 p-6 rounded-xl border border-emerald-500/20 space-y-3">
                <p className="text-gray-200"><span className="font-semibold text-emerald-400">Best Time:</span> {result.postingStrategy?.bestTime}</p>
                <p className="text-gray-200"><span className="font-semibold text-emerald-400">Frequency:</span> {result.postingStrategy?.frequency}</p>
                <p className="text-gray-200"><span className="font-semibold text-emerald-400">Schedule:</span> {result.postingStrategy?.schedule}</p>
              </div>
            </div>

            {/* Automation Tools */}
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-purple-500/20 card-hover">
              <div className="flex items-center gap-3 mb-6">
                <Zap className="w-8 h-8 text-yellow-400" />
                <h2 className="text-3xl font-bold text-purple-400">├─ Tools for Automation</h2>
              </div>
              <div className="space-y-3">
                {result.tools?.map((tool: any, idx: number) => (
                  <div key={idx} className="bg-gray-900/70 p-5 rounded-xl border border-yellow-500/20">
                    <h3 className="font-bold text-yellow-400 text-lg mb-2">{tool.name}</h3>
                    <p className="text-gray-300 mb-2">{tool.purpose}</p>
                    <p className="text-sm text-gray-400">💡 {tool.howTo}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Variations */}
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-purple-500/20 card-hover">
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="w-8 h-8 text-pink-400" />
                <h2 className="text-3xl font-bold text-purple-400">├─ CTA (Call to Action) Variations</h2>
              </div>
              <div className="space-y-3">
                {result.ctas?.map((cta: string, idx: number) => (
                  <div key={idx} className="bg-gray-900/70 p-4 rounded-xl border border-pink-500/20">
                    <p className="text-gray-200">{idx + 1}. {cta}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
