/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { INITIAL_STATUSES } from './constants';
import StatusCard from './components/StatusCard';
import { Home, Compass, Plus, MessageCircle, User, Search } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'following' | 'foryou'>('following');
  const [activeNav, setActiveNav] = useState('home');
  const [showPlusFeedback, setShowPlusFeedback] = useState(false);
  const [featureFeedback, setFeatureFeedback] = useState<string | null>(null);
  const [profileTab, setProfileTab] = useState<'posts' | 'likes'>('posts');
  const [activeCategory, setActiveCategory] = useState("🔥 Viral");
  const [searchQuery, setSearchQuery] = useState("");
  const [showLoveFeedback, setShowLoveFeedback] = useState(false);

  const handlePlusClick = () => {
    setShowPlusFeedback(true);
    setTimeout(() => setShowPlusFeedback(false), 2000);
  };

  const handleForYouClick = () => {
    setActiveTab('foryou');
    setShowLoveFeedback(true);
    setTimeout(() => setShowLoveFeedback(false), 800);
  };

  const handleFeatureClick = (title: string) => {
    setFeatureFeedback(title);
    setTimeout(() => setFeatureFeedback(null), 2000);
  };

  const handleCategoryClick = (cat: string) => {
    setActiveCategory(cat);
    setFeatureFeedback(`Category: ${cat}`);
    setTimeout(() => setFeatureFeedback(null), 1500);
  };

  const featureCards = [
    { title: "Smart Translation", desc: "Instantly flip English statuses to Nepali with natural phrasing.", icon: "🔄" },
    { title: "Daily Quotes", desc: "Hand-picked motivational quotes updated every 24 hours.", icon: "✨" },
    { title: "One-Tap Copy", desc: "Save both English and Nepali text to your clipboard easily.", icon: "📋" },
    { title: "Community Feed", desc: "Discover statuses from users across the globe.", icon: "🌍" },
    { title: "Dark Mode", desc: "A sleek black and rose theme designed for night browsing.", icon: "🌙" },
    { title: "Offline Storage", desc: "Access your last viewed statuses even without internet.", icon: "💾" },
  ];

  return (
    <div className="relative h-screen w-full bg-black flex flex-col">
      {/* Top Header */}
      <div className="absolute top-0 w-full z-20 flex flex-col items-center py-4 bg-gradient-to-b from-black/80 to-transparent">
        <div className="text-rose-primary font-black text-xl mb-2 tracking-tighter italic">ESN</div>
        {activeNav === 'home' && (
          <div className="flex gap-8 text-sm font-bold tracking-wide">
            <button 
              onClick={() => setActiveTab('following')}
              className={`transition-colors duration-200 ${activeTab === 'following' ? 'text-white border-b-2 border-rose-primary pb-1' : 'text-white/60 hover:text-white'}`}
            >
              Following
            </button>
            <button 
              onClick={handleForYouClick}
              className={`transition-colors duration-200 ${activeTab === 'foryou' ? 'text-white border-b-2 border-rose-primary pb-1' : 'text-white/60 hover:text-white'}`}
            >
              For You
            </button>
          </div>
        )}
        {activeNav === 'discover' && (
          <div className="text-white text-sm font-bold uppercase tracking-widest">Explore Trending</div>
        )}
        {activeNav === 'inbox' && (
          <div className="text-white text-sm font-bold uppercase tracking-widest">Notifications</div>
        )}
        {activeNav === 'profile' && (
          <div className="text-white text-sm font-bold uppercase tracking-widest">@sushil_limbu</div>
        )}
      </div>

      <AnimatePresence>
        {showLoveFeedback && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.5, y: 50 }}
            animate={{ opacity: 1, scale: 2.5, y: -150 }}
            exit={{ opacity: 0, scale: 4, y: -250 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[100] flex items-center justify-center"
          >
            <span className="text-8xl drop-shadow-2xl">❤️</span>
            <span className="absolute text-white text-2xl font-black italic tracking-tighter">SL</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className="flex-1 overflow-hidden relative">
        <AnimatePresence mode="wait">
          {activeNav === 'home' ? (
            <motion.div 
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full overflow-y-scroll snap-y snap-mandatory no-scrollbar"
            >
              {INITIAL_STATUSES.map((status) => (
                <StatusCard key={status.id} status={status} />
              ))}
              <div className="h-screen flex flex-col items-center justify-center text-zinc-500 snap-start bg-black px-10 text-center">
                  <h3 className="text-xl font-medium mb-2">You're all caught up!</h3>
                  <p className="text-sm">Follow more people to see more statuses.</p>
              </div>
            </motion.div>
          ) : activeNav === 'discover' ? (
            <motion.div 
              key="discover"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="h-full pt-20 pb-20 overflow-y-auto no-scrollbar scroll-smooth"
            >
              {/* Search Bar */}
              <div className="px-6 py-4">
                <div className="bg-rose-primary/10 border border-rose-primary/20 rounded-2xl p-4 mb-4 flex items-center justify-between">
                   <div className="flex flex-col">
                      <span className="text-rose-primary font-black text-xs uppercase tracking-tighter">Status Library</span>
                      <span className="text-white font-black text-xl italic leading-none">1,000+ <span className="text-xs uppercase font-bold opacity-60">Statuses</span></span>
                   </div>
                   <div className="bg-rose-primary p-2 rounded-xl text-white">
                      <Plus size={20} />
                   </div>
                </div>
                <div className="relative">
                  <Search size={18} className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${searchQuery ? 'text-rose-primary' : 'text-zinc-500'}`} />
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search Nepali Statuses..." 
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-full py-3 pl-12 pr-6 text-sm text-white focus:border-rose-primary transition-all outline-none focus:ring-1 focus:ring-rose-primary/30"
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery("")}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
                    >
                      <Plus size={16} className="rotate-45" />
                    </button>
                  )}
                </div>
              </div>

              {/* Trending Categories */}
              <div className="px-6 mb-8">
                <div className="text-white text-xs font-black uppercase tracking-widest mb-4">Trending Categories</div>
                <div className="flex gap-3 overflow-x-auto no-scrollbar scroll-smooth pb-2">
                  {["🔥 Viral", "💖 Love", "💪 Success", "😢 Sad", "🤣 Funny", "✨ Life"].map((cat, i) => (
                    <button 
                      key={i} 
                      onClick={() => handleCategoryClick(cat)}
                      className={`whitespace-nowrap px-4 py-2 border rounded-lg text-xs font-bold transition-all active:scale-95 ${activeCategory === cat ? 'bg-rose-primary border-rose-primary text-white shadow-lg shadow-rose-primary/20' : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:border-rose-primary/50'}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Trending Statuses Grid */}
              <div className="px-6">
                <div className="flex justify-between items-center mb-4">
                  <div className="text-zinc-400 text-[10px] font-black uppercase tracking-widest">
                    {searchQuery ? (
                      <>Found for <span className="text-rose-primary">"{searchQuery}"</span></>
                    ) : (
                      <>Showing <span className="text-rose-primary">{activeCategory}</span></>
                    )}
                  </div>
                  <button 
                    onClick={() => {
                       setSearchQuery("");
                       setActiveCategory("🔥 Viral");
                    }}
                    className="text-rose-primary text-[10px] font-bold uppercase tracking-widest hover:underline"
                  >
                    {searchQuery ? "Clear Search" : "Reset All"}
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {INITIAL_STATUSES.filter(status => {
                    const matchesSearch = searchQuery ? 
                      (status.english.toLowerCase().includes(searchQuery.toLowerCase()) || 
                       status.nepali.toLowerCase().includes(searchQuery.toLowerCase())) : true;
                    
                    // If searching, ignore category. Otherwise, match category.
                    const matchesCategory = searchQuery ? true : (activeCategory === "🔥 Viral" ? true : status.category === activeCategory);
                    
                    return matchesSearch && matchesCategory;
                  }).map((status, i) => (
                    <motion.div 
                      key={status.id} 
                      whileTap={{ scale: 0.95 }}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="aspect-square bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-4 flex flex-col justify-between group hover:border-rose-primary/40 active:border-rose-primary transition-all cursor-pointer shadow-lg shadow-black/50 overflow-hidden relative"
                      onClick={() => {
                        handleFeatureClick(`Viewing: ${status.english.substring(0, 15)}...`);
                        setTimeout(() => setActiveNav('home'), 500);
                      }}
                    >
                      <div className="text-[10px] text-zinc-500 font-mono italic">#{i + 1} Trending</div>
                      <div className="text-zinc-200 text-xs font-medium line-clamp-4 italic flex-1 flex items-center justify-center text-center">
                        "{status.english}"
                      </div>
                      <div className="flex justify-between items-center mt-3 border-t border-zinc-800 pt-2">
                        <div className="bg-rose-primary/20 text-rose-primary text-[8px] font-black px-2 py-1 rounded tracking-tighter italic group-hover:bg-rose-primary group-hover:text-white transition-colors">FLIP</div>
                        <div className="text-zinc-600 text-[10px] font-bold group-hover:text-rose-light transition-colors">1.{i}k</div>
                      </div>
                      
                      {/* Active state overlay */}
                      <AnimatePresence>
                         {featureFeedback?.includes(status.english.substring(0, 15)) && (
                            <motion.div 
                               initial={{ opacity: 0 }}
                               animate={{ opacity: 1 }}
                               exit={{ opacity: 0 }}
                               className="absolute inset-0 bg-rose-primary/10 flex items-center justify-center backdrop-blur-[1px]"
                            >
                               <div className="bg-white text-rose-primary text-[10px] font-black px-2 py-1 rounded shadow-xl">GO HOME</div>
                            </motion.div>
                         )}
                      </AnimatePresence>
                    </motion.div>
                  ))}
                  {INITIAL_STATUSES.filter(status => {
                    const matchesSearch = searchQuery ? 
                      (status.english.toLowerCase().includes(searchQuery.toLowerCase()) || 
                       status.nepali.toLowerCase().includes(searchQuery.toLowerCase())) : true;
                    
                    const matchesCategory = searchQuery ? true : (activeCategory === "🔥 Viral" ? true : status.category === activeCategory);
                    
                    return matchesSearch && matchesCategory;
                  }).length === 0 && (
                    <div className="col-span-2 py-10 text-center text-zinc-600 text-sm italic">
                      {searchQuery ? "No status matches your search..." : "No status found in this category..."}
                    </div>
                  )}
                </div>
              </div>

              {/* Features as "Promoted" */}
              <div className="px-6 mt-12 mb-8">
                <div className="text-white text-xs font-black uppercase tracking-widest mb-4">System Features</div>
                <div className="grid grid-cols-1 gap-3">
                  {featureCards.slice(0, 3).map((feature, i) => (
                    <motion.button 
                      key={i} 
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleFeatureClick(feature.title)}
                      className={`bg-zinc-900/40 border border-zinc-800 rounded-2xl p-4 flex items-center gap-4 transition-all text-left relative overflow-hidden group ${featureFeedback === feature.title ? 'border-rose-primary' : 'hover:border-rose-primary/30'}`}
                    >
                      <div className="text-3xl group-hover:scale-110 transition-transform duration-300">{feature.icon}</div>
                      <div className="flex-1">
                        <div className="text-rose-primary font-bold text-sm tracking-tight">{feature.title}</div>
                        <div className="text-zinc-500 text-[10px] leading-relaxed line-clamp-1">{feature.desc}</div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>

              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="mx-6 mb-12 bg-gradient-to-br from-rose-primary/20 to-zinc-900 border border-rose-primary/20 rounded-2xl p-6 text-center shadow-xl shadow-rose-primary/5"
              >
                <div className="text-rose-primary font-black text-lg mb-1 tracking-tighter italic">ESN PRO</div>
                <div className="text-white text-xs mb-5 opacity-80">Unlock AI-powered transitions and custom themes.</div>
                <button 
                  onClick={() => handleFeatureClick("ESN Pro Upgrade")}
                  className="w-full bg-rose-primary hover:bg-rose-light text-white py-3 rounded-xl font-black text-sm active:scale-95 transition-all shadow-lg shadow-rose-primary/20 cursor-pointer"
                >
                  {featureFeedback === "ESN Pro Upgrade" ? "PROCESSING..." : "UPGRADE FOR $1.99"}
                </button>
              </motion.div>

              <div className="h-10"></div>
            </motion.div>
          ) : activeNav === 'inbox' ? (
            <motion.div 
              key="inbox"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="h-full pt-28 pb-20 px-4 overflow-y-auto no-scrollbar"
            >
              <div className="flex flex-col gap-4">
                {[
                  { user: "Sarah", action: "liked your English status", time: "2m", id: 1 },
                  { user: "Limbu", action: "started following you", time: "15m", id: 2 },
                  { user: "Anita", action: "copied your Nepali translation", time: "1h", id: 3 },
                  { user: "Team ESN", action: "welcomed you to the community!", time: "2h", id: 4 },
                  { user: "John", action: "liked your post 'Wait for it'", time: "5h", id: 5 },
                ].map((notif) => (
                  <div key={notif.id} className="flex items-center gap-4 bg-zinc-900/40 p-4 rounded-2xl border border-zinc-800/50">
                    <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-rose-primary font-bold">
                      {notif.user[0]}
                    </div>
                    <div className="flex-1">
                      <div className="text-white text-sm">
                        <span className="font-bold">{notif.user}</span> {notif.action}
                      </div>
                      <div className="text-zinc-500 text-xs mt-1">{notif.time} ago</div>
                    </div>
                    <div className="w-2 h-2 rounded-full bg-rose-primary"></div>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : activeNav === 'profile' ? (
            <motion.div 
              key="profile"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="h-full pt-20 pb-20 px-0 overflow-y-auto no-scrollbar"
            >
              {/* Profile Header */}
              <div className="flex flex-col items-center px-6">
                <div className="w-24 h-24 rounded-full border-2 border-rose-primary p-1 mb-4 shadow-lg shadow-rose-primary/20">
                  <div className="w-full h-full rounded-full bg-zinc-800 overflow-hidden flex items-center justify-center text-rose-primary text-3xl font-black">
                    S
                  </div>
                </div>
                <div className="text-white text-xl font-black tracking-tight">@sushil_limbu</div>
                <div className="text-zinc-500 text-sm mt-1">Status Maker • Translator</div>
                
                {/* Stats */}
                <div className="flex gap-8 mt-6">
                  <div className="text-center">
                    <div className="text-white font-black text-lg">145</div>
                    <div className="text-zinc-500 text-xs">Following</div>
                  </div>
                  <div className="text-center">
                    <div className="text-white font-black text-lg">1.2k</div>
                    <div className="text-zinc-500 text-xs">Followers</div>
                  </div>
                  <div className="text-center">
                    <div className="text-white font-black text-lg">8.4k</div>
                    <div className="text-zinc-500 text-xs">Likes</div>
                  </div>
                </div>

                {/* Edit Button */}
                <button className="mt-6 w-full max-w-xs border border-zinc-700 text-white py-2 rounded-lg font-bold text-sm tracking-tight active:scale-95 transition-transform">
                  Edit Profile
                </button>
              </div>

              {/* Tabs */}
              <div className="mt-8 border-t border-zinc-800">
                <div className="flex w-full">
                  <button 
                    onClick={() => setProfileTab('posts')}
                    className={`flex-1 py-3 flex justify-center transition-colors ${profileTab === 'posts' ? 'text-white border-b-2 border-white' : 'text-zinc-600'}`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>
                  </button>
                  <button 
                    onClick={() => setProfileTab('likes')}
                    className={`flex-1 py-3 flex justify-center transition-colors ${profileTab === 'likes' ? 'text-white border-b-2 border-white' : 'text-zinc-600'}`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
                  </button>
                </div>

                {/* Status Grid */}
                <div className="grid grid-cols-3 gap-1 p-1">
                  {(profileTab === 'posts' ? [1, 2, 3, 4, 5] : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]).map((i) => (
                    <motion.div 
                      key={i} 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="aspect-[3/4] bg-zinc-900 border border-zinc-800 flex items-center justify-center p-2 text-center"
                    >
                      <div className="text-[10px] text-zinc-500 italic line-clamp-3">
                        {profileTab === 'posts' ? `"My English Status Example ${i}..."` : `"Liked Status Example ${i}..."`}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="placeholder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="h-full flex items-center justify-center text-zinc-600"
            >
              <div className="text-center">
                <div className="text-4xl mb-2">🚧</div>
                <div className="text-lg font-bold uppercase tracking-widest">{activeNav} View</div>
                <div className="text-sm">Coming Soon in next update</div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full h-16 bg-black border-t border-white/10 flex items-center justify-around z-20">
        <button 
          onClick={() => setActiveNav('home')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeNav === 'home' ? 'text-white' : 'text-zinc-500 hover:text-white'}`}
        >
          <Home size={24} />
          <span className="text-[10px] font-medium">Home</span>
        </button>
        <button 
          onClick={() => setActiveNav('discover')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeNav === 'discover' ? 'text-white' : 'text-zinc-500 hover:text-white'}`}
        >
          <Compass size={24} />
          <span className="text-[10px] font-medium">Discover</span>
        </button>
        <button 
          onClick={handlePlusClick}
          className="relative group active:scale-95 transition-transform"
        >
          <div className="w-12 h-8 bg-white rounded-lg flex items-center justify-center">
            <Plus size={20} className="text-black" />
          </div>
          <div className="absolute -inset-1 bg-gradient-to-r from-rose-primary to-rose-light rounded-lg -z-10 blur-sm opacity-0 group-hover:opacity-100 transition-opacity"></div>
          
          <AnimatePresence>
            {showPlusFeedback && (
              <motion.div 
                initial={{ opacity: 0, y: 0 }}
                animate={{ opacity: 1, y: -50 }}
                exit={{ opacity: 0 }}
                className="absolute left-1/2 -translate-x-1/2 bg-rose-primary text-white px-3 py-1 rounded text-xs font-bold whitespace-nowrap"
              >
                Create Status!
              </motion.div>
            )}
          </AnimatePresence>
        </button>
        <button 
          onClick={() => setActiveNav('inbox')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeNav === 'inbox' ? 'text-white' : 'text-zinc-500 hover:text-white'}`}
        >
          <MessageCircle size={24} />
          <span className="text-[10px] font-medium">Inbox</span>
        </button>
        <button 
          onClick={() => setActiveNav('profile')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeNav === 'profile' ? 'text-white' : 'text-zinc-500 hover:text-white'}`}
        >
          <User size={24} />
          <span className="text-[10px] font-medium">Profile</span>
        </button>
      </nav>
    </div>
  );
}

