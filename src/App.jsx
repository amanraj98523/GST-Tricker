import { useState, useMemo } from 'react';
import { Search, ChevronDown, CheckCircle2 } from 'lucide-react';

const gstData = [
  {
      sector: "Agriculture and Food Industry",
      icon: "🌾",
      description: "The agriculture sector is largely exempt from GST to support farmers and food security. However, some processed items attract GST.",
      items: [
          { product: "Fresh vegetables and fruits", rate: "0%" },
          { product: "Dairy products like milk", rate: "0%" },
          { product: "Branded and packaged food products", rate: "5% - 12%" },
          { product: "Processed food (chocolates, snacks)", rate: "12% - 18%" }
      ]
  },
  {
      sector: "Textile and Apparel Industry",
      icon: "👔",
      description: "The textile industry plays a crucial role in the Indian economy. GST rates vary depending on fabric and garments.",
      items: [
          { product: "Cotton fiber and yarn", rate: "5%" },
          { product: "Synthetic fiber and yarn", rate: "12%" },
          { product: "Readymade garments (up to ₹1,000)", rate: "5%" },
          { product: "Readymade garments (above ₹1,000)", rate: "12%" }
      ]
  },
  {
      sector: "Automobiles and Transportation",
      icon: "🚗",
      description: "The automobile sector has one of the highest GST rates in India, especially for luxury vehicles.",
      items: [
          { product: "Small cars (petrol/diesel)", rate: "28% + Cess" },
          { product: "SUVs and luxury cars", rate: "28% + 1% to 22% Cess" },
          { product: "Electric vehicles", rate: "5%" },
          { product: "Public transportation vehicles", rate: "12%" }
      ]
  },
  {
      sector: "Information Technology",
      icon: "💻",
      description: "The IT sector contributes significantly to India’s GDP. GST rates for IT services are categorized as follows:",
      items: [
          { product: "Software development services", rate: "18%" },
          { product: "IT consulting services", rate: "18%" },
          { product: "Digital marketing services", rate: "18%" }
      ]
  },
  {
      sector: "Real Estate and Construction",
      icon: "🏗️",
      description: "GST has impacted the real estate sector by replacing multiple indirect taxes.",
      items: [
          { product: "Sale of under-con. property", rate: "5% (w/o ITC) / 12% (with)" },
          { product: "Ready-to-move-in properties", rate: "No GST" },
          { product: "Works contracts", rate: "18%" }
      ]
  },
  {
      sector: "Hospitality and Tourism",
      icon: "🏨",
      description: "The hospitality industry experiences varying GST rates in India based on hotel tariffs.",
      items: [
          { product: "Hotels with tariffs up to ₹1,000", rate: "0%" },
          { product: "Hotels with tariffs ₹1,001 - ₹7,500", rate: "12%" },
          { product: "Hotels with tariffs above ₹7,500", rate: "18%" },
          { product: "Restaurants (non-AC and AC)", rate: "5% - 18%" }
      ]
  },
  {
      sector: "Healthcare and Pharma",
      icon: "⚕️",
      description: "Healthcare services are primarily GST-exempt, but certain medicines and medical equipment attract tax.",
      items: [
          { product: "Healthcare services", rate: "0%" },
          { product: "Essential medicines", rate: "5%" },
          { product: "Other medicines", rate: "12%" },
          { product: "Medical equipment", rate: "12% - 18%" }
      ]
  },
  {
      sector: "Education Services",
      icon: "📚",
      description: "Education is a critical sector where most services remain exempt from GST.",
      items: [
          { product: "School and college education", rate: "0%" },
          { product: "Coaching and training institutes", rate: "18%" },
          { product: "Online educational services", rate: "18%" }
      ]
  }
];

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSector, setSelectedSector] = useState('All');

  const filteredData = useMemo(() => {
    let filtered = selectedSector === 'All' 
        ? JSON.parse(JSON.stringify(gstData)) 
        : JSON.parse(JSON.stringify(gstData.filter(d => d.sector === selectedSector)));

    const query = searchQuery.toLowerCase().trim();
    if (!query) return filtered;

    const finalizedData = [];
    filtered.forEach(category => {
        const sectorMatch = category.sector.toLowerCase().includes(query) || 
                            category.description.toLowerCase().includes(query);
        
        const matchingItems = category.items.filter(item => 
            item.product.toLowerCase().includes(query) || 
            item.rate.toLowerCase().includes(query)
        );

        if (sectorMatch) {
            finalizedData.push(category);
        } else if (matchingItems.length > 0) {
            category.items = matchingItems;
            finalizedData.push(category);
        }
    });

    return finalizedData;
  }, [searchQuery, selectedSector]);

  return (
    <div className="relative min-h-screen text-slate-100 font-['Outfit'] overflow-x-hidden p-6 md:p-12 z-0">
      {/* Dynamic Background */}
      <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full blur-[100px] opacity-60 bg-[radial-gradient(circle,#8b5cf6,transparent_70%)] animate-float"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full blur-[100px] opacity-60 bg-[radial-gradient(circle,rgba(88,166,255,0.2),transparent_70%)] animate-float" style={{ animationDelay: '-5s' }}></div>
        <div className="absolute top-[40%] left-[40%] w-[40vw] h-[40vw] rounded-full blur-[100px] opacity-60 bg-[radial-gradient(circle,rgba(255,126,179,0.15),transparent_70%)] animate-float" style={{ animationDelay: '-10s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header */}
        <header className="text-center space-y-4 animate-in slide-in-from-top-10 fade-in duration-1000">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent pb-2">
            GST Rate Checker
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Discover real-time GST rates across various Indian sectors and products
          </p>
        </header>

        {/* Search & Filter Controls */}
        <div className="glass-panel rounded-3xl p-6 md:p-8 flex flex-col md:flex-row gap-6 animate-in slide-in-from-bottom-10 fade-in duration-1000">
          <div className="relative flex-1 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-400 transition-colors w-5 h-5 pointer-events-none" />
            <input 
              type="text" 
              placeholder="Search product or sector..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-6 outline-none focus:border-blue-400 focus:ring-4 ring-blue-400/15 transition-all text-lg placeholder:text-slate-500"
            />
          </div>
          
          <div className="relative flex-1 md:max-w-xs group">
            <select 
              value={selectedSector}
              onChange={(e) => setSelectedSector(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-6 pr-12 outline-none focus:border-blue-400 focus:ring-4 ring-blue-400/15 transition-all text-lg appearance-none cursor-pointer"
            >
              <option value="All" className="bg-[#0d1117]">All Sectors</option>
              {gstData.map(d => (
                <option key={d.sector} value={d.sector} className="bg-[#0d1117]">{d.sector}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-400 w-5 h-5 pointer-events-none" />
          </div>
        </div>

        {/* Results Grid */}
        <main>
          {filteredData.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredData.map((category, i) => (
                <div 
                  key={category.sector}
                  className="glass-panel rounded-3xl p-8 flex flex-col transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)] hover:border-white/20 hover:bg-white/[0.08]"
                  style={{ animation: `fadeIn 0.6s ease-out ${i * 0.1}s forwards`, opacity: 0 }}
                >
                  <h2 className="text-2xl font-semibold mb-4 leading-tight flex items-center gap-3">
                    <span className="text-2xl">{category.icon}</span> 
                    {category.sector}
                  </h2>
                  <p className="text-slate-400 mb-8 leading-relaxed text-sm">
                    {category.description}
                  </p>
                  
                  <ul className="mt-auto space-y-4">
                    {category.items.map((item, j) => (
                      <li key={j} className="flex justify-between items-center pb-4 border-b border-white/5 last:border-0 last:pb-0">
                        <span className="text-[0.95rem] text-slate-200">{item.product}</span>
                        <span className="text-sm font-bold bg-blue-500/15 text-blue-400 py-1.5 px-3 rounded-full ml-4 whitespace-nowrap">
                          {item.rate}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <div className="glass-panel rounded-3xl p-12 text-center max-w-2xl mx-auto">
              <h2 className="text-2xl font-semibold mb-2">No results found</h2>
              <p className="text-slate-400">Try adjusting your search or filtering by a different sector.</p>
            </div>
          )}
        </main>

        <style dangerouslySetInnerHTML={{__html: `
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}} />
      </div>
    </div>
  )
}
