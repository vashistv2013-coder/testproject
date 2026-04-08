import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GAMES } from './data/games';
import { Game } from './types';
import { GameCard } from './components/GameCard';
import { ProfileTab } from './components/ProfileTab';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Gamepad2, 
  Sun, 
  Home, 
  User, 
  ChevronRight, 
  X,
  Sparkles,
  MapPin
} from 'lucide-react';

export default function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);

  if (showLanding) {
    return (
      <div className="min-h-screen bg-[#FFFAF0] overflow-hidden relative">
        {/* Decorative background elements */}
        <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-yellow-200/50 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-blue-200/50 rounded-full blur-3xl animate-pulse delay-1000" />
        
        <main className="relative z-10 max-w-7xl mx-auto px-6 h-screen flex flex-col items-center justify-center text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-orange-100 text-orange-500 font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              <span>Adventure Awaits!</span>
            </div>
            <h1 className="text-7xl md:text-9xl font-black text-gray-900 tracking-tighter leading-none mb-6">
              PLAY<span className="text-orange-500">GROUND</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Discover the best indoor and outdoor games for kids. 
              Turn every day into an extraordinary adventure!
            </p>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button 
              size="lg" 
              className="h-16 px-8 text-lg rounded-2xl bg-orange-500 hover:bg-orange-600 shadow-lg shadow-orange-200"
              onClick={() => setShowLanding(false)}
            >
              Start Playing
              <ChevronRight className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="h-16 px-8 text-lg rounded-2xl border-2 hover:bg-white"
              onClick={() => {
                setShowLanding(false);
                // We'll set a timeout to switch to the profile tab after the landing page fades
                setTimeout(() => {
                  const profileTab = document.querySelector('[value="profile"]') as HTMLElement;
                  profileTab?.click();
                }, 100);
              }}
            >
              View Ideal Profile
            </Button>
          </motion.div>

          {/* Floating Icons */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-gray-200"
                initial={{ 
                  x: Math.random() * 100 + "%", 
                  y: Math.random() * 100 + "%",
                  rotate: 0 
                }}
                animate={{ 
                  y: [null, "-=20", "+=20"],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ 
                  duration: 5 + Math.random() * 5, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                {i % 2 === 0 ? <Gamepad2 size={48} /> : <Sun size={48} />}
              </motion.div>
            ))}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F9FA] pb-20">
      {/* Navigation Header */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-bottom border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => setShowLanding(true)}
          >
            <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-orange-100">
              <Gamepad2 className="w-6 h-6" />
            </div>
            <span className="text-2xl font-black tracking-tight">PLAYGROUND</span>
          </div>
          
          <div className="hidden md:flex items-center gap-6">
            <Button variant="ghost" className="rounded-full" onClick={() => setShowLanding(true)}>Back to Home</Button>
            <Button variant="ghost" className="rounded-full">Community</Button>
            <Button className="rounded-full bg-orange-500 hover:bg-orange-600 shadow-lg shadow-orange-100">Join Now</Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 pt-12">
        <Tabs defaultValue="all" className="w-full">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-2">Game Library</h2>
              <p className="text-gray-500">Find your next favorite activity</p>
            </div>
            <TabsList className="bg-white p-1 h-14 rounded-2xl shadow-sm border border-gray-100">
              <TabsTrigger value="all" className="rounded-xl px-6 h-full data-[state=active]:bg-orange-500 data-[state=active]:text-white">
                All Games
              </TabsTrigger>
              <TabsTrigger value="indoor" className="rounded-xl px-6 h-full data-[state=active]:bg-blue-500 data-[state=active]:text-white">
                <Home className="w-4 h-4 mr-2" />
                Indoor
              </TabsTrigger>
              <TabsTrigger value="outdoor" className="rounded-xl px-6 h-full data-[state=active]:bg-green-500 data-[state=active]:text-white">
                <Sun className="w-4 h-4 mr-2" />
                Outdoor
              </TabsTrigger>
              <TabsTrigger value="profile" className="rounded-xl px-6 h-full data-[state=active]:bg-purple-500 data-[state=active]:text-white">
                <User className="w-4 h-4 mr-2" />
                Ideal Profile
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="all" className="mt-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {GAMES.map((game) => (
                <GameCard key={game.id} game={game} onClick={(g) => setSelectedGame(g)} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="indoor" className="mt-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {GAMES.filter(g => g.category === 'indoor').map((game) => (
                <GameCard key={game.id} game={game} onClick={(g) => setSelectedGame(g)} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="outdoor" className="mt-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {GAMES.filter(g => g.category === 'outdoor').map((game) => (
                <GameCard key={game.id} game={game} onClick={(g) => setSelectedGame(g)} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="profile" className="mt-0">
            <ProfileTab />
          </TabsContent>
        </Tabs>
      </main>

      {/* Game Detail Modal */}
      <AnimatePresence>
        {selectedGame && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedGame(null)}
              className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 z-10 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white"
                onClick={() => setSelectedGame(null)}
              >
                <X className="w-5 h-5" />
              </Button>

              <ScrollArea className="flex-1">
                <div className="relative h-64 sm:h-96">
                  <img
                    src={selectedGame.image}
                    alt={selectedGame.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-8 left-8 right-8">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white ${
                        selectedGame.category === 'indoor' ? 'bg-blue-500' : 'bg-green-500'
                      }`}>
                        {selectedGame.category}
                      </span>
                      <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/20 backdrop-blur-md text-white border border-white/30">
                        {selectedGame.difficulty}
                      </span>
                    </div>
                    <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                      {selectedGame.title}
                    </h2>
                  </div>
                </div>

                <div className="p-8 sm:p-12">
                  <div className="grid md:grid-cols-3 gap-12">
                    <div className="md:col-span-2 space-y-8">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">How to Play</h3>
                        <div className="space-y-4">
                          {selectedGame.instructions.map((step, i) => (
                            <div key={i} className="flex gap-4">
                              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
                                {i + 1}
                              </div>
                              <p className="text-gray-600 leading-relaxed pt-1">{step}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-8">
                      <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100 space-y-6">
                        <h4 className="font-bold text-gray-900 uppercase tracking-wider text-sm">Quick Info</h4>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-gray-500">
                              <Home className="w-4 h-4" />
                              <span>Type</span>
                            </div>
                            <span className="font-semibold capitalize">{selectedGame.category}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-gray-500">
                              <MapPin className="w-4 h-4" />
                              <span>Difficulty</span>
                            </div>
                            <span className="font-semibold capitalize">{selectedGame.difficulty}</span>
                          </div>
                        </div>
                      </div>

                      <Button className="w-full h-14 rounded-2xl bg-orange-500 hover:bg-orange-600 text-lg font-bold shadow-lg shadow-orange-100">
                        Mark as Favorite
                      </Button>
                    </div>
                  </div>
                </div>
              </ScrollArea>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

