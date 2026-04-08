import { motion } from 'motion/react';
import { Game } from '../types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, Users, Trophy } from 'lucide-react';

interface GameCardProps {
  game: Game;
  onClick: (game: Game | null) => void;
  key?: string | number;
}

export function GameCard({ game, onClick }: GameCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.98 }}
      className="cursor-pointer"
      onClick={() => onClick(game)}
    >
      <Card className="overflow-hidden border-2 border-transparent hover:border-primary/20 transition-colors h-full bg-white/80 backdrop-blur-sm">
        <div className="aspect-video relative overflow-hidden">
          <img
            src={game.image}
            alt={game.title}
            className="object-cover w-full h-full transition-transform duration-500 hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <Badge 
            className={`absolute top-3 right-3 ${
              game.category === 'indoor' ? 'bg-blue-500 hover:bg-blue-600' : 'bg-green-500 hover:bg-green-600'
            }`}
          >
            {game.category}
          </Badge>
        </div>
        <CardHeader className="p-4">
          <div className="flex justify-between items-start gap-2">
            <CardTitle className="text-xl font-bold text-gray-800">{game.title}</CardTitle>
            <Badge variant="outline" className="capitalize">
              {game.difficulty}
            </Badge>
          </div>
          <CardDescription className="line-clamp-2 mt-1">
            {game.description}
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4 pt-0 flex gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{game.minPlayers}{game.maxPlayers ? `-${game.maxPlayers}` : '+'}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{game.duration}</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
