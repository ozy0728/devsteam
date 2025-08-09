import { useState } from "react";
import Image from "next/image";
import { Trophy, Star, Clock, Gamepad2, Crown, Medal, Target, Zap } from "lucide-react";
import { useRouter } from "next/router";

// Mock data for profile
const playerInfo = {
  username: "CyberGamer_Pro",
  avatar: "https://via.placeholder.com/120x120/66c0f4/ffffff?text=CG",
  level: 42,
  points: 15420,
  rank: "Elite",
  joinDate: "March 2023",
  totalPlaytime: "1,247 hours"
};

const ownedGames = [
  {
    id: 1,
    title: "Cyberpunk 2077",
    cover: "https://via.placeholder.com/200x280/1a2a3a/66c0f4?text=CP2077",
    playtime: "156 hours",
    lastPlayed: "2 days ago",
    status: "Recently Played"
  },
  {
    id: 2,
    title: "Elden Ring",
    cover: "https://via.placeholder.com/200x280/1a2a3a/66c0f4?text=ER",
    playtime: "89 hours",
    lastPlayed: "1 week ago",
    status: "Owned"
  },
  {
    id: 3,
    title: "Red Dead Redemption 2",
    cover: "https://via.placeholder.com/200x280/1a2a3a/66c0f4?text=RDR2",
    playtime: "234 hours",
    lastPlayed: "3 days ago",
    status: "Owned"
  },
  {
    id: 4,
    title: "The Witcher 3",
    cover: "https://via.placeholder.com/200x280/1a2a3a/66c0f4?text=TW3",
    playtime: "312 hours",
    lastPlayed: "1 month ago",
    status: "Owned"
  },
  {
    id: 5,
    title: "God of War",
    cover: "https://via.placeholder.com/200x280/1a2a3a/66c0f4?text=GOW",
    playtime: "67 hours",
    lastPlayed: "2 weeks ago",
    status: "Owned"
  },
  {
    id: 6,
    title: "Spider-Man",
    cover: "https://via.placeholder.com/200x280/1a2a3a/66c0f4?text=SM",
    playtime: "45 hours",
    lastPlayed: "1 month ago",
    status: "Owned"
  }
];

const inventoryItems = [
  {
    id: 1,
    name: "Legendary Sword",
    rarity: "Legendary",
    image: "https://via.placeholder.com/80x80/ffd700/000000?text=⚔️",
    category: "Weapon"
  },
  {
    id: 2,
    name: "Rare Helmet",
    rarity: "Rare",
    image: "https://via.placeholder.com/80x80/4169e1/ffffff?text=🪖",
    category: "Armor"
  },
  {
    id: 3,
    name: "Epic Shield",
    rarity: "Epic",
    image: "https://via.placeholder.com/80x80/9932cc/ffffff?text=🛡️",
    category: "Armor"
  },
  {
    id: 4,
    name: "Common Potion",
    rarity: "Common",
    image: "https://via.placeholder.com/80x80/808080/ffffff?text=🧪",
    category: "Consumable"
  },
  {
    id: 5,
    name: "Mythic Ring",
    rarity: "Mythic",
    image: "https://via.placeholder.com/80x80/ff4500/ffffff?text=💍",
    category: "Accessory"
  },
  {
    id: 6,
    name: "Rare Boots",
    rarity: "Rare",
    image: "https://via.placeholder.com/80x80/4169e1/ffffff?text=👢",
    category: "Armor"
  }
];

const achievements = [
  {
    id: 1,
    name: "First Blood",
    description: "Complete your first mission",
    icon: "https://via.placeholder.com/60x60/ffd700/000000?text=🏆",
    progress: 100,
    rarity: "Common",
    unlocked: true
  },
  {
    id: 2,
    name: "Veteran Player",
    description: "Play for 1000 hours",
    icon: "https://via.placeholder.com/60x60/4169e1/ffffff?text=⭐",
    progress: 85,
    rarity: "Rare",
    unlocked: false
  },
  {
    id: 3,
    name: "Legendary Hero",
    description: "Complete all main storylines",
    icon: "https://via.placeholder.com/60x60/9932cc/ffffff?text=👑",
    progress: 60,
    rarity: "Epic",
    unlocked: false
  },
  {
    id: 4,
    name: "Speed Runner",
    description: "Complete a game in under 2 hours",
    icon: "https://via.placeholder.com/60x60/ff4500/ffffff?text=⚡",
    progress: 0,
    rarity: "Legendary",
    unlocked: false
  }
];

