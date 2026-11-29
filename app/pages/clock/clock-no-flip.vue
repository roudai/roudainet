<!-- 移植元: legacy/pages/clock/clock-no-flip.vue -->
<script setup lang="ts">
import { useLang } from '~/i18n/lang'

const lang = useLang()
</script>

<template>
  <div>
    <template v-if="lang === 'ja'">
      <p>
        ルービッククロックをフリップ（反転）なしで解く方法の日本語解説です。 元ネタは<a
          href="https://www.speedsolving.com/threads/no-flip-clock-method-with-less-calculations.86326/"
          >No flip clock method with less calculations</a
        >
        です。 この方法では、覚える数字は5つ、うち計算が必要な数字は1つだけです。
      </p>
      <h2>1. エッジ記憶</h2>
      <p>
        D,R,U,Lのエッジをセンターに合わせるにはいくらダイヤルを回せば良いかを覚えます。覚える順番が重要で、DRULの順に覚えます。
        例えば、Dエッジが5時、センターが3時を指している場合、覚える数字はマイナス2です。
        これを4回繰り返すことで、4つの覚えるべき数字ができます。
      </p>
      <h2>2. AUFトレース</h2>
      <p>
        AUFは計算で求めることもできますが（センターの初期値と記憶したエッジの逆値の和）、計算が苦手な場合はセンターの針を指でなぞることで算出可能です。
        まずセンターの針の場所を指さします。記憶したエッジの数字に従って、その数字の逆値（プラスマイナスが逆の値）分だけ指を動かしていきます。
        例えば、最初のセンター位置を3、記憶した数字を-2,0,5,-1とします。
        最初はセンターの3を指します。そこに2を足して、5になります。次は0なので、5から動きません。
        次は5を引くので、反時計回りに5動かし、0になります。
        最後に、時計回りに1回して、最終的に1になります。この数字がAUFとなり、最後に覚える数字です。
      </p>
      <h2>3. 反転</h2>
      <p>解き始めるための反転は、必ずx2（縦回し）にします。</p>
      <h2>4. 解き方</h2>
      <p>
        Uピン2つがup、Dピン2つがdownで開始します。下のダイヤルで、記憶した最初の数字を回します。
        上のダイヤルで、センターとDエッジを合わせます。この2つのダイヤルは、同時に回すことができます。
      </p>
      <p>
        次に、Rピン2つをup、Lピン2つをdownにします。左のダイヤルで、2つ目の数字を回します。右のダイヤルで、センターとLエッジを合わせます。
      </p>
      <p>
        Dピンをup、Uピンをdownにします。上のダイヤルで3つ目の数字を回し、下のダイヤルでセンターとUエッジを合わせます。
      </p>
      <p>
        Lピンをup、Rピンをdownにします。右のダイヤルで4つ目の数字を回し、左のダイヤルでセンターとRエッジを合わせます。
      </p>
      <p>
        最後に、すべてのピンをdownにして、ダイヤルはどこでも良いので、AUFの数字を回します。
        AUFは各エッジが終わる前に実行することも可能なので、スクランブルのピン位置によっては最初にするほうがいいかもしれません。
        ただし、2回やらないように注意してください。
      </p>
      <p>
        これで、背面のエッジとセンターがすべて12時を向き、前面のセンターとエッジ向きがすべて揃っている状態になります。前面は12時になっている必要はありません。
        コーナーは、好きなように解いてください。
      </p>
      <h2>ヒント</h2>
      <ul>
        <li>
          エッジとセンターのはじめから針があっているところがあれば、そちら側を記憶する面にしたほうが、記憶やトレースをする数が減るので楽かもしれません。
        </li>
        <li>
          記憶した数字のなかに逆値の数字（例えば-3と3）がある場合、AUFをトレースする際にはそれらは相殺されるので無視することができます。
        </li>
      </ul>
    </template>
    <template v-else>
      <p>
        This page explains how to solve the Rubik's Clock without a flip. It is based on
        <a href="https://www.speedsolving.com/threads/no-flip-clock-method-with-less-calculations.86326/"
          >No flip clock method with less calculations</a
        >. With this method, you memorize five numbers, and only one of them needs calculation.
      </p>
      <h2>1. Memorizing the edges</h2>
      <p>
        Memorize how far you need to turn the dial to match the D, R, U, and L edges to the center. The order matters:
        memorize them in the order D, R, U, L. For example, if the D edge points to 5 o'clock and the center points to 3
        o'clock, the number to memorize is minus 2. Do this four times to get the four numbers to memorize.
      </p>
      <h2>2. Tracing the AUF</h2>
      <p>
        You can calculate the AUF (the sum of the starting center value and the inverses of the memorized edge values),
        but if you are not good at calculating, you can find it by tracing the center hand with your finger. First,
        point to where the center hand is. Then, following the memorized edge numbers, move your finger by the inverse
        of each number (the value with the sign flipped). For example, say the starting center is 3 and the memorized
        numbers are -2, 0, 5, -1. First, point to the center at 3. Add 2 to it to get 5. Next is 0, so stay at 5. Next,
        subtract 5: move 5 counterclockwise to get 0. Finally, move 1 clockwise to end at 1. This number is the AUF and
        the last number you memorize.
      </p>
      <h2>3. Flipping</h2>
      <p>The flip before you start solving is always x2 (a vertical flip).</p>
      <h2>4. Solving</h2>
      <p>
        Start with the two U pins up and the two D pins down. Turn the bottom dial by the first memorized number. Turn
        the top dial to match the center with the D edge. You can turn these two dials at the same time.
      </p>
      <p>
        Next, put the two R pins up and the two L pins down. Turn the left dial by the second number. Turn the right
        dial to match the center with the L edge.
      </p>
      <p>
        Put the D pins up and the U pins down. Turn the top dial by the third number, and turn the bottom dial to match
        the center with the U edge.
      </p>
      <p>
        Put the L pins up and the R pins down. Turn the right dial by the fourth number, and turn the left dial to match
        the center with the R edge.
      </p>
      <p>
        Finally, put all pins down and turn any dial by the AUF number. You can also do the AUF before finishing the
        edges, so depending on the pin positions in the scramble, it may be better to do it first. Just be careful not
        to do it twice.
      </p>
      <p>
        Now all the edges and centers on the back point to 12 o'clock, and the centers and edges on the front all point
        the same way. The front does not need to point to 12 o'clock. Solve the corners however you like.
      </p>
      <h2>Tips</h2>
      <ul>
        <li>
          If an edge and the center already match from the start, choosing that side as the side to memorize may make
          things easier, because you have fewer numbers to memorize and trace.
        </li>
        <li>
          If the memorized numbers include inverse pairs (for example, -3 and 3), they cancel out when tracing the AUF,
          so you can ignore them.
        </li>
      </ul>
    </template>
  </div>
</template>
