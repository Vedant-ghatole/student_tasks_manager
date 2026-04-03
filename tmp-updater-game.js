const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src/components/GamificationProvider.js');
let content = fs.readFileSync(filePath, 'utf8');

// replace purple with teal
content = content.replace(/purple/g, 'teal');

// add lucide import
if (!content.includes('lucide-react')) {
    content = content.replace(
        `import { useAuth } from "@/components/AuthProvider";`, 
        `import { useAuth } from "@/components/AuthProvider";\nimport { Leaf, Book, Star, GraduationCap, Trophy, Crown, Rocket, FileText, Medal, Flame, Zap, Gem, Brain, Target, BookOpen, ClipboardCheck, Award } from "lucide-react";`
    );
}

// replace emojis in LEVELS
content = content.replace(`emoji: "🌱"`, `icon: <Leaf className="w-5 h-5" />`);
content = content.replace(`emoji: "📘"`, `icon: <Book className="w-5 h-5" />`);
content = content.replace(`emoji: "⭐"`, `icon: <Star className="w-5 h-5" />`);
content = content.replace(`emoji: "🎓"`, `icon: <GraduationCap className="w-5 h-5" />`);
content = content.replace(`emoji: "🏆"`, `icon: <Trophy className="w-5 h-5" />`);
content = content.replace(`emoji: "👑"`, `icon: <Crown className="w-5 h-5" />`);

// replace emojis in BADGE_DEFS
content = content.replace(`icon: "🚀"`, `icon: <Rocket className="w-5 h-5" />`);
content = content.replace(`icon: "📝"`, `icon: <FileText className="w-5 h-5" />`);
content = content.replace(`icon: "💯"`, `icon: <Medal className="w-5 h-5" />`);
content = content.replace(`icon: "🔥"`, `icon: <Flame className="w-5 h-5" />`);
content = content.replace(`icon: "⚡"`, `icon: <Zap className="w-5 h-5" />`);
content = content.replace(`icon: "💎"`, `icon: <Gem className="w-5 h-5" />`);
content = content.replace(`icon: "🧠"`, `icon: <Brain className="w-5 h-5" />`);
content = content.replace(`icon: "🎯"`, `icon: <Target className="w-5 h-5" />`);
content = content.replace(`icon: "📒"`, `icon: <BookOpen className="w-5 h-5" />`);
content = content.replace(`icon: "📋"`, `icon: <ClipboardCheck className="w-5 h-5" />`);
content = content.replace(`icon: "🏅"`, `icon: <Award className="w-5 h-5" />`);

fs.writeFileSync(filePath, content, 'utf8');
console.log('GamificationProvider.js updated');
