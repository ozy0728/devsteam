import { useState } from "react";
import Image from "next/image";
import { 
  Trophy, 
  Star, 
  Clock, 
  Code, 
  Crown, 
  Medal, 
  Target, 
  Zap,
  Download,
  Users,
  Cloud,
  Smartphone,
  BarChart3,
  BookOpen,
  Settings,
  CheckCircle
} from "lucide-react";
import { useRouter } from "next/router";

// Mock data for developer profile
const developerInfo = {
  username: "GameDev_Master",
  avatar: "https://via.placeholder.com/120x120/66c0f4/ffffff?text=GD",
  level: 42,
  skillPoints: 15420,
  rank: "Elite Developer",
  joinDate: "March 2023",
  totalProjects: 15,
  expertise: ["Game Development", "SDK Integration", "Multiplayer Systems"]
};

// Mock data for games built with SDK
const sdkGames = [
  {
    id: 1,
    title: "Flappy Bird",
    cover: "https://via.placeholder.com/200x280/4f46e5/ffffff?text=Flappy+Bird",
    playtime: "156 hours",
    lastUpdated: "2 days ago",
    status: "Live",
    features: ["Multiplayer", "Leaderboards", "Cloud Save"],
    players: "10K+",
    rating: 4.8
  },
  {
    id: 2,
    title: "Hungry Snake",
    cover: "https://via.placeholder.com/200x280/059669/ffffff?text=Hungry+Snake",
    playtime: "89 hours",
    lastUpdated: "1 week ago",
    status: "Live",
    features: ["Real-time", "Cross-platform", "Achievements"],
    players: "8K+",
    rating: 4.6
  },
  {
    id: 3,
    title: "Dino Run",
    cover: "https://via.placeholder.com/200x280/dc2626/ffffff?text=Dino+Run",
    playtime: "234 hours",
    lastUpdated: "3 days ago",
    status: "Live",
    features: ["Social", "Progression", "Analytics"],
    players: "12K+",
    rating: 4.7
  }
];

// Mock data for developer achievements
const developerAchievements = [
  {
    id: 1,
    name: "First SDK Integration",
    description: "Successfully integrated DEVSTEAM SDK into your first game",
    icon: "https://via.placeholder.com/60x60/ffd700/000000?text=🚀",
    progress: 100,
    rarity: "Common",
    unlocked: true,
    date: "March 15, 2023"
  },
  {
    id: 2,
    name: "Multiplayer Pioneer",
    description: "Implemented real-time multiplayer in your games",
    icon: "https://via.placeholder.com/60x60/4169e1/ffffff?text=🌐",
    progress: 100,
    rarity: "Rare",
    unlocked: true,
    date: "April 22, 2023"
  },
  {
    id: 3,
    name: "Cloud Master",
    description: "Utilized cloud storage and sync features",
    icon: "https://via.placeholder.com/60x60/9932cc/ffffff?text=☁️",
    progress: 100,
    rarity: "Epic",
    unlocked: true,
    date: "May 10, 2023"
  },
  {
    id: 4,
    name: "Cross-Platform Hero",
    description: "Deployed games on multiple platforms",
    icon: "https://via.placeholder.com/60x60/ff4500/ffffff?text=📱",
    progress: 100,
    rarity: "Legendary",
    unlocked: true,
    date: "June 5, 2023"
  },
  {
    id: 5,
    name: "API Power User",
    description: "Made 10,000+ API calls",
    icon: "https://via.placeholder.com/60x60/32cd32/ffffff?text=⚡",
    progress: 85,
    rarity: "Mythic",
    unlocked: false,
    date: "In Progress"
  }
];

// Mock data for SDK usage statistics
const sdkStats = {
  apiCalls: "8,247",
  activeKeys: 3,
  projects: 15,
  lastLogin: "2 hours ago",
  totalGames: 3,
  totalPlayers: "30K+",
  uptime: "99.9%"
};

