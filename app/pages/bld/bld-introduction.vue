<!-- 移植元: legacy/pages/bld/bld-introduction.vue -->
<script setup lang="ts">
import { useLang } from '~/i18n/lang'

const lang = useLang()
</script>

<template>
  <div>
    <template v-if="lang === 'ja'">
      <h2>ルービックキューブを目隠しで揃えるには</h2>
      <p>
        テレビやYoutubeで見たことがあるように、ルービックキューブを目隠しをして解いてみたい！という人のためのページ。
      </p>

      <h3>目隠しをして揃えることは難しいのか？</h3>
      <p>
        普通に解くことさえ難しいルービックキューブを、すべて記憶して、目隠しをして解くなんて、初めて見たときにはまるで手品のように思えることでしょう。
      </p>
      <p>
        しかし、ルービックキューブを目隠しをして解くことは、決して手品ではありませんし、練習次第で誰でも可能なことです。
      </p>

      <h3>記憶量</h3>
      <p>
        ルービックキューブの配置をすべて覚えて、見ずに揃えるなんて、いったいどれだけ多くのことを暗記しないといけないんだ？と、誰しもが思います。
      </p>
      <p>
        ルービックキューブを目隠しをして解くには、崩れている状態によっても多少前後しますが、だいたい「<b>20文字前後のランダムなひらがな</b>（またはアルファベット、数字等なんでも良い）」を、<b>数十秒～数分間</b>覚えている必要があります。とてつもなく多いと感じましたか？ルービックキューブの複雑さを考えると、思ったよりは少ないのではないでしょうか。
      </p>
      <p>
        これを例えば、2文字をひと固まりとして（例えば、「い」「す」の2文字を覚えるのなら、「椅子」を思い浮かべる、等）覚えるなどのテクニックを使えば、10個の言葉を覚えれば良いことになります。20文字を覚えるというのは、訓練次第で十分可能な範囲です。
      </p>
      <p>
        ちなみに、目隠し競技の世界トップレベルともなると、この約20文字を、「一読で」「10秒未満で」記憶します。これは、さすがに凄いですね。
      </p>

      <h3>最低限必要な素養</h3>
      <p>
        誰でもできる、と言っても、やはり最低限必要な素養というものがあります。それは、<b>ルービックキューブを回すことに慣れていること</b>です。
      </p>
      <p>
        ルービックキューブを目隠しで解くには、「覚えてから解く」というよりも、「忘れる前に解く」といったほうが正しいと思います。
      </p>
      <p>
        前項で紹介したように、ルービックキューブを目隠しで解くためには、20文字前後の文字列を、解き終わるまで覚えている必要があります（正確には解き終わった部分から忘れていっても良い）。
      </p>
      <p>
        これを、例えば解き終わるまでに200回回す必要があるとすると、1秒に1回転しか回せない人であれば、3分以上それを覚えている必要があります。しかし、1秒間に3回転回せる人であれば、1分ちょっと覚えていれば解くことができます。回すのが速ければ速いほど、記憶している時間が短くていいので、有利なのです。
      </p>
      <p>
        このレベルのだいたいの目安としては、キューブを回すのに（初心者のように面を掴んで回すのではなく）指を使って回すことができるレベル、ということで、最低でも<b>普通に揃えて1分程度</b>で揃えられるレベル、<b>できれば30秒</b>ほどで解ければ望ましい、と私は考えます。
      </p>
      <p>
        ルービックキューブを30秒で揃えるというのは、決して「楽に」到達できるレベルではありませんが、はっきり言って練習すれば誰でも到達できるレベルと言えます（小学生低学年程度でも達成している子供はたくさんいます）。
      </p>
      <p>普通の解法と、目隠しの解法は大きく異なるので、覚えている手順数はあまり問題ではありません。</p>

      <h3>まとめ</h3>
      <p>ここまで読んで、少しは「自分も目隠しをして揃えることができるかもしれない」と思えてもらえたでしょうか。</p>
      <p>
        と、ここまで「<a href="https://togetter.com/li/135461">これであなたもルービックキューブを目隠しで揃えられる！</a
        >」みたいなことを言ってきましたが、正直に言うと目隠しで揃えるための解法というのは少々複雑で、独学で理解するのはなかなか難しいものです。
      </p>
    </template>
    <template v-else>
      <h2>How to Solve the Rubik's Cube Blindfolded</h2>
      <p>
        This page is for people who have seen it on TV or YouTube and want to try solving the Rubik's Cube blindfolded.
      </p>

      <h3>Is solving blindfolded difficult?</h3>
      <p>
        The Rubik's Cube is hard enough to solve normally, so memorizing all of it and solving it blindfolded probably
        looks like a magic trick the first time you see it.
      </p>
      <p>
        However, solving the Rubik's Cube blindfolded is not a magic trick at all, and anyone can do it with practice.
      </p>

      <h3>How much you need to memorize</h3>
      <p>
        Everyone wonders how much you would have to memorize to remember the whole state of the cube and solve it
        without looking.
      </p>
      <p>
        To solve the Rubik's Cube blindfolded, you need to remember roughly "<b>about 20 random letters</b> (Japanese
        kana, letters of the alphabet, numbers, or anything else)" for <b>tens of seconds to a few minutes</b>, give or
        take a little depending on the scramble. Does that sound like a lot? Considering how complex the Rubik's Cube
        is, it is probably less than you expected.
      </p>
      <p>
        If you use techniques such as memorizing two letters as one chunk (for example, picturing a word that the two
        letters make), you only need to remember 10 words. Remembering 20 letters is well within reach with training.
      </p>
      <p>
        By the way, the world's top blindfolded solvers memorize these 20 or so letters "in one read" and "in under 10
        seconds." That really is amazing.
      </p>

      <h3>The minimum you need</h3>
      <p>
        Although anyone can do it, there is a minimum skill you need: <b>being comfortable turning the Rubik's Cube</b>.
      </p>
      <p>Solving the Rubik's Cube blindfolded is less "memorize, then solve" and more "solve before you forget."</p>
      <p>
        As explained above, you need to keep about 20 letters in your memory until you finish solving (strictly
        speaking, you can forget the parts you have already solved).
      </p>
      <p>
        Suppose you need 200 turns to finish. If you can only turn once per second, you have to remember everything for
        more than 3 minutes. But if you can turn three times per second, you only need to remember it for a little over
        a minute. The faster you turn, the shorter you need to remember, which is an advantage.
      </p>
      <p>
        As a rough guide, I think you should be able to turn the cube with your fingers (rather than gripping whole
        faces like a beginner), which means you can solve it normally in <b>about a minute</b> at least, and
        <b>ideally in about 30 seconds</b>.
      </p>
      <p>
        Solving the Rubik's Cube in 30 seconds is not "easy," but frankly, anyone can get there with practice (many
        young elementary school children have done it).
      </p>
      <p>
        Normal solving methods and blindfolded methods are very different, so the number of algorithms you know does not
        matter much.
      </p>

      <h3>Summary</h3>
      <p>Having read this far, do you feel that you might be able to solve the cube blindfolded too?</p>
      <p>
        I have been saying things like "<a href="https://togetter.com/li/135461"
          >Now you can solve the Rubik's Cube blindfolded too!</a
        >" (in Japanese), but to be honest, blindfolded methods are a bit complicated and quite hard to understand on
        your own.
      </p>
    </template>
  </div>
</template>
