import React, { useState, useMemo } from 'react';
import { ArrowLeft, DollarSign, ShoppingBag, Sparkles } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

const today = new Date();
const yesterday = new Date();
yesterday.setDate(today.getDate() - 1);

const MOCK_ORDERS = [
  {
    id: 'ORD-CMN-004',
    timestamp: new Date().setHours(16, 45, 12),
    items: [
      { id: 'c1', quantity: 1, price: 4.50 },
      { id: 'c2', quantity: 2, price: 8.90 },
      { id: 'c5', quantity: 1, price: 9.90 },
    ],
    total: 32.20,
  },
  {
    id: 'ORD-CMN-003',
    timestamp: new Date().setHours(14, 30, 55),
    items: [
      { id: 'c2', quantity: 1, price: 8.90 },
      { id: 'c4', quantity: 1, price: 9.90 },
    ],
    total: 18.80,
  },
  {
    id: 'ORD-CMN-002',
    timestamp: new Date().setHours(13, 15, 20),
    items: [{ id: 'c1', quantity: 2, price: 4.50 }],
    total: 9.00,
  },
  {
    id: 'ORD-CMN-001',
    timestamp: yesterday.setHours(18, 0, 5),
    items: [{ id: 'c3', quantity: 1, price: 8.90 }],
    total: 8.90,
  },
];

const PRODUCTS_MAP: { [key: string]: string } = {
  "c1": "Original",
  "c2": "Cheddar Cheese",
  "c3": "Susu Pekat",
  "c4": "Dark Choc (Hershey's)",
  "c5": "Caramel (Hershey's)",
};

