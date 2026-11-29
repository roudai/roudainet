<script setup lang="ts">
import { useLang } from '~/i18n/lang'
// 移植元: legacy/pages/bld/old-pochmann-corner.vue
import { diagrams } from '~/data/cube/old-pochmann-corner'

const lang = useLang()
</script>

<template>
  <div>
    <template v-if="lang === 'ja'">
      <h2>Old Pochmann method（corner）</h2>
      <h3>基本</h3>
      <p>コーナーのOld Pochmann法の基本は、PLLのY-Permの手順になります。</p>
      <p>Y-Permは、下図のような交換をするPLLです。</p>

      <div class="columns is-mobile is-vcentered is-marginless">
        <div class="column is-3 has-text-centered">
          <CubeImage id="pochmann1" :diagram="diagrams['pochmann1']" />
        </div>
        <div class="column is-9">F R U' R' U' R U R' F' R U R' U' R' F R F'</div>
      </div>

      <p>Old Pochmannでの基本手順は、このY-Permから最初のFと最後のF'を省略したものになります。</p>

      <div class="columns is-mobile is-vcentered is-marginless">
        <div class="column is-3 has-text-centered">
          <CubeImage id="pochmann2" :diagram="diagrams['pochmann2']" />
        </div>
        <div class="column is-9">R U' R' U' R U R' F' R U R' U' R' F R</div>
      </div>

      <p>
        Old
        Pochmannでは、ULB（上左奥）をバッファ（基準）として、RDF（右下手前）との交換を繰り返していきます。その際、UBとULの2つのエッジも交換されますが、気にしません。（偶数回で終わればキャンセルされ、奇数回で終わるときはパリティ）
      </p>
      <p>
        することは、<br />
        <b>セットアップ → Old Pochmann手順（Y-Permの変形）→逆セットアップ</b><br />
        だけです。ひたすらこれを繰り返していきます。
      </p>
      <p>
        注意事項としては、セットアップの際には、F、R、Dの回転しか使ってはいけません。U、L、Bの回転をしてしまうと、バッファ(ULB)と常に入れ替わる2つのエッジ(UB、UL)の位置が変わってしまうので、当然のことです。
      </p>
      <p>
        セットアップのパターンは全部で20ありますが、すべてを丸暗記する必要はありません。どの場所からでも、2手以内でセットアップできます。
      </p>

      <h4>例1 : スクランブル D F' U2 F D' F' U2 F</h4>
      （画像はU面を黄色、F面を赤としてスクランブルしています）
      <div class="columns is-mobile is-vcentered is-marginless">
        <div class="column">
          <CubeImage id="pochmann3" :diagram="diagrams['pochmann3']" />
        </div>
      </div>

      <p>1回目 : ULB → RDFに移動します。これはOld Pochmannの基本形なので、そのまま手順をします。</p>
      <p><b>R U' R' U' R U R' F' R U R' U' R' F R</b></p>
      <p>このとき、エッジのUBとULも交換されています。</p>
      <p>2回目 : ULB → FLDに移動します。FLDは、DをすることでRDFにセットアップすることができます。</p>
      <p>セットアップ → Old Pochmann手順 → 逆セットアップ</p>
      <p><b>D (R U' R' U' R U R' F' R U R' U' R' F R) D'</b></p>
      <p>1回目で交換されていたUBとULが再度交換され、もとに戻ります。</p>

      <h4>例2 : スクランブル R' F2 R B' R' F2 R B</h4>
      <div class="columns is-mobile is-vcentered is-marginless">
        <div class="column">
          <CubeImage id="pochmann4" :diagram="diagrams['pochmann4']" />
        </div>
      </div>

      <p>1回目 : ULB → RUBに移動します。セットアップ : R2</p>
      <p><b>R2 (R U' R' U' R U R' F' R U R' U' R' F R) R2</b></p>
      <p>2回目 : ULB → LDFに移動します。セットアップ : D2 R</p>
      <p><b>D2 R (R U' R' U' R U R' F' R U R' U' R' F R) R' D2</b></p>
      <p>
        途中でループが途切れる（バッファであるULBにそのブロックが来てしまう）場合は、一度どこか適当なまだ揃っていないコーナーに移動して、再度ループを作ります（このあたりの考えはM2法と同じです）。
      </p>

      <h3>発展</h3>
      <p>
        上ではY-Permを基本としましたが、UBとULのエッジが交換され、ULBとどこかのコーナーが交換されるものであれば、Y-Permに限らず使うことができます。それは、J-Permです。
      </p>

      <div class="columns is-mobile is-vcentered is-marginless">
        <div class="column">Y-Perm</div>
        <div class="column">J.a-Perm</div>
        <div class="column">J.b-Perm</div>
      </div>
      <div class="columns is-mobile is-vcentered is-marginless">
        <div class="column"><CubeImage id="pochmann5" :diagram="diagrams['pochmann5']" /></div>
        <div class="column"><CubeImage id="pochmann6" :diagram="diagrams['pochmann6']" /></div>
        <div class="column"><CubeImage id="pochmann7" :diagram="diagrams['pochmann7']" /></div>
      </div>

      <p>
        基本形では、RDFにセットアップしてY-Permの変形手順をしましたが、URB、ULFにそれぞれセットアップして、下記の手順をすることでも同じことができます。
      </p>

      <div class="columns is-mobile is-vcentered is-marginless">
        <div class="column is-3 has-text-centered">
          <CubeImage id="pochmann8" :diagram="diagrams['pochmann8']" />
        </div>
        <div class="column is-9">R' U L' U2 R U' R' U2 L R U'</div>
      </div>
      <div class="columns is-mobile is-vcentered is-marginless">
        <div class="column is-3 has-text-centered">
          <CubeImage id="pochmann9" :diagram="diagrams['pochmann9']" />
        </div>
        <div class="column is-9">U2 R U R' F' R U R' U' R' F R2 U' R' U</div>
      </div>

      <h4>例3 : スクランブル B D' R2 D L D' R2 D L' B'</h4>
      <div class="columns is-mobile is-vcentered is-marginless">
        <div class="column">
          <CubeImage id="pochmann10" :diagram="diagrams['pochmann10']" />
        </div>
      </div>

      <p>
        1回目 : ULB → FURに移動します。基本に従ってRDFにセットアップするにはR2
        D'ですが、RでURBにセットアップして、J.a-Permでも処理できます。
      </p>
      <p>セットアップ → J.a-Perm → 逆セットアップ</p>
      <p><b>R (R' U L' U2 R U' R' U2 L R U') R'</b></p>
      <p>
        2回目 : ULB → LDFに移動します。基本に従ってRDFにセットアップするにはD2
        Rですが、FでULFにセットアップして、J.b-Permでも処理できます。
      </p>
      <p>セットアップ → J.b-Perm → 逆セットアップ</p>
      <p><b>F (U2 R U R' F' R U R' U' R' F R2 U' R' U) F'</b></p>

      <h3>M2 + Old Pochmann</h3>
      <p>
        エッジをM2法で、コーナーをOld
        Pochmann法で解く場合、パリティ処理を非常に簡単にすることができます。先にM2法でエッジを解き、パリティになった場合（奇数回目で処理が終わってしまった場合）、下記のような状態になります。（コーナーは無視してください）
      </p>

      <div class="columns is-mobile is-vcentered is-marginless">
        <div class="column">
          <CubeImage id="pochmann11" :diagram="diagrams['pochmann11']" />
        </div>
      </div>
      <p>
        M2+COCPの場合、ここでU2 M' U2 M'をして、DFとDBの交換を残したりしますが、Old
        Pochmannと組み合わせる場合には、UBとULの交換を残すようにしてやれば、その後の奇数回のOld
        Pochmannで打ち消すことができます。その手順は、
      </p>
      <p>
        <b>D' L2 D M2 D' L2 D</b>
      </p>
      <p>です。</p>
      <p>
        これは、DF → UB →
        ULのCommutatorの、最後のM2をしない状態です（この説明についてはよく分からなくても構いません）。こうすることで、M2で残るパリティを解消しつつ、UBとULの交換を残すことができます。
      </p>
      <p>あとは奇数回のOld Pochmannをすることで、パリティを意識せず解くことができます。</p>
    </template>
    <template v-else>
      <h2>Old Pochmann method (corner)</h2>
      <h3>Basics</h3>
      <p>The basis of the Old Pochmann method for corners is the Y-Perm algorithm from PLL.</p>
      <p>Y-Perm is the PLL that swaps pieces as shown below.</p>

      <div class="columns is-mobile is-vcentered is-marginless">
        <div class="column is-3 has-text-centered">
          <CubeImage id="pochmann1" :diagram="diagrams['pochmann1']" />
        </div>
        <div class="column is-9">F R U' R' U' R U R' F' R U R' U' R' F R F'</div>
      </div>

      <p>The basic algorithm of Old Pochmann is this Y-Perm without the first F and the last F'.</p>

      <div class="columns is-mobile is-vcentered is-marginless">
        <div class="column is-3 has-text-centered">
          <CubeImage id="pochmann2" :diagram="diagrams['pochmann2']" />
        </div>
        <div class="column is-9">R U' R' U' R U R' F' R U R' U' R' F R</div>
      </div>

      <p>
        In Old Pochmann, ULB (up-left-back) is the buffer (reference point), and you keep swapping it with RDF
        (right-down-front). The two edges UB and UL are also swapped each time, but you ignore them. (If you finish
        after an even number of swaps they cancel out; if you finish after an odd number, you have parity.)
      </p>
      <p>
        All you do is<br />
        <b>setup → Old Pochmann algorithm (modified Y-Perm) → undo setup</b><br />
        and you just repeat this.
      </p>
      <p>
        Note that you may only use F, R, and D turns for setup. If you turn U, L, or B, the positions of the buffer
        (ULB) and the two edges that are always swapped (UB and UL) change, so this is only natural.
      </p>
      <p>
        There are 20 setup patterns in total, but you do not need to memorize them all. You can set up from any position
        in two moves or fewer.
      </p>

      <h4>Example 1: scramble D F' U2 F D' F' U2 F</h4>
      (The images are scrambled with yellow on U and red on F.)
      <div class="columns is-mobile is-vcentered is-marginless">
        <div class="column">
          <CubeImage id="pochmann3" :diagram="diagrams['pochmann3']" />
        </div>
      </div>

      <p>1st: ULB → RDF. This is the basic Old Pochmann case, so just do the algorithm.</p>
      <p><b>R U' R' U' R U R' F' R U R' U' R' F R</b></p>
      <p>At this point, the edges UB and UL have also been swapped.</p>
      <p>2nd: ULB → FLD. You can set up FLD to RDF with D.</p>
      <p>Setup → Old Pochmann algorithm → undo setup</p>
      <p><b>D (R U' R' U' R U R' F' R U R' U' R' F R) D'</b></p>
      <p>UB and UL, which were swapped in the 1st step, are swapped again and return to their places.</p>

      <h4>Example 2: scramble R' F2 R B' R' F2 R B</h4>
      <div class="columns is-mobile is-vcentered is-marginless">
        <div class="column">
          <CubeImage id="pochmann4" :diagram="diagrams['pochmann4']" />
        </div>
      </div>

      <p>1st: ULB → RUB. Setup: R2</p>
      <p><b>R2 (R U' R' U' R U R' F' R U R' U' R' F R) R2</b></p>
      <p>2nd: ULB → LDF. Setup: D2 R</p>
      <p><b>D2 R (R U' R' U' R U R' F' R U R' U' R' F R) R' D2</b></p>
      <p>
        If the cycle breaks partway (the piece that belongs in the buffer ULB comes to the buffer), move it once to any
        corner that is not solved yet and start a new cycle (the idea is the same as in the M2 method).
      </p>

      <h3>Advanced</h3>
      <p>
        Above, Y-Perm is the base, but any algorithm that swaps the UB and UL edges and swaps ULB with some corner can
        be used, not just Y-Perm. That is J-Perm.
      </p>

      <div class="columns is-mobile is-vcentered is-marginless">
        <div class="column">Y-Perm</div>
        <div class="column">J.a-Perm</div>
        <div class="column">J.b-Perm</div>
      </div>
      <div class="columns is-mobile is-vcentered is-marginless">
        <div class="column"><CubeImage id="pochmann5" :diagram="diagrams['pochmann5']" /></div>
        <div class="column"><CubeImage id="pochmann6" :diagram="diagrams['pochmann6']" /></div>
        <div class="column"><CubeImage id="pochmann7" :diagram="diagrams['pochmann7']" /></div>
      </div>

      <p>
        In the basic form, you set up to RDF and do the modified Y-Perm, but you can do the same thing by setting up to
        URB or ULF and doing the algorithms below.
      </p>

      <div class="columns is-mobile is-vcentered is-marginless">
        <div class="column is-3 has-text-centered">
          <CubeImage id="pochmann8" :diagram="diagrams['pochmann8']" />
        </div>
        <div class="column is-9">R' U L' U2 R U' R' U2 L R U'</div>
      </div>
      <div class="columns is-mobile is-vcentered is-marginless">
        <div class="column is-3 has-text-centered">
          <CubeImage id="pochmann9" :diagram="diagrams['pochmann9']" />
        </div>
        <div class="column is-9">U2 R U R' F' R U R' U' R' F R2 U' R' U</div>
      </div>

      <h4>Example 3: scramble B D' R2 D L D' R2 D L' B'</h4>
      <div class="columns is-mobile is-vcentered is-marginless">
        <div class="column">
          <CubeImage id="pochmann10" :diagram="diagrams['pochmann10']" />
        </div>
      </div>

      <p>
        1st: ULB → FUR. Following the basics, the setup to RDF is R2 D', but you can also set it up to URB with R and
        use J.a-Perm.
      </p>
      <p>Setup → J.a-Perm → undo setup</p>
      <p><b>R (R' U L' U2 R U' R' U2 L R U') R'</b></p>
      <p>
        2nd: ULB → LDF. Following the basics, the setup to RDF is D2 R, but you can also set it up to ULF with F and use
        J.b-Perm.
      </p>
      <p>Setup → J.b-Perm → undo setup</p>
      <p><b>F (U2 R U R' F' R U R' U' R' F R2 U' R' U) F'</b></p>

      <h3>M2 + Old Pochmann</h3>
      <p>
        If you solve edges with M2 and corners with Old Pochmann, parity becomes very easy to handle. Solve the edges
        first with M2; if you have parity (you finished after an odd number of steps), the cube looks like this (ignore
        the corners).
      </p>

      <div class="columns is-mobile is-vcentered is-marginless">
        <div class="column">
          <CubeImage id="pochmann11" :diagram="diagrams['pochmann11']" />
        </div>
      </div>
      <p>
        With M2 + COCP, you would do U2 M' U2 M' here and leave DF and DB swapped, but when combined with Old Pochmann,
        you can leave UB and UL swapped instead, and the odd number of Old Pochmann steps afterward cancels it. The
        algorithm is:
      </p>
      <p>
        <b>D' L2 D M2 D' L2 D</b>
      </p>
      <p>
        This is the DF → UB → UL commutator without the last M2 (don't worry if this explanation doesn't make sense).
        This resolves the parity left by M2 while leaving UB and UL swapped.
      </p>
      <p>Then, by doing an odd number of Old Pochmann steps, you can solve the cube without worrying about parity.</p>
    </template>
  </div>
</template>
