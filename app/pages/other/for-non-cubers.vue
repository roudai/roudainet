<!-- 移植元: legacy/pages/other/for-non-cubers.vue -->
<script setup lang="ts">
import { useLang } from '~/i18n/lang'

const lang = useLang()
</script>

<template>
  <div>
    <template v-if="lang === 'ja'">
      <h2>ルービックキューブの早解きについて知らない方々に知っておいて欲しいこと</h2>
      <p>
        このページの元ネタは、アメリカ在住の日本人キューバー、<a
          href="http://www.cubefreak.net/articles/fornoncubers.php"
          >Mackyの記事</a
        >です。
      </p>

      <h3>キューバー（キュービスト）について</h3>
      <ul>
        <li>ルービックキューブの愛好家のことを、私達は「キューバー」または「キュービスト」と呼びます。</li>
        <li>
          キューバーは、ルービックキューブを解くことが好きです。それはただの趣味であったり、人によってはアイデンティティの一部でさえあります。国際的な組織が公式大会を運営し、世界中様々な言語でコミュニティーが展開されています。どうか、おかしな趣味だと一笑しないであげてください。
        </li>
        <li>
          私達は、キューブの回し心地を追求するために、とても努力しています。それらを取ったり、放り投げたりしないでください。
        </li>
        <li>
          学生ほどにもなれば、ルービックキューブの解き方を学ぶことは十分できます。ルールに従ってひとつひとつ手順を踏んでいき、いくつかの動かし方を学習すれば、ルービックキューブは解くことができます。
        </li>
        <li>
          ルービックキューブに数学的にアプローチすることはもちろん可能ですが、多くの解法は数学的な知識は全く必要なく、直感的に解くことができます。
        </li>
        <li>
          キューバーの中には数学や科学が好きな人はたしかにいますが、それはルービックキューブを解くうえでなんの役にも立ちません。
        </li>
      </ul>

      <h3>ルービックキューブの早解きについて</h3>
      <ul>
        <li>
          キューブを解くためにステッカーを剥がしたりは絶対にしないで下さい。キューブがだめになってしまいますし、そういった冗談は聞き飽きています。
        </li>
        <li>
          ルービックキューブを常に5秒で解ける人は世の中にはいません。もしあなたの友達や、道端、テレビ、YouTube等で5秒ほどで揃えている人がいるとしたら、それはズルをしているか、とてつもなくラッキーな場合だけです。
        </li>
        <li>
          ルービックキューブは最大でも20手で揃えられると言われていますが、通常早解きをする場合には、だいたい50手以上はかかります。30手以下で揃えたりするためには、1時間ほど試行錯誤する必要があり、またそれでも30手以下で揃えられるとは限りません。
        </li>
        <li>
          キューブを適当に回していて偶然すべてが揃う確率は、数十億円の宝くじをあてるよりももっと低いです。3日間回し続けたとしても、揃うことは絶対にないでしょう。
        </li>
      </ul>

      <h3>ルービックキューブを解くのを見るときに</h3>
      <ul>
        <li>私達がキューブを見ずに回しているときには、次の可能性が考えられます。</li>
        <ul>
          <li>まずひとつは、ただ崩しているだけのときです。キューブを触っているうち、半分ほどはこの時間です。</li>
          <li>
            もうひとつは、あまりキューブを見ていなくても、揃えている場合があります。一般的な早解きの解法では、途中でたった7回見るだけで、揃えることができます。真剣に解くときにはずっとキューブを見ていますが、気軽に解く場合には、よそ見をしながらでも解くことができるのです。
          </li>
        </ul>
        <li>
          実はルービックキューブは、目隠しをしてでも解くことができます。そのためにはもちろん、事前に記憶の時間がいくらか必要ですが、決して手触りで解いたりしているわけではありません。
        </li>
        <li>
          キューブを解いているときに、一部のパーツが飛び出してしまうことがあります（これをPOPと呼びます）。これをはめて元に戻すことは、ズルではありません。また、戻すときに元通りの向きに戻さないと、解くことが不可能な状態になってしまいます。解いているうちにそれに気付き、もう一度パーツをはめ直すことがありますが、これも許してください。実際、パーツを外してズルをして解くよりも、普通に解く方がよっぽど早いのです。
        </li>
      </ul>

      <h3>ルービックキューブを崩すときに</h3>
      <ul>
        <li>私達の真似をして、速く回そうとしないで下さい。ゆっくりと崩してもらって大丈夫です。</li>
        <li>
          キューブを落とさないようにして下さい。キューブを落としてしまうと、壊れてしまったり、回し心地が変わってしまったりしてしまいます。私達はキューブを大事にしています。
        </li>
        <li>
          すべての色を離そうとする必要はありません。もし隣同士同じ色のところがあったとしても、それは十分に崩されています。
        </li>
        <li>
          崩しているのを私達が見ることは、キューブを解くときのヒントには全くなりません。私達からキューブを隠そうと後ろに手をまわして崩したりすると、キューブを落とさないかとても心配です。
        </li>
        <li>だいたい25～30回程度回せば、十分に崩れます。それ以上回しても、もっと難しくなるということはありません。</li>
        <li>公式ルールでは、解き始める前に15秒間までキューブを見る時間が与えられます。できればその時間を下さい。</li>
      </ul>
    </template>
    <template v-else>
      <h2>What We'd Like People Unfamiliar with Speedcubing to Know</h2>
      <p>
        This page is based on
        <a href="http://www.cubefreak.net/articles/fornoncubers.php">an article by Macky</a>, a Japanese cuber living in
        the United States.
      </p>

      <h3>About cubers (cubists)</h3>
      <ul>
        <li>We call Rubik's Cube enthusiasts "cubers" or "cubists."</li>
        <li>
          Cubers like solving the Rubik's Cube. For some it is just a hobby; for others it is even part of their
          identity. An international organization runs official competitions, and there are communities around the world
          in many languages. Please don't laugh it off as a strange hobby.
        </li>
        <li>We work very hard to make our cubes turn the way we like. Please don't take them away or throw them.</li>
        <li>
          Anyone old enough to be a student can learn how to solve the Rubik's Cube. If you follow the rules step by
          step and learn a few move sequences, you can solve it.
        </li>
        <li>
          You can of course approach the Rubik's Cube mathematically, but most methods need no mathematical knowledge at
          all and can be solved intuitively.
        </li>
        <li>Some cubers do like math and science, but that is no help at all in solving the Rubik's Cube.</li>
      </ul>

      <h3>About speedsolving the Rubik's Cube</h3>
      <ul>
        <li>
          Please never peel off the stickers to solve the cube. It ruins the cube, and we are tired of hearing that
          joke.
        </li>
        <li>
          Nobody in the world can always solve the Rubik's Cube in 5 seconds. If your friend, someone on the street, on
          TV, or on YouTube solves it in about 5 seconds, they are either cheating or extremely lucky.
        </li>
        <li>
          It is said that the Rubik's Cube can always be solved in at most 20 moves, but speedsolving usually takes
          about 50 moves or more. Solving in 30 moves or fewer takes about an hour of trial and error, and even then it
          is not guaranteed.
        </li>
        <li>
          The chance of solving the cube by accident while turning it randomly is lower than winning a lottery worth
          billions. Even if you kept turning it for three days, it would never be solved.
        </li>
      </ul>

      <h3>When you watch us solve</h3>
      <ul>
        <li>When we turn the cube without looking at it, there are a few possibilities.</li>
        <ul>
          <li>
            One is that we are just scrambling it. About half the time we are handling a cube, this is what we are
            doing.
          </li>
          <li>
            The other is that we may be solving it even without looking at it much. With a common speedsolving method,
            you only need to look about 7 times during the solve. When we solve seriously we look at the cube the whole
            time, but when solving casually we can solve it while looking elsewhere.
          </li>
        </ul>
        <li>
          In fact, the Rubik's Cube can even be solved blindfolded. Of course, that needs some time to memorize
          beforehand, but we are never solving it by touch.
        </li>
        <li>
          Sometimes a piece pops out while we are solving (we call this a "pop"). Putting it back is not cheating. Also,
          if it isn't put back in its original orientation, the cube becomes unsolvable. We may notice this partway and
          put the piece back in again; please forgive that too. In fact, solving normally is much faster than cheating
          by taking pieces out.
        </li>
      </ul>

      <h3>When you scramble the cube</h3>
      <ul>
        <li>Please don't try to turn fast like us. It is fine to scramble slowly.</li>
        <li>
          Please don't drop the cube. Dropping it can break it or change how it turns. We take good care of our cubes.
        </li>
        <li>
          You don't need to separate every color. Even if some neighboring stickers have the same color, it is scrambled
          enough.
        </li>
        <li>
          Watching you scramble gives us no hints at all for solving. If you scramble behind your back to hide the cube
          from us, we will be very worried that you'll drop it.
        </li>
        <li>About 25 to 30 turns is enough to scramble it. Turning more does not make it any harder.</li>
        <li>
          Under the official rules, you get up to 15 seconds to inspect the cube before solving. If you can, please give
          us that time.
        </li>
      </ul>
    </template>
  </div>
</template>
