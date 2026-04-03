const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src/components/AIAssistantDrawer.js');
let content = fs.readFileSync(filePath, 'utf8');

// Need to safely add lucide-react imports without breaking existing imports
if (!content.includes('Bot')) {
    content = content.replace(
        `import Mermaid from '@/components/Mermaid';`, 
        `import Mermaid from '@/components/Mermaid';\nimport { Bot, Brain, Hand, BookOpen, BarChart, FileText, Target } from "lucide-react";`
    );
}

// replace emojis
content = content.replace(`<span className="text-lg">🤖</span>`, `<Bot className="w-5 h-5" />`);
content = content.replace(`<span className="text-4xl">🧠</span>`, `<Brain className="w-10 h-10" />`);
content = content.replace(`Hi {user?.name || user?.email?.split('@')[0]}! 👋`, `Hi {user?.name || user?.email?.split('@')[0]}! <Hand className="w-6 h-6 inline ml-1" />`);
content = content.replace(`<span className="text-xs">🤖</span>`, `<Bot className="w-3.5 h-3.5" />`);
content = content.replace(`<span className="text-xs">🤖</span>`, `<Bot className="w-3.5 h-3.5" />`); // Replace multiple if needed

content = content.replace(/>\s*📖 Details/g, `><BookOpen className="w-3.5 h-3.5 mr-1 inline" /> Details`);
content = content.replace(/>\s*📊 Diagram/g, `><BarChart className="w-3.5 h-3.5 mr-1 inline" /> Diagram`);
content = content.replace(/>\s*📝 Notes/g, `><FileText className="w-3.5 h-3.5 mr-1 inline" /> Notes`);
content = content.replace(/>\s*🎯 Exam/g, `><Target className="w-3.5 h-3.5 mr-1 inline" /> Exam`);

content = content.replace(`<span className="text-xl">📖</span>`, `<BookOpen className="w-5 h-5" />`);
content = content.replace(`<span className="text-xl">📊</span>`, `<BarChart className="w-5 h-5" />`);
content = content.replace(`<span className="text-xl">📝</span>`, `<FileText className="w-5 h-5" />`);
content = content.replace(`<span className="text-xl">🎯</span>`, `<Target className="w-5 h-5" />`);

// Replace emojis inside AI prompts text (replace with raw emojis to markdown but maybe just leave the raw text ones alone to avoid breaking markdown flow, or use emoji string replace to text: e.g. "I'm your **TasksPro Smart Learning Companion!** 🤖" -> "I'm your **TasksPro Smart Learning Companion!**")
content = content.replace(/🤖/, ''); // Only replaces first occurrance in generateAIResponse
content = content.replace(/🚨/, 'WARNING:');

fs.writeFileSync(filePath, content, 'utf8');
console.log('AIAssistantDrawer updated');
