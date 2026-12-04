# Article: Basics (English)

Source: the "Basics" tab of "Megaminx PLL" on roudai.net (https://roudai.net/en/megaminx/megaminx-pll#basics). Generated from the article data; the text is the operator-reviewed English article.

Recognize cases by groups of pieces and by colors. Pairs, bars, and blocks also have "fake" versions.

## Pair

An edge and a corner are joined (2x1).

- Example: diagram of F1+ (rotate 4), colored stickers [18, 19, 20]. Draw with `node scripts/figure.mjs F1+ --rotate 4 --show 18,19,20`

## Fake pair

The edge's color is on the adjacent corner's sticker on the neighboring face. If the corner's colors were the other way around, it would be a pair.

- Example: diagram of A1+, colored stickers [18, 19, 20]. Draw with `node scripts/figure.mjs A1+ --show 18,19,20`

## Bar

A face's color runs in one straight line (3x1).

- Example: diagram of F1+ (rotate 3), colored stickers [16, 17, 18, 19, 20]. Draw with `node scripts/figure.mjs F1+ --rotate 3 --show 16,17,18,19,20`

## Fake bar

The edge's color is on the stickers of the corners on both sides, on the neighboring faces. If both corners' colors were the other way around, it would be a bar.

- Example: diagram of E1 (rotate 1), colored stickers [16, 17, 18, 19, 20]. Draw with `node scripts/figure.mjs E1 --rotate 1 --show 16,17,18,19,20`

## Block

On two adjacent faces, an edge, a corner, and an edge are joined (2x2).

- Example: diagram of A1+ (rotate 2), colored stickers [18, 19, 20, 21]. Draw with `node scripts/figure.mjs A1+ --rotate 2 --show 18,19,20,21`

## Fake block

Each of the two faces' edge colors is on the corner between them, on the sticker of the other face. If the corner's colors were the other way around, it would be a block.

- Example: diagram of Z1, colored stickers [18, 19, 20, 21]. Draw with `node scripts/figure.mjs Z1 --show 18,19,20,21`

## Headlights

The two corners at both ends of a face are the same color, and only the edge between them differs.

- Example: diagram of F1+, colored stickers [16, 17, 18, 19, 20]. Draw with `node scripts/figure.mjs F1+ --show 16,17,18,19,20`

## R block

One corner of the headlights forms a pair with the neighboring face's edge.

- Example: diagram of R1+, colored stickers [15, 16, 17, 18, 19, 20]. Draw with `node scripts/figure.mjs R1+ --show 15,16,17,18,19,20`

## Trivia: PLL probabilities

The 5 corners and the 5 edges of the U face can each be arranged in 60 ways. Treating the 5 directions of the final AUF as the same, there are 60 × 60 ÷ 5 = 720 states, each equally likely.

There are 151 Megaminx PLLs (152 including the skip). 142 of them each appear with the same probability of 5/720 = 1/144 (about 0.69%). On 3x3, the probability of getting a particular PLL such as the T-Perm is 1/18, so on Megaminx you meet any one case only one-eighth as often.

The other 9 cases (H1±, H2±, N2±, X1, X7±) have five-fold symmetry, looking the same after a fifth of a turn, so their probability is 1/720 (about 0.14%), the same as the skip.

That means half of all people still have not met one after 500 solves, and about 1 in 100 people still have not met it after more than 3000 solves.

With 10 cases including the skip at 1 way each and the remaining 142 cases at 5 ways each, 142 × 5 + 10 × 1 = 720, exactly the number of all states.
