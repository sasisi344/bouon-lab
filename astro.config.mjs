// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

// サイトマップのlastmod用: 記事ごとのfrontmatter `lastmod`（なければ`date`）を /ja/{category}/{slug}/ をキーに集める。
// 記事以外のページ（トップ・一覧）は更新日が確定しないため、lastmodを付けない。
// frontmatter `noindex: true` の記事はサイトマップから外す（ページ側は [...slug].astro が noindex,follow を出す）
const noindexPaths = new Set();
function collectArticleLastmods() {
  const map = new Map();
  const root = 'src/content/ja';
  if (!existsSync(root)) return map;
  const pick = (fm, key) => fm.match(new RegExp(`^${key}:\\s*["']?(\\d{4}-\\d{2}-\\d{2})`, 'm'))?.[1];
  for (const category of readdirSync(root, { withFileTypes: true })) {
    if (!category.isDirectory()) continue;
    for (const post of readdirSync(join(root, category.name), { withFileTypes: true })) {
      const file = join(root, category.name, post.name, 'index.mdx');
      if (!post.isDirectory() || !existsSync(file)) continue;
      const fm = readFileSync(file, 'utf-8').split('---')[1] ?? '';
      const slug = fm.match(/^slug:\s*["']?([^"'\s]+)/m)?.[1] ?? post.name;
      if (/^noindex:\s*true\b/m.test(fm)) noindexPaths.add(`/ja/${category.name}/${slug}/`);
      const lastmod = pick(fm, 'lastmod') ?? pick(fm, 'date');
      if (!lastmod) continue;
      map.set(`/ja/${category.name}/${slug}/`, lastmod);
    }
  }
  return map;
}
const articleLastmods = collectArticleLastmods();

// https://astro.build/config
export default defineConfig({
  site: 'https://bouon-lab.com',
  integrations: [
    starlight({
      title: '防音Lab',
      description: '住まい・予算・用途に合わせた防音の解決策をまとめたガイド',
      defaultLocale: 'root',
      locales: {
        root: { label: '日本語', lang: 'ja' },
      },
      sidebar: [
        { label: '防音室',           link: '/ja/soundproof-room/' },
        { label: '防音賃貸',         link: '/ja/soundproof-rental/' },
        { label: 'DIY防音',          link: '/ja/diy/' },
        { label: 'お金・補助金',      link: '/ja/money/' },
        { label: '配信・クリエイター', link: '/ja/creator/' },
        { label: '基礎知識',          link: '/ja/knowledge/' },
        { label: '地域ガイド',         link: '/ja/local/' },
        { label: '企業・法人向け',    link: '/ja/business/' },
      ],
      customCss: ['./src/styles/bouon-custom.css'],
      favicon: '/favicon.svg',
      components: {
        Head:          './src/components/starlight/Head.astro',
        PageTitle:     './src/components/starlight/PageTitle.astro',
        Footer:        './src/components/starlight/Footer.astro',
        Header:        './src/components/starlight/Header.astro',
        ThemeProvider: './src/components/starlight/ThemeProvider.astro',
        ThemeSelect:   './src/components/starlight/ThemeSelect.astro',
      },
      head: [
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          content: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: '防音Lab',
            url: 'https://bouon-lab.com',
            logo: 'https://bouon-lab.com/favicon.svg',
          }),
        },
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          content: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: '防音Lab',
            url: 'https://bouon-lab.com',
          }),
        },
      ],
    }),
    mdx(),
    sitemap({
      filter(page) {
        // /ja/ または /en/ 以外のページはすべて除外（Starlight docs ルートなど）
        if (!page.includes('/ja/') && !page.includes('/en/')) return false;
        // about / privacy はサイトマップから除外（noindex ページ）
        if (/\/(about|privacy)\/$/.test(page)) return false;
        if (noindexPaths.has(new URL(page).pathname)) return false;
        return true;
      },
      serialize(item) {
        const url = item.url;
        const lastmod = articleLastmods.get(new URL(url).pathname);
        if (lastmod) item.lastmod = lastmod;
        // トップページ: /ja/ または /en/
        if (/\/(ja|en)\/$/.test(url)) {
          item.priority = 1.0;
          item.changefreq = 'weekly';
        // カテゴリ index: /ja/soundproof-room/ など（1セグメント）
        } else if (/\/(ja|en)\/[^/]+\/$/.test(url)) {
          item.priority = 0.8;
          item.changefreq = 'weekly';
        // 記事ページ: /{lang}/{category}/{slug}/（2セグメント）
        } else if (/\/(ja|en)\/[^/]+\/[^/]+\/$/.test(url)) {
          item.priority = 0.7;
          item.changefreq = 'monthly';
        } else {
          item.priority = 0.5;
          item.changefreq = 'monthly';
        }
        return item;
      },
    }),
  ],
  redirects: {
    '/': { destination: '/ja/', status: 308 },

    // ── Phase 1 カテゴリ移行リダイレクト（2026-06-01）───────────────────────
    // 1-A: soundproof-room/others → soundproof-room
    '/ja/soundproof-room/others/bouon-osusume-hikaku/':                '/ja/soundproof-room/bouon-osusume-hikaku/',
    '/ja/soundproof-room/others/bouon-setti-checkpoint/':              '/ja/soundproof-rental/apartment-weight-limit-500kg/',
    '/ja/soundproof-room/others/kawai-nasal-soundproof-room-guide/':   '/ja/soundproof-room/kawai-nasal-soundproof-room-guide/',
    '/ja/soundproof-room/others/shimamura-music-soundproof-room-guide/': '/ja/soundproof-room/bouon-osusume-hikaku/',
    '/ja/soundproof-room/shimamura-music-soundproof-room-guide/': '/ja/soundproof-room/bouon-osusume-hikaku/',
    '/ja/soundproof-room/others/soundproof-room-size/':                '/ja/soundproof-room/soundproof-room-size/',
    // 1-A: soundproof-room/others → money
    '/ja/soundproof-room/others/rental-vs-purchase-soundproof-room/':              '/ja/money/soundproof-room-rental-cost/',
    '/ja/soundproof-room/others/report-japan-soundproof-unit-resale-value-simulation/': '/ja/money/soundproof-room-buyback-guide/',
    '/ja/soundproof-room/others/soundproof-room-buyback-guide/':                   '/ja/money/soundproof-room-buyback-guide/',
    '/ja/soundproof-room/others/soundproof-room-loan-guide/':                      '/ja/money/soundproof-room-loan-guide/',
    '/ja/soundproof-room/others/soundproof-room-price-market/':                    '/ja/money/soundproof-room-price-market/',
    '/ja/soundproof-room/others/soundproof-room-rental-cost/':                     '/ja/money/soundproof-room-rental-cost/',
    // 1-A: soundproof-room/others → knowledge
    '/ja/soundproof-room/others/noise-regulation-update-2025/':       '/ja/knowledge/noise-regulation-update-2025/',
    '/ja/soundproof-room/others/why-your-80-percent-rug-rule-fails/': '/ja/knowledge/vibration-reduction-science/',
    // 1-B: soundproof-rental/others → local
    '/ja/soundproof-rental/others/chiba-soundproof-rental-guide/':     '/ja/local/chiba-soundproof-rental-guide/',
    '/ja/soundproof-rental/others/hiroshima-soundproof-rental-guide/': '/ja/local/regional-city-soundproof-rental-guide/',
    '/ja/soundproof-rental/others/kanagawa-soundproof-rental-guide/':  '/ja/local/kanagawa-soundproof-rental-guide/',
    '/ja/soundproof-rental/others/kobe-soundproof-rental-guide/':      '/ja/local/regional-city-soundproof-rental-guide/',
    '/ja/soundproof-rental/others/kyoto-soundproof-rental-guide/':     '/ja/local/kyoto-soundproof-rental-guide/',
    '/ja/soundproof-rental/others/osaka-soundproof-rental-guide/':     '/ja/local/osaka-soundproof-rental-guide/',
    '/ja/soundproof-rental/others/saitama-soundproof-rental-guide/':   '/ja/local/saitama-soundproof-rental-guide/',
    '/ja/soundproof-rental/others/sapporo-soundproof-rental-guide/':   '/ja/local/regional-city-soundproof-rental-guide/',
    '/ja/soundproof-rental/others/sendai-soundproof-rental-guide/':    '/ja/soundproof-rental/music-student-property-search-guide/',
    '/ja/soundproof-rental/others/tokyo-soundproof-rental-summary/':   '/ja/local/tokyo-soundproof-rental-summary/',
    // 1-B: soundproof-rental/others → money / soundproof-rental
    '/ja/money/owner-renovation-roi-simulation-tool/': '/ja/soundproof-room/construction-types-cost-comparison/',
    '/ja/soundproof-rental/others/owner-renovation-roi-simulation-tool/':               '/ja/soundproof-room/construction-types-cost-comparison/',
    '/ja/soundproof-rental/owner-renovation-shibuya-shinjuku-vtuber-strategy/': '/ja/soundproof-rental/',
    '/ja/soundproof-rental/others/owner-renovation-shibuya-shinjuku-vtuber-strategy/':  '/ja/soundproof-rental/',
    // 1-C: column/company → business
    '/ja/column/company/bouonrental-areasec-newbusiness/':                      '/ja/soundproof-rental/bouon-rental-market-guide/',
    '/ja/column/company/datacenter-soundproof-technology-facts/':               '/ja/business/datacenter-soundproof-technology-facts/',
    '/ja/column/company/japan-bouonproof-marketnextasia/':                      '/ja/business/japan-bouonproof-marketnextasia/',
    '/ja/column/company/report-japan-asmr-vtuber-streaming-studio-standard/':   '/ja/knowledge/report-japan-asmr-vtuber-streaming-studio-standard/',
    '/ja/column/company/soundproof-market-esg-trend/':                          '/ja/business/soundproof-market-esg-trend/',
    '/ja/column/company/soundproof-renovation-cost-outlook-2026/':              '/ja/soundproof-room/construction-types-cost-comparison/',
    // 1-D: column/news → business / knowledge / soundproof-room
    '/ja/column/news/global-soundproof-market-trends/':                    '/ja/business/global-soundproof-market-trends/',
    '/ja/column/news/shared-streaming-studio-growth-pricing-utilization/': '/ja/business/shared-streaming-studio-growth-pricing-utilization/',
    '/ja/column/news/future-ssi-silent-speech-interface-revolution/':      '/ja/knowledge/future-ssi-silent-speech-interface-revolution/',
    '/ja/column/news/proofroom-maker-2025productcheck/':                   '/ja/soundproof-room/bouon-osusume-hikaku/',
    '/ja/column/news/yamaha-tabisuru-bouon-room/':                         '/ja/soundproof-room/yamaha-tabisuru-bouon-room/',
    // 1-E: column/others → creator / knowledge / business / money
    '/ja/column/others/asmr-vtuber-booth-guide/':                '/ja/creator/asmr-external-noise-elimination/',
    '/ja/column/others/kominka-renovation-streaming-room/':      '/ja/creator/farmland-prefab-streaming-room-legal/',
    '/ja/column/others/streaming-room-layout-guide/':            '/ja/creator/streamer-soundproof-room-comprehensive-guide/',
    '/ja/column/others/soundproof-culture-japan-vs-america/':    '/ja/knowledge/soundproof-culture-japan-vs-america/',
    '/ja/column/others/vibration-isolation-technology-trend/':   '/ja/knowledge/vibration-isolation-technology-trend/',
    '/ja/column/others/web-meeting-voice-soundleak-prevention/': '/ja/soundproof-rental/remote-work-family-harmony-soundproof/',
    '/ja/column/others/streamer-tax-strategy/':                  '/ja/money/streamer-tax-strategy/',
    '/ja/use-case/vtuber-family-privacy-rules/':                 '/ja/creator/female-streamer-privacy-soundproof/',

    // ── Phase 3 Tier1 フラット化リダイレクト（2026-06-01）───────────────────
    // soundproof-room/knowledge → soundproof-room
    '/ja/soundproof-room/knowledge/bouon-dchiseinou-meyasu/':                '/ja/soundproof-room/bouon-dchiseinou-meyasu/',
    '/ja/soundproof-room/knowledge/bouon-size-choice/':                       '/ja/soundproof-room/soundproof-room-size/',
    '/ja/soundproof-room/knowledge/daiwa-house-jiyuku-soundproof-review/':    '/ja/soundproof-room/daiwa-house-jiyuku-soundproof-review/',
    '/ja/soundproof-room/knowledge/hsp-soundproof-curtain-guide/':            '/ja/soundproof-room/hsp-soundproof-room-guide/',
    '/ja/soundproof-room/knowledge/million-yen-soundproof-room-professional/': '/ja/soundproof-room/million-yen-soundproof-room-professional/',
    '/ja/soundproof-room/knowledge/nitori-soundproof-acoustic-guide/':        '/ja/soundproof-room/nitori-soundproof-acoustic-guide/',
    '/ja/soundproof-room/knowledge/otodasu-voice-chat-test/':                 '/ja/soundproof-room/otodasu-voice-chat-test/',
    '/ja/soundproof-room/knowledge/soundproof-room-budget-selection-guide/':  '/ja/soundproof-room/soundproof-room-budget-selection-guide/',
    // soundproof-room/solution → soundproof-room
    '/ja/soundproof-room/solution/bouon-humidifier-comparison/':       '/ja/soundproof-room/bouon-humidifier-comparison/',
    '/ja/soundproof-room/solution/budget-soundproof-booth-comparison/': '/ja/soundproof-room/budget-soundproof-booth-comparison/',
    '/ja/soundproof-room/solution/night-practice-soundproof-guide/':   '/ja/soundproof-room/night-practice-soundproof-guide/',
    '/ja/soundproof-room/solution/proofroom-humidity-airconditionlist/': '/ja/soundproof-room/proofroom-humidity-airconditionlist/',
    '/ja/soundproof-room/solution/proofroom-soudmore-manual/':         '/ja/soundproof-room/proofroom-soudmore-manual/',
    '/ja/soundproof-room/solution/sleep-quality-soundproof-room/':     '/ja/soundproof-room/sleep-quality-soundproof-room/',
    '/ja/soundproof-room/solution/sound-reduction-simulation/':        '/ja/soundproof-room/sound-reduction-simulation/',
    '/ja/soundproof-room/solution/soundproof-performance-drum/':       '/ja/soundproof-room/soundproof-performance-drum/',
    '/ja/soundproof-room/solution/soundproof-room-demolition-guide/':  '/ja/soundproof-room/soundproof-room-demolition-guide/',
    '/ja/soundproof-room/solution/soundproof-room-large-size/':        '/ja/soundproof-room/yamaha-vs-kawai-soundproof-room/',
    '/ja/soundproof-room/solution/soundproof-room-pollen-protection/': '/ja/soundproof-room/soundproof-room-pollen-protection/',
    // soundproof-rental/knowledge → soundproof-rental
    '/ja/soundproof-rental/knowledge/bouon-rental-market-guide/':                  '/ja/soundproof-rental/bouon-rental-market-guide/',
    '/ja/soundproof-rental/knowledge/bouonrental-market-research2025/':            '/ja/soundproof-rental/bouonrental-market-research2025/',
    '/ja/soundproof-rental/knowledge/bourental-syaouseid-choiceindi/':             '/ja/soundproof-room/bouon-dchiseinou-meyasu/',
    '/ja/soundproof-rental/knowledge/housing-builder-soundproof-comparison/':      '/ja/soundproof-room/custom-home-soundproof-builder-selection/',
    '/ja/soundproof-rental/knowledge/musision-comprehensive-guide/':               '/ja/soundproof-rental/musision-comprehensive-guide/',
    '/ja/soundproof-rental/owner-renovation-musician-24h-practice-strategy/': '/ja/soundproof-rental/',
    '/ja/soundproof-rental/knowledge/owner-renovation-musician-24h-practice-strategy/': '/ja/soundproof-rental/',
    '/ja/soundproof-rental/knowledge/pet-noise-soundproof-measures/':              '/ja/soundproof-rental/pet-noise-soundproof-measures/',
    '/ja/soundproof-rental/knowledge/rental-caution-cello/':                       '/ja/soundproof-rental/rental-caution-cello/',
    '/ja/soundproof-rental/knowledge/rental-price-index-13cities-soundproof/':     '/ja/soundproof-rental/rental-price-index-13cities-soundproof/',
    // soundproof-rental/solution → soundproof-rental
    '/ja/soundproof-rental/solution/apartment-weight-limit-500kg/':            '/ja/soundproof-rental/apartment-weight-limit-500kg/',
    '/ja/soundproof-rental/solution/child-rearing-soundproof-pillar/':         '/ja/soundproof-rental/child-rearing-soundproof-pillar/',
    '/ja/soundproof-rental/solution/home-theater-karaoke-soundproof-design/':  '/ja/money/soundproof-room-price-market/',
    '/ja/soundproof-rental/solution/noise-canceling-headphones-sleep/':        '/ja/soundproof-rental/earplugs-for-sleep/',
    '/ja/soundproof-rental/solution/noise-complaint-landlord-negotiation-guide/': '/ja/soundproof-rental/noise-complaint-landlord-negotiation-guide/',
    '/ja/soundproof-rental/solution/remote-work-family-harmony-soundproof/':   '/ja/soundproof-rental/remote-work-family-harmony-soundproof/',
    '/ja/soundproof-rental/solution/rental-permission-proposal-template/':     '/ja/soundproof-rental/rental-unit-soundproof-room/',
    '/ja/soundproof-rental/solution/rental-proofroom-contractcheck/':          '/ja/soundproof-rental/rental-proofroom-contractcheck/',
    '/ja/soundproof-rental/solution/rental-unit-soundproof-room/':             '/ja/soundproof-rental/rental-unit-soundproof-room/',
    '/ja/soundproof-rental/solution/report-japan-soundproof-rental-market-needs/': '/ja/soundproof-rental/report-japan-soundproof-rental-market-needs/',
    '/ja/soundproof-rental/solution/soundproof-room-installation-conditions/': '/ja/soundproof-rental/rental-unit-soundproof-room/',

    // ── Phase 2 カテゴリ移行リダイレクト（2026-06-01）───────────────────────
    // soundproof-room/diy → diy
    '/ja/soundproof-room/diy/bass-trap-installation-guide/':              '/ja/diy/bass-trap-installation-guide/',
    '/ja/soundproof-room/diy/bedroom-telework-layout-soundproof/':        '/ja/soundproof-rental/remote-work-family-harmony-soundproof/',
    '/ja/soundproof-room/diy/closet-diy-soundproof-room/':                '/ja/diy/closet-diy-soundproof-room/',
    '/ja/soundproof-room/diy/danbotchi-diy-blueprints/':                  '/ja/diy/closet-diy-soundproof-room/',
    '/ja/soundproof-room/diy/diy-led-acoustic-panels/':                   '/ja/diy/gamer-acoustic-placement/',
    '/ja/soundproof-room/diy/diy-soundproof-room-cost-breakdown/':        '/ja/diy/soundproof-room-diy-cost/',
    '/ja/soundproof-room/diy/diy-soundproof-room-failures-solutions/':    '/ja/diy/diy-soundproofing-tips/',
    '/ja/diy/diy-soundproof-room-failures-solutions/': '/ja/diy/diy-soundproofing-tips/',
    '/ja/soundproof-room/diy/diy-soundproofing-tips/':                    '/ja/diy/diy-soundproofing-tips/',
    '/ja/soundproof-room/diy/free-cardboard-soundproof-tech/':            '/ja/diy/free-cardboard-soundproof-tech/',
    '/ja/soundproof-room/diy/futon-cardboard-karaoke-booth/':             '/ja/diy/diy-substitute-materials-daiso-plastic-board/',
    '/ja/soundproof-room/diy/gamer-acoustic-placement/':                  '/ja/diy/gamer-acoustic-placement/',
    '/ja/soundproof-room/diy/outdoor-soundproof-curtain-market-guide/':   '/ja/diy/outdoor-soundproof-curtain-market-guide/',
    '/ja/soundproof-room/diy/soundproof-room-diy-cost/':                  '/ja/diy/soundproof-room-diy-cost/',
    '/ja/soundproof-room/diy/soundproof-sheet-heavy-diy-tips/':           '/ja/diy/soundproof-sheet-heavy-diy-tips/',
    // soundproof-room/diy → soundproof-room（製品選択系）
    '/ja/soundproof-room/diy/proofroom-aircondition-select/': '/ja/soundproof-room/proofroom-aircondition-select/',
    '/ja/soundproof-room/diy/shanon-vs-bouon-window/':        '/ja/soundproof-room/shanon-vs-bouon-window/',
    // soundproof-rental/diy → diy / creator
    '/ja/soundproof-rental/diy/renter-parent-house-soundproofing/': '/ja/diy/renter-parent-house-soundproofing/',
    '/ja/soundproof-rental/diy/soundproof-window-merit-demerit/':   '/ja/diy/diy-internal-window-road-noise-reduction/',
    '/ja/soundproof-rental/diy/wooden-apartment-soundproof-guide/': '/ja/diy/wooden-apartment-soundproof-guide/',
    '/ja/soundproof-rental/diy/one-room-streaming-soundproof/':     '/ja/creator/streamer-soundproof-room-comprehensive-guide/',
    // soundproof-room/knowledge → money
    '/ja/soundproof-room/knowledge/bouon-asset-value-analysis/':           '/ja/money/soundproof-room-buyback-guide/',
    '/ja/soundproof-room/knowledge/small-business-soundproof-subsidy-guide/': '/ja/money/soundproof-subsidy-check-guide/',
    '/ja/soundproof-room/knowledge/soundproof-room-moving/':               '/ja/money/soundproof-room-moving/',
    '/ja/soundproof-room/knowledge/soundproof-room-rental-lease/':         '/ja/money/soundproof-room-rental-lease/',
    '/ja/soundproof-room/knowledge/soundproof-subsidy-check-guide/':       '/ja/money/soundproof-subsidy-check-guide/',
    '/ja/soundproof-room/knowledge/soundproof-subsidy-news-2025/':         '/ja/money/soundproof-subsidy-check-guide/',
    '/ja/soundproof-room/knowledge/soundproof-subsidy-tokyo-osaka/':       '/ja/money/soundproof-subsidy-check-guide/',
    '/ja/soundproof-room/knowledge/soundproof-window-subsidy-2025-guide/': '/ja/money/soundproof-subsidy-check-guide/',
    // soundproof-room/knowledge → creator / business / diy / knowledge
    '/ja/soundproof-room/knowledge/vtuber-soundproof-environment-complete-guide/': '/ja/creator/streamer-soundproof-room-comprehensive-guide/',
    '/ja/soundproof-room/knowledge/privacy-pod-market-growth/':            '/ja/business/privacy-pod-market-growth/',
    '/ja/soundproof-room/knowledge/danbocchi-floor-protection/':           '/ja/soundproof-rental/apartment-weight-limit-500kg/',
    '/ja/soundproof-room/knowledge/diy-wall-soundproofing-room-guide/':    '/ja/diy/diy-wall-soundproofing-room-guide/',
    '/ja/soundproof-room/knowledge/biophilic-acoustics/':                           '/ja/knowledge/biophilic-acoustics/',
    '/ja/soundproof-room/knowledge/d-value-truth-and-myths/':                       '/ja/soundproof-room/bouon-dchiseinou-meyasu/',
    '/ja/soundproof-room/knowledge/diy-soundproof-truth/':                          '/ja/diy/diy-soundproofing-tips/',
    '/ja/soundproof-room/knowledge/neighborhood-noise-seasonal-pattern-statistics/': '/ja/knowledge/neighborhood-noise-seasonal-pattern-statistics/',
    '/ja/soundproof-room/knowledge/noise-complaint-legal-precedent-manual/':        '/ja/knowledge/noise-complaint-legal-precedent-manual/',
    // soundproof-room/solution → diy / knowledge / money / business
    '/ja/soundproof-room/solution/diy-internal-window-road-noise-reduction/': '/ja/diy/diy-internal-window-road-noise-reduction/',
    '/ja/soundproof-room/solution/diy-refrigeration-noise-reduction/':        '/ja/diy/diy-refrigeration-noise-reduction/',
    '/ja/soundproof-room/solution/diy-soundproof-ventilation-heat-exhaust/':  '/ja/soundproof-room/proofroom-aircondition-select/',
    '/ja/soundproof-room/solution/absorption-vs-soundproofing-materials/':    '/ja/knowledge/absorption-vs-soundproofing-materials/',
    '/ja/soundproof-room/solution/mental-health-benefits-of-silence/':        '/ja/knowledge/mental-health-benefits-of-silence/',
    '/ja/soundproof-room/solution/musician-soundproof-loan-strategy/':        '/ja/money/soundproof-room-loan-guide/',
    '/ja/soundproof-room/solution/telework-soundproof-loan-strategy/':        '/ja/soundproof-rental/remote-work-family-harmony-soundproof/',
    '/ja/soundproof-room/solution/workbooth-office-soundproof-trend/':        '/ja/soundproof-rental/remote-work-family-harmony-soundproof/',
    // soundproof-rental/knowledge → creator
    '/ja/soundproof-rental/knowledge/bourentakl-streamer-settingsetubi/': '/ja/creator/streamer-rental-selection-guide/',
    '/ja/soundproof-rental/knowledge/streamer-rental-selection-guide/':   '/ja/creator/streamer-rental-selection-guide/',
    // soundproof-rental/solution → knowledge / creator / diy / business
    '/ja/soundproof-rental/solution/vibration-reduction-science/':                    '/ja/knowledge/vibration-reduction-science/',
    '/ja/soundproof-rental/solution/soundproof-rental-life-streamer/':               '/ja/creator/streamer-rental-selection-guide/',
    '/ja/soundproof-rental/solution/streamer-soundproof-room-comprehensive-guide/':   '/ja/creator/streamer-soundproof-room-comprehensive-guide/',
    '/ja/soundproof-rental/solution/treadmill-apartment-soundproofing-layering/':     '/ja/diy/treadmill-apartment-soundproofing-layering/',
    '/ja/soundproof-rental/solution/owner-soundproof-renovation-investment-strategy-2026/': '/ja/soundproof-room/construction-types-cost-comparison/',

    // ── 統合済み記事のリダイレクト（2026-06-01）────────────────────────────
    // ビジネス活用3本 → soundproof-space-business-guide
    '/ja/soundproof-room/others/soundproof-asset-sharing/': '/ja/business/japan-soundproof-market-size/',
    '/ja/column/others/empty-tenant-soundproof-renovation-possibility/': '/ja/business/japan-soundproof-market-size/',
    '/ja/column/others/soundproof-booth-rental-business-feasibility/': '/ja/business/japan-soundproof-market-size/',
    // オーナーリノベ2本 → owner-soundproof-renovation-strategy
    '/ja/soundproof-rental/others/owner-soundproof-renovation-strategy/': '/ja/soundproof-room/construction-types-cost-comparison/',
    '/ja/column/company/renovation-roi-strategy/': '/ja/soundproof-room/construction-types-cost-comparison/',
    // 自作防音室の費用内訳が同テーマで重複 → soundproof-room-diy-cost に統合（2026-06-24）
    '/ja/diy/diy-soundproof-room-cost-breakdown/': '/ja/diy/soundproof-room-diy-cost/',
    // 防音室の換気・熱対策が同テーマで重複 → proofroom-aircondition-select に統合（2026-09-06）
    '/ja/creator/soundproof-room-fatigue-ventilation/': '/ja/soundproof-room/proofroom-aircondition-select/',
    // 極小ブースの排熱DIYが同テーマで重複・文字数最少 → proofroom-aircondition-select に統合（2026-09-06）
    '/ja/diy/diy-soundproof-ventilation-heat-exhaust/': '/ja/soundproof-room/proofroom-aircondition-select/',
    // GSC表示0が継続・需要なしのため削除（Tier B統合検討, 2026-09-06）
    '/ja/creator/streamer-soundproof-evolution-story/': '/ja/creator/streamer-soundproof-room-comprehensive-guide/',
    '/ja/creator/streamer-budget-temp-soundproof/': '/ja/creator/streamer-noise-quick-fix/',
    '/ja/creator/streamer-discord-noise-cancel-vs-physical/': '/ja/creator/streamer-soundproof-room-comprehensive-guide/',
    // 内窓DIY記事へ内容統合（賃貸原状回復・断熱の観点を移植） → diy-internal-window-road-noise-reduction（2026-09-06）
    '/ja/diy/soundproof-window-merit-demerit/': '/ja/diy/diy-internal-window-road-noise-reduction/',
    // 資産価値分析記事へ統合（スタジオ代比較シミュレーションを移植） → bouon-asset-value-analysis（2026-09-06）
    '/ja/money/report-japan-soundproof-unit-resale-value-simulation/': '/ja/money/soundproof-room-buyback-guide/',
    // 吸音パネル記事へ統合（素材種類・厚み別周波数表を移植） → gamer-acoustic-placement（2026-09-06）
    '/ja/creator/streaming-room-reverb-absorption/': '/ja/diy/gamer-acoustic-placement/',

    // ── 旧Hugo /posts/ → 現カテゴリ構造へ転送（存在しない記事は最近接カテゴリへ）
    // soundproof-room カテゴリ（記事が存在するもの）
    '/posts/soundproof-room-humidifier-guide/': '/ja/soundproof-room/bouon-humidifier-comparison/',
    '/posts/rental-proofroom-contractcheck/':   '/ja/soundproof-rental/rental-proofroom-contractcheck/',
    '/posts/bass-trap-installation-guide/':     '/ja/diy/bass-trap-installation-guide/',
    '/posts/closet-diy-soundproof-room/':       '/ja/diy/closet-diy-soundproof-room/',
    '/posts/diy-vocal-soundproof-mask/':        '/ja/diy/diy-vocal-soundproof-mask/',
    '/posts/bouon-osusume-hikaku/':             '/ja/soundproof-room/bouon-osusume-hikaku/',
    '/posts/sendai-soundproof-rental-guide/':   '/ja/soundproof-rental/music-student-property-search-guide/',
    '/posts/rental-unit-soundproof-room/':      '/ja/soundproof-rental/rental-unit-soundproof-room/',
    '/posts/musision-soundproof-rental-review/':'/ja/soundproof-rental/musision-comprehensive-guide/',
    '/posts/soundproof-room-rental-cost/':      '/ja/money/soundproof-room-rental-cost/',
    '/posts/soundproof-room-loan/':             '/ja/money/soundproof-room-loan-guide/',
    '/posts/osaka-soundproof-rental-guide/':    '/ja/local/osaka-soundproof-rental-guide/',
    '/posts/nitori-soundproof-acoustic-guide/': '/ja/soundproof-room/nitori-soundproof-acoustic-guide/',
    '/posts/soundproof-room-price-market/':     '/ja/money/soundproof-room-price-market/',
    '/posts/diy-soundproofing-tips/':           '/ja/diy/diy-soundproofing-tips/',
    '/posts/soundproof-subsidy-news-2025/':     '/ja/money/soundproof-subsidy-check-guide/',
    '/posts/rental-vs-purchase-soundproof-room/':'/ja/money/soundproof-room-rental-cost/',
    '/posts/gamer-acoustic-placement/':         '/ja/diy/gamer-acoustic-placement/',
    '/posts/cello-vibration-proof/':            '/ja/soundproof-rental/rental-caution-cello/',
    '/posts/drum-soundproof-room/':             '/ja/soundproof-room/soundproof-performance-drum/',
    '/posts/streaming-room-layout-examples/':   '/ja/creator/streamer-soundproof-room-comprehensive-guide/',
    '/posts/noise-regulation-update-2025/':     '/ja/knowledge/noise-regulation-update-2025/',
    '/posts/soundproof-culture-japan-vs-america/':'/ja/knowledge/soundproof-culture-japan-vs-america/',
    '/posts/workbooth-office-soundproof-trend/':'/ja/soundproof-rental/remote-work-family-harmony-soundproof/',
    '/posts/hsp-soundproof-room-guide/':        '/ja/soundproof-room/hsp-soundproof-room-guide/',
    '/posts/bourental-syaouseid-choiceindi/':    '/ja/soundproof-room/bouon-dchiseinou-meyasu/',
    '/posts/vtuber-family-privacy-rules/':       '/ja/creator/female-streamer-privacy-soundproof/',
    '/posts/streaming-asmr-vtuber-soundproof-boom/': '/ja/knowledge/report-japan-asmr-vtuber-streaming-studio-standard/',
    '/posts/soundproof-app-review-2026/':        '/ja/knowledge/soundproof-app-review-2026/',
    '/posts/soundproof-wall-construction-guide/': '/ja/soundproof-room/construction-types-cost-comparison/',
    // 記事が存在しない → 最近接カテゴリへ転送
    '/posts/soundproof-room-wifi-guide/':               '/ja/soundproof-room/wifi-connection-guide/',
    '/posts/rt60-reverberation-measurement-guide/':     '/ja/soundproof-room/bouon-dchiseinou-meyasu/',
    '/posts/soundproof-room-internet-lan-guide/':       '/ja/soundproof-room/wifi-connection-guide/',
    '/posts/soundproof-room-cheapest/':                 '/ja/soundproof-room/budget-soundproof-booth-comparison/',
    '/posts/soundproof-room-gap-caulking/':             '/ja/soundproof-room/proofroom-soudmore-manual/',
    '/posts/soundproof-performance-dr-standard/':       '/ja/soundproof-room/bouon-dchiseinou-meyasu/',
    '/posts/acoustic-panel-placement/':                 '/ja/diy/bass-trap-installation-guide/',
    '/posts/soundproof-room-tax-guide/':                '/ja/money/streamer-tax-strategy/',
    '/posts/soundproof-room-standard-size/':            '/ja/soundproof-room/soundproof-room-size/',
    '/posts/bourental-music-ensoutaime/':               '/ja/soundproof-rental/',
    '/posts/soundproof-room-effectiveness/':            '/ja/knowledge/db-reduction-familiar-sound-scale/',
    '/posts/airport-soundproof-subsidy/':               '/ja/money/soundproof-subsidy-check-guide/',
    '/posts/soundproof-room-diy-complete-manual/':      '/ja/diy/closet-diy-soundproof-room/',
    '/posts/bouon-rental-yatinsouba/':                  '/ja/soundproof-rental/soundproof-rental-cost-performance-guide/',
    '/posts/building-code-reform-2025-soundproof/':     '/ja/knowledge/',
    '/posts/soundproof-room-types/':                    '/ja/soundproof-room/bouon-osusume-hikaku/',
    '/posts/yamaha-avitecs-cefine-ns-guide/':           '/ja/soundproof-room/kawai-nasal-soundproof-room-guide/',
    '/posts/asmr-proofroom-guide/':                     '/ja/creator/asmr-external-noise-elimination/',
    '/posts/keyboard-sound-streaming-soundproof-guide/':'/ja/diy/keyboard-typing-noise-vibration/',
    '/posts/streamer-proofroom-choicetech/':            '/ja/creator/streamer-soundproof-room-comprehensive-guide/',
    '/posts/streamer-trouble-rule/':                    '/ja/creator/streamer-noise-complaint-response/',
    '/posts/rental-game-soundproof-booth-3man/':        '/ja/diy/closet-diy-soundproof-room/',
    '/posts/cable-noise-ground-loop-prevention/':       '/ja/knowledge/ground-loop-noise-basics/',
    '/posts/gamer-bouon-room-select/':                  '/ja/creator/streamer-soundproof-room-comprehensive-guide/',
    '/posts/gaming-streaming-floor-noise-control/':     '/ja/creator/gaming-floor-impact-noise-fix/',
    '/posts/thunder-bouon-stopnoise-knowlkefge/':       '/ja/knowledge/noise-regulation-update-2025/',
    '/posts/vtuber-heat-noise-management/':             '/ja/soundproof-room/proofroom-aircondition-select/',
    '/posts/bouon-kujyou-taisaku/':                     '/ja/knowledge/noise-complaint-legal-precedent-manual/',
    '/posts/soundproof-room-price-complete-guide-2025/':'/ja/money/soundproof-room-price-market/',
    '/posts/bouoproof-maintnace/':                      '/ja/soundproof-room/soundproof-room-maintenance/',
    '/posts/piano-proofroom-select-guide/':             '/ja/soundproof-room/piano-room-guide/',

    // ── 旧Hugo /en/posts/ → /ja/ へ転送（英語ページ一時停止中） ──────────
    '/en/posts/budget-soundproof-booth-comparison/': '/ja/',
    '/en/posts/vtuber-soundproof-environment-complete-guide/': '/ja/',
    '/en/posts/soundproof-room-price-complete-guide-2025/': '/ja/',
    '/en/posts/yamaha-avitecs-cefine-ns-guide/': '/ja/',
    '/en/posts/soundproof-performance-dr-standard/': '/ja/',
    '/en/posts/bouon-osusume-hikaku/': '/ja/',
    '/en/posts/noise-regulation-update-2025/': '/ja/',
    '/en/posts/soundproof-room-cheapest/': '/ja/',
    '/en/posts/diy-vocal-soundproof-mask/': '/ja/',
    '/en/posts/hsp-soundproof-room-guide/': '/ja/',
    '/en/posts/nitori-soundproof-acoustic-guide/': '/ja/',
    '/en/posts/soundproof-room-rental-cost/': '/ja/',
    '/en/posts/bouon-kujyou-taisaku/': '/ja/',
    '/en/posts/soundproof-room-humidifier-guide/': '/ja/',
    '/en/posts/musision-soundproof-rental-review/': '/ja/',
    '/en/posts/sendai-soundproof-rental-guide/': '/ja/',

    // ── 旧Astro パス変更（slug frontmatter追加によるURL変更） ─────────────
    '/ja/knowledge/diy-vocal-soundproof-mask/': '/ja/diy/diy-vocal-soundproof-mask/',
    '/ja/solutions/unit-rooms/bouon-osusume-hikaku/': '/ja/soundproof-room/bouon-osusume-hikaku/',
    '/en/knowledge/soundproof-room-rental-cost/': '/ja/',
    '/en/knowledge/acoustic-panel-placement/': '/ja/',
    '/ja/knowledge/soundproof-subsidy-zero-cost/': '/ja/money/soundproof-subsidy-check-guide/',
    '/en/knowledge/soundproof-subsidy-zero-cost/': '/ja/',

    // ── 旧URL回収監査で検出（2026-07-15 G1: W26-28 GSC出現・未設定分） ──────
    '/ja/solutions/bass-trap-installation-guide/': '/ja/diy/bass-trap-installation-guide/',
    '/ja/solutions/musision-soundproof-rental-review/': '/ja/soundproof-rental/musision-comprehensive-guide/',
    '/ja/solutions/sound-reduction-simulation/': '/ja/soundproof-room/sound-reduction-simulation/',
    '/ja/solutions/soundproof-room-resale-strategy/': '/ja/money/soundproof-room-buyback-guide/',
    '/ja/knowledge/bouontech-trendnews2025/': '/ja/soundproof-rental/bouon-rental-market-guide/',
    '/en/knowledge/bouontech-trendnews2025/': '/en/japan-noise-and-society/building-code-reform-2025-noise-insulation/',
    '/en/knowledge/soundproof-room-price-market/': '/en/japan-quiet-spaces/cost-to-soundproof-a-room-in-japan/',
    '/en/knowledge/soundproof-subsidy-system-list/': '/en/japan-quiet-spaces/cost-to-soundproof-a-room-in-japan/',

    // ── /en/solutions/ 未設定分（2026-07-21 W30 GSC出現・G1監査漏れ） ─────
    '/en/solutions/musision-soundproof-rental-review/': '/ja/',
    '/en/solutions/budget-soundproof-booth-comparison/': '/ja/',
    '/en/solutions/soundproof-room-types/': '/ja/',

    // ── 旧Hugo /posts/ 未登録分（2026-07-02 GSCクエリ分析、AUTO_MATCH） ─────
    '/posts/bouon-dchiseinou-meyasu/':                       '/ja/soundproof-room/bouon-dchiseinou-meyasu/',
    '/posts/proofroom-humidity-airconditionlist/':           '/ja/soundproof-room/proofroom-humidity-airconditionlist/',
    '/posts/million-yen-soundproof-room-professional/':      '/ja/soundproof-room/million-yen-soundproof-room-professional/',
    '/posts/bouon-size-choice/':                             '/ja/soundproof-room/soundproof-room-size/',
    '/posts/bouon-setti-checkpoint/':                        '/ja/soundproof-rental/apartment-weight-limit-500kg/',
    '/posts/one-room-streaming-soundproof/':                 '/ja/creator/streamer-soundproof-room-comprehensive-guide/',
    '/posts/bouonrental-market-research2025/':               '/ja/soundproof-rental/bouonrental-market-research2025/',
    '/posts/proofroom-aircondition-select/':                 '/ja/soundproof-room/proofroom-aircondition-select/',
    '/posts/bourentakl-streamer-settingsetubi/':             '/ja/creator/streamer-rental-selection-guide/',
    '/posts/proofroom-soudmore-manual/':                     '/ja/soundproof-room/proofroom-soudmore-manual/',
    '/posts/shared-streaming-studio-growth-pricing-utilization/': '/ja/business/shared-streaming-studio-growth-pricing-utilization/',
    '/posts/budget-soundproof-booth-comparison/':            '/ja/soundproof-room/budget-soundproof-booth-comparison/',
    '/posts/treadmill-apartment-soundproofing-layering/':    '/ja/diy/treadmill-apartment-soundproofing-layering/',
    '/posts/kawai-nasal-soundproof-room-guide/':             '/ja/soundproof-room/kawai-nasal-soundproof-room-guide/',
    '/posts/soundproof-performance-drum/':                   '/ja/soundproof-room/soundproof-performance-drum/',

    // ── 旧Hugo /posts/ 未登録分・第2弾（2026-07-02 全zenkiページ精査、slug完全一致44件）───
    '/posts/absorption-vs-soundproofing-materials/':        '/ja/knowledge/absorption-vs-soundproofing-materials/',
    '/posts/bouonrental-areasec-newbusiness/':               '/ja/soundproof-rental/bouon-rental-market-guide/',
    '/posts/chiba-soundproof-rental-guide/':                 '/ja/local/chiba-soundproof-rental-guide/',
    '/posts/diy-soundproof-room-failures-solutions/':        '/ja/diy/diy-soundproofing-tips/',
    '/posts/diy-soundproof-ventilation-heat-exhaust/':       '/ja/soundproof-room/proofroom-aircondition-select/',
    '/posts/diy-wall-soundproofing-room-guide/':             '/ja/diy/diy-wall-soundproofing-room-guide/',
    '/posts/d-value-truth-and-myths/':                       '/ja/soundproof-room/bouon-dchiseinou-meyasu/',
    '/posts/fukuoka-soundproof-rental-guide/':                '/ja/local/fukuoka-soundproof-rental-guide/',
    '/posts/hiroshima-soundproof-rental-guide/':             '/ja/local/regional-city-soundproof-rental-guide/',
    '/posts/japan-bouonproof-marketnextasia/':               '/ja/business/japan-bouonproof-marketnextasia/',
    '/posts/kanagawa-soundproof-rental-guide/':              '/ja/local/kanagawa-soundproof-rental-guide/',
    '/posts/kobe-soundproof-rental-guide/':                  '/ja/local/regional-city-soundproof-rental-guide/',
    '/posts/kyoto-soundproof-rental-guide/':                 '/ja/local/kyoto-soundproof-rental-guide/',
    '/posts/musision-comprehensive-guide/':                  '/ja/soundproof-rental/musision-comprehensive-guide/',
    '/posts/nagoya-soundproof-rental-guide/':                '/ja/local/nagoya-soundproof-rental-guide/',
    '/posts/neighborhood-noise-seasonal-pattern-statistics/':'/ja/knowledge/neighborhood-noise-seasonal-pattern-statistics/',
    '/posts/noise-canceling-headphones-sleep/':              '/ja/soundproof-rental/earplugs-for-sleep/',
    '/posts/proofroom-maker-2025productcheck/':              '/ja/soundproof-room/bouon-osusume-hikaku/',
    '/posts/remote-work-family-harmony-soundproof/':         '/ja/soundproof-rental/remote-work-family-harmony-soundproof/',
    '/posts/rental-caution-cello/':                          '/ja/soundproof-rental/rental-caution-cello/',
    '/posts/saitama-soundproof-rental-guide/':               '/ja/local/saitama-soundproof-rental-guide/',
    '/posts/sapporo-soundproof-rental-guide/':               '/ja/local/regional-city-soundproof-rental-guide/',
    '/posts/shimamura-music-soundproof-room-guide/':         '/ja/soundproof-room/bouon-osusume-hikaku/',
    '/posts/soundproof-market-esg-trend/':                   '/ja/business/soundproof-market-esg-trend/',
    '/posts/soundproof-rental-life-streamer/':               '/ja/creator/streamer-rental-selection-guide/',
    '/posts/soundproof-room-budget-selection-guide/':        '/ja/soundproof-room/soundproof-room-budget-selection-guide/',
    '/posts/soundproof-room-buyback-guide/':                 '/ja/money/soundproof-room-buyback-guide/',
    '/posts/soundproof-room-demolition-guide/':              '/ja/soundproof-room/soundproof-room-demolition-guide/',
    '/posts/soundproof-room-diy-cost/':                      '/ja/diy/soundproof-room-diy-cost/',
    '/ja/soundproof-room/soundproof-room-large-size/': '/ja/soundproof-room/yamaha-vs-kawai-soundproof-room/',
    '/posts/soundproof-room-large-size/':                    '/ja/soundproof-room/yamaha-vs-kawai-soundproof-room/',
    '/posts/soundproof-room-moving/':                        '/ja/money/soundproof-room-moving/',
    '/posts/soundproof-room-pollen-protection/':             '/ja/soundproof-room/soundproof-room-pollen-protection/',
    '/posts/soundproof-room-rental-lease/':                  '/ja/money/soundproof-room-rental-lease/',
    '/posts/soundproof-subsidy-check-guide/':                '/ja/money/soundproof-subsidy-check-guide/',
    '/posts/soundproof-subsidy-tokyo-osaka/':                '/ja/money/soundproof-subsidy-check-guide/',
    '/posts/soundproof-window-merit-demerit/':               '/ja/diy/diy-internal-window-road-noise-reduction/',
    '/posts/soundproof-window-subsidy-2025-guide/':          '/ja/money/soundproof-subsidy-check-guide/',
    '/posts/streamer-rental-selection-guide/':               '/ja/creator/streamer-rental-selection-guide/',
    '/posts/streaming-room-layout-guide/':                   '/ja/creator/streamer-soundproof-room-comprehensive-guide/',
    '/posts/tokyo-soundproof-rental-summary/':               '/ja/local/tokyo-soundproof-rental-summary/',
    '/posts/vibration-isolation-technology-trend/':          '/ja/knowledge/vibration-isolation-technology-trend/',
    '/posts/vtuber-soundproof-environment-complete-guide/':  '/ja/creator/streamer-soundproof-room-comprehensive-guide/',
    '/posts/web-meeting-voice-soundleak-prevention/':        '/ja/soundproof-rental/remote-work-family-harmony-soundproof/',
    '/posts/wooden-apartment-soundproof-guide/':             '/ja/diy/wooden-apartment-soundproof-guide/',

    // ── 旧Hugo /posts/ 未登録分・第3弾（2026-07-02 全zenkiページ精査、内容類似の個別マッチング27件）───
    '/posts/bouon-price-souba/':                              '/ja/money/soundproof-room-price-market/',
    '/posts/streamer-proofroom-setting/':                     '/ja/creator/streamer-soundproof-room-comprehensive-guide/',
    '/posts/vtuber-proofroom-knowledge/':                     '/ja/creator/streamer-soundproof-room-comprehensive-guide/',
    '/posts/gamesteram-proofroom-soudflash/':                 '/ja/creator/streamer-soundproof-room-comprehensive-guide/',
    '/posts/bouon-kanki-taisaku/':                            '/ja/soundproof-room/proofroom-aircondition-select/',
    '/posts/bouonroom-tettei-kaisetsu/':                      '/ja/soundproof-room/bouon-osusume-hikaku/',
    '/posts/grobal-soundproof-marketcheck/':                  '/ja/business/global-soundproof-market-trends/',
    '/posts/proofroom-lowsound-windsoundnone/':               '/ja/soundproof-room/proofroom-aircondition-select/',
    '/posts/steram-soudncondition-check/':                    '/ja/creator/streamer-soundproof-room-comprehensive-guide/',
    '/posts/apartment-soundproof-room-floor-weight/':         '/ja/soundproof-rental/apartment-weight-limit-500kg/',
    '/posts/bourental-ippanrantal/':                          '/ja/soundproof-rental/bouon-rental-market-guide/',
    '/posts/bourenatal-naikencheck/':                         '/ja/creator/streamer-rental-selection-guide/',
    '/posts/bourenatal-sinsa-imagipoint/':                    '/ja/soundproof-rental/rental-unit-soundproof-room/',
    '/posts/proof-doorchoice-setting/':                       '/ja/soundproof-rental/apartment-weight-limit-500kg/',
    '/posts/streaming-noise-appliance-soundproof-guide/':     '/ja/diy/diy-refrigeration-noise-reduction/',
    '/posts/bouontech-trendnews2025/':                        '/ja/soundproof-rental/bouon-rental-market-guide/',
    '/posts/streamer-lowbudget-simula/':                      '/ja/creator/streamer-soundproof-room-comprehensive-guide/',
    '/posts/footstep-vibration-soundproof-mat-guide/':        '/ja/soundproof-rental/apartment-weight-limit-500kg/',
    '/posts/podcast-casterproof-micsetting/':                 '/ja/creator/collab-streaming-soundproof-space/',
    '/posts/soundproof-subsidy-system-list/':                 '/ja/money/soundproof-subsidy-check-guide/',
    '/posts/acoustic-material-new-trend-2025/':               '/ja/business/global-soundproof-market-trends/',
    '/posts/music-school-area-soundproof-rental-competition/':'/ja/soundproof-rental/bouon-rental-market-guide/',
    '/posts/lossnay-ventilation-soundproof-room/':            '/ja/soundproof-room/proofroom-aircondition-select/',
    '/posts/bourental-musicacespt-choice/':                   '/ja/creator/streamer-rental-selection-guide/',
    '/posts/soundproof-room-complete-guide-2025/':            '/ja/soundproof-room/bouon-osusume-hikaku/',
    '/posts/utau-te-mita-vocal-booth-design/':                '/ja/creator/asmr-external-noise-elimination/',
    '/posts/soundproof-room-mechanism/':                      '/ja/soundproof-room/bouon-dchiseinou-meyasu/',
    '/posts/vtuber-rental-apartment-guide/':                  '/ja/creator/streamer-rental-selection-guide/',
    '/posts/oshiire-diy-soundproof-room-guide/':              '/ja/diy/closet-diy-soundproof-room/',

    // ── 旧Hugo /posts/ 未登録分・第4弾（2026-07-02、個別記事の統廃合で受け皿記事が特定できない67件。
    //     カテゴリキーワードからの安全側フォールバック＝カテゴリindexへ誘導。表示回数はいずれも45未満の
    //     ロングテール。記事単位での正確な統合先特定は今後の課題として保留）─────────────────────
    '/posts/apartment-vibration-trouble-prevention/':  '/ja/creator/gaming-floor-impact-noise-fix/',
    '/posts/asmr-silence-ventilation/':                '/ja/creator/aircon-noise-mic/',
    '/posts/asmr-soundproof-environment-guide/':       '/ja/creator/asmr-external-noise-elimination/',
    '/posts/bourental-merit-demerit/':                 '/ja/soundproof-rental/bouon-rental-market-guide/',
    '/posts/co2-concentration-lossnay-productivity/':  '/ja/soundproof-room/soundproof-room-oxygen-co2/',
    '/posts/danbotchi-vs-diy-soundproof-room/':        '/ja/diy/',
    '/posts/diy-soundproof-room-limit/':               '/ja/diy/',
    '/posts/floor-soundproofing-kids-exercise-layering/': '/ja/knowledge/vibration-reduction-science/',
    '/posts/floor-soundproofing-who-needs-it/':        '/ja/diy/floor-soundproof-mat/',
    '/posts/flute-practice-room/':                     '/ja/soundproof-room/flute-soundproof-room-width/',
    '/posts/guitar-soundproof-room-selection-guide/':  '/ja/soundproof-room/acoustic-guitar-soundproof-room-size/',
    '/posts/inner-window-double-window-market-news/':  '/ja/business/',
    '/posts/instrument-allowed-rental-complaint-trap/':'/ja/soundproof-rental/',
    '/posts/kids-practice-soundproof-room-guide/':     '/ja/soundproof-room/piano-room-guide/',
    '/posts/music-school-soundproof-rental-boom/':     '/ja/soundproof-rental/music-student-property-search-guide/',
    '/posts/news-ryutubaibai-cyuko/':                  '/ja/money/used-soundproof-room-buying-guide/',
    '/posts/noise-complaint-solution/':                '/ja/knowledge/',
    '/posts/office-sound-masking-security/':           '/ja/business/meeting-room-sound-leakage/',
    '/posts/ontouch-soundproof-panel-effective/':      '/ja/soundproof-room/onetouch-soundproof-wall-review/',
    '/posts/otodasu-reviews-2026/':                    '/ja/soundproof-room/otodasu-voice-chat-test/',
    '/posts/podcast-bouonproof-bestpracti/':           '/ja/creator/collab-streaming-soundproof-space/',
    '/posts/proofrental-marketprice-trend/':           '/ja/soundproof-rental/bouonrental-market-research2025/',
    '/posts/remote-work-noisy-solution-soundproof/':   '/ja/soundproof-rental/remote-work-family-harmony-soundproof/',
    '/posts/rental-soundproofing-wall-diy-guide/':     '/ja/diy/renter-parent-house-soundproofing/',
    '/posts/rental-telework-soundproof-floor/':        '/ja/diy/floor-soundproof-mat/',
    '/posts/road-soundproof-subsidy-guide/':           '/ja/money/soundproof-subsidy-check-guide/',
    '/posts/saxophone-practice-apartment/':            '/ja/soundproof-rental/saxophone-apartment-practice-guide/',
    '/posts/small-soundproof-room-streaming-guide/':   '/ja/soundproof-room/streaming-gaming-booth-size/',
    '/posts/sound-insulation-vs-absorption/':          '/ja/knowledge/absorption-vs-soundproofing-materials/',
    '/posts/soundproof-material-selection-purchase-guide/': '/ja/diy/soundproof-room-diy-cost/',
    '/posts/soundproof-materials-selection-guide/':    '/ja/knowledge/absorption-vs-soundproofing-materials/',
    '/posts/soundproof-performance-measurement/':      '/ja/knowledge/',
    '/posts/soundproof-performance-piano/':            '/ja/soundproof-room/piano-room-guide/',
    '/posts/soundproof-rental-market-october-2025/':   '/ja/soundproof-rental/bouonrental-market-research2025/',
    '/posts/soundproof-rental-restoration-trouble-management/': '/ja/soundproof-rental/',
    '/posts/soundproof-room-daily-maintenance/':       '/ja/soundproof-room/soundproof-room-maintenance/',
    '/posts/soundproof-room-lighting-led-guide/':      '/ja/soundproof-room/',
    '/posts/soundproof-room-maintenance-cost-tools/':  '/ja/soundproof-room/soundproof-room-maintenance/',
    '/posts/soundproof-room-merit-demerit/':           '/ja/soundproof-room/bouon-osusume-hikaku/',
    '/posts/soundproof-room-relocation-cost/':         '/ja/money/soundproof-room-moving/',
    '/posts/soundproof-room-seasonal-maintenance/':    '/ja/soundproof-room/proofroom-humidity-airconditionlist/',
    '/posts/soundproof-room-sell-personal/':           '/ja/money/soundproof-room-buyback-guide/',
    '/posts/soundproof-room-small-size/':              '/ja/soundproof-room/compact-booth-under-1-5-tatami/',
    '/posts/soundproof-room-ventilation-aircondition/':'/ja/soundproof-room/soundproof-room-ventilation-fan/',
    '/posts/soundproof-school-news/':                  '/ja/soundproof-rental/music-student-property-search-guide/',
    '/posts/soundproof-subsidy-three-cases/':          '/ja/money/soundproof-subsidy-check-guide/',
    '/posts/soundproof-subsidy-zero-cost/':            '/ja/money/soundproof-subsidy-check-guide/',
    '/posts/sound-sensitivity-misophonia-coping-guide/': '/ja/knowledge/sound-sensitivity-misophonia-environment-guide/',
    '/posts/spot-cooler-gaming-streamer/':             '/ja/soundproof-room/proofroom-aircondition-select/',
    '/posts/telework-ambulance-siren-noisy/':          '/ja/diy/diy-internal-window-road-noise-reduction/',
    '/posts/telework-child-voice-noisy/':              '/ja/soundproof-rental/remote-work-family-voice-web-meeting/',
    '/posts/telework-concentration-noise-soundproof/': '/ja/soundproof-rental/remote-work-family-harmony-soundproof/',
    '/posts/telework-family-stress-soundproof-solution/': '/ja/soundproof-rental/remote-work-family-harmony-soundproof/',
    '/posts/telework-privacy-anxiety-soundproof-room/':'/ja/soundproof-rental/remote-work-family-harmony-soundproof/',
    '/posts/thunder-noise-reflect/':                   '/ja/knowledge/',
    '/posts/treadmill-soundproofing-vibration-control/': '/ja/diy/treadmill-apartment-soundproofing-layering/',
    '/posts/trumpet-soundproof-room/':                 '/ja/soundproof-room/wind-string-instrument-booth-selection/',
    '/posts/violin-soundproof-room-guide/':            '/ja/soundproof-room/wind-string-instrument-booth-selection/',
    '/posts/voice-only-streaming-optimization/':       '/ja/creator/streaming-audio-first-low-budget/',
    '/posts/vtuber-low-budget-soundproof/':            '/ja/creator/streamer-soundproof-room-comprehensive-guide/',
    '/posts/vtuber-mic-acoustic-setup/':               '/ja/creator/microphone-echo-background-noise/',
    '/posts/vtuber-proofroom-heat-control/':           '/ja/soundproof-room/proofroom-aircondition-select/',
    '/posts/weekly-soundproof-news-20251202/':         '/ja/business/',
    '/posts/wind-instrument-soundproof-room-guide/':   '/ja/soundproof-room/wind-string-instrument-booth-selection/',
    '/posts/yamaha-avitex-showroom-alternative/':      '/ja/soundproof-room/yamaha-kawai-showroom/',

    // ── 旧トップレベルカテゴリ（knowledge/use-case/solutions単体）未登録分（2026-09-05 GSC 404再監査）
    //     Phase 1〜3のリダイレクトは「カテゴリ/旧サブカテゴリ」形式の旧URLしか吸収できておらず、
    //     「knowledge」「use-case」「solutions」がトップレベルだった、さらに古い世代の旧URLが漏れていた ─
    '/ja/knowledge/shanon-vs-bouon-window/':          '/ja/soundproof-room/shanon-vs-bouon-window/',
    '/ja/use-case/child-rearing-soundproof-pillar/':  '/ja/soundproof-rental/child-rearing-soundproof-pillar/',
    // soundproof-sheet-size-used-market-guideは記事自体を削除済み（コミット96e6446、代替記事なし）。
    // 統合先が特定できないため、テーマの近いmoneyカテゴリindexへ安全側フォールバック。
    '/ja/solutions/soundproof-sheet-size-used-market-guide/': '/ja/diy/outdoor-soundproof-curtain-market-guide/',

    // ── /en/ 全面廃止（2026-09-05、ja単独構成へ方針転換）────────────────────
    //     src/content/en/ を削除・robots.txtでも/en/を全UAでDisallow済み。
    //     Astroのredirectsはワイルドカード([...slug])から静的パスへは転送できない仕様のため、
    //     削除時点で実在していた4記事のみ個別に/ja/へ301。それ以外の/en/配下（旧タクソノミ等）は
    //     元々ページ実体がなく意図的な廃止のため404のままでよい。
    '/en/':                                                     '/ja/',
    '/en/japan-noise-and-society/building-code-reform-2025-noise-insulation/': '/ja/',
    '/en/japan-noise-and-society/why-noise-complaints-in-japan/':              '/ja/',
    '/en/japan-quiet-spaces/cost-to-soundproof-a-room-in-japan/':              '/ja/',
    '/en/japan-quiet-spaces/how-japanese-streamers-soundproof/':               '/ja/',

    // ── GSC 404一覧1000件の全件監査で検出（2026-09-05）───────────────────────
    //     Phase 1〜3・7/2監査でも拾いきれなかった「knowledge/use-case/solutions/company/column」が
    //     トップレベルカテゴリだった世代の旧URL55件＋/posts/未登録12件。
    //     既存記事と完全一致するslugはそのまま転送、統合先が明確な場合は最類似記事へ、
    //     不明な場合は7/2監査と同じ方式でカテゴリindexへ安全側フォールバック
    '/posts/soundproof-room-loan-guide/':                                    '/ja/money/soundproof-room-loan-guide/',
    '/posts/free-cardboard-soundproof-tech/':                                '/ja/diy/free-cardboard-soundproof-tech/',
    '/posts/danbotchi-diy-blueprints/':                                      '/ja/diy/closet-diy-soundproof-room/',
    '/posts/diy-led-acoustic-panels/':                                       '/ja/diy/gamer-acoustic-placement/',
    '/posts/renter-parent-house-soundproofing/':                             '/ja/diy/renter-parent-house-soundproofing/',
    '/posts/japanese-instrument-soundproof/':                                '/ja/soundproof-room/',
    '/posts/diy-limitation-low-frequency-noise/':                            '/ja/diy/sound-insulation-sheet-effect/',
    '/posts/electronic-drum-vibration/':                                     '/ja/diy/electronic-drum-vibration-fuwafuwa-system/',
    '/posts/electronic-piano-vibration-solution/':                           '/ja/diy/electronic-piano-key-noise-vibration/',
    '/posts/soundproof-room-price-complete-guide/':                          '/ja/money/soundproof-room-price-market/',
    '/posts/streamer-keyboard-silence/':                                     '/ja/diy/keyboard-typing-noise-vibration/',
    '/posts/subsidy-soundproof-window-combo/':                               '/ja/money/',
    '/ja/knowledge/owner-soundproof-renovation-strategy/':                   '/ja/soundproof-room/construction-types-cost-comparison/',
    '/ja/knowledge/child-rearing-soundproof-pillar/':                        '/ja/soundproof-rental/child-rearing-soundproof-pillar/',
    '/ja/solutions/soundproof-room-loan-guide/':                             '/ja/money/soundproof-room-loan-guide/',
    '/ja/solutions/streamer-rental-selection-guide/':                        '/ja/creator/streamer-rental-selection-guide/',
    '/ja/solutions/soundproof-room-effectiveness/':                          '/ja/knowledge/db-reduction-familiar-sound-scale/',
    '/ja/solutions/chiba-soundproof-rental-guide/':                          '/ja/local/chiba-soundproof-rental-guide/',
    '/ja/use-case/remote-work-noise-solution-guide/':                        '/ja/soundproof-rental/remote-work-family-harmony-soundproof/',
    '/ja/knowledge/diy-led-acoustic-panels/':                                '/ja/diy/gamer-acoustic-placement/',
    '/ja/solutions/soundproof-room-rental-lease/':                           '/ja/money/soundproof-room-rental-lease/',
    '/ja/solutions/100yen-gap-tape-door-soundproofing/':                     '/ja/diy/door-soundproof/',
    '/ja/solutions/owner-renovation-shibuya-shinjuku-vtuber-strategy/':      '/ja/soundproof-rental/',
    '/ja/use-case/wooden-apartment-soundproof-guide/':                       '/ja/diy/wooden-apartment-soundproof-guide/',
    '/ja/use-case/streaming-mic-soundproof-guide/':                          '/ja/creator/streaming-pc-fan-noise-mic/',
    '/ja/knowledge/japan-bouonproof-marketnextasia/':                        '/ja/business/japan-bouonproof-marketnextasia/',
    '/ja/use-case/trumpet-soundproof-room/':                                 '/ja/soundproof-room/',
    '/ja/use-case/vocal-recording-booth-guide/':                             '/ja/creator/',
    '/ja/use-case/gamer-acoustic-placement/':                                '/ja/diy/gamer-acoustic-placement/',
    '/ja/solutions/diy-soundproofing-tips/':                                 '/ja/diy/diy-soundproofing-tips/',
    '/ja/solutions/soundproof-room-resale-value-comparison/':                '/ja/money/soundproof-room-buyback-guide/',
    '/ja/solutions/diy-soundproof-ventilation-heat-exhaust/':                '/ja/soundproof-room/proofroom-aircondition-select/',
    '/ja/company/':                                                          '/ja/business/',
    '/ja/solutions/bourental-syaouseid-choiceindi/':                         '/ja/soundproof-room/bouon-dchiseinou-meyasu/',
    '/ja/use-case/soundproof-solution-tier-map-streamer/':                   '/ja/creator/streamer-soundproof-room-comprehensive-guide/',
    '/ja/solutions/soundproof-subsidy-zero-cost/':                           '/ja/money/',
    '/ja/solutions/acoustic-panel-placement/':                               '/ja/diy/bass-trap-installation-guide/',
    '/ja/solutions/budget-soundproof-booth-comparison/':                     '/ja/soundproof-room/budget-soundproof-booth-comparison/',
    '/ja/solutions/streamer-soundproof-room-comprehensive-guide/':           '/ja/creator/streamer-soundproof-room-comprehensive-guide/',
    '/ja/solutions/bouon-rental-market-guide/':                              '/ja/soundproof-rental/bouon-rental-market-guide/',
    '/ja/use-case/asmr-silence-ventilation/':                                '/ja/creator/',
    '/ja/solutions/office-sound-masking-security/':                          '/ja/knowledge/',
    '/ja/solutions/bourentakl-streamer-settingsetubi/':                      '/ja/creator/streamer-rental-selection-guide/',
    '/ja/solutions/absorption-vs-soundproofing-materials/':                  '/ja/knowledge/absorption-vs-soundproofing-materials/',
    '/ja/solutions/soundproof-window-subsidy-2025-guide/':                   '/ja/money/soundproof-subsidy-check-guide/',
    '/ja/solutions/kawai-nasal-soundproof-room-guide/':                      '/ja/soundproof-room/kawai-nasal-soundproof-room-guide/',
    '/ja/use-case/asmr-proofroom-guide/':                                    '/ja/creator/asmr-external-noise-elimination/',
    '/ja/solutions/osaka-soundproof-rental-guide/':                          '/ja/local/osaka-soundproof-rental-guide/',
    '/ja/solutions/nitori-soundproof-acoustic-guide/':                       '/ja/soundproof-room/nitori-soundproof-acoustic-guide/',
    '/ja/knowledge/soundproof-solution-tier-map-streamer/':                  '/ja/creator/',
    '/ja/solutions/rental-vs-purchase-soundproof-room/':                     '/ja/money/soundproof-room-rental-cost/',
    '/ja/solutions/yamaha-avitecs-cefine-ns-guide/':                         '/ja/soundproof-room/kawai-nasal-soundproof-room-guide/',
    '/ja/column/streamer-soundproof-lifestyle-timing/':                      '/ja/creator/',
    '/ja/knowledge/soundproof-room-fixed-asset-tax/':                        '/ja/money/',
    '/ja/use-case/asmr-vtuber-booth-guide/':                                 '/ja/creator/asmr-external-noise-elimination/',
    '/ja/solutions/free-cardboard-soundproof-tech/':                         '/ja/diy/free-cardboard-soundproof-tech/',
    '/ja/solutions/soundproof-room-effectiveness/soundproof-room-mechanism': '/ja/soundproof-room/bouon-dchiseinou-meyasu/',
    '/ja/solutions/soundproof-room-rental-cost/':                            '/ja/money/soundproof-room-rental-cost/',
    '/ja/solutions/bouonroom-tettei-kaisetsu/':                              '/ja/soundproof-room/bouon-osusume-hikaku/',
    '/ja/use-case/rental-game-soundproof-booth-3man/':                       '/ja/diy/closet-diy-soundproof-room/',
    '/ja/solutions/diy-vocal-soundproof-mask/':                              '/ja/diy/diy-vocal-soundproof-mask/',
    '/ja/use-case/streaming-room-layout-examples/':                          '/ja/creator/streamer-soundproof-room-comprehensive-guide/',
    '/ja/solutions/diy-internal-window-road-noise-reduction/':               '/ja/diy/diy-internal-window-road-noise-reduction/',
    '/ja/solutions/soundproof-room-types/':                                  '/ja/soundproof-room/bouon-osusume-hikaku/',
    '/ja/solutions/bouon-rental-yatinsouba/':                                '/ja/soundproof-rental/soundproof-rental-cost-performance-guide/',
    '/ja/knowledge/workbooth-office-soundproof-trend/':                      '/ja/soundproof-rental/remote-work-family-harmony-soundproof/',
    '/ja/solutions/soundproof-app-review-2026/':                             '/ja/knowledge/soundproof-app-review-2026/',

    // ── 統廃合リダイレクト（2026-09-16、アクセスほぼゼロのカニバリ記事を統合）─────
    '/ja/business/owner-soundproof-renovation-investment-strategy-2026/':    '/ja/soundproof-room/construction-types-cost-comparison/',
    '/ja/business/soundproof-renovation-cost-outlook-2026/':                 '/ja/soundproof-room/construction-types-cost-comparison/',
    '/ja/soundproof-rental/owner-soundproof-renovation-strategy/':           '/ja/soundproof-room/construction-types-cost-comparison/',
    '/ja/money/rental-vs-purchase-soundproof-room/':                        '/ja/money/soundproof-room-rental-cost/',
    '/ja/money/soundproof-subsidy-tokyo-osaka/':                            '/ja/money/soundproof-subsidy-check-guide/',
    '/ja/soundproof-rental/rental-permission-proposal-template/':           '/ja/soundproof-rental/rental-unit-soundproof-room/',
    '/ja/soundproof-rental/soundproof-room-installation-conditions/':       '/ja/soundproof-rental/rental-unit-soundproof-room/',
    '/ja/soundproof-room/bouon-size-choice/':                               '/ja/soundproof-room/soundproof-room-size/',
    // グランドループ記事のカニバリ統合（2026-09-16、creator版をknowledge版に統合）
    '/ja/creator/cable-noise-ground-loop-prevention/':                      '/ja/knowledge/ground-loop-noise-basics/',
    // 地方4都市の防音賃貸ガイドを1記事に統合（2026-10-06、W-13）
    '/ja/local/kanazawa-soundproof-rental-guide/':                          '/ja/local/regional-city-soundproof-rental-guide/',
    '/ja/local/okayama-soundproof-rental-guide/':                           '/ja/local/regional-city-soundproof-rental-guide/',
    '/ja/local/kumamoto-soundproof-rental-guide/':                          '/ja/local/regional-city-soundproof-rental-guide/',
    '/ja/local/niigata-soundproof-rental-guide/':                           '/ja/local/regional-city-soundproof-rental-guide/',
    // 仙台の防音賃貸ガイドを音大生の物件探し記事に統合（2026-10-19、T-28。本文の主張の大半が裏取りできなかったため）
    '/ja/local/sendai-soundproof-rental-guide/':                            '/ja/soundproof-rental/music-student-property-search-guide/',
    // re-create 判断待ちの統合・排除（2026-10-19。ラグ→床衝撃音、DIYの不都合な真実→DIY失敗例、乾式浮き床→防振の基礎、メーカーニュース→防音室比較、業界ニュース→防音賃貸ガイド）
    '/ja/knowledge/why-your-80-percent-rug-rule-fails/':                       '/ja/knowledge/vibration-reduction-science/',
    '/ja/knowledge/diy-soundproof-truth/':                                     '/ja/diy/diy-soundproofing-tips/',
    '/ja/knowledge/dry-floating-floor-natural-frequency/':                     '/ja/knowledge/vibration-isolation-technology-trend/',
    '/ja/knowledge/proofroom-maker-2025productcheck/':                         '/ja/soundproof-room/bouon-osusume-hikaku/',
    '/ja/business/soundproof-industry-news-2026-06/':                          '/ja/soundproof-rental/bouon-rental-market-guide/',
    // 配信スタジオ基準の記事を暗騒音（NC値）の解説に作り直し、business→knowledgeへ移動（2026-10-19、re-create §2 #7）
    '/ja/business/report-japan-asmr-vtuber-streaming-studio-standard/':  '/ja/knowledge/report-japan-asmr-vtuber-streaming-studio-standard/',
    // 在宅ワーク・Web会議・寝室仕事の3記事を統合（2026-10-07）
    '/ja/business/web-meeting-voice-soundleak-prevention/':                     '/ja/soundproof-rental/remote-work-family-harmony-soundproof/',
    '/ja/business/workbooth-office-soundproof-trend/':                          '/ja/soundproof-rental/remote-work-family-harmony-soundproof/',
    '/ja/diy/bedroom-telework-layout-soundproof/':                              '/ja/soundproof-rental/remote-work-family-harmony-soundproof/',
    '/ja/knowledge/absorption-vs-insulation/':                                  '/ja/knowledge/absorption-vs-soundproofing-materials/',
    '/ja/soundproof-rental/bourental-syaouseid-choiceindi/':                    '/ja/soundproof-room/bouon-dchiseinou-meyasu/',
    '/ja/soundproof-rental/home-theater-karaoke-soundproof-design/':            '/ja/money/soundproof-room-price-market/',
    '/ja/business/bouonrental-areasec-newbusiness/':                            '/ja/soundproof-rental/bouon-rental-market-guide/',
    '/ja/business/soundproof-space-business-guide/':                            '/ja/business/japan-soundproof-market-size/',
    '/ja/money/musician-soundproof-loan-strategy/':                             '/ja/money/soundproof-room-loan-guide/',
    // 配信者クラスタの統合（2026-10-13）
    '/ja/creator/soundproof-rental-vs-diy-streamer/': '/ja/creator/streamer-rental-selection-guide/',
    '/ja/creator/streamer-rental-preview-checklist/': '/ja/creator/streamer-rental-selection-guide/',
    '/ja/creator/streamer-soundproof-budget-roadmap/': '/ja/creator/streamer-soundproof-room-comprehensive-guide/',
    '/ja/creator/streamer-soundproof-timing/': '/ja/creator/streamer-soundproof-room-comprehensive-guide/',
    '/ja/creator/streamer-soundproof-rental-share/': '/ja/money/soundproof-room-rental-cost/',
    '/ja/creator/kominka-renovation-streaming-room/': '/ja/creator/farmland-prefab-streaming-room-legal/',
    '/ja/creator/dance-fitness-streamer-soundproof/': '/ja/diy/treadmill-apartment-soundproofing-layering/',
    '/ja/creator/utaite-vs-streamer-soundproof/': '/ja/creator/singer-instrumentalist-stream-soundproof/',
    // 配信者クラスタの統合・第2弾（2026-10-13、cluster-streamer.md §11 グループ1・2・8）
    '/ja/creator/voice-chat-soundleak-fix/': '/ja/creator/streamer-soundproof-room-comprehensive-guide/',
    '/ja/creator/night-streaming-neighbor-tips/': '/ja/creator/streamer-soundproof-room-comprehensive-guide/',
    '/ja/creator/streaming-mic-noise-room/': '/ja/creator/streaming-pc-fan-noise-mic/',
    '/ja/creator/vtuber-soundproof-environment-complete-guide/': '/ja/creator/streamer-soundproof-room-comprehensive-guide/',
    // 配信者クラスタの統合・第3弾（2026-10-13、グループ7）
    '/ja/creator/bourentakl-streamer-settingsetubi/': '/ja/creator/streamer-rental-selection-guide/',
    '/ja/creator/soundproof-rental-life-streamer/': '/ja/creator/streamer-rental-selection-guide/',
    // 配信者クラスタの統合・第3弾（グループ5）
    '/ja/creator/asmr-vtuber-booth-guide/': '/ja/creator/asmr-external-noise-elimination/',
    // 配信者クラスタの統合・第3弾（グループ3）
    '/ja/creator/sleeping-parent-game-streaming-guide/': '/ja/creator/streamer-soundproof-room-comprehensive-guide/',
    // 配信者クラスタの統合・第3弾（グループ6）
    '/ja/creator/podcast-collab-recording-acoustics/': '/ja/creator/collab-streaming-soundproof-space/',
    // 配信者クラスタの統合・第3弾（グループ9・4）
    '/ja/creator/streamer-regional-studio-move/': '/ja/creator/farmland-prefab-streaming-room-legal/',
    '/ja/creator/vtuber-family-privacy-rules/': '/ja/creator/female-streamer-privacy-soundproof/',
    // ── T-56 未登録記事の統合（2026-11-14）。旧URLからの転送も統合先へ付け替え済み ──
    '/ja/soundproof-rental/noise-canceling-headphones-sleep/': '/ja/soundproof-rental/earplugs-for-sleep/',
    '/ja/money/soundproof-window-subsidy-2025-guide/': '/ja/money/soundproof-subsidy-check-guide/',
    '/ja/diy/danbocchi-floor-protection/': '/ja/soundproof-rental/apartment-weight-limit-500kg/',
    // T-66 horror-game の統合（2026-11-14）
    '/ja/creator/horror-game-scream-soundproof-mic/': '/ja/creator/game-streamer-sound-types/',
    // T-78 出典がない・危険な記事の統合（2026-11-24）
    '/ja/money/bouon-asset-value-analysis/': '/ja/money/soundproof-room-buyback-guide/',
    '/ja/money/small-business-soundproof-subsidy-guide/': '/ja/money/soundproof-subsidy-check-guide/',
    '/ja/diy/futon-cardboard-karaoke-booth/': '/ja/diy/diy-substitute-materials-daiso-plastic-board/',
    // T-57・T-87 未登録記事の統合（2026-12-07）。旧URLからの転送も統合先へ付け替え済み
    '/ja/diy/danbotchi-diy-blueprints/': '/ja/diy/closet-diy-soundproof-room/',
    '/ja/diy/diy-led-acoustic-panels/': '/ja/diy/gamer-acoustic-placement/',
    '/ja/soundproof-room/hsp-soundproof-curtain-guide/': '/ja/soundproof-room/hsp-soundproof-room-guide/',
    '/ja/local/hiroshima-soundproof-rental-guide/': '/ja/local/regional-city-soundproof-rental-guide/',
    '/ja/local/sapporo-soundproof-rental-guide/': '/ja/local/regional-city-soundproof-rental-guide/',
    '/ja/local/kobe-soundproof-rental-guide/': '/ja/local/regional-city-soundproof-rental-guide/',
    '/ja/money/telework-soundproof-loan-strategy/': '/ja/soundproof-rental/remote-work-family-harmony-soundproof/',
    '/ja/soundproof-rental/housing-builder-soundproof-comparison/': '/ja/soundproof-room/custom-home-soundproof-builder-selection/',
    // D値の嘘と本当 → D値の専用記事に統合（2026-12-15）。旧URLからの転送も統合先へ付け替え済み
    '/ja/knowledge/d-value-truth-and-myths/': '/ja/soundproof-room/bouon-dchiseinou-meyasu/',
    // 2026-12-15 GSC 20位より下の7本を整理（削除→近い記事へ301）。旧URLからの転送も転送先へ付け替え済み
    '/ja/creator/one-room-streaming-soundproof/': '/ja/creator/streamer-soundproof-room-comprehensive-guide/',
    '/ja/creator/parenting-streamer-soundproof/': '/ja/creator/streamer-soundproof-room-comprehensive-guide/',
    '/ja/creator/streaming-room-layout-guide/': '/ja/creator/streamer-soundproof-room-comprehensive-guide/',
    '/ja/money/soundproof-subsidy-news-2025/': '/ja/money/soundproof-subsidy-check-guide/',
    '/ja/soundproof-room/bouon-setti-checkpoint/': '/ja/soundproof-rental/apartment-weight-limit-500kg/',
  },
  image: {
    domains: ['m.media-amazon.com', 'ir-jp.amazon-adsystem.com'],
  },
});
