import type { Metadata } from 'next';
import { Inspector } from 'react-dev-inspector';
import './globals.css';
import { AppProvider } from '@/lib/app-context';
import { AppLayout } from '@/components/layout/app-layout';

export const metadata: Metadata = {
  title: {
    default: '智筛 | AI简历筛选系统',
    template: '%s | 智筛',
  },
  description: '面向企业内部的AI简历筛选Web应用，帮助HR快速评估候选人与岗位的匹配度。',
  keywords: ['AI简历筛选', '招聘管理', 'HR工具', '人才评估', '简历分析'],
  authors: [{ name: '智筛团队' }],
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isDev = process.env.COZE_PROJECT_ENV === 'DEV';

  return (
    <html lang="zh-CN">
      <body className={`antialiased`}>
        {isDev && <Inspector />}
        <AppProvider>
          <AppLayout>{children}</AppLayout>
        </AppProvider>
      </body>
    </html>
  );
}
