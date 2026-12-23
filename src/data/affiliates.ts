/**
 * アフィリエイト商品マスターデータ
 *
 * type の種類:
 *   "link"   : もしも・直接URL等 シンプルな転送リンク
 *   "amazon" : Amazon Associates (ASIN + タグIDで自動URL生成)
 *   "html"   : バリューコマース等のバナーHTMLタグをそのまま埋め込む
 *
 * variant の種類:
 *   "standard"    : 防音グッズ・資材・書籍など低〜中単価
 *   "premium"     : ユニット防音室など中〜高単価
 *   "high-ticket" : 防音賃貸・施工相談など高単価成果型
 */

export type AffiliateItem =
  | {
      type: 'link';
      slug: string;
      name: string;
      description: string;
      price?: string;
      image?: string;
      badge?: string;
      program: 'moshimo' | 'valuecommerce' | 'a8' | 'direct';
      url: string;
      pixelTag?: string; // 計測用imgタグ（HTML文字列）
      variant?: 'standard' | 'premium' | 'high-ticket';
    }
  | {
      type: 'amazon';
      slug: string;
      name: string;
      description: string;
      price?: string;
      image?: string;
      badge?: string;
      asin: string;
      tag: string; // Amazon Associates タグID (例: 344bouon-lab-22)
      variant?: 'standard' | 'premium' | 'high-ticket';
    }
  | {
      type: 'html';
      slug: string;
      name: string;
      description?: string;
      program: 'valuecommerce' | 'moshimo' | 'a8' | 'direct';
      htmlTag: string; // ASPから取得したバナーHTMLをそのまま貼る
      variant?: 'standard' | 'premium' | 'high-ticket';
    };

/**
 * 商品スラッグをキーにした登録テーブル
 * ここを編集するだけで全記事の広告リンクが更新される
 */
