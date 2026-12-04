# 記事:覚える順の 27 段階

出典:roudai.net「Megaminx PLL」(https://roudai.net/megaminx/megaminx-pll)。覚える順は、さむぶろぐ「Megaminx PLL 全手順会議議事録」
前編(http://sumblog.net/archives/40859395.html)・後編(http://sumblog.net/archives/40977418.html)による。
段階ごとの詳しい中身(ケースの手順・判断基準・計算した特徴)は cases/ の各ファイル。

| 順 | 段階 | グループの説明 | ケース(覚える順) | ファイル |
| --- | --- | --- | --- | --- |
| 1 | F1 | 3x1 and 2x1(s) | F1+・F1- | cases/F1.md |
| 2 | A | 3 corner CP | A1+・A1-・A2+・A2- | cases/A.md |
| 3 | E | 4 corner CP | E1・E2・E3 | cases/E.md |
| 4 | H | 5 piece EP/CP | H1+・H1-・H2+・H2- | cases/H.md |
| 5 | U | 3 edge EP | U1+・U1-・U2+・U2- | cases/U.md |
| 6 | Z | 4 edge EP | Z1・Z2・Z3 | cases/Z.md |
| 7 | Q | 5 edge EP | Q1+・Q1-・Q2+・Q2- | cases/Q.md |
| 8 | D | 3x1 and 2x2 | D+・D- | cases/D.md |
| 9 | F2–5 | 3x1 and 2x1(s) | F3+・F2-・F2+・F3-・F4+・F5+・F4-・F5- | cases/F2-5.md |
| 10 | J | J block | J1+・J1-・J2+・J3+・J2-・J3- | cases/J.md |
| 11 | M | 2 3x1s | M | cases/M.md |
| 12 | N | 5 2x1s | N1+・N1-・N2+・N2- | cases/N.md |
| 13 | T | 2, 3 or 4 2x1s | T1・T2+・T2-・T3+・T3-・T4+・T4- | cases/T.md |
| 14 | V | 2x2 and 2x1 | V1+・V1-・V3+・V3-・V2+・V2-・V4+・V4- | cases/V.md |
| 15 | W | 2 2x2s | W | cases/W.md |
| 16 | Y | 2 2x1s in Y pattern and other stuff | Y1+・Y1-・Y2+・Y2-・Y3+・Y3- | cases/Y.md |
| 17 | B | Double R block | B1+・B1-・B2+・B2- | cases/B.md |
| 18 | R | R block and 2x1 | R1+・R3+・R2+・R4+・R1-・R3-・R2-・R4- | cases/R.md |
| 19 | P | R block | P1+・P2+・P1-・P2-・P3+・P4+・P3-・P4- | cases/P.md |
| 20 | S | 2 2x1s, not touching | S1+・S1-・S2+・S2-・S3+・S3-・S4+・S4-・S5+・S5-・S6+・S6- | cases/S.md |
| 21 | C | 2 2x1s touching | C1+・C1-・C2+・C2-・C3+・C3-・C4+・C4-・C5+・C5-・C6+・C6- | cases/C.md |
| 22 | G | 2x1 and headlights | G1+・G1-・G2+・G2- | cases/G.md |
| 23 | I | 2x1 | I1+・I2+・I1-・I2-・I3+・I3-・I4+・I5+・I4-・I5-・I6+・I6- | cases/I.md |
| 24 | K2 | 5 corner CP | K2+・K2- | cases/K2.md |
| 25 | L | Double headlights, no blocks | L1・L2・L3+・L3-・L4+・L4-・L5+・L6+・L5-・L6- | cases/L.md |
| 26 | K1 | 5 corner CP | K1+・K1- | cases/K1.md |
| 27 | X | No blocks or headlights | X1・X2・X3・X4・X5+・X5-・X6+・X6-・X7+・X7- | cases/X.md |

## 段階の説明(記事の各タブの冒頭の文)

- **F1**:Megaminx PLLでは一番短い7手のケース。1つのバーと2つのペアがある。手前のエッジの色が変わらないのでAUFも簡単。
- **A**:コーナー3点交換。3x3で言うA-Perm。A2の偽ペアのところが偽バーだったらWなので注意。
- **E**:コーナーの2点2点交換。3x3で言うE-Permだが、交換のパターンが3つある。ブロックが動かないのでAUFも簡単。
- **H**:コーナーがすべて揃っている、エッジの5点交換。Qもコーナーが揃っているが、Hはエッジがすべて同じだけ（H1は1つ隣、H2は2つ隣）移動する。すべてどの向きから回してもよく、出現確率はそれぞれ1/720しかない。
- **U**:エッジ3点交換。U2は偽ブロックがあったらMなので注意。
- **Z**:1つのバーがあり、4つのエッジを2点2点で交換する。
- **Q**:コーナーがすべて揃っている、エッジの5点交換。エッジの移動がHより複雑だが、その動き自体は意識する必要はない。U面単独での判断は結構厳しい。
- **D**:1つのバーとブロックが隣接している。
- **F2–5**:バーが1つあり、F2とF3はRブロック、F4とF5はペアとヘッドライトが1つずつある。パターンは8個あるが、すべての逆パターンがFの中で完結しており逆手順で回せる。
- **J**:ブロックの1面がバーに伸びた形があるものはすべてこれ。ここではJと同じ形のものをJブロック、左右反転のものを逆Jブロックと呼ぶ。
- **M**:バーが2つあるところはUと同じだが、バーが絡まない3つのパーツが偽ブロックになっている。
- **N**:5つのペアが連続して並んでいる。
- **T**:ペアが2から4つある。ペアが4つのT1を除き、1つのコーナーを挟んで隣り合う2つのペアがあればYとなる。
- **V**:1つのペアと1つのブロックがある。
- **W**:2つのブロックの位置関係はA2と同じだが、3点交換ではない。
- **Y**:ペアが2つ以上ある点でTと似ているが、1つのコーナーを挟んで隣り合う2つのペアがあれば、4つのペアがあるT1を除いてすべてYとなる。ここではこれをYペアと呼ぶ。
- **B**:(ここでの向きは、判断の向きではなく、手順を始める向きの話)Rブロックが2つある。手順はすべて手前と右上に2つのRブロックを置いた状態から始める。
- **R**:(向きは判断しやすいように置き方をそろえているだけで、必須ではない)Rブロック、ペア、ヘッドライトが1つずつある。ここでの判断はすべてRブロックを手前に持ってきた状態で行う。
- **P**:(向きは判断しやすいように置き方をそろえているだけで、必須ではない)Rブロックとヘッドライトがある。判断にはヘッドライトに絡む偽ブロックを使う。ここでの判断はすべてRブロックを手前に持ってきた状態で行う。
- **S**:2つのペアが、間にコーナーとエッジを1つずつ挟んである。ヘッドライトと同じ2つのコーナーで、その面ではなく隣の面の側のステッカーが同じ色になっているものを偽ヘッドライトと呼ぶ。
- **C**:隣接した2つのペアがある。
- **G**:1つのペアと2つのヘッドライトがある。これらの配置は共通で、偽ブロックの有無で判断する。
- **I**:(向きは判断しやすいように置き方をそろえているだけで、必須ではない)ペアが1つあり、それ以外にペアなどの塊が1つもない。ここでの判断はすべてペアを手前に持ってきた状態で行う。
- **K2**:(向きは判断しやすいように置き方をそろえているだけで、必須ではない)ヘッドライトが2つあり、偽ペアの場所で判断する。コーナー5点交換なので2Lookでも使う手順だが、Lとの判別が難しい。Lも含めて、左上と右下にヘッドライトを置いて判断する。
- **L**:(向きは判断しやすいように置き方をそろえているだけで、必須ではない)ヘッドライトが2つある。ここでは左上と右下にヘッドライトを置いて、偽ペアの場所で判断する。
- **K1**:ペアやブロックが1つもなく、判断基準としては実質Xと同じ。K2と同じくコーナー5点交換。
- **X**:ペアやブロックが1つもなく、偽ペアや偽ブロックだけで判断をしないといけないMegaminx PLLのまさにラスボス。

## Stage notes (English article)

Source: https://roudai.net/en/megaminx/megaminx-pll. Use this text when answering in English.

- **F1**: The shortest Megaminx PLL case, at 7 moves. There is one bar and two pairs. The color of the front edge does not change, so the AUF is easy too.
- **A**: Corner 3-cycle, like the A-Perm on 3x3. Be careful: if the fake pair in A2 were a fake bar, it would be W.
- **E**: Corner double swap, like the E-Perm on 3x3, but there are three swap patterns. The block does not move, so the AUF is easy too.
- **H**: All corners are solved, and the edges are 5-cycled. Q also has all corners solved, but in H every edge moves by the same amount (one over in H1, two over in H2). You can start any of them from any angle, and each appears with a probability of only 1/720.
- **U**: Edge 3-cycle. Be careful: U2 with a fake block is M.
- **Z**: There is one bar, and four edges are swapped as a double swap.
- **Q**: All corners are solved, and the edges are 5-cycled. The edges move in a more complex way than in H, but you do not need to think about the movement itself. Recognizing it from the U face alone is quite hard.
- **D**: One bar and a block are adjacent.
- **F2–5**: There is one bar; F2 and F3 have an R block, and F4 and F5 have one pair and one set of headlights. There are 8 patterns, but the inverse of every pattern is also in F, so you can use the inverse algorithms.
- **J**: Every case with a block extended on one side into a bar is here. Here, the shape like a J is called a J block, and its mirror image a mirrored J block.
- **M**: Two bars, like U, but the three pieces not involved with the bars form a fake block.
- **N**: Five pairs in a row.
- **T**: Two to four pairs. Except T1, which has four pairs, if two pairs are adjacent with one corner in between, it is Y.
- **V**: One pair and one block.
- **W**: The two blocks are placed as in A2, but it is not a 3-cycle.
- **Y**: Two or more pairs, like T, but if two pairs are adjacent with one corner in between, it is always Y, except T1 with four pairs. Here this is called a Y pair.
- **B**: (The orientation here is where the algorithm starts, not an orientation for recognition.) Two R blocks. Every algorithm starts with the two R blocks at the front and upper right.
- **R**: (The orientation is only a convention that makes recognition easier; it is not required.) One R block, one pair, and one set of headlights. All recognition here is done with the R block brought to the front.
- **P**: (The orientation is only a convention that makes recognition easier; it is not required.) An R block and headlights. Recognition uses the fake blocks attached to the headlights. All recognition here is done with the R block brought to the front.
- **S**: Two pairs with one corner and one edge between them. When the same two corners as in headlights match on the stickers on the neighboring faces instead of on that face, this is called fake headlights.
- **C**: Two adjacent pairs.
- **G**: One pair and two headlights. Their arrangement is the same in every case; recognize by whether there are fake blocks.
- **I**: (The orientation is only a convention that makes recognition easier; it is not required.) One pair, and no other groups such as pairs at all. All recognition here is done with the pair brought to the front.
- **K2**: (The orientation is only a convention that makes recognition easier; it is not required.) Two headlights; recognize by where the fake pairs are. It is a corner 5-cycle, so the algorithm is also used in 2-look, but it is hard to tell apart from L. For L as well, recognize with headlights on the upper left and lower right.
- **L**: (The orientation is only a convention that makes recognition easier; it is not required.) Two headlights. Here, put headlights on the upper left and lower right and recognize by where the fake pairs are.
- **K1**: No pairs or blocks at all; for recognition it is effectively the same as X. A corner 5-cycle, like K2.
- **X**: No pairs or blocks at all, so you have to recognize it from fake pairs and fake blocks alone: the true final boss of Megaminx PLL.
