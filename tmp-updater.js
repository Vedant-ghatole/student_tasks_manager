const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src/components/dashboards/TeacherView.js');
let content = fs.readFileSync(filePath, 'utf8');

// replace indigo with blue
content = content.replace(/indigo/g, 'blue');

// add lucide import
if (!content.includes('lucide-react')) {
    content = content.replace(
        `import Link from "next/link";`, 
        `import Link from "next/link";\nimport { GraduationCap, TrendingDown, ClipboardEdit, Megaphone, BarChart } from "lucide-react";`
    );
}

// replace emojis
content = content.replace(
    `<span className="text-[12px]">👨‍🏫</span>`, 
    `<GraduationCap className="w-4 h-4 text-blue-400" />`
);

content = content.replace(
    `<span className="text-[16px] leading-none mt-0.5">📉</span>`, 
    `<TrendingDown className="w-5 h-5 text-red-500" />`
);

content = content.replace(
    `{ name: "Create Assignment", href: "/dashboard/assignments/new", icon: "📝" }`,
    `{ name: "Create Assignment", href: "/dashboard/assignments/new", icon: <ClipboardEdit className="w-5 h-5" /> }`
);

content = content.replace(
    `{ name: "Post Announcement", href: "/dashboard/announcements/new", icon: "📢" }`,
    `{ name: "Post Announcement", href: "/dashboard/announcements/new", icon: <Megaphone className="w-5 h-5" /> }`
);

content = content.replace(
    `{ name: "Generate Report", href: "/dashboard/reports", icon: "📊" }`,
    `{ name: "Generate Report", href: "/dashboard/reports", icon: <BarChart className="w-5 h-5" /> }`
);

fs.writeFileSync(filePath, content, 'utf8');
console.log('TeacherView.js updated');
