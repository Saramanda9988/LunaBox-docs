import Image from 'next/image';
import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

export const siteUrl = 'https://box.lunarain.top';
export const siteTitle = 'LunaBox — 开源轻量 Galgame 管理器与视觉小说游玩统计工具';
export const description =
  '开源、轻量、快速的 Galgame 管理器与视觉小说游戏库工具，支持从 PotatoVN、Vnite、Playnite、Steam 导入、多维度游玩统计、插件市场、云同步与 AI/MCP 分析';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <><Image src="/icon/appicon.png" alt="" width={28} height={28} /><span className="font-semibold">LunaBox</span></>,
      url: '/',
    },
    links: [
      { text: '加入我们', url: '/contribution/' },
    ],
    githubUrl: 'https://github.com/Saramanda9988/LunaBox',
  };
}