// Mock data for recent activity
const recentActivity = [
  {
    id: 1,
    type: "SDK Update",
    description: "Updated Flappy Bird to SDK v1.2.0",
    timestamp: "2 hours ago",
    icon: "https://via.placeholder.com/40x40/66c0f4/ffffff?text=🔄"
  },
  {
    id: 2,
    type: "New Feature",
    description: "Added leaderboards to Hungry Snake",
    timestamp: "1 day ago",
    icon: "https://via.placeholder.com/40x40/66c0f4/ffffff?text=🏆"
  },
  {
    id: 3,
    type: "Deployment",
    description: "Deployed Dino Run to mobile platforms",
    timestamp: "3 days ago",
    icon: "https://via.placeholder.com/40x40/66c0f4/ffffff?text=📱"
  },
  {
    id: 4,
    type: "API Usage",
    description: "Reached 8K API calls milestone",
    timestamp: "1 week ago",
    icon: "https://via.placeholder.com/40x40/66c0f4/ffffff?text=📊"
  }
];

export default function Profile() {
  const router = useRouter();

  const handleTabClick = (tab: string) => {
    if (tab === "Store") {
      router.push("/");
    } else if (tab === "Marketplace") {
      router.push("/marketplace");
    }
    // Profile tab is already active
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "Common":
        return "text-gray-400";
      case "Rare":
        return "text-blue-400";
      case "Epic":
        return "text-purple-400";
      case "Legendary":
        return "text-orange-400";
      case "Mythic":
        return "text-red-400";
      default:
        return "text-gray-400";
    }
  };

  const getRarityBg = (rarity: string) => {
    switch (rarity) {
      case "Common":
        return "bg-gray-500/20";
      case "Rare":
        return "bg-blue-500/20";
      case "Epic":
        return "bg-purple-500/20";
      case "Legendary":
        return "bg-orange-500/20";
      case "Mythic":
        return "bg-red-500/20";
      default:
        return "bg-gray-500/20";
    }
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
                    tab === "Profile" ? "active" : ""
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
                  placeholder="Search profile, games..."
                  className="w-64 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Developer Profile Header */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 mb-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center space-y-6 lg:space-y-0 lg:space-x-8">
            {/* Avatar and Basic Info */}
            <div className="flex items-center space-x-6">
              <div className="relative">
                <Image
                  src={developerInfo.avatar}
                  alt={developerInfo.username}
                  width={120}
                  height={120}
                  className="rounded-full border-4 border-blue-500"
                />
                <div className="absolute -bottom-2 -right-2 bg-blue-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                  Lv.{developerInfo.level}
                </div>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">{developerInfo.username}</h1>
                <div className="flex items-center space-x-4 text-white/70">
                  <span className="flex items-center">
                    <Crown className="w-4 h-4 mr-2 text-yellow-400" />
                    {developerInfo.rank}
                  </span>
                  <span className="flex items-center">
                    <Clock className="w-4 h-4 mr-2" />
                    Joined {developerInfo.joinDate}
                  </span>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="flex-1 grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400">{developerInfo.skillPoints}</div>
                <div className="text-white/70 text-sm">Skill Points</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">{developerInfo.totalProjects}</div>
                <div className="text-white/70 text-sm">Projects</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-400">{sdkStats.totalGames}</div>
                <div className="text-white/70 text-sm">Games Live</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-400">{sdkStats.totalPlayers}</div>
                <div className="text-white/70 text-sm">Total Players</div>
              </div>
            </div>
          </div>

          {/* Expertise Tags */}
          <div className="mt-6">
            <h3 className="text-white font-semibold mb-3">Areas of Expertise</h3>
            <div className="flex flex-wrap gap-2">
              {developerInfo.expertise.map((skill, index) => (
                <span
                  key={index}
                  className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm border border-blue-500/30"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Games Built with SDK */}
            <div>
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                <Code className="w-6 h-6 mr-3 text-blue-400" />
                Games Built with DEVSTEAM SDK
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {sdkGames.map((game) => (
                  <div
                    key={game.id}
                    className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:bg-white/10 transition-all duration-300"
                  >
                    <div className="relative">
                      <Image
                        src={game.cover}
                        alt={game.title}
                        width={200}
                        height={280}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                          {game.status}
                        </span>
                      </div>
                      <div className="absolute top-3 right-3">
                        <span className="bg-blue-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                          SDK Powered
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-4">
                      <h3 className="text-lg font-bold text-white mb-2">{game.title}</h3>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center">
                          <Star className="w-4 h-4 text-yellow-400 mr-1" />
                          <span className="text-white/80 text-sm">{game.rating}</span>
                        </div>
                        <span className="text-white/60 text-sm">{game.players} players</span>
                      </div>
                      
                      <div className="flex flex-wrap gap-1 mb-3">
                        {game.features.map((feature, index) => (
                          <span
                            key={index}
                            className="bg-white/10 text-white/70 px-2 py-1 rounded text-xs"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                      
                      <div className="text-white/60 text-xs mb-3">
                        Last updated: {game.lastUpdated}
                      </div>
                      
                      <div className="flex items-center justify-between text-sm text-white/70">
                        <span>Dev time: {game.playtime}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Developer Achievements */}
            <div>
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                <Trophy className="w-6 h-6 mr-3 text-yellow-400" />
                Developer Achievements
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {developerAchievements.map((achievement) => (
                  <div
                    key={achievement.id}
                    className={`bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 ${
                      achievement.unlocked ? 'ring-1 ring-green-500/30' : ''
                    }`}
                  >
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        <Image
                          src={achievement.icon}
                          alt={achievement.name}
                          width={60}
                          height={60}
                          className="rounded-lg"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-white font-semibold">{achievement.name}</h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRarityBg(achievement.rarity)} ${getRarityColor(achievement.rarity)}`}>
                            {achievement.rarity}
                          </span>
                        </div>
                        <p className="text-white/70 text-sm mb-3">{achievement.description}</p>
                        
                        {achievement.unlocked ? (
                          <div className="flex items-center justify-between">
                            <div className="flex items-center text-green-400 text-sm">
                              <CheckCircle className="w-4 h-4 mr-1" />
                              Unlocked
                            </div>
                            <span className="text-white/60 text-xs">{achievement.date}</span>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-white/60">Progress</span>
                              <span className="text-white/80">{achievement.progress}%</span>
                            </div>
                            <div className="w-full bg-white/10 rounded-full h-2">
                              <div 
                                className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${achievement.progress}%` }}
                              ></div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* SDK Usage Statistics */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
              <h3 className="text-white font-semibold mb-4 flex items-center">
                <BarChart3 className="w-5 h-5 mr-2 text-blue-400" />
                SDK Usage Stats
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-white/70 text-sm">API Calls Today</span>
                  <span className="text-white font-semibold">{sdkStats.apiCalls}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/70 text-sm">Active API Keys</span>
                  <span className="text-white font-semibold">{sdkStats.activeKeys}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/70 text-sm">Total Projects</span>
                  <span className="text-white font-semibold">{sdkStats.projects}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/70 text-sm">Service Uptime</span>
                  <span className="text-green-400 font-semibold">{sdkStats.uptime}</span>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
              <h3 className="text-white font-semibold mb-4 flex items-center">
                <Clock className="w-5 h-5 mr-2 text-green-400" />
                Recent Activity
              </h3>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      <Image
                        src={activity.icon}
                        alt={activity.type}
                        width={40}
                        height={40}
                        className="rounded"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-medium text-sm">{activity.type}</p>
                      <p className="text-white/70 text-xs">{activity.description}</p>
                      <p className="text-white/50 text-xs">{activity.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
              <h3 className="text-white font-semibold mb-4 flex items-center">
                <Zap className="w-5 h-5 mr-2 text-yellow-400" />
                Quick Actions
              </h3>
              <div className="space-y-3">
                <button className="w-full bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 font-medium py-2 px-4 rounded-lg transition-all duration-300 flex items-center justify-center">
                  <BookOpen className="w-4 h-4 mr-2" />
                  View Documentation
                </button>
                <button className="w-full bg-white/10 hover:bg-white/20 text-white font-medium py-2 px-4 rounded-lg transition-all duration-300 flex items-center justify-center">
                  <Settings className="w-4 h-4 mr-2" />
                  SDK Settings
                </button>
                <button className="w-full bg-white/10 hover:bg-white/20 text-white font-medium py-2 px-4 rounded-lg transition-all duration-300 flex items-center justify-center">
                  <Download className="w-4 h-4 mr-2" />
                  Download SDK
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 