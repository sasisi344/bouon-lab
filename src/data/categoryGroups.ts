export type CategoryGroup = { id: string; title: string; lead: string; slugs: string[] };
export type CategoryGroupConfig = { intro: string; metaDescription: string; groups: CategoryGroup[] };

export const CATEGORY_GROUPS: Partial<Record<string, CategoryGroupConfig>> = {
  money: {
    intro: '防音にかかるお金を、4つの問いに分けて並べました。いくらかかるかを先に確かめ、払い方・安くする方法・手放すときの順に読むと、予算の全体が見えます。',
    metaDescription: '防音室・防音工事の費用相場、ローンやレンタルでの払い方、補助金と中古で安くする方法、買取・移設まで、防音にかかるお金を問い別にまとめた一覧です。',
    groups: [
      {
        id: 'cost',
        title: 'いくらかかる？',
        lead: 'ユニット型の防音室、今ある部屋の工事、新築で足す場合の総額',
        slugs: [
          'soundproof-room-price-market',
          'soundproof-reform-cost-by-tatami',
          'custom-home-soundproof-price-guide',
          'basement-soundproof-room-retrofit-cost',
          'soundproof-room-buy-rent-sell-guide',
          'soundproof-contractor-selection-guide',
        ],
      },
      {
        id: 'pay',
        title: 'どう払う？',
        lead: 'ローン・分割、レンタル・リース、経費にする方法',
        slugs: [
          'soundproof-room-loan-guide',
          'piano-soundproof-mortgage-tax-guide',
          'soundproof-room-rental-cost',
          'soundproof-room-rental-lease',
          'streamer-tax-strategy',
        ],
      },
      {
        id: 'save',
        title: '安くできる？（補助金・中古）',
        lead: '使える補助金の探し方と、中古で買うときの注意',
        slugs: [
          'soundproof-subsidy-check-guide',
          'atsugi-base-soundproof-subsidy',
          'used-soundproof-room-buying-guide',
          'yamaha-kawai-used-soundproof-room',
        ],
      },
      {
        id: 'exit',
        title: '売る・移す',
        lead: '引っ越しで移設する費用と、買取で損しない方法',
        slugs: ['soundproof-room-buyback-guide', 'soundproof-room-moving'],
      },
    ],
  },
};
