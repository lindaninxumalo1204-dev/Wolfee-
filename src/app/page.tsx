"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Brain,
  Shirt,
  Sparkles,
  CreditCard,
  Truck,
  Megaphone,
  Globe,
  Diamond,
  Settings,
  Laugh,
} from "lucide-react";

const menu = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "products", label: "Products", icon: ShoppingBag },
  { id: "orders", label: "Orders", icon: Package },
  { id: "ai", label: "AI Studio", icon: Brain },
  { id: "pod", label: "Print on Demand", icon: Shirt },
  { id: "brand", label: "Brand Maker", icon: Sparkles },
  { id: "pos", label: "POS System", icon: CreditCard, lock: "PRO" },
  { id: "dropship", label: "Dropshipping", icon: Truck, lock: "PRO" },
  { id: "marketing", label: "AI Marketing", icon: Megaphone, lock: "PRO" },
  { id: "domains", label: "Domains", icon: Globe },
  { id: "jokes", label: "Joke Generator", icon: Laugh },
  { id: "subscriptions", label: "Subscriptions", icon: Diamond },
  { id: "settings", label: "Settings", icon: Settings },
];

const stats = [
  { label: "Revenue", value: "$24,850", change: "↑ 23.5%" },
  { label: "Orders", value: "1,247", change: "↑ 18.2%" },
  { label: "Customers", value: "892", change: "↑ 12.8%" },
  { label: "Conversion", value: "3.2%", change: "↑ 0.8%" },
];

