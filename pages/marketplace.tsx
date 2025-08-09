import { useState, useEffect } from "react";
import Image from "next/image";
import { Shield, Clock, Zap, DollarSign, Eye, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useRouter } from "next/router";

// Mock data for marketplace items
const featuredItems = [
  {
    id: 1,
    name: "Sport Gloves | Vice",
    condition: "FACTORY NEW",
    price: "$30,398.30",
    image: "https://via.placeholder.com/300x400/ff69b4/00ced1?text=Sport+Gloves+Vice",
    category: "Gloves"
  },
  {
    id: 2,
    name: "AWP | Dragon Lore",
    condition: "MINIMAL WEAR",
    price: "$15,250.00",
    image: "https://via.placeholder.com/300x400/ffd700/8b4513?text=AWP+Dragon+Lore",
    category: "Sniper Rifle"
  },
  {
    id: 3,
    name: "Karambit | Fade",
    condition: "FACTORY NEW",
    price: "$8,750.00",
    image: "https://via.placeholder.com/300x400/ff4500/ff1493?text=Karambit+Fade",
    category: "Knife"
  },
  {
    id: 4,
    name: "M4A4 | Howl",
    condition: "MINIMAL WEAR",
    price: "$12,500.00",
    image: "https://via.placeholder.com/300x400/32cd32/ff6347?text=M4A4+Howl",
    category: "Rifle"
  }
];

const paymentMethods = [
  { name: "VISA", icon: "💳" },
  { name: "SEPA", icon: "🏦" },
  { name: "Bank Transfer", icon: "🏛️" },
  { name: "Skrill", icon: "💼" },
  { name: "NETELLER", icon: "💳" },
  { name: "Interac", icon: "🇨🇦" },
  { name: "Bitcoin", icon: "₿" },
  { name: "Tether", icon: "₮" },
  { name: "Ethereum", icon: "Ξ" },
  { name: "Litecoin", icon: "Ł" }
];

const serviceBenefits = [
  { icon: DollarSign, title: "Best Price", description: "Competitive pricing guaranteed" },
  { icon: Eye, title: "No hidden commissions", description: "Transparent fees only" },
  { icon: Clock, title: "24/7 service", description: "Always available when you need us" },
  { icon: Shield, title: "100% safe", description: "Secure transactions protected" },
  { icon: Zap, title: "Average payout time: 5 minutes", description: "Lightning fast processing" }
];

const statistics = [
  { number: "1,090,181", label: "SOLD SKINS" },
  { number: "1,032,121", label: "PURCHASED SKINS" },
  { number: "285,079", label: "SATISFIED USERS" }
];

const recentTransactions = [
  { id: 1, name: "AK-47 | Redline", price: "$45.99", image: "https://via.placeholder.com/80x60/ff0000/ffffff?text=AK47" },
  { id: 2, name: "M4A1-S | Hyper Beast", price: "$32.50", image: "https://via.placeholder.com/80x60/ff69b4/00ced1?text=M4A1S" },
  { id: 3, name: "USP-S | Kill Confirmed", price: "$28.75", image: "https://via.placeholder.com/80x60/ffd700/8b4513?text=USPS" },
  { id: 4, name: "Desert Eagle | Golden Koi", price: "$67.20", image: "https://via.placeholder.com/80x60/ff4500/ff1493?text=Deagle" },
  { id: 5, name: "Glock-18 | Fade", price: "$89.99", image: "https://via.placeholder.com/80x60/32cd32/ff6347?text=Glock" }
];

