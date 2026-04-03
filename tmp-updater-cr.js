const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src/components/dashboards/CRView.js');
let content = fs.readFileSync(filePath, 'utf8');

// replace indigo with teal
content = content.replace(/indigo/g, 'teal');

// add lucide import
if (!content.includes('lucide-react')) {
    content = content.replace(
        `import Link from "next/link";`, 
        `import Link from "next/link";\nimport { Megaphone, Calendar, BarChart, Users, MessageSquare } from "lucide-react";`
    );
}

// replace emojis
content = content.replace(
    `<span className="text-[12px]">📣</span>`, 
    `<Megaphone className="w-4 h-4 text-emerald-400" />`
);

content = content.replace(
    `<span className="text-[16px] leading-none mt-0.5">📅</span>`, 
    `<Calendar className="w-5 h-5 text-orange-500" />`
);

content = content.replace(
    `{ name: "Poll Students", href: "/dashboard/polls", icon: "📊" }`,
    `{ name: "Poll Students", href: "/dashboard/polls", icon: <BarChart className="w-5 h-5" /> }`
);

content = content.replace(
    `{ name: "Schedule Meet", href: "/dashboard/meetings/new", icon: "👥" }`,
    `{ name: "Schedule Meet", href: "/dashboard/meetings/new", icon: <Users className="w-5 h-5" /> }`
);

content = content.replace(
    `{ name: "Submit Feedback", href: "/dashboard/feedback", icon: "💭" }`,
    `{ name: "Submit Feedback", href: "/dashboard/feedback", icon: <MessageSquare className="w-5 h-5" /> }`
);

fs.writeFileSync(filePath, content, 'utf8');
console.log('CRView.js updated');