interface AdminDashboardProps {
  onBack: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onBack }) => {
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const todaysOrders = MOCK_ORDERS
      .filter(order => new Date(order.timestamp) >= todayStart)
      .sort((a, b) => b.timestamp - a.timestamp);

    const totalRevenue = todaysOrders.reduce((sum, order) => sum + order.total, 0);
    const totalOrders = todaysOrders.length;

    const [pitch, setPitch] = useState<string | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const bestSeller = useMemo(() => {
        if (todaysOrders.length === 0) return null;
        const itemCounts: { [key: string]: number } = {};
        todaysOrders.forEach(order => {
            order.items.forEach(item => {
                itemCounts[item.id] = (itemCounts[item.id] || 0) + item.quantity;
            });
        });
        if (Object.keys(itemCounts).length === 0) return null;
        const bestSellerId = Object.keys(itemCounts).reduce((a, b) => itemCounts[a] > itemCounts[b] ? a : b);
        return PRODUCTS_MAP[bestSellerId];
    }, [todaysOrders]);

    const handleGeneratePitch = async () => {
        setIsGenerating(true);
        setError(null);
        setPitch(null);

        const productName = bestSeller || "CORNMAN's signature Original corn";

        try {
            if (!process.env.API_KEY) {
                setError("(Demo) API_KEY is missing. Please configure it to use Gemini.");
                return;
            }

            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            const prompt = `
                You are a world-class creative director for a high-end ad agency. Your client is CORNMAN, a brand with a "Premium Urban Grit" aesthetic. Think cinematic, mysterious, edgy, inspired by nighttime cityscapes, neon lights, and streetwear culture.

                Your task is to generate a concept for a 30-second video commercial.

                The commercial must focus on their best-selling product of the day: "${productName}".

                The tone should be cool, confident, and slightly mysterious. Avoid typical happy food ad clichés.

                Format your response clearly with markdown for titles, like so:
                **Title:** [Catchy title for the ad]
                **Visuals:** [A short paragraph describing the scene, camera shots, and atmosphere.]
                **Voiceover:** [The script for a deep, calm voiceover.]
            `;
            
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
            });

            setPitch(response.text);

        } catch (e) {
            console.error(e);
            setError("The AI failed to generate a pitch. Please try again later.");
        } finally {
            setIsGenerating(false);
        }
    };
    
    const renderPitch = (text: string) => {
        const parts = text.split(/(\*\*.*?\*\*)/g);
        return parts.map((part, i) => {
            if (part.startsWith('**') && part.endsWith('**')) {
                return (
                    <span key={i} className="block mt-4 first:mt-0">
                        <strong className="text-neon font-bebas tracking-wider text-lg">{part.slice(2, -2)}</strong>
                    </span>
                );
            }
            return part.trim();
        });
    };

    return (
        <div className="min-h-screen bg-black text-white font-sans relative">
            <div className="noise-overlay" />
            <header className="sticky top-0 z-40 backdrop-blur-sm bg-black/70 border-b border-zinc-900">
                <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button 
                            onClick={onBack} 
                            className="p-2 rounded-xl border border-zinc-800 hover:border-zinc-700 bg-black/50 transition-colors"
                            aria-label="Go back to main site"
                        >
                            <ArrowLeft size={16} />
                        </button>
                        <div>
                            <p className="text-sm tracking-[0.3em] font-bebas text-neon">ADMIN</p>
                            <p className="text-xs text-neutral-400">CORNMAN Operations</p>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 py-10">
                <section>
                    <h2 className="text-3xl md:text-4xl font-bebas neon-glow-text">Daily Summary</h2>
                    <p className="text-neutral-400 mt-1">
                        Live data for {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}.
                    </p>
                    <div className="mt-6 grid md:grid-cols-2 gap-6">
                        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between">
                            <div className="flex items-center gap-3">
                                <DollarSign size={18} className="text-neutral-500" />
                                <h3 className="text-neutral-400 font-bebas tracking-wider text-lg">Today's Revenue</h3>
                            </div>
                            <p className="text-4xl md:text-5xl font-bold text-neon font-bebas tracking-wider mt-4">RM {totalRevenue.toFixed(2)}</p>
                        </div>
                        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between">
                             <div className="flex items-center gap-3">
                                <ShoppingBag size={18} className="text-neutral-500" />
                                <h3 className="text-neutral-400 font-bebas tracking-wider text-lg">Today's Orders</h3>
                            </div>
                            <p className="text-4xl md:text-5xl font-bold text-neon font-bebas tracking-wider mt-4">{totalOrders}</p>
                        </div>
                    </div>
                </section>

                <section className="mt-12">
                     <h2 className="text-3xl md:text-4xl font-bebas neon-glow-text">Recent Orders</h2>
                     <div className="mt-6 bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="border-b border-zinc-800 bg-black/20 text-neutral-400 font-bebas tracking-wider">
                                    <tr>
                                        <th className="px-4 py-3">Order ID</th>
                                        <th className="px-4 py-3">Time</th>
                                        <th className="px-4 py-3">Items</th>
                                        <th className="px-4 py-3 text-right">Total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {todaysOrders.length > 0 ? todaysOrders.map(order => (
                                        <tr key={order.id} className="border-b border-zinc-800 last:border-b-0 hover:bg-zinc-800/50 transition-colors">
                                            <td className="px-4 py-4 font-mono text-xs text-neutral-500 align-top">{order.id}</td>
                                            <td className="px-4 py-4 align-top">{new Date(order.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}</td>
                                            <td className="px-4 py-4">
                                                <ul className="space-y-1">
                                                    {order.items.map(item => (
                                                        <li key={item.id} className="flex justify-between gap-4">
                                                          <span>{item.quantity}x {PRODUCTS_MAP[item.id]}</span>
                                                          <span className="text-neutral-400">RM {(item.quantity * item.price).toFixed(2)}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </td>
                                            <td className="px-4 py-4 text-right font-semibold align-top">RM {order.total.toFixed(2)}</td>
                                        </tr>
                                    )) : (
                                        <tr>
                                            <td colSpan={4} className="text-center py-10 text-neutral-500">No orders for today yet.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                     </div>
                </section>

                <section className="mt-12">
                    <h2 className="text-3xl md:text-4xl font-bebas neon-glow-text">AI Commercial Pitch</h2>
                    <p className="text-neutral-400 mt-1">
                        Generate a 30-second commercial concept based on today's best-selling product.
                    </p>
                    <div className="mt-6">
                        <button 
                            onClick={handleGeneratePitch} 
                            disabled={isGenerating}
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-neon text-black transition-transform hover:scale-105 disabled:opacity-50 disabled:scale-100"
                        >
                            {isGenerating ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-t-transparent border-black rounded-full animate-spin"></div>
                                    <span>Generating...</span>
                                </>
                            ) : (
                                <>
                                    <Sparkles size={16} />
                                    <span>Generate Pitch for "{bestSeller || 'the Brand'}"</span>
                                </>
                            )}
                        </button>
                    </div>

                    <div className="mt-6 min-h-[10rem] bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
                        {isGenerating && (
                           <div className="flex items-center justify-center h-full">
                                <div className="text-center text-neutral-500">
                                    <div className="w-8 h-8 border-4 border-t-transparent border-neon rounded-full animate-spin mx-auto"></div>
                                    <p className="mt-3">AI is crafting your pitch...</p>
                                </div>
                           </div>
                        )}
                        {error && <p className="text-red-400">{error}</p>}
                        {pitch && (
                            <div className="whitespace-pre-wrap font-sans text-neutral-300 leading-relaxed space-y-2">
                                {renderPitch(pitch)}
                            </div>
                        )}
                        {!isGenerating && !error && !pitch && (
                            <div className="flex items-center justify-center h-full">
                                <p className="text-neutral-600">Your commercial concept will appear here.</p>
                            </div>
                        )}
                    </div>
                </section>
            </main>
        </div>
    );
};

export default AdminDashboard;