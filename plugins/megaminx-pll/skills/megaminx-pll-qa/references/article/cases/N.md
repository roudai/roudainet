# 段階 N

出典:roudai.net「Megaminx PLL」の「N」タブ(https://roudai.net/megaminx/megaminx-pll#N)。記事のデータから生成したもの。
英語の記事:https://roudai.net/en/megaminx/megaminx-pll#N(英語で答えるときは、各ケースの「Recognition (English article)」と図の English label を使う)
「記事」の項は記事の文章そのまま、「計算」の項は megaminx-image で計算したもの(ケースの図と同じ向き、rotate 0)。
手数の数え方と逆のケースの意味は summary.md。

段階の説明(記事):5つのペアが連続して並んでいる。

## N1+

- グループ:N(5 2x1s)。段階 N の 1 番目に覚える
- 手順:`R U2 R' F' R U R' U' R' F R2 U2' R'`
- ケースを作る手順(揃った状態から):`(U2') R2 U R' U R U' R U2 R2' U' R2 U' R' U' R' U R'`
- 手数:13 手
- 逆のケース(この手順の逆手順で揃うケース):自分自身
- 回し終わった後の U(手順の本体を回し始める向きで、手前のエッジがどの面の色かで決まる):手前の面の色 → 要らない、右下の面(手前の右隣)の色 → U'、右上の面の色 → U2'、左上の面の色 → U2、左下の面(手前の左隣)の色 → U

### 記事の判断基準

各面で、エッジと右のコーナーがペアになっている。ペアが1つだけ揃っていれば、そのペアを左下に持ってくる。2つ揃っていれば、隣り合った揃っていない2つのペアのうち隣の面と同じ色のペアを左下に持ってくる。

### Recognition (English article)

On each face, the edge forms a pair with the right corner. If only one pair is solved, bring that pair to the lower left. If two are solved, of the two adjacent unsolved pairs, bring the one that matches the neighboring face to the lower left.

### 記事の判断の図

0. 注釈「開始の向き」(English label: "Starting orientation")。色を残すステッカー [15, 16, 17]。図に収まる特徴(計算):ペア(左下の面の右側)。描くなら `node scripts/figure.mjs N1+ --mark 0`

### 計算:図の特徴

ブロック・バーの外のペア:5 個

- ペア:左上の面の右側  show [12, 13, 14]
- 偽ヘッドライト:左上の面  show [25, 14]
- ペア:左下の面の右側  show [15, 16, 17]
- ペア:下(手前)の面の右側  show [18, 19, 20]
- ペア:右下の面の右側  show [21, 22, 23]
- 偽ヘッドライト:右下の面  show [19, 23]
- ペア:右上の面の右側  show [24, 25, 11]

### 計算:ピースの動き

揃えるには、手順のあと U を 0 回分ずれている状態として数えた(AUF を除いた動き)。「X → Y」は、図で X にあるピースが揃ったときに Y へ行くこと。

- コーナー:左上 → 右上 → 左下 → 左上(動かない:上・右下)
- エッジ:左上の面のエッジ → 右下の面のエッジ → 左下の面のエッジ → 左上の面のエッジ(動かない:下(手前)・右上)

## N1-

- グループ:N(5 2x1s)。段階 N の 2 番目に覚える
- 手順:`R' U2 R' U2' R U' R' U2' R U2 R`
- ケースを作る手順(揃った状態から):`R' U' R U R2' U2' R2 U' R2' U2' R2' U2 R2' U R2 U2 R' (U')`
- 手数:11 手
- 逆のケース(この手順の逆手順で揃うケース):自分自身
- 回し終わった後の U(手順の本体を回し始める向きで、手前のエッジがどの面の色かで決まる):左下の面(手前の左隣)の色 → 要らない、手前の面の色 → U'、右下の面(手前の右隣)の色 → U2'、右上の面の色 → U2、左上の面の色 → U

### 記事の判断基準

各面で、エッジと左のコーナーがペアになっている。ペアが1つだけ揃っていれば、そのペアを右下に持ってくる。2つ揃っていれば、隣り合った揃っていない2つのペアのうち隣の面と同じ色のペアを右下に持ってくる。

### Recognition (English article)

On each face, the edge forms a pair with the left corner. If only one pair is solved, bring that pair to the lower right. If two are solved, of the two adjacent unsolved pairs, bring the one that matches the neighboring face to the lower right.

### 記事の判断の図

0. 注釈「開始の向き」(English label: "Starting orientation")。色を残すステッカー [19, 20, 21]。図に収まる特徴(計算):ペア(右下の面の左側)。描くなら `node scripts/figure.mjs N1- --mark 0`

### 計算:図の特徴

ブロック・バーの外のペア:5 個

- ペア:左上の面の左側  show [25, 11, 12]
- ペア:左下の面の左側  show [13, 14, 15]
- 偽ヘッドライト:左下の面  show [13, 17]
- ペア:下(手前)の面の左側  show [16, 17, 18]
- ペア:右下の面の左側  show [19, 20, 21]
- ペア:右上の面の左側  show [22, 23, 24]
- 偽ヘッドライト:右上の面  show [22, 11]

### 計算:ピースの動き

揃えるには、手順のあと U を 1 回分ずれている状態として数えた(AUF を除いた動き)。「X → Y」は、図で X にあるピースが揃ったときに Y へ行くこと。

- コーナー:左上 → 右下 → 右上 → 左上(動かない:上・左下)
- エッジ:左下の面のエッジ → 右下の面のエッジ → 右上の面のエッジ → 左下の面のエッジ(動かない:左上・下(手前))

## N2+

- グループ:N(5 2x1s)。段階 N の 3 番目に覚える
- 手順:`R L U2 L' U R' L U' R U2 L' U2 R'`
- ケースを作る手順(揃った状態から):`R U2' R U2 R2' U' R2 U R2' U' R2 U' R2' U2' R U2 R' (U')`
- 手数:13 手
- 逆のケース(この手順の逆手順で揃うケース):自分自身
- 回し終わった後の U(手順の本体を回し始める向きで、手前のエッジがどの面の色かで決まる):左下の面(手前の左隣)の色 → 要らない、手前の面の色 → U'、右下の面(手前の右隣)の色 → U2'、右上の面の色 → U2、左上の面の色 → U
- 5 回対称(U で回しても同じ形)のため、出る確率は 1/720

### 記事の判断基準

各面で、エッジと右のコーナーがペアになっている。N1+と似ているが、すべての辺で左右側面のコーナーが同じ色。またはどの向きでも1つのエッジが揃っている。どこから回してもよい。

### Recognition (English article)

On each face, the edge forms a pair with the right corner. Similar to N1+, but on every side the corners on the left and right side faces are the same color. Or, from any angle, one edge is solved. You can start from any angle.

### 記事の判断の図

0. 注釈「同じ色」(English label: "Same color")。色を残すステッカー [16, 20]。図に収まる特徴(計算):偽ヘッドライト(下(手前)の面)。描くなら `node scripts/figure.mjs N2+ --mark 0`

### 計算:図の特徴

ブロック・バーの外のペア:5 個

- ペア:左上の面の右側  show [12, 13, 14]
- 偽ヘッドライト:左上の面  show [25, 14]
- ペア:左下の面の右側  show [15, 16, 17]
- 偽ヘッドライト:左下の面  show [13, 17]
- ペア:下(手前)の面の右側  show [18, 19, 20]
- 偽ヘッドライト:下(手前)の面  show [16, 20]
- ペア:右下の面の右側  show [21, 22, 23]
- 偽ヘッドライト:右下の面  show [19, 23]
- ペア:右上の面の右側  show [24, 25, 11]
- 偽ヘッドライト:右上の面  show [22, 11]

### 計算:ピースの動き

揃えるには、手順のあと U を 0 回分ずれている状態として数えた(AUF を除いた動き)。「X → Y」は、図で X にあるピースが揃ったときに Y へ行くこと。

- コーナー:左上 ↔ 右上、左下 ↔ 右下(動かない:上)
- エッジ:左上の面のエッジ ↔ 右下の面のエッジ、左下の面のエッジ ↔ 下(手前)の面のエッジ(動かない:右上)

## N2-

- グループ:N(5 2x1s)。段階 N の 4 番目に覚える
- 手順:`R' U2 R U2' R2' U' R2 U' R2' U R2 U' R2' U2 R U2' R`
- ケースを作る手順(揃った状態から):`R2 U2' R' U2 R2' U2' R2' U R2 U' R2' U' R' U2 R2' U R2' U2 R2' (U)`
- 手数:17 手
- 逆のケース(この手順の逆手順で揃うケース):自分自身
- 回し終わった後の U(手順の本体を回し始める向きで、手前のエッジがどの面の色かで決まる):右下の面(手前の右隣)の色 → 要らない、右上の面の色 → U'、左上の面の色 → U2'、左下の面(手前の左隣)の色 → U2、手前の面の色 → U
- 5 回対称(U で回しても同じ形)のため、出る確率は 1/720

### 記事の判断基準

各面で、エッジと左のコーナーがペアになっている。N1-と似ており、N1-との見分け方はN2+と一緒。同じくどこから回してもよい。

### Recognition (English article)

On each face, the edge forms a pair with the left corner. Similar to N1-, and told apart from N1- the same way as N2+. You can also start it from any angle.

### 記事の判断の図

0. 注釈「同じ色」(English label: "Same color")。色を残すステッカー [16, 20]。図に収まる特徴(計算):偽ヘッドライト(下(手前)の面)。描くなら `node scripts/figure.mjs N2- --mark 0`

### 計算:図の特徴

ブロック・バーの外のペア:5 個

- ペア:左上の面の左側  show [25, 11, 12]
- 偽ヘッドライト:左上の面  show [25, 14]
- ペア:左下の面の左側  show [13, 14, 15]
- 偽ヘッドライト:左下の面  show [13, 17]
- ペア:下(手前)の面の左側  show [16, 17, 18]
- 偽ヘッドライト:下(手前)の面  show [16, 20]
- ペア:右下の面の左側  show [19, 20, 21]
- 偽ヘッドライト:右下の面  show [19, 23]
- ペア:右上の面の左側  show [22, 23, 24]
- 偽ヘッドライト:右上の面  show [22, 11]

### 計算:ピースの動き

揃えるには、手順のあと U を 0 回分ずれている状態として数えた(AUF を除いた動き)。「X → Y」は、図で X にあるピースが揃ったときに Y へ行くこと。

- コーナー:左上 ↔ 右上、左下 ↔ 右下(動かない:上)
- エッジ:左下の面のエッジ ↔ 右上の面のエッジ、下(手前)の面のエッジ ↔ 右下の面のエッジ(動かない:左上)