const recentGameplay = [
  {
    id: 1,
    game: "Cyberpunk 2077",
    activity: "Completed Main Mission",
    duration: "2 hours",
    timestamp: "2 hours ago",
    icon: "https://via.placeholder.com/40x40/66c0f4/ffffff?text=🎮"
  },
  {
    id: 2,
    game: "Elden Ring",
    activity: "Defeated Boss",
    duration: "45 minutes",
    timestamp: "1 day ago",
    icon: "https://via.placeholder.com/40x40/66c0f4/ffffff?text=⚔️"
  },
  {
    id: 3,
    game: "Red Dead Redemption 2",
    activity: "Explored New Area",
    duration: "1.5 hours",
    timestamp: "3 days ago",
    icon: "https://via.placeholder.com/40x40/66c0f4/ffffff?text=🗺️"
  },
  {
    id: 4,
    game: "The Witcher 3",
    activity: "Completed Side Quest",
    duration: "30 minutes",
    timestamp: "1 week ago",
    icon: "https://via.placeholder.com/40x40/66c0f4/ffffff?text=📜"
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
      case "Common": return "text-gray-400";
      case "Rare": return "text-blue-400";
      case "Epic": return "text-purple-400";
      case "Legendary": return "text-yellow-400";
      case "Mythic": return "text-orange-500";
      default: return "text-gray-400";
    }
  };

  const getRarityBg = (rarity: string) => {
    switch (rarity) {
      case "Common": return "bg-gray-600";
      case "Rare": return "bg-blue-600";
      case "Epic": return "bg-purple-600";
      case "Legendary": return "bg-yellow-600";
      case "Mythic": return "bg-orange-600";
      default: return "bg-gray-600";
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
                    tab === "Profile" ? "active" : ""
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
                  placeholder="Search profile..."
                  className="bg-transparent text-white placeholder-white/60 pl-4 pr-4 py-2 rounded-lg w-64 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Player Info Card */}
        <div className="steam-card rounded-xl p-6 mb-8">
          <div className="flex items-center space-x-6">
            <div className="relative">
              <Image
                src={playerInfo.avatar}
                alt="Avatar"
                width={120}
                height={120}
                className="rounded-full border-4 border-primary"
              />
              <div className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                {playerInfo.level}
              </div>
            </div>
            
            <div className="flex-1">
              <div className="flex items-center space-x-4 mb-2">
                <h1 className="text-3xl font-bold text-white">{playerInfo.username}</h1>
                <div className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm font-medium">
                  {playerInfo.rank}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-gray-300">
                <div className="flex items-center space-x-2">
                  <Trophy className="w-5 h-5 text-yellow-400" />
                  <span>{playerInfo.points.toLocaleString()} Points</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-blue-400" />
                  <span>{playerInfo.totalPlaytime}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star className="w-5 h-5 text-green-400" />
                  <span>Member since {playerInfo.joinDate}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Owned Games */}
          <div className="lg:col-span-2">
            <div className="steam-card rounded-xl p-6 mb-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white flex items-center">
                  <Gamepad2 className="w-6 h-6 mr-2 text-primary" />
                  Owned Games ({ownedGames.length})
                </h2>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {ownedGames.map((game) => (
                  <div key={game.id} className="game-thumbnail group">
                    <div className="relative overflow-hidden rounded-lg">
                      <Image
                        src={game.cover}
                        alt={game.title}
                        width={200}
                        height={280}
                        className="w-full h-auto transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute top-2 right-2">
                        <span className="bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-medium">
                          {game.status}
                        </span>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                        <h3 className="text-white font-semibold text-sm">{game.title}</h3>
                        <div className="flex items-center justify-between text-xs text-gray-300 mt-1">
                          <span>{game.playtime}</span>
                          <span>{game.lastPlayed}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements Section */}
            <div className="steam-card rounded-xl p-6">
              <h2 className="text-2xl font-bold text-white flex items-center mb-6">
                <Trophy className="w-6 h-6 mr-2 text-primary" />
                Achievements
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {achievements.map((achievement) => (
                  <div key={achievement.id} className="flex items-center space-x-4 p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                    <Image
                      src={achievement.icon}
                      alt={achievement.name}
                      width={60}
                      height={60}
                      className="rounded-lg"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-white font-semibold">{achievement.name}</h3>
                        <span className={`text-xs px-2 py-1 rounded ${getRarityBg(achievement.rarity)} text-white`}>
                          {achievement.rarity}
                        </span>
                      </div>
                      <p className="text-gray-400 text-sm mb-2">{achievement.description}</p>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-500 ${
                            achievement.unlocked ? 'bg-green-500' : 'bg-primary'
                          }`}
                          style={{ width: `${achievement.progress}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-400 mt-1 block">
                        {achievement.progress}% Complete
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Inventory & Recent Activity */}
          <div className="space-y-8">
            {/* Inventory Section */}
            <div className="steam-card rounded-xl p-6">
              <h2 className="text-xl font-bold text-white flex items-center mb-4">
                <Crown className="w-5 h-5 mr-2 text-primary" />
                Inventory
              </h2>
              
              <div className="grid grid-cols-2 gap-3">
                {inventoryItems.map((item) => (
                  <div key={item.id} className="group cursor-pointer">
                    <div className="relative p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={80}
                        height={80}
                        className="w-full h-auto mx-auto mb-2"
                      />
                      <h4 className="text-white text-sm font-medium text-center mb-1">{item.name}</h4>
                      <div className="flex items-center justify-between text-xs">
                        <span className={`${getRarityColor(item.rarity)} font-medium`}>
                          {item.rarity}
                        </span>
                        <span className="text-gray-400">{item.category}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Gameplay History */}
            <div className="steam-card rounded-xl p-6">
              <h2 className="text-xl font-bold text-white flex items-center mb-4">
                <Clock className="w-5 h-5 mr-2 text-primary" />
                Recent Activity
              </h2>
              
              <div className="space-y-3">
                {recentGameplay.map((activity) => (
                  <div key={activity.id} className="flex items-center space-x-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                    <Image
                      src={activity.icon}
                      alt="Activity"
                      width={40}
                      height={40}
                      className="rounded-lg"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-white text-sm font-medium truncate">{activity.game}</h4>
                      <p className="text-gray-400 text-xs truncate">{activity.activity}</p>
                      <div className="flex items-center justify-between text-xs text-gray-500 mt-1">
                        <span>{activity.duration}</span>
                        <span>{activity.timestamp}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 