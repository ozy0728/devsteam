import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/router";
import { 
  Download, 
  Key, 
  BookOpen, 
  Code, 
  BarChart3, 
  Settings,
  CheckCircle,
  Star,
  Zap,
  Shield
} from "lucide-react";

// Mock data for SDK packages
const sdkPackages = [
  {
    id: 1,
    name: "DEVSTEAM SDK Free",
    version: "v1.0.0",
    description: "Basic game development tools for indie developers",
    features: ["Core API", "Basic Documentation", "Community Support"],
    price: "Free",
    downloadCount: "10K+",
    rating: 4.2,
    downloadUrl: "#",
    isPopular: false
  },
  {
    id: 2,
    name: "DEVSTEAM SDK Pro",
    version: "v1.0.0",
    description: "Advanced features for professional game studios",
    features: ["Advanced API", "Priority Support", "Analytics Dashboard", "Custom Themes"],
    price: "$99/month",
    downloadCount: "5K+",
    rating: 4.8,
    downloadUrl: "#",
    isPopular: true
  },
  {
    id: 3,
    name: "DEVSTEAM SDK Enterprise",
    version: "v1.0.0",
    description: "Enterprise-grade solution for large gaming companies",
    features: ["Enterprise API", "24/7 Support", "Custom Integration", "White-label Solution"],
    price: "Contact Sales",
    downloadCount: "1K+",
    rating: 4.9,
    downloadUrl: "#",
    isPopular: false
  }
];

// Mock data for developer tools
const developerTools = [
  {
    id: 1,
    name: "API Key Manager",
    description: "Generate and manage your API keys",
    icon: Key,
    status: "Active",
    action: "Manage"
  },
  {
    id: 2,
    name: "Documentation",
    description: "Complete API reference and examples",
    icon: BookOpen,
    status: "Available",
    action: "View"
  },
  {
    id: 3,
    name: "Code Examples",
    description: "Ready-to-use code snippets",
    icon: Code,
    status: "Available",
    action: "Browse"
  },
  {
    id: 4,
    name: "Test Environment",
    description: "Sandbox for testing your integrations",
    icon: Settings,
    status: "Active",
    action: "Access"
  }
];

// Mock data for user stats
const userStats = {
  apiCalls: "1,247",
  activeKeys: 3,
  projects: 5,
  lastLogin: "2 hours ago"
};

export default function Marketplace() {
  const router = useRouter();

  const handleTabClick = (tab: string) => {
    if (tab === "Store") {
      router.push("/");
    } else if (tab === "Marketplace") {
      router.push("/marketplace");
    } else if (tab === "Profile") {
      router.push("/profile");
    }
  };

  const handleDownload = (packageId: number) => {
    // Simple download simulation
    alert(`Downloading SDK package ${packageId}...`);
  };

  const handleToolAction = (toolId: number, action: string) => {
    // Simple tool action simulation
    alert(`${action} ${toolId}...`);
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
                    tab === "Marketplace" ? "active" : ""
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
                  placeholder="Search SDKs, tools..."
                  className="w-64 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">
            Developer SDK Marketplace
          </h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Powerful tools and SDKs to build amazing games. Choose the right package for your project.
          </p>
        </div>

        {/* SDK Packages Section */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-8 flex items-center">
            <Zap className="w-6 h-6 mr-3 text-blue-400" />
            Available SDK Packages
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sdkPackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300 ${
                  pkg.isPopular ? 'ring-2 ring-blue-500' : ''
                }`}
              >
                {pkg.isPopular && (
                  <div className="flex items-center justify-center mb-4">
                    <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{pkg.name}</h3>
                    <p className="text-sm text-white/60 mb-2">Version {pkg.version}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-blue-400">{pkg.price}</div>
                    <div className="text-sm text-white/60">{pkg.downloadCount} downloads</div>
                  </div>
                </div>
                
                <p className="text-white/80 mb-4">{pkg.description}</p>
                
                <div className="mb-4">
                  {pkg.features.map((feature, index) => (
                    <div key={index} className="flex items-center text-sm text-white/70 mb-2">
                      <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                      {feature}
                    </div>
                  ))}
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 mr-1" />
                    <span className="text-white/80">{pkg.rating}</span>
                  </div>
                </div>
                
                <button
                  onClick={() => handleDownload(pkg.id)}
                  className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 flex items-center justify-center"
                >
                  <Download className="w-4 h-4 mr-2" />
                  {pkg.price === "Free" ? "Download Now" : "Get Started"}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Developer Tools Section */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-8 flex items-center">
            <Settings className="w-6 h-6 mr-3 text-green-400" />
            Developer Tools
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {developerTools.map((tool) => (
              <div
                key={tool.id}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300"
              >
                <div className="flex items-center mb-4">
                  <tool.icon className="w-8 h-8 text-blue-400 mr-3" />
                  <div>
                    <h3 className="text-lg font-semibold text-white">{tool.name}</h3>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      tool.status === 'Active' 
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-blue-500/20 text-blue-400'
                    }`}>
                      {tool.status}
                    </span>
                  </div>
                </div>
                
                <p className="text-white/70 text-sm mb-4">{tool.description}</p>
                
                <button
                  onClick={() => handleToolAction(tool.id, tool.action)}
                  className="w-full bg-white/10 hover:bg-white/20 text-white font-medium py-2 px-4 rounded-lg transition-all duration-300"
                >
                  {tool.action}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* User Statistics Section */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-8 flex items-center">
            <BarChart3 className="w-6 h-6 mr-3 text-purple-400" />
            Your Usage Statistics
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 text-center">
              <div className="text-3xl font-bold text-blue-400 mb-2">{userStats.apiCalls}</div>
              <div className="text-white/70">API Calls Today</div>
            </div>
            
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 text-center">
              <div className="text-3xl font-bold text-green-400 mb-2">{userStats.activeKeys}</div>
              <div className="text-white/70">Active API Keys</div>
            </div>
            
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 text-center">
              <div className="text-3xl font-bold text-purple-400 mb-2">{userStats.projects}</div>
              <div className="text-white/70">Active Projects</div>
            </div>
            
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 text-center">
              <div className="text-3xl font-bold text-orange-400 mb-2">{userStats.lastLogin}</div>
              <div className="text-white/70">Last Login</div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-8">Need Help?</h2>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="bg-white/10 hover:bg-white/20 text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 flex items-center">
              <BookOpen className="w-4 h-4 mr-2" />
              View Documentation
            </button>
            <button className="bg-white/10 hover:bg-white/20 text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 flex items-center">
              <Shield className="w-4 h-4 mr-2" />
              Get Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
} 