import { motion } from 'motion/react';
import { KidProfile } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Star, Zap, Heart } from 'lucide-react';

const IDEAL_PROFILE: KidProfile = {
  name: 'Alex Explorer',
  age: 8,
  favoriteGames: ['Hide and Seek', 'Obstacle Course', 'Scavenger Hunt'],
  bio: 'I love adventure and finding hidden treasures! Whether it\'s raining inside or sunny outside, I\'m always ready to play.',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
  energyLevel: 'high'
};

export function ProfileTab() {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="bg-white/90 backdrop-blur-md border-none shadow-xl overflow-hidden">
          <div className="h-32 bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-500" />
          <CardHeader className="relative pb-0">
            <div className="absolute -top-16 left-8">
              <Avatar className="w-32 h-32 border-4 border-white shadow-lg">
                <AvatarImage src={IDEAL_PROFILE.avatar} />
                <AvatarFallback>AE</AvatarFallback>
              </Avatar>
            </div>
            <div className="pl-44 pt-2">
              <div className="flex items-center gap-3">
                <CardTitle className="text-3xl font-bold text-gray-800">{IDEAL_PROFILE.name}</CardTitle>
                <Badge className="bg-purple-500">{IDEAL_PROFILE.age} Years Old</Badge>
              </div>
              <p className="text-gray-500 mt-1 flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                Master Explorer
              </p>
            </div>
          </CardHeader>
          <CardContent className="p-8 pt-12">
            <div className="grid md:grid-columns-2 gap-8">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <Heart className="w-5 h-5 text-pink-500" />
                    About Me
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {IDEAL_PROFILE.bio}
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-700 mb-3 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-orange-500" />
                    Energy Level
                  </h3>
                  <div className="flex gap-2">
                    {['low', 'medium', 'high'].map((level) => (
                      <Badge
                        key={level}
                        variant={IDEAL_PROFILE.energyLevel === level ? 'default' : 'outline'}
                        className={`capitalize px-4 py-1 ${
                          IDEAL_PROFILE.energyLevel === level 
                            ? 'bg-orange-500 hover:bg-orange-600' 
                            : 'text-gray-400'
                        }`}
                      >
                        {level}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-700 mb-3">Favorite Games</h3>
                <div className="grid grid-columns-1 gap-3">
                  {IDEAL_PROFILE.favoriteGames.map((game, index) => (
                    <motion.div
                      key={game}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100"
                    >
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                        {index + 1}
                      </div>
                      <span className="font-medium text-gray-700">{game}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
