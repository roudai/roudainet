<!-- 移植元: legacy/pages/bld/bld-method.vue -->
<script setup lang="ts">
import { useLang } from '~/i18n/lang'

const lang = useLang()
</script>

<template>
  <div>
    <template v-if="lang === 'ja'">
      <h2>ルービックキューブ目隠しの解法</h2>
      <p>
        ルービックキューブを目隠しで解く方法は、普通に解くのに最も一般的な「CFOP法」（LBL法）とは、根本的に全く異なる解法を用います。
      </p>
      <p>
        そのため、極端に言ってしまえば、目隠しで解くためには普通に解けるという事は必須事項ではありません。しかし、回し慣れていることは必要ですので、必然的にほとんどの人が普通に解くことから始めると思います（中には、目隠しで解くのは日本トップレベルでも普通に解くには中級レベル、という人もいます）。
      </p>

      <h2>目隠し解法の基本</h2>
      <p>
        いわゆるスピード解法と言われるCFOP法では、ルービックキューブを揃える過程を、Cross、F2L、OLL、PLLと細かいステップに分け、それぞれの過程で手順を回して揃えます。
      </p>
      <p>
        この方法では、F2Lが終わった時点でキューブを見てOLLを判断、手順を回し、OLLが終わった時点でキューブを見てPLLを判断、手順を回す、といった具合に、各ステップが終わるごとにキューブを見て、どのパターンに当てはまるかを判断し、その手順を回します。
      </p>
      <p>
        F2Lが完全に終わる前にどのOLLになるかを判断するいわゆる「先読み」といったテクニックはありますが、例えばOLLを始める前にPLLが何かを完全に判断できる人はおそらくいません。
      </p>
      <p>
        ましてや、最初からCROSS、F2L、OLL、PLLをすべて読み切って解くなんていう芸当は、まず不可能です。そこで、ルービックキューブを目隠しをして揃えるためには、
      </p>
      <ul>
        <li>各パーツ（エッジ・コーナーそれぞれ）が、どこにいけば良いか（揃えることができるか）を覚える</li>
        <li>目的のパーツ（通常3つセット）以外を動かさないようにパーツを移動する</li>
      </ul>
      <p>
        という方法で揃えていきます。解法はすべてエッジパートとコーナーパートに分けられ、その組み合わせが目隠しの解法となります。
      </p>

      <h2>各種解法</h2>
      <h3>EOEP + COCP</h3>
      <p>
        エッジ・コーナーそれぞれを、まず向きを合わせ(Edge(Corner) Orientation)、その後場所を合わせる(Edge(Corner)
        Permutation)というものです。ルービックキューブを目隠しで揃えるということが世界に広まったときに、最初に提案されたのがこの方法です。
      </p>
      <p>
        この解法は、考え方自体が分かりやすい、覚える手順が少なくて済むといった利点はありますが、記憶時に向き、場所を別々に覚えるため、
      </p>
      <ul>
        <li>最低でも同じパーツを2巡して記憶する必要がある。</li>
        <li>ステップが多いため、手数が多くなる。</li>
      </ul>
      <p>といったデメリットがあり、今の時代に目隠しを始めるにおいて、この解法を選ぶ理由は全くありません。</p>
      <p>
        しかし、場所移動のない単純なEO・COの手順は次に述べる解法でも有用になる場合も多いため、その解法自体を知っていることは大きな利点になります。
      </p>

      <h3>M2 + R2</h3>
      <p>
        Stefan Pochmannが2007年に提唱した解法です(<a href="https://www.stefan-pochmann.info/spocc/blindsolving/M2R2/"
          >M2/R2 blindcubing methods</a
        >)。
      </p>
      <p>
        EOEP +
        COCPと違い、現在主流となっている向きと位置を同時に揃える方法の基礎となった解法です。エッジをM2法、コーナーをR2法と言われる方法で揃えます。必要な手順も少なく、目隠しで解くのに問題となるパリティ処理も簡単で、非常に優れた解法です。
      </p>
      <p>しかし、特にR2法については例外パターンが多く、手順を覚えるのが少し大変です。</p>

      <h3>M2 + COCP</h3>
      <p>
        エッジをM2法で、コーナーをCOCP法で解く、ハイブリッド方式です。コーナーをCOCPで解くデメリットはありますが、比較的分かりやすい解法のため、一時スタンダードな解法とされていました。
      </p>
      <p>しかし、やはり目隠し競技のスピード化に伴い、COCPは今では推奨されません。</p>

      <h3>M2 + Old Pochmann （おすすめ！）</h3>
      <p>
        エッジをM2法で、コーナーをOld
        Pochmann法で解く方法です。BLDを始めるにおいて、もっともスタンダードと言って良い方法です。
      </p>
      <p>
        Old Pochmann法は、前述のR2法よりも前にStefan
        Pochmannが提案したものですが、覚える手順がほとんどなく、またM2法と組み合わせることでパリティ（後述）の処理も簡単にすることができます。
      </p>

      <h3>3cycle</h3>
      <p>
        目隠し競技で国内・世界トップレベル（具体的には記憶時間込みで50秒未満程度）を目指すのであれば、必須である解法です。
      </p>
      <p>
        しかし、手順が非常に多い（エッジ・コーナー合わせて500以上（！））ことから、習得が難しく、いきなりここから始めるのはおすすめできません。
        しかし、コミュテーターという概念を理解すれば手順すべてを丸暗記する必要もないことから、習得をしている人からすれば、言われるほど難しいものではないという人もいます。
      </p>
      <h2>パリティとは</h2>
      <p>目隠しで解くうえで、「パリティ」という言葉が必ずでてきます。</p>
      <p>
        「目隠し解法の基本」の中で、エッジ・コーナーをそれぞれパーツを動かして揃えていくと説明しました。ルービックキューブがある程度解ける人なら理解していることと思いますが、ルービックキューブでは「3つのパーツだけの交換」は可能（PLLでのU-Perm、A-Perm等）ですが、「2つのパーツだけの交換」は不可能です。
      </p>
      <p>
        しかし、エッジの3点交換をしていくと、最終的に2つのエッジの交換だけが残ることがあります。その状態のことを、「パリティがある」といいます。
      </p>
      <p>
        では不可能であるはずの2点交換をどのように解消するかというと、エッジに2点交換が残る場合には、コーナーにも必ず2点交換が残ります。そして、エッジ2点＋コーナー2点の交換であれば、これは可能です（PLLでのJ-Perm、Y-Perm等）。
      </p>

      <p>
        パリティがあるかないかの確率は完全に五分五分ですので、このパリティ処理をどのように行うかは、目隠しで解くうえでとても重要な要素になります。
      </p>
    </template>
    <template v-else>
      <h2>Blindfolded Methods for the Rubik's Cube</h2>
      <p>
        Solving the Rubik's Cube blindfolded uses methods that are fundamentally different from "CFOP" (or LBL), the
        most common way to solve it normally.
      </p>
      <p>
        So, strictly speaking, you do not need to be able to solve the cube normally in order to solve it blindfolded.
        However, you do need to be comfortable turning the cube, so most people naturally start by learning to solve it
        normally (some people are top-level in Japan at blindfolded solving but only intermediate at normal solving).
      </p>

      <h2>The basics of blindfolded solving</h2>
      <p>
        CFOP, the so-called speed method, splits solving the Rubik's Cube into small steps (Cross, F2L, OLL, and PLL)
        and solves each step with algorithms.
      </p>
      <p>
        With this method, you look at the cube after F2L to recognize the OLL and perform it, then look at the cube
        after OLL to recognize the PLL and perform it. In other words, after each step you look at the cube, recognize
        which case it is, and perform that algorithm.
      </p>
      <p>
        There are techniques such as "look-ahead," where you recognize the OLL before F2L is completely finished, but
        probably nobody can fully recognize the PLL before starting OLL, for example.
      </p>
      <p>
        Reading through Cross, F2L, OLL, and PLL all at once from the start is practically impossible. So, to solve the
        Rubik's Cube blindfolded, you
      </p>
      <ul>
        <li>memorize where each piece (each edge and corner) needs to go (where it can be solved)</li>
        <li>move the pieces without moving anything other than the target pieces (usually a set of three)</li>
      </ul>
      <p>
        Every method is split into an edge part and a corner part, and a blindfolded method is a combination of the two.
      </p>

      <h2>Methods</h2>
      <h3>EOEP + COCP</h3>
      <p>
        For both edges and corners, you first orient them (Edge (Corner) Orientation) and then permute them (Edge
        (Corner) Permutation). This was the first method proposed when blindfolded solving spread around the world.
      </p>
      <p>
        This method is easy to understand and needs only a few algorithms, but because you memorize orientation and
        permutation separately,
      </p>
      <ul>
        <li>you have to go through the same pieces at least twice when memorizing.</li>
        <li>there are many steps, so the move count is high.</li>
      </ul>
      <p>
        Because of these drawbacks, there is no reason at all to choose this method if you start blindfolded solving
        today.
      </p>
      <p>
        However, simple EO and CO algorithms that do not move pieces are often useful in the methods described below, so
        knowing them is a big advantage.
      </p>

      <h3>M2 + R2</h3>
      <p>
        A method proposed by Stefan Pochmann in 2007 (<a
          href="https://www.stefan-pochmann.info/spocc/blindsolving/M2R2/"
          >M2/R2 blindcubing methods</a
        >).
      </p>
      <p>
        Unlike EOEP + COCP, it became the basis of today's mainstream methods, which orient and permute pieces at the
        same time. Edges are solved with the M2 method and corners with the R2 method. It needs few algorithms, and
        parity, which is a problem in blindfolded solving, is easy to handle, so it is an excellent method.
      </p>
      <p>However, the R2 method in particular has many special cases, so learning its algorithms takes some effort.</p>

      <h3>M2 + COCP</h3>
      <p>
        A hybrid that solves edges with M2 and corners with COCP. Solving corners with COCP has drawbacks, but the
        method is relatively easy to understand, so it was once considered the standard.
      </p>
      <p>However, as blindfolded solving has become faster, COCP is no longer recommended.</p>

      <h3>M2 + Old Pochmann (recommended!)</h3>
      <p>
        Edges are solved with M2 and corners with the Old Pochmann method. This is arguably the most standard method for
        getting started with BLD.
      </p>
      <p>
        The Old Pochmann method was proposed by Stefan Pochmann before the R2 method mentioned above. It needs almost no
        algorithms, and combined with M2, parity (explained below) is also easy to handle.
      </p>

      <h3>3-cycle</h3>
      <p>
        This method is essential if you aim for the top level in Japan or the world (specifically, under about 50
        seconds including memorization).
      </p>
      <p>
        However, it has a huge number of algorithms (more than 500 for edges and corners combined (!)), so it is hard to
        learn and not recommended as a starting point. Still, once you understand the idea of commutators, you do not
        need to memorize every algorithm, so some people who have learned it say it is not as hard as people say.
      </p>
      <h2>What is parity?</h2>
      <p>When solving blindfolded, you will always come across the word "parity."</p>
      <p>
        In "The basics of blindfolded solving," I explained that you solve the cube by moving edges and corners. As
        anyone who can solve the Rubik's Cube to some extent knows, on the Rubik's Cube "swapping only three pieces" is
        possible (as in U-Perm or A-Perm in PLL), but "swapping only two pieces" is impossible.
      </p>
      <p>
        However, as you keep doing 3-cycles of edges, you may end up with just a swap of two edges left. This situation
        is called "having parity."
      </p>
      <p>
        So how do you resolve a swap of two that should be impossible? When two edges remain swapped, two corners are
        always swapped too. And swapping two edges plus two corners is possible (as in J-Perm or Y-Perm in PLL).
      </p>

      <p>Parity occurs exactly half the time, so how you handle it is a very important part of blindfolded solving.</p>
    </template>
  </div>
</template>
