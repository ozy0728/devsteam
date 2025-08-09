import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/router";
import { 
  Play, 
  Download, 
  BookOpen, 
  Zap, 
  Users, 
  Trophy, 
  Cloud, 
  Smartphone,
  Star,
  ArrowRight
} from "lucide-react";

// Mock data for games built with SDK
const sdkGames = [
  {
    id: 1,
    title: "Flappy Bird",
    description: "Classic flapping adventure built with DEVSTEAM SDK",
    image: "https://via.placeholder.com/300x200/4f46e5/ffffff?text=Flappy+Bird",
    features: ["Multiplayer", "Leaderboards", "Achievements"],
    rating: 4.8,
    players: "10K+",
    demoUrl: "#"
  },
  {
    id: 2,
    title: "Hungry Snake",
    description: "Snake game with modern multiplayer features",
    image: "https://via.placeholder.com/300x200/059669/ffffff?text=Hungry+Snake",
    features: ["Real-time", "Cloud Save", "Cross-platform"],
    rating: 4.6,
    players: "8K+",
    demoUrl: "#"
  },
  {
    id: 3,
    title: "Dino Run",
    description: "Endless runner with social gaming elements",
    image: "https://via.placeholder.com/300x200/dc2626/ffffff?text=Dino+Run",
    features: ["Social", "Progression", "Cloud Sync"],
    rating: 4.7,
    players: "12K+",
    demoUrl: "#"
  }
];

// Mock data for SDK features
const sdkFeatures = [
  {
    icon: Users,
    title: "Multiplayer Support",
    description: "Real-time multiplayer gaming with low latency"
  },
  {
    icon: Trophy,
    title: "Leaderboard System",
    description: "Built-in leaderboards and achievements"
  },
  {
    icon: Cloud,
    title: "Cloud Storage",
    description: "Save game progress across devices"
  },
  {
    icon: Smartphone,
    title: "Cross-Platform",
    description: "Works on mobile, web, and desktop"
  }
];

// Mock data for user stats
const userStats = {
  totalGames: "25K+",
  activeUsers: "15K+",
  sdkDownloads: "8K+"
};

export default function Home() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("Store");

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

  const handlePlayDemo = (gameId: number) => {
    // Simple demo simulation
    alert(`Launching game demo ${gameId}...`);
  };

  const handleGetStarted = () => {
    // Simple get started simulation
    alert("Redirecting to SDK documentation...");
  };

  const handleDownloadSDK = () => {
    // Simple download simulation
    alert("Starting SDK download...");
  };

  const handleViewDocs = () => {
    // Simple docs simulation
    alert("Opening SDK documentation...");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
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
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search games, features..."
                  className="w-64 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-6">
            Build Amazing Games with
            <span className="text-blue-400"> DEVSTEAM SDK</span>
          </h1>
          <p className="text-xl text-white/70 max-w-3xl mx-auto mb-8">
            Powerful game development tools that make multiplayer, achievements, and cloud gaming simple. 
            Join thousands of developers building the future of gaming.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button
              onClick={handleGetStarted}
              className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 flex items-center text-lg"
            >
              Get Started
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
            <button
              onClick={handleDownloadSDK}
              className="bg-white/10 hover:bg-white/20 text-white font-semibold py-4 px-8 rounded-lg transition-all duration-300 flex items-center text-lg"
            >
              <Download className="w-5 h-5 mr-2" />
              Download SDK
            </button>
          </div>
        </div>

        {/* Games Built with SDK Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            Games Built with DEVSTEAM SDK
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sdkGames.map((game) => (
              <div
                key={game.id}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:bg-white/10 transition-all duration-300"
              >
                <div className="relative">
                  <Image
                    src={game.image}
                    alt={game.title}
                    width={300}
                    height={200}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-blue-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                      Built with DEVSTEAM SDK
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{game.title}</h3>
                  <p className="text-white/70 text-sm mb-4">{game.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {game.features.map((feature, index) => (
                      <span
                        key={index}
                        className="bg-white/10 text-white/80 px-2 py-1 rounded text-xs"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 mr-1" />
                      <span className="text-white/80 text-sm">{game.rating}</span>
                    </div>
                    <span className="text-white/60 text-sm">{game.players} players</span>
                  </div>
                  
                  <button
                    onClick={() => handlePlayDemo(game.id)}
                    className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 flex items-center justify-center"
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Play Demo
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SDK Features Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            Core SDK Features
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sdkFeatures.map((feature, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 text-center hover:bg-white/10 transition-all duration-300"
              >
                <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-blue-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-white/70 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mb-16">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-blue-400 mb-2">{userStats.totalGames}</div>
                <div className="text-white/70">Games Created</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-green-400 mb-2">{userStats.activeUsers}</div>
                <div className="text-white/70">Active Users</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-purple-400 mb-2">{userStats.sdkDownloads}</div>
                <div className="text-white/70">SDK Downloads</div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to Start Building?</h2>
          <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of developers who are already creating amazing games with DEVSTEAM SDK.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button
              onClick={handleGetStarted}
              className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 text-lg"
            >
              Start Building Now
            </button>
            <button
              onClick={handleViewDocs}
              className="bg-white/10 hover:bg-white/20 text-white font-semibold py-4 px-8 rounded-lg transition-all duration-300 flex items-center text-lg"
            >
              <BookOpen className="w-5 h-5 mr-2" />
              View Documentation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
