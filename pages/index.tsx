import { useState, useEffect } from "react";
import Image from "next/image";
import { Search, Gift, ChevronLeft, ChevronRight } from "lucide-react";
import { useRouter } from "next/router";

// Mock data for games
const featuredGames = [
  {
    id: 1,
    title: "Cyberpunk 2077",
    thumbnail: "https://via.placeholder.com/300x200/1a2a3a/66c0f4?text=Cyberpunk+2077",
    status: "Top Seller",
    price: "$59.99",
    discount: "20%"
  },
  {
    id: 2,
    title: "Elden Ring",
    thumbnail: "https://via.placeholder.com/300x200/1a2a3a/66c0f4?text=Elden+Ring",
    status: "Now Available",
    price: "$49.99",
    discount: null
  },
  {
    id: 3,
    title: "Red Dead Redemption 2",
    thumbnail: "https://via.placeholder.com/300x200/1a2a3a/66c0f4?text=RDR2",
    status: "Popular",
    price: "$39.99",
    discount: "30%"
  },
  {
    id: 4,
    title: "The Witcher 3",
    thumbnail: "https://via.placeholder.com/300x200/1a2a3a/66c0f4?text=Witcher+3",
    status: "Classic",
    price: "$29.99",
    discount: "50%"
  }
];

const promotionalBanners = [
  {
    id: 1,
    title: "Summer Sale",
    subtitle: "Up to 80% off",
    games: featuredGames.slice(0, 3),
    color: "from-orange-500 to-red-600"
  },
  {
    id: 2,
    title: "New Releases",
    subtitle: "Fresh games every week",
    games: featuredGames.slice(1, 4),
    color: "from-blue-500 to-purple-600"
  }
];

const recentlyViewed = [
  { id: 1, title: "Cyberpunk 2077", thumbnail: "https://via.placeholder.com/80x60/1a2a3a/66c0f4?text=CP" },
  { id: 2, title: "Elden Ring", thumbnail: "https://via.placeholder.com/80x60/1a2a3a/66c0f4?text=ER" },
  { id: 3, title: "Red Dead Redemption 2", thumbnail: "https://via.placeholder.com/80x60/1a2a3a/66c0f4?text=RDR" }
];

const userTags = ["Battle Royale", "Farming Sim", "RPG", "Strategy", "Action", "Adventure"];

export default function Home() {
  const router = useRouter();
  const [currentBanner, setCurrentBanner] = useState(0);
  const [activeTab, setActiveTab] = useState("Store");

  const nextBanner = () => {
    setCurrentBanner((prev) => (prev + 1) % promotionalBanners.length);
  };

  const prevBanner = () => {
    setCurrentBanner((prev) => (prev - 1 + promotionalBanners.length) % promotionalBanners.length);
  };

  // Auto-slide every 5 seconds with reset on manual navigation
  useEffect(() => {
    const interval = setInterval(() => {
      nextBanner();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentBanner]); // Reset timer when currentBanner changes

  const handleManualNavigation = (direction: 'next' | 'prev') => {
    if (direction === 'next') {
      nextBanner();
    } else {
      prevBanner();
    }
  };

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
    if (tab === "Marketplace") {
      router.push("/marketplace");
    } else if (tab === "Profile") {
      router.push("/profile");
    } else if (tab === "Store") {
      router.push("/");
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
                  onClick={() => handleTabClick(tab)}
                  className={`nav-tab px-3 py-2 text-sm font-medium text-white/80 hover:text-white ${
                    activeTab === tab ? "active" : ""
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Search Bar */}
            <div className="flex items-center space-x-4">
              <div className="search-bar relative rounded-lg">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search games..."
                  className="bg-transparent text-white placeholder-white/60 pl-10 pr-4 py-2 rounded-lg w-64 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
                    {/* Promotional Banner Section */}
        <div className="relative overflow-hidden rounded-lg steam-card pixelated-bg">
          <div className="relative h-96">
            {promotionalBanners.map((banner, index) => (
              <div
                key={banner.id}
                className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                  index === currentBanner ? "opacity-100 scale-100" : "opacity-0 scale-105"
                }`}
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${banner.color} opacity-80`} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white z-10">
                    <h1 className="text-4xl font-bold mb-2">{banner.title}</h1>
                    <p className="text-xl mb-6">{banner.subtitle}</p>
                    <div className="flex justify-center space-x-4">
                      {banner.games.map((game) => (
                        <div key={game.id} className="game-thumbnail">
                          <Image
                            src={game.thumbnail}
                            alt={game.title}
                            width={200}
                            height={120}
                            className="rounded-lg shadow-lg"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Banner Navigation */}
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

            {/* Featured Games Section */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white">Featured & Recommended</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredGames.map((game) => (
                  <div key={game.id} className="steam-card rounded-lg overflow-hidden game-thumbnail">
                    <div className="relative">
                      <Image
                        src={game.thumbnail}
                        alt={game.title}
                        width={300}
                        height={200}
                        className="w-full h-48 object-cover"
                      />
                      {game.discount && (
                        <div className="absolute top-2 left-2 bg-orange-500 text-white px-2 py-1 rounded text-sm font-bold">
                          -{game.discount}
                        </div>
                      )}
                      <div className="absolute top-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                        {game.status}
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="text-white font-semibold mb-2">{game.title}</h3>
                      <div className="flex items-center justify-between">
                        <span className="text-white/60 text-sm">{game.price}</span>
                        <button className="steam-button px-4 py-2 rounded text-sm">
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Left Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Gift Card Section */}
            <div className="steam-card rounded-lg p-6">
              <div className="flex items-center space-x-3 mb-4">
                <Gift className="w-6 h-6 text-blue-400" />
                <h3 className="text-white font-semibold">Gift Cards</h3>
              </div>
              <div className="space-y-3">
                {[50, 100, 200].map((amount) => (
                  <div key={amount} className="flex items-center justify-between p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-6 bg-gradient-to-r from-blue-400 to-purple-500 rounded"></div>
                      <span className="text-white">${amount} Gift Card</span>
                    </div>
                    <button className="steam-button px-3 py-1 rounded text-xs">
                      Buy
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Recently Viewed */}
            <div className="steam-card rounded-lg p-6">
              <h3 className="text-white font-semibold mb-4">Recently Viewed</h3>
              <div className="space-y-3">
                {recentlyViewed.map((game) => (
                  <div key={game.id} className="flex items-center space-x-3 hover:bg-white/5 p-2 rounded transition-colors">
                    <Image
                      src={game.thumbnail}
                      alt={game.title}
                      width={80}
                      height={60}
                      className="rounded"
                    />
                    <span className="text-white/80 text-sm">{game.title}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* User Tags */}
            <div className="steam-card rounded-lg p-6">
              <h3 className="text-white font-semibold mb-4">Your Tags</h3>
              <div className="flex flex-wrap gap-2">
                {userTags.map((tag) => (
                  <button
                    key={tag}
                    className="tag-pill px-3 py-1 rounded-full text-white/80 text-sm hover:text-white"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