const plans = [
  {
    name: "Starter",
    price: "$0",
    badge: "Free",
    badgeColor: "bg-gray-200 text-gray-600",
    features: ["Up to 10 products", "Basic themes", "Wolfee subdomain"],
    disabled: ["POS System", "AI Features", "Custom domain"],
  },
  {
    name: "Basic",
    price: "$29",
    badge: "Basic",
    badgeColor: "bg-gray-200 text-gray-600",
    features: ["Up to 100 products", "Premium themes", "Custom domain"],
    disabled: ["POS System", "AI Marketing", "Dropshipping"],
  },
  {
    name: "People",
    price: "$79",
    badge: "Popular",
    badgeColor: "bg-gold text-white",
    featured: true,
    features: [
      "Unlimited products",
      "All themes + AI gen",
      "Custom domain",
      "POS (7-day trial)",
      "AI Product Desc",
    ],
    disabled: ["AI Marketing Suite"],
  },
  {
    name: "Premium",
    price: "$199",
    badge: "Owner",
    badgeColor: "bg-purple-600 text-white",
    owner: true,
    features: [
      "Everything unlimited",
      "All AI features",
      "POS + Hardware",
      "AI Dropshipping",
      "AI Marketing Suite",
      "Priority support",
    ],
    disabled: [],
  },
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiResult, setAiResult] = useState<any>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [jokeLoading, setJokeLoading] = useState(false);
  const [joke, setJoke] = useState<any>(null);
  const [toastMsg, setToastMsg] = useState("");

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 3000);
  };

  const generateAI = async () => {
    if (!aiPrompt) return;
    setAiLoading(true);
    const res = await fetch("/api/ai/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "description", prompt: aiPrompt }),
    });
    const data = await res.json();
    setAiResult(data);
    setAiLoading(false);
    showToast("✨ AI content generated!");
  };

  const generateJoke = async () => {
    setJokeLoading(true);
    try {
      const res = await fetch("/api/jokes");
      const data = await res.json();
      if (data.success) {
        setJoke(data);
        showToast("😂 New joke loaded!");
      }
    } catch (err) {
      showToast("❌ Failed to load joke");
    }
    setJokeLoading(false);
  };

  const subscribe = async (plan: string) => {
    const res = await fetch("/api/subscriptions/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        plan: plan.toLowerCase(),
        email: "lindaninxumalo1204@gmail.com",
      }),
    });
    const data = await res.json();
    if (data.url) window.location.href = data.url;
  };

  const activeItem = menu.find((m) => m.id === activeTab);

  return (
    <div className="min-h-screen bg-cream">
      {/* Toast */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 bg-charcoal text-white px-5 py-3 rounded-xl shadow-2xl z-50 animate-bounce">
          {toastMsg}
        </div>
      )}

      {/* Nav */}
      <nav className="flex justify-between items-center px-8 py-4 bg-white/95 backdrop-blur-xl border-b border-gray-200 sticky top-0 z-50">
        <div className="font-serif text-2xl font-bold text-gold">🐺 Wolfee</div>
        <div className="flex gap-6 text-sm text-gray-500 font-medium">
          <span className="text-gold cursor-pointer">Dashboard</span>
          <span className="hover:text-gold cursor-pointer">Store</span>
          <span className="hover:text-gold cursor-pointer">AI Studio</span>
          <span className="hover:text-gold cursor-pointer">Marketing</span>
        </div>
        <div className="flex gap-3">
          <button
            className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-semibold hover:border-gold hover:text-gold"
            onClick={() => showToast("🌐 Domain settings opened")}
          >
            🌐 Domain
          </button>
          <button
            className="px-4 py-2 bg-gradient-to-r from-gold to-yellow-700 text-white rounded-lg text-sm font-semibold shadow-lg hover:shadow-xl transition-all"
            onClick={() => setActiveTab("subscriptions")}
          >
            ⚡ Upgrade
          </button>
        </div>
      </nav>

      {/* Hero */}
      <div className="text-center py-10 bg-gradient-to-b from-white to-cream">
        <h1 className="font-serif text-5xl font-bold bg-gradient-to-r from-charcoal to-gold bg-clip-text text-transparent">
          Luxury E-Commerce, Reimagined
        </h1>
        <p className="text-gray-500 mt-4 max-w-xl mx-auto">
          AI-powered vertical commerce with built-in POS, print-on-demand,
          dropshipping & brand studio.
        </p>
        <div className="flex justify-center gap-3 mt-6">
          <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-bold">
            🤖 AI-Powered
          </span>
          <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold">
            📱 Built-in POS
          </span>
          <span className="px-3 py-1 bg-gold/10 text-yellow-800 rounded-full text-xs font-bold">
            💎 Luxury Themes
          </span>
        </div>
      </div>

      {/* Dashboard */}
      <div className="max-w-7xl mx-auto px-8 pb-12 grid grid-cols-[260px_1fr] gap-6">
        {/* Sidebar */}
        <aside className="bg-white rounded-2xl p-6 border border-gray-200 h-fit sticky top-24">
          <div className="text-center pb-4 border-b border-gray-200 mb-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold to-yellow-700 flex items-center justify-center text-white text-xl font-bold mx-auto mb-2">
              LN
            </div>
            <p className="font-bold text-sm">Lindani Nxumalo</p>
            <p className="text-xs text-gray-500">
              lindaninxumalo1204@gmail.com
            </p>
            <span className="inline-block mt-2 px-3 py-1 bg-gradient-to-r from-gold to-yellow-700 text-white text-[10px] font-bold rounded-full uppercase tracking-wide">
              👑 Owner / Premium
            </span>
          </div>
          <nav className="space-y-1">
            {menu.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeTab === item.id
                      ? "bg-gold/10 text-yellow-800 border-l-3 border-gold"
                      : "text-gray-500 hover:bg-gray-100 hover:text-charcoal"
                  }`}
                >
                  <Icon size={18} />
                  {item.label}
                  {item.lock && (
                    <span className="ml-auto text-[10px] bg-gold-light text-yellow-800 px-1.5 py-0.5 rounded">
                      {item.lock}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main */}
        <main className="bg-white rounded-2xl border border-gray-200">
          <div className="flex justify-between items-center px-6 py-4 border-b border-gray-200">
            <h2 className="font-serif text-lg capitalize">
              {activeItem?.label || "Dashboard"}
            </h2>
            <div className="flex gap-2">
              <button
                className="px-3 py-1.5 border border-gray-200 rounded-lg text-xs font-semibold hover:border-gold"
                onClick={() => showToast("📊 Report exported!")}
              >
                📥 Export
              </button>
              <button
                className="px-3 py-1.5 bg-gradient-to-r from-gold to-yellow-700 text-white rounded-lg text-xs font-semibold"
                onClick={() => showToast("✨ New item created!")}
              >
                + Create
              </button>
            </div>
          </div>

          <div className="p-6">
            {/* OVERVIEW */}
            {activeTab === "overview" && (
              <>
                <div className="grid grid-cols-4 gap-4 mb-6">
                  {stats.map((s) => (
                    <div
                      key={s.label}
                      className="bg-white border border-gray-200 rounded-xl p-5 relative overflow-hidden hover:shadow-lg transition-all"
                    >
                      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold to-yellow-700" />
                      <p className="text-xs text-gray-500 uppercase tracking-wider">
                        {s.label}
                      </p>
                      <p className="text-2xl font-serif font-bold mt-1">
                        {s.value}
                      </p>
                      <p className="text-xs text-emerald-500 font-semibold mt-1">
                        {s.change}
                      </p>
                    </div>
                  ))}
                </div>

                {/* AI Panel */}
                <div className="bg-gradient-to-br from-[#1a1a2e] to-[#16213e] rounded-2xl p-6 text-white mb-6 relative overflow-hidden">
                  <div className="absolute -top-20 -right-20 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl" />
                  <h3 className="font-serif text-xl mb-1 relative z-10">
                    🤖 Wolfee AI Assistant
                  </h3>
                  <p className="text-white/70 text-sm mb-4 relative z-10">
                    Generate images, descriptions & marketing copy instantly.
                  </p>
                  <div className="flex gap-3 relative z-10">
                    <input
                      value={aiPrompt}
                      onChange={(e) => setAiPrompt(e.target.value)}
                      placeholder="Luxury gold watch with diamond dial..."
                      className="flex-1 px-4 py-2.5 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 outline-none"
                    />
                    <button
                      onClick={generateAI}
                      disabled={aiLoading}
                      className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50"
                    >
                      {aiLoading ? "..." : "✨ Generate"}
                    </button>
                  </div>
                  {aiResult?.text && (
                    <div className="mt-4 p-4 bg-white/10 rounded-lg text-sm relative z-10">
                      {aiResult.text}
                    </div>
                  )}
                </div>

                {/* Features */}
                <div className="grid grid-cols-3 gap-4">
                  {[
                    {
                      icon: "👕",
                      title: "Print on Demand",
                      desc: "Zero inventory custom products",
                      tag: "NEW",
                      color: "bg-red-100 text-red-700",
                    },
                    {
                      icon: "✨",
                      title: "Brand Maker",
                      desc: "AI-generated brand identity",
                      tag: "PRO",
                      color: "bg-gold/20 text-yellow-800",
                    },
                    {
                      icon: "🚚",
                      title: "AI Dropshipping",
                      desc: "Auto-import & AI pricing",
                      tag: "PRO",
                      color: "bg-emerald-100 text-emerald-700",
                    },
                    {
                      icon: "📢",
                      title: "AI Marketing",
                      desc: "Ads, emails & social posts",
                      tag: "PRO",
                      color: "bg-purple-100 text-purple-700",
                    },
                    {
                      icon: "💳",
                      title: "Built-in POS",
                      desc: "Sell in-person. 7-day trial",
                      tag: "TRIAL",
                      color: "bg-blue-100 text-blue-700",
                    },
                    {
                      icon: "🌐",
                      title: "Custom Domains",
                      desc: "Branded domains & gateways",
                      tag: "PRO",
                      color: "bg-orange-100 text-orange-700",
                    },
                  ].map((f) => (
                    <div
                      key={f.title}
                      onClick={() => {
                        const map: any = {
                          "Print on Demand": "pod",
                          "Brand Maker": "brand",
                          "AI Dropshipping": "dropship",
                          "AI Marketing": "marketing",
                          "Built-in POS": "pos",
                          "Custom Domains": "domains",
                        };
                        if (map[f.title]) setActiveTab(map[f.title]);
                      }}
                      className="border border-gray-200 rounded-xl p-5 hover:border-gold hover:-translate-y-1 transition-all cursor-pointer relative"
                    >
                      <span
                        className={`absolute top-4 right-4 px-2 py-0.5 rounded text-[10px] font-bold ${f.color}`}
                      >
                        {f.tag}
                      </span>
                      <div className="text-2xl mb-3">{f.icon}</div>
                      <h3 className="font-bold text-sm">{f.title}</h3>
                      <p className="text-xs text-gray-500 mt-1">{f.desc}</p>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* JOKE GENERATOR */}
            {activeTab === "jokes" && (
              <div className="max-w-2xl mx-auto">
                <div className="text-center mb-8">
                  <h3 className="font-serif text-3xl font-bold mb-2">😂 Joke Generator</h3>
                  <p className="text-gray-500">
                    Get a random laugh with our joke API integration
                  </p>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-200 mb-6">
                  {joke ? (
                    <div className="space-y-4">
                      <div className="text-lg font-semibold text-charcoal">
                        {joke.setup}
                      </div>
                      <div className="text-2xl font-bold text-gold">
                        {joke.punchline}
                      </div>
                      <div className="flex gap-2 text-xs text-gray-500 pt-4 border-t border-purple-200">
                        <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full">
                          Type: {joke.type}
                        </span>
                        <span className="px-3 py-1 bg-pink-100 text-pink-700 rounded-full">
                          ID: {joke.id}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <div className="text-5xl mb-4">🤔</div>
                      <p className="text-gray-500 mb-4">
                        No joke loaded yet. Click the button below to get started!
                      </p>
                    </div>
                  )}
                </div>

                <button
                  onClick={generateJoke}
                  disabled={jokeLoading}
                  className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-xl hover:shadow-lg transition-all disabled:opacity-50"
                >
                  {jokeLoading ? "⏳ Loading..." : "😂 Get New Joke"}
                </button>

                <div className="mt-8 grid grid-cols-3 gap-4">
                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
                    <div className="text-2xl mb-2">🔗</div>
                    <p className="text-sm font-semibold">External API</p>
                    <p className="text-xs text-gray-500 mt-1">JokeAPI</p>
                  </div>
                  <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
                    <div className="text-2xl mb-2">⚡</div>
                    <p className="text-sm font-semibold">Fast & Reliable</p>
                    <p className="text-xs text-gray-500 mt-1">Real-time jokes</p>
                  </div>
                  <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 text-center">
                    <div className="text-2xl mb-2">🆓</div>
                    <p className="text-sm font-semibold">Free to Use</p>
                    <p className="text-xs text-gray-500 mt-1">No API key needed</p>
                  </div>
                </div>
              </div>
            )}

            {/* SUBSCRIPTIONS */}
            {activeTab === "subscriptions" && (
              <div className="max-w-6xl">
                <h3 className="font-serif text-2xl font-bold mb-8">
                  Choose Your Plan
                </h3>
                <div className="grid grid-cols-4 gap-4">
                  {plans.map((plan) => (
                    <div
                      key={plan.name}
                      className={`rounded-2xl border-2 p-6 relative ${
                        plan.featured
                          ? "border-gold bg-gold/5 transform scale-105"
                          : "border-gray-200 bg-white"
                      }`}
                    >
                      {plan.featured && (
                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                          <span className="px-3 py-1 bg-gold text-white text-xs font-bold rounded-full">
                            Most Popular
                          </span>
                        </div>
                      )}
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-4 ${plan.badgeColor}`}
                      >
                        {plan.badge}
                      </span>
                      <h3 className="font-serif text-xl font-bold mb-1">
                        {plan.name}
                      </h3>
                      <p className="text-3xl font-bold text-gold mb-6">
                        {plan.price}
                        <span className="text-sm text-gray-500">/mo</span>
                      </p>
                      <button
                        onClick={() => subscribe(plan.name)}
                        className={`w-full py-3 rounded-lg font-semibold mb-6 transition-all ${
                          plan.featured
                            ? "bg-gradient-to-r from-gold to-yellow-700 text-white hover:shadow-lg"
                            : "border border-gold text-gold hover:bg-gold/5"
                        }`}
                      >
                        Choose Plan
                      </button>
                      <div className="space-y-3">
                        {plan.features.map((f) => (
                          <p key={f} className="text-sm text-charcoal">
                            ✓ {f}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