export const affiliates: Record<string, AffiliateItem> = {
  // ================================================
  // サンプル: Amazon Associates（ASIN型）
  // ================================================
  /*
  'danbocchi-grande': {
    type: 'amazon',
    slug: 'danbocchi-grande',
    name: 'だんぼっち グランデ',
    description: '組立式ダンボール防音室。手軽にVTuber環境を実現。',
    price: '¥75,000〜',
    image: '/affiliates/danbocchi-grande.jpg',
    badge: 'POPULAR',
    asin: 'B0XXXXXXXXX', // ← 実際のASINに変更
    tag: '344bouon-lab-22',  // ← Amazon タグIDに変更
    variant: 'standard',
  },
  */

  'danbocchi-wide': {
    type: 'amazon',
    slug: 'danbocchi-wide',
    name: 'だんぼっち ワイド',
    description: '幅110cmのワイドモデル。キーボードやマウス操作も快適な広々設計。',
    price: '¥130,500〜',
    image: 'images/I/71sO5h+SbHL._AC_SL1440_.jpg',
    badge: 'WIDE-MODEL',
    asin: 'B0CYCH38BZ',
    tag: '344bouon-lab-22',
    variant: 'standard',
  },

  'booth-workspace': {
    type: 'amazon',
    slug: 'booth-workspace',
    name: '個室ワークスペース（簡易個室ブース）',
    description: '日本製ダンボールボードを使用した、集中できるデスク環境。テレワークの騒音対策に。',
    price: '¥25,000〜',
    image: 'images/I/61RIsp3UyDL._AC_SL1500_.jpg',
    badge: 'FOR-REMOTE',
    asin: 'B09127YTHQ',
    tag: '344bouon-lab-22',
    variant: 'standard',
  },

  'desktop-absorber': {
    type: 'amazon',
    slug: 'desktop-absorber',
    name: '卓上簡易吸音ブース',
    description: '机の上に置くだけで反響音をカット。WEB会議や動画配信の音質向上に。',
    price: '¥8,000〜',
    image: 'images/I/71Oo5d7ZzyL._AC_SL1500_.jpg',
    badge: 'ISO-BOOTH',
    asin: 'B0DSW4WY71',
    tag: '344bouon-lab-22',
    variant: 'standard',
  },

  'otodasu-dx-pro': {
    type: 'amazon',
    slug: 'otodasu-dx-pro',
    name: 'OTODASU DX Pro',
    description: '吸遮音材36枚付属のプロ仕様。圧倒的な遮音性能で本格的な録音・練習に対応。',
    price: '¥149,000〜',
    image: 'images/I/311SKeCJAvL.jpg',
    badge: 'PRO-SPEC',
    asin: 'B0F3NVRDFH',
    tag: '344bouon-lab-22',
    variant: 'standard',
  },

  // 物販は Amazon だけ（2026-11-28 ユーザー決定。楽天のカードは廃止）。ASIN はユーザーが SiteStripe で取得（inbox I-51〜I-53）
  'floor-mat-shizuyuka-light': {
    type: 'amazon',
    slug: 'floor-mat-shizuyuka-light',
    name: '日東紡マテリアル 静床ライト 防音マット（50×50cm）',
    description: '置くだけで敷く防音タイルカーペット。全厚9.5mm。スリッパや物を落とす軽い音向けで、子どもが跳ぶような重い音を止める商品ではない。遮音の表示は販売店により書き方が違うので、試験の条件も確かめる。',
    badge: 'FLOOR-MAT',
    asin: 'B0B3V6M861',
    tag: '344bouon-lab-22',
    variant: 'standard',
  },

  'sheet-sandam-cz-12': {
    type: 'amazon',
    slug: 'sheet-sandam-cz-12',
    name: 'ゼオン化成 サンダム CZ-12 遮音シート',
    description: '厚さ1.2mm・面密度2.1kg/m²の壁用遮音シート。長さは巻ごとに選べる（Amazonの掲載）。石膏ボード1枚の壁に貼るだけの改善は、質量則の試算で約2dB。単体で静かになる商品ではなく、すき間をふさぐ・ほかの材料と重ねる前提で選ぶ。',
    badge: 'WALL-SHEET',
    asin: 'B08DTCXV1P',
    tag: '344bouon-lab-22',
    variant: 'standard',
  },

  'daiken-940ss': {
    type: 'amazon',
    slug: 'daiken-940ss',
    name: '大建工業 遮音シート 940SSE（GB03053E・940mm×10m巻）',
    description: '厚さ1.2mm・面密度2.0kg/m²・1巻19kgの壁・天井の下地用遮音シート（メーカーの公表値）。940SSEは東日本用で、西日本用の940SSと同じ仕様。石膏ボード1枚の壁に貼るだけの改善は、質量則の試算で約2dB。大建は床の衝撃音には効果がないとしている。',
    badge: 'WALL-SHEET',
    asin: 'B06XC19T7F',
    tag: '344bouon-lab-22',
    variant: 'standard',
  },

  'danbocchi-standard': {
    type: 'amazon',
    slug: 'danbocchi-standard',
    name: 'だんぼっち スタンダード',
    description: '幅80cmのスタンダードモデル。配信者・歌い手に愛される定番の防音室。',
    price: '公式 83,500円（送料別）',
    image: 'images/I/517ZrzwPZIL._AC_SL1080_.jpg',
    badge: 'STANDARD',
    asin: 'B0CYCDKBY4',
    tag: '344bouon-lab-22',
    variant: 'standard',
  },

  'reflection-filter': {
    type: 'amazon',
    slug: 'reflection-filter',
    name: '吸音研究所 リフレクションフィルター（五つ折り）',
    description: 'マイクの後ろと横を囲い、録音に入る部屋の反響を抑えるフィルター。パネルは1枚25.7×13.7cmで5枚、本体は約1.02kgです。',
    image: 'images/I/61sal5skbzL._AC_SL1150_.jpg',
    badge: 'マイク周りの吸音',
    asin: 'B0B3T6LJGM',
    tag: '344bouon-lab-22',
    variant: 'standard',
  },

  'wool-felt-desk-mat': {
    type: 'amazon',
    slug: 'wool-felt-desk-mat',
    name: 'amesoba ウールフェルト デスクマット（4mm厚・裏面コルク）',
    description: 'ニュージーランド産羊毛のフェルトマット。キーボードの下に敷くと、コトコトという底打ちの響きを和らげる。',
    price: '¥3,680（30×60cm、2026年10月確認）',
    image: 'images/I/81MmaCnsvoL._AC_SL1500_.jpg',
    badge: 'TYPING-MAT',
    asin: 'B0G26L55XH',
    tag: '344bouon-lab-22',
    variant: 'standard',
  },

  'yamaha-avitex': {
    type: 'link',
    slug: 'yamaha-avitex',
    name: 'ヤマハ アビテックス セフィーネNS',
    description: '0.8〜4.3畳の9サイズ、遮音性能はDr-35とDr-40。本体の希望小売価格（税込）は0.8畳 Dr-35 の770,000円から（組立費・運送費は別）。音場パネルの吸音材を着脱して、部屋の響きを調整できる。',
    price: '¥770,000〜',
    image: 'images/affiliates/yamaha-avitex.jpg',
    badge: 'PREMIUM-CHOICE',
    program: 'direct',
    url: 'https://jp.yamaha.com/musical-instruments/soundproofing/explore/ready-made-rooms/cefine-ns/index.html',
    variant: 'premium',
  },

  'kawai-nasal': {
    type: 'link',
    slug: 'kawai-nasal',
    name: 'カワイ 防音室 ナサール',
    description: 'オーダーメイド感覚で理想の空間を実現。用途に応じた細かな遮音性能の選択が可能で、プロのスタジオ構築にも。',
    price: '¥550,000〜',
    image: 'images/affiliates/kawai-nasal.jpg',
    badge: 'CUSTOM-PRO',
    program: 'direct',
    url: 'https://www.kawai-os.co.jp/showroom/',
    variant: 'high-ticket',
  },
  // ================================================
  // サンプル: バリューコマース（HTMLタグ型）
  // ================================================
  /*
  'bouon-mansion-tokyo': {
    type: 'html',
    slug: 'bouon-mansion-tokyo',
    name: '防音賃貸 東京・ミュージション',
    description: undefined,
    program: 'valuecommerce',
    // ↓ バリューコマースの管理画面から取得したHTMLタグをここに貼る
    htmlTag: `<a href="https://ck.jp.ap.valuecommerce.com/servlet/referral?sid=XXXXX&pid=XXXXX" rel="nofollow sponsored" target="_blank">
      <img src="https://ad.jp.ap.valuecommerce.com/servlet/gifbanner?sid=XXXXX&pid=XXXXX" width="300" height="250" border="0" alt="防音賃貸" />
    </a>`,
    variant: 'high-ticket',
  },
  */
  // ================================================
  // オーナー・配信者向け：環境整備グッズ (2026-04-04 追加)
  // ================================================

  // 【音響パネル】吸音・拡散材（デザイン採用可）
  'acoustic-panel-felmenon': {
    type: 'amazon',
    slug: 'acoustic-panel-felmenon',
    name: 'フェルメノン 防音フェルトボード 80×60cm（FMS-8060C-WH）',
    description: '室内の反響対策に使う白のフェルトボード。厚さ10mm、1枚入り。石膏ボード壁面用で、販売ページは釘で固定する施工を案内しています。',
    image: 'https://m.media-amazon.com/images/I/21pqXxzXZ-L._AC_.jpg',
    badge: '壁面用',
    asin: 'B07XG5CX8X',
    tag: '344bouon-lab-22',
    variant: 'standard',
  },

  // 【騒音測定器】施工後の性能確認に
  'sound-level-meter-pro': {
    type: 'amazon',
    slug: 'sound-level-meter-pro',
    name: 'デジタル騒音計（Class 2対応）',
    description: '防音対策の前と後に、同じ場所でdBを測る騒音計。下がった分を自分の部屋で確かめられます。',
    price: '¥3,000〜',
    image: 'https://m.media-amazon.com/images/I/71yC1SRHohL._SL1500_.jpg',
    badge: 'MEASURE-DB',
    asin: 'B0D59P6Q9Q', 
    tag: '344bouon-lab-22',
    variant: 'standard',
  },

  // 【アース線・グランドループ対策】配信者向け
  'ground-cable-mogami': {
    type: 'amazon',
    slug: 'ground-cable-mogami',
    name: 'MOGAMI 2534 マイクケーブル（グランドノイズ対策）',
    description: 'ハムノイズ・グランドループを根絶するプロ仕様のバランスケーブル。配信マイクの「ジー」音を物理的に解消。',
    price: '¥2,000〜',
    image: 'https://m.media-amazon.com/images/I/7138ct+UUbL._AC_SL1500_.jpg',
    badge: 'NOISE-FREE',
    asin: 'B07D738MM2', 
    tag: '344bouon-lab-22',
    variant: 'standard',
  },

  // 【防振マット】グランドピアノ・ドラム向け
  'piano-vibration-mat': {
    type: 'amazon',
    slug: 'piano-vibration-mat',
    name: '防振インシュレーター（ピアノ・重量機材対応）',
    description: 'グランドピアノ設置時の床への振動を物理的に遮断。周囲への低周波ノイズを大幅に軽減。400kg超の重量物に対応。',
    price: '¥2,000〜',
    image: 'https://m.media-amazon.com/images/I/51481RxNHJL._SL1000_.jpg',
    badge: 'HEAVY-DUTY',
    asin: 'B00B58K61Y',
    tag: '344bouon-lab-22',
    variant: 'standard',
  },

  // ================================================
  // streaming-pc-fan-noise-mic / streamer-pet-noise-balance 用 (2026-06-19 追加)
  // ================================================

  // 【防振インシュレーター】PC本体ノイズ対策
  'pc-fan-vibration-insulator': {
    type: 'amazon',
    slug: 'pc-fan-vibration-insulator',
    name: 'ワイドワーク 防振・防音インシュレーター（非反発ゴム）WW-THI-425',
    description: 'PCケース脚に挟み、ファン振動による共振音（ビビリ音）を抑制。天然ゴム比で約10倍の制振性。',
    price: '¥1,000〜2,000（4個入）',
    asin: 'B000FHIPD2',
    tag: '344bouon-lab-22',
    variant: 'standard',
  },

  // 【静音ジェルパッド】PC本体ノイズ対策
  'silent-gel-pad-clamworks': {
    type: 'amazon',
    slug: 'silent-gel-pad-clamworks',
    name: 'ClamWorks NP4012GEL 静音ジェルパッド',
    description: 'HDD・SSD・ファン部に貼付し駆動音の共振を軽減。',
    price: '¥1,000〜（複数枚入）',
    asin: 'B009JYMVJ6',
    tag: '344bouon-lab-22',
    variant: 'standard',
  },

  // 【ケージカバー】ペット同居配信者向け（遮光・目隠し用。防音の記載はない）
  'pet-cage-cover-astrazen': {
    type: 'amazon',
    slug: 'pet-cage-cover-astrazen',
    name: 'ペット用ケージカバー（Astrazen）',
    description: 'ケージにかぶせて光や視線をさえぎり、落ち着ける空間をつくる厚手カバー。通気窓つき。防音性能はほぼない。',
    price: '¥2,899〜',
    image: 'https://m.media-amazon.com/images/I/61FFaUHyI2L._AC_SL1024_.jpg',
    asin: 'B0GSFNPN9T',
    tag: '344bouon-lab-22',
    variant: 'standard',
  },
  // 【ペット防音室】リビングで収録・配信する人向け
  'pet-soundproof-room-luminairelife': {
    type: 'amazon',
    slug: 'pet-soundproof-room-luminairelife',
    name: 'ペット防音室（換気ファン付き）',
    description: '強化ガラスと金属フレームの犬・猫用ボックス。販売元は約30dBの遮音と説明。静音排気ファン・キャスター付き。',
    price: '¥106,370〜',
    image: 'https://m.media-amazon.com/images/I/61qVNoSg-6L._AC_SL1178_.jpg',
    asin: 'B0FVSXNFPS',
    tag: '344bouon-lab-22',
    variant: 'premium',
  },
  // 【防音ケージカバー】ペット同居配信者向け
  'soundproof-cage-cover-k4': {
    type: 'amazon',
    slug: 'soundproof-cage-cover-k4',
    name: '防音ケージカバーIV 犬小屋工房K',
    description: '室内ケージにかぶせる防音カバー。防犯ベルで85dB→53dB程度（メーカー測定）。ロスナイ付き、国産天然木フレーム。',
    price: '¥209,638〜',
    image: 'https://m.media-amazon.com/images/I/71NEMZ245pL._AC_SL1370_.jpg',
    asin: 'B0756RD44W',
    tag: '344bouon-lab-22',
    variant: 'standard',
  },

  // 【吸音パネル】nitori-soundproof-acoustic-guide 用 (2026-09-18 追加)
  'nitori-acoustic-wall-panel': {
    type: 'link',
    slug: 'nitori-acoustic-wall-panel',
    name: 'ニトリ 吸音ウォールパネル 6枚セット',
    description: '30×80cmのMDFパネル×6枚セット。裏面がフェルトボードになっており吸音効果あり。ホームセンター感覚で買える手軽さで、配信部屋のマイク回り込み対策の入門用に。',
    badge: 'BUDGET-PICK',
    program: 'direct',
    url: 'https://www.nitori-net.jp/ec/product/4955872963990s/',
    variant: 'standard',
  },

  // 【光で知らせるチャイム】notice-outside-sounds-in-booth 用 (2026-10-15 追加)
  'wireless-chime-ohm-sound-sensor': {
    type: 'amazon',
    slug: 'wireless-chime-ohm-sound-sensor',
    name: 'オーム電機 monban CUBE II 音センサー送信機＋光フラッシュ電池式受信機 OCH-VOST-FBR25',
    description: '音を検知して光と音で知らせるワイヤレスチャイム。ヘッドホンや防音室の中でも、受信機の光フラッシュで呼び出しに気づける。',
    price: '¥3,800前後',
    image: 'https://m.media-amazon.com/images/I/71BBpcS72+L._AC_SL1500_.jpg',
    badge: 'LIGHT-ALERT',
    asin: 'B0GT2SX899',
    tag: '344bouon-lab-22',
    variant: 'standard',
  },

  // 【隙間テープ】ペット同居配信者向け
  'gap-tape-meicyan': {
    type: 'amazon',
    slug: 'gap-tape-meicyan',
    name: 'Meicyan 隙間テープ 防音・断熱 25mm×6m',
    description: 'ドア下・窓枠の隙間を埋め、鳴き声の音漏れ・外音侵入を軽減。',
    price: '¥500〜1,500',
    image: 'https://m.media-amazon.com/images/I/51Js0Q2M4+L._AC_SL1500_.jpg',
    asin: 'B096M2T5Z4',
    tag: '344bouon-lab-22',
    variant: 'standard',
  },
  // 【睡眠用耳栓】筆者が使っている（T-65 earplugs-for-sleep）
  'earplugs-djcong-quietfit': {
    type: 'amazon',
    slug: 'earplugs-djcong-quietfit',
    name: 'DJcong QuietFit 睡眠用耳栓',
    description: '筆者が寝るときに使っている睡眠用の耳栓。横向きで寝転んでも邪魔になりにくいタイプ。',
    asin: 'B0F1FYBV2G',
    tag: '344bouon-lab-22',
    variant: 'standard',
  },

  // ================================================
  // リフォームの見積もり（A8）。記事からは LeadOfferBox の枠 reform-estimate で呼ぶ
  // 案件を替えるときは src/data/leadOffers.ts の leadSlots を書き換える
  // ================================================
  'reform-hikaku-pro': {
    type: 'link',
    slug: 'reform-hikaku-pro',
    name: 'リフォーム比較プロ',
    description: '地域と条件を入れると、リフォーム会社を3〜4社紹介してもらえる見積もりの比較サービス。',
    program: 'a8',
    url: 'https://px.a8.net/svt/ejp?a8mat=4BGXII+SKZZM+46CI+5YJRM',
    pixelTag: '<img border="0" width="1" height="1" src="https://www16.a8.net/0.gif?a8mat=4BGXII+SKZZM+46CI+5YJRM" alt="">',
    variant: 'high-ticket',
  },

  // VR 記事（T-108、2026-12-06。星・価格はユーザーが Amazon で確認）
  'shiftall-mutalk-2': {
    type: 'amazon',
    slug: 'shiftall-mutalk-2',
    name: 'Shiftall mutalk 2（防音マイク）',
    description: '口元を覆って声を閉じ込めるワイヤレスの防音マイク。公称の消音量は-20dB以上、188g、VR用の脱着バンド付き。Amazonの星は2.5（2026年12月6日）で、息苦しさ・蒸れの声が多い。',
    price: '¥18,820前後',
    asin: 'B0DGX65FKR',
    tag: '344bouon-lab-22',
    variant: 'standard',
  },

  'mic-shield-aokeo-halo': {
    type: 'amazon',
    slug: 'mic-shield-aokeo-halo',
    name: 'Aokeo マイク用リフレクションフィルター（シールド）',
    description: 'マイクの後ろと横を吸音材で囲み、部屋の反響を拾いにくくするシールド。口を覆わないので息苦しさはない。声漏れそのものを止める道具ではない。',
    asin: 'B0CQXB33RJ',
    tag: '344bouon-lab-22',
    variant: 'standard',
  },

  'gym-mat-sino-20mm-4p': {
    type: 'amazon',
    slug: 'gym-mat-sino-20mm-4p',
    name: 'SINO ゴム製ジムマット 50×50cm 厚さ20mm 4枚セット',
    description: '並べると1m×1mになるゴム製マット4枚。商品名に防音・防振・衝撃吸収とあるが、数値は公表されていない。Amazonの星は4.2（2026年12月6日）。',
    price: '¥5,338前後（4枚）',
    asin: 'B0G48SVSY6',
    tag: '344bouon-lab-22',
    variant: 'standard',
  },

  // ポッドキャスト2人収録のマイク（2026-12-15。商品はユーザー指定、仕様は FIFINE 公式で確認。Amazon の価格・星は未確認）
  'fifine-k688ct': {
    type: 'amazon',
    slug: 'fifine-k688ct',
    name: 'FIFINE K688CT USB/XLRダイナミックマイク（単一指向性・アーム付き）',
    description: '正面の声を中心に拾う単一指向性のダイナミックマイク。USBならPCだけで録れ、XLRならオーディオインターフェースにつなげる。CS1アーム付きで、スタンドがなくても口元に寄せられる。XLRケーブルは別売り。',
    asin: 'B0DNJGTMBK',
    tag: '344bouon-lab-22',
    variant: 'standard',
  },

  // ポッドキャスト2人収録のオーディオインターフェース（2026-12-15。商品はユーザー指定、第4世代はユーザーが Amazon の商品ページで確認。価格・星は未確認）
  'focusrite-scarlett-2i2-4th': {
    type: 'amazon',
    slug: 'focusrite-scarlett-2i2-4th',
    name: 'Focusrite Scarlett 2i2 4th Gen（2入力のオーディオインターフェース）',
    description: 'マイク入力2つで、2人が1本ずつマイクをつなげる。ゲインは69dBで、音の小さいダイナミックマイクにも余裕がある。Auto Gain付き。ヘッドホン出力は1つなので、2人で聞くなら分配器が要る。',
    asin: 'B0C5JRTS3Y',
    tag: '344bouon-lab-22',
    variant: 'standard',
  },
};

/**
 * スラッグから商品情報を取得するユーティリティ
 */
export function getAffiliate(slug: string): AffiliateItem | undefined {
  return affiliates[slug];
}

/**
 * Amazon アソシエイトリンクを生成
 */
export function buildAmazonUrl(asin: string, tag: string): string {
  return `https://www.amazon.co.jp/dp/${asin}?tag=${tag}&linkCode=ogi&th=1&psc=1`;
}
