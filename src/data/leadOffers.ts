/**
 * 見積もり・相談の送客枠（LeadOfferBox で使う）
 *
 * 3つに分けて持つ:
 *   leadSlots     : 枠の名前 → いま使う案件（affiliates.ts の slug）。案件を替えるときはここだけ直す
 *   leadProviders : 案件ごとの、公式サイトで確かめた事実（訴求文に書いてよいのはここだけ）
 *   leadScenes    : 記事の場面ごとの見出しと「見積もりで聞くこと」（案件に依存しない文）
 *
 * 記事では <LeadOfferBox offer="reform-estimate" scene="window" /> と書く。案件名は記事に書かない
 */

export interface LeadProvider {
  /** affiliates.ts の slug（リンク・計測タグはそちらが正本） */
  affiliateSlug: string;
  name: string;
  operator: string;
  /** 公式サイトの記載だけ。言い換えても意味を足さない */
  facts: string[];
  buttonLabel: string;
  factsSource: string;
  factsCheckedAt: string;
}

export interface LeadScene {
  label: string;
  title: string;
  lead: string;
  checksTitle: string;
  checks: string[];
}

export const leadSlots: Record<string, string> = {
  // 2026-11-30: A8 のリフォーム比較プロ。リショップナビの提携が通ったら比べて差し替える
  'reform-estimate': 'reform-hikaku-pro',
};

export const leadProviders: Record<string, LeadProvider> = {
  'reform-hikaku-pro': {
    affiliateSlug: 'reform-hikaku-pro',
    name: 'リフォーム比較プロ',
    operator: '株式会社サフタ',
    facts: [
      'プラン・見積もり・診断は無料',
      '地域と条件から、リフォーム会社を3〜4社紹介',
      '全国に対応。防音工事も扱う工事の一つ',
    ],
    buttonLabel: 'リフォーム比較プロで見積もりを比べる',
    factsSource: 'https://reform-mitsumori.com/',
    factsCheckedAt: '2026-11-30',
  },
};

export const leadScenes: Record<string, LeadScene> = {
  window: {
    label: '内窓の見積もり',
    title: '内窓は、採寸と見積もりから始まります',
    lead: '同じ内窓でも、外窓との間隔やガラスで効き方が変わります。見積もりを比べるときに、次の3つを聞いておくと比べやすくなります。',
    checksTitle: '見積もりで聞くこと',
    checks: [
      '外窓と内窓の間隔（空気層）を、窓枠の中でどれだけ取れるか',
      '遮音等級（T等級）と、その数字を測った条件',
      '補助金を使うなら、窓リノベ事業者として登録しているか、交付申請の締め切りに間に合うか',
    ],
  },
  room: {
    label: '防音リフォームの見積もり',
    title: '防音の工事は、目標を決めてから見積もりを比べます',
    lead: '同じ「防音工事」でも、止めたい音と目標の性能で工事の中身が変わります。次の3つを伝えると、見積もりを横に並べて比べやすくなります。',
    checksTitle: '見積もりで伝えること・聞くこと',
    checks: [
      '止めたい音（話し声・楽器・足音など）と、使う時間帯',
      '遮音性能の目標（D値など）と、工事のあとに測るかどうか',
      '換気・空調の扱いと、追加の費用が出る条件',
    ],
  },
  general: {
    label: 'リフォームの見積もり',
    title: '工事を頼む前に、見積もりを比べます',
    lead: '同じ工事でも、会社によって提案と金額が変わります。複数の見積もりを、同じ条件で並べて比べます。',
    checksTitle: '見積もりで聞くこと',
    checks: [
      '工事の範囲と、見積もりに含まれないもの',
      '工事のあとに音や仕上がりを確かめる方法',
      '追加の費用が出る条件',
    ],
  },
};

export function resolveLeadOffer(slot: string, scene: string = 'general') {
  const providerKey = leadSlots[slot];
  const provider = providerKey ? leadProviders[providerKey] : undefined;
  const sceneData = leadScenes[scene] ?? leadScenes.general;
  return { providerKey, provider, scene: sceneData };
}