export default function Marketplace() {
  const router = useRouter();
  const [currentItem, setCurrentItem] = useState(0);

  const nextItem = () => {
    setCurrentItem((prev) => (prev + 1) % featuredItems.length);
  };

  const prevItem = () => {
    setCurrentItem((prev) => (prev - 1 + featuredItems.length) % featuredItems.length);
  };

  // Auto-slide every 5 seconds with reset on manual navigation
  useEffect(() => {
    const interval = setInterval(() => {
      nextItem();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentItem]); // Reset timer when currentItem changes

  const handleManualNavigation = (direction: 'next' | 'prev') => {
    if (direction === 'next') {
      nextItem();
    } else {
      prevItem();
    }
  };

  return (
    <div className="min-h-screen steam-gradient">
      {/* Top Navigation Bar */}
      <nav className="bg-black/20 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="text-2xl font-bold text-white">DEVSTEAM</div>
            </div>

            {/* Navigation Tabs */}
            <div className="hidden md:flex items-center space-x-8">
              {["Store", "Marketplace", "Profile"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => {
                    if (tab === "Store") {
                      router.push("/");
                    } else if (tab === "Marketplace") {
                      router.push("/marketplace");
                    } else if (tab === "Profile") {
                      router.push("/profile");
                    }
                  }}
                  className={`nav-tab px-3 py-2 text-sm font-medium text-white/80 hover:text-white ${
                    tab === "Marketplace" ? "active" : ""
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Search Bar */}
            <div className="flex items-center space-x-4">
              <div className="search-bar relative rounded-lg">
                <input
                  type="text"
                  placeholder="Search items..."
                  className="bg-transparent text-white placeholder-white/60 pl-4 pr-4 py-2 rounded-lg w-64 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left Section - Buy and Sell */}
          <div className="space-y-8">
            <div>
              <h1 className="text-5xl font-bold text-white mb-8">Buy and Sell</h1>
              
              {/* Payment Methods Grid */}
              <div className="grid grid-cols-5 gap-4 mb-6">
                {paymentMethods.map((method) => (
                  <div key={method.name} className="text-center">
                    <div className="text-3xl mb-2">{method.icon}</div>
                    <div className="text-white/80 text-xs">{method.name}</div>
                  </div>
                ))}
              </div>
              
              <p className="text-white/60 text-sm mb-8">MORE OPTIONS WORLDWIDE</p>
              
              {/* Login Button */}
              <button className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white text-xl font-bold py-4 px-8 rounded-lg hover:from-purple-700 hover:to-purple-800 transition-all transform hover:scale-105">
                LOG IN AND TRADE SKINS
              </button>
            </div>
          </div>

          {/* Right Section - Featured Items */}
          <div className="relative">
            {/* Featured Items Carousel */}
            <div className="relative overflow-hidden rounded-lg bg-white/5 p-6">
              <h3 className="text-xl font-semibold text-white mb-4">Featured Items</h3>
              <div className="relative h-64">
                {featuredItems.map((item, index) => (
                  <div
                    key={item.id}
                    className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                      index === currentItem ? "opacity-100 scale-100" : "opacity-0 scale-105"
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          width={120}
                          height={120}
                          className="rounded-lg"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-white font-semibold text-lg">{item.name}</h4>
                        <p className="text-gray-300 text-sm mb-2">{item.condition}</p>
                        <div className="flex items-center space-x-4">
                          <span className="text-green-400 font-bold">{item.price}</span>
                          <span className="text-gray-400 text-sm">Category: {item.category}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Item Navigation */}
              <button
                onClick={() => handleManualNavigation('prev')}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={() => handleManualNavigation('next')}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Service Benefits Section */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-16">
          {serviceBenefits.map((benefit, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <benefit.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-white font-semibold mb-2">{benefit.title}</h3>
              <p className="text-white/60 text-sm">{benefit.description}</p>
            </div>
          ))}
        </div>

        {/* Statistics Section */}
        <div className="bg-black/40 rounded-lg p-8 mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {statistics.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-white/60 text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Transactions Section */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-white">Recent Transactions</h2>
          <div className="flex space-x-4 overflow-x-auto pb-4">
            {recentTransactions.map((transaction) => (
              <div key={transaction.id} className="steam-card rounded-lg p-4 min-w-[200px] flex-shrink-0">
                <Image
                  src={transaction.image}
                  alt={transaction.name}
                  width={80}
                  height={60}
                  className="w-full h-32 object-cover rounded mb-3"
                />
                <h4 className="text-white font-medium mb-2">{transaction.name}</h4>
                <div className="text-green-400 font-bold">{transaction.price}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
} 