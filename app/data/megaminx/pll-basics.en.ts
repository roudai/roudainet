/**
 * Megaminx PLL のページの「基礎知識」のタブの英語の文(007)。日本語は pll-basics.ts(例の図の指定もそちら)。
 * 行・枠・段落・例の図の数は日本語と同じにする(scripts/verify-i18n.mjs が確かめる)。例の図は label だけを書く
 */

/** 英語の枠の 1 つ。例の図は、日本語の枠の同じ位置の図に添えるラベルだけ */
export interface PllBasicsBoxEn {
  title: string
  paragraphs: string[]
  examples?: { label?: string }[]
}

/** タブの最初に載せる一言(pllBasicsIntro の英語) */
export const pllBasicsIntroEn: string[] = [
  'Recognize cases by groups of pieces and by colors. Pairs, bars, and blocks also have "fake" versions.',
]

/** 枠の行(pllBasics の英語) */
export const pllBasicsEn: ([PllBasicsBoxEn] | [PllBasicsBoxEn, PllBasicsBoxEn])[] = [
  [
    { title: 'Pair', paragraphs: ['An edge and a corner are joined (2x1).'], examples: [{}] },
    {
      title: 'Fake pair',
      paragraphs: [
        "The edge's color is on the adjacent corner's sticker on the neighboring face. If the corner's colors were the other way around, it would be a pair.",
      ],
      examples: [{}],
    },
  ],
  [
    { title: 'Bar', paragraphs: ["A face's color runs in one straight line (3x1)."], examples: [{}] },
    {
      title: 'Fake bar',
      paragraphs: [
        "The edge's color is on the stickers of the corners on both sides, on the neighboring faces. If both corners' colors were the other way around, it would be a bar.",
      ],
      examples: [{}],
    },
  ],
  [
    {
      title: 'Block',
      paragraphs: ['On two adjacent faces, an edge, a corner, and an edge are joined (2x2).'],
      examples: [{}],
    },
    {
      title: 'Fake block',
      paragraphs: [
        "Each of the two faces' edge colors is on the corner between them, on the sticker of the other face. If the corner's colors were the other way around, it would be a block.",
      ],
      examples: [{}],
    },
  ],
  [
    {
      title: 'Headlights',
      paragraphs: [
        'The two corners at both ends of a face are the same color, and only the edge between them differs.',
      ],
      examples: [{}],
    },
    {
      title: 'R block',
      paragraphs: ["One corner of the headlights forms a pair with the neighboring face's edge."],
      examples: [{}],
    },
  ],
  [
    {
      title: 'Trivia: PLL probabilities',
      paragraphs: [
        'The 5 corners and the 5 edges of the U face can each be arranged in 60 ways. Treating the 5 directions of the final AUF as the same, there are 60 × 60 ÷ 5 = 720 states, each equally likely.',
        'There are 151 Megaminx PLLs (152 including the skip). 142 of them each appear with the same probability of 5/720 = 1/144 (about 0.69%). On 3x3, the probability of getting a particular PLL such as the T-Perm is 1/18, so on Megaminx you meet any one case only one-eighth as often.',
        'The other 9 cases (H1±, H2±, N2±, X1, X7±) have five-fold symmetry, looking the same after a fifth of a turn, so their probability is 1/720 (about 0.14%), the same as the skip.',
        'That means half of all people still have not met one after 500 solves, and about 1 in 100 people still have not met it after more than 3000 solves.',
        'With 10 cases including the skip at 1 way each and the remaining 142 cases at 5 ways each, 142 × 5 + 10 × 1 = 720, exactly the number of all states.',
      ],
    },
  ],
]
