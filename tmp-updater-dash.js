const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src/app/dashboard/page.js');
let content = fs.readFileSync(filePath, 'utf8');

// replace indigo with blue
content = content.replace(/indigo/g, 'blue');

// add lucide import
if (!content.includes('lucide-react')) {
    content = content.replace(
        `import AdminView from "@/components/dashboards/AdminView";`, 
        `import AdminView from "@/components/dashboards/AdminView";\nimport { GraduationCap, TrendingDown, ClipboardEdit, Sparkles, Hourglass } from "lucide-react";`
    );
}

// replace emojis
content = content.replace(
    `<span className="text-[12px]">🎓</span>`, 
    `<GraduationCap className="w-4 h-4 text-blue-400" />`
);

content = content.replace(
    `<span className="text-[16px] leading-none mt-0.5">📉</span>`, 
    `<TrendingDown className="w-5 h-5 text-red-500" />`
);

content = content.replace(
    `icon: "📝"`,
    `icon: <ClipboardEdit className="w-5 h-5" />`
);

content = content.replace(
    `icon: "✨"`,
    `icon: <Sparkles className="w-5 h-5" />`
);

content = content.replace(
    `icon: "⏳"`,
    `icon: <Hourglass className="w-5 h-5" />`
);

fs.writeFileSync(filePath, content, 'utf8');
console.log('Dashboard page.js updated');
