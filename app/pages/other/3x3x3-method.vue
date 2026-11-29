<!-- 移植元: legacy/pages/other/3x3x3-method.vue -->
<script setup lang="ts">
import { useLang } from '~/i18n/lang'

const lang = useLang()
</script>

<template>
  <div>
    <template v-if="lang === 'ja'">
      <h2>ルービックキューブ各種解法</h2>
      <h3>
        <a href="https://ja.wikipedia.org/wiki/Layer_By_Layer">LBL Method</a>
      </h3>
      <ol>
        <li>完全一面</li>
        <li>二段目エッジ</li>
        <li>上面(EO→CO→EP→CP 等)</li>
      </ol>

      <h3>
        <a href="https://ja.wikipedia.org/wiki/CFOP%E3%83%A1%E3%82%BD%E3%83%83%E3%83%89"
          >CFOP Method (Fridrich Method)</a
        >
      </h3>
      <ol>
        <li>Cross</li>
        <li>F2L</li>
        <li>OLL</li>
        <li>PLL</li>
      </ol>

      <h3><a href="http://cube.rider.biz/zz.php">ZZ Method</a></h3>
      <ol>
        <li>EO Line</li>
        <li>F2L</li>
        <li>LL(COLL→EPLL 等)</li>
      </ol>

      <h3><a href="https://lar5.com/cube/">Petrus Method</a></h3>
      <ol>
        <li>2x2x2 Block</li>
        <li>2x2x3 Block</li>
        <li>EO</li>
        <li>下2層</li>
        <li>LL(COLL→EPLL 等)</li>
      </ol>

      <h3>
        <a href="http://kasocube.blog.shinobi.jp/Entry/116/">Roux Method</a>
      </h3>
      <ol>
        <li>FB(First Block)</li>
        <li>SB(Second Block)</li>
        <li>CMLL</li>
        <li>LSE(Last Six Edge)</li>
      </ol>

      <h3><a href="http://rubikscube.info/ortega.php">Ortega Method</a></h3>
      <ol>
        <li>上面CO</li>
        <li>下面CO</li>
        <li>全CP</li>
        <li>上面3エッジ</li>
        <li>下面3エッジ</li>
        <li>上面or下面ラストエッジ</li>
        <li>上面or下面ラストエッジ＋中段EO</li>
        <li>上段EP</li>
      </ol>

      <h3>
        <a href="http://rubikscube.info/waterman/index.php">Waterman Method</a>
      </h3>
      <ol>
        <li>完全一面</li>
        <li>対面コーナー</li>
        <li>R面（対面）エッジ2つ</li>
        <li>R面（対面）エッジ2つ+M列EO</li>
        <li>M列EP</li>
      </ol>

      <h3>
        <a href="https://www.speedsolving.com/wiki/index.php/8355_Method">8835 Method</a>
      </h3>
      <ol>
        <li>Cross</li>
        <li>3コーナー</li>
        <li>3E面エッジ</li>
        <li>3U面エッジ</li>
        <li>ラスト2エッジ</li>
        <li>ラスト5コーナー</li>
      </ol>

      <h3>
        <a href="https://mzrg.com/rubik/methods/TF/">Triangular Francisco Method</a>
      </h3>
      <ol>
        <li>トライアングル</li>
        <li>中段</li>
        <li>ESO(Edge Slot + Orient)</li>
        <li>CSO(Corner Slot + Orient)</li>
        <li>PLL</li>
      </ol>

      <h3><a href="https://mzrg.com/rubik/methods/tripod/">Tripod Method</a></h3>
      <ol>
        <li>2x2x2ブロック</li>
        <li>2x2x3ブロック</li>
        <li>F2L-1</li>
        <li>U面2×2ブロック</li>
        <li>コーナー・エッジペア</li>
        <li>L5P(Last 5 Pieces)</li>
      </ol>

      <h3>
        <a href="https://www.ryanheise.com/cube/heise_method.html">Heise Method</a>
      </h3>
      <ol>
        <li>2x2x1ブロックx4</li>
        <li>ブロック合わせ+EO</li>
        <li>EP+2コーナー</li>
        <li>ラスト3コーナー</li>
      </ol>

      <h3>
        <a href="https://www.ryanheise.com/cube/human_thistlethwaite_algorithm.html">Human Thistlethwaite Algorithm</a>
      </h3>

      <h3>
        <a href="https://www.speedsolving.com/wiki/index.php/Snyder_Method">Snyder Method</a>
      </h3>

      <h3>
        <a href="https://www.speedsolving.com/wiki/index.php/Hahn_Method">Hahn Method</a>
      </h3>

      <h3>
        <a href="https://www.stefan-pochmann.info/spocc/blindsolving/3x3/old.php"
          >Old Pochmann Method (Classic Pochmann Method)</a
        >
      </h3>

      <h3>
        <a href="https://www.stefan-pochmann.info/spocc/blindsolving/M2R2/">M2/R2 Method</a>
      </h3>

      <h3>
        <a href="https://www.speedsolving.com/wiki/index.php/TuRBo">TuRBo Method</a>
      </h3>

      <h3>
        <a href="https://www.speedsolving.com/wiki/index.php/Beyer-Hardwick_Method">Beyer-Hardwick Method</a>
      </h3>
    </template>
    <template v-else>
      <h2>Rubik's Cube Methods</h2>
      <h3>
        <a href="https://ja.wikipedia.org/wiki/Layer_By_Layer">LBL Method</a>
      </h3>
      <ol>
        <li>First layer</li>
        <li>Second-layer edges</li>
        <li>Last layer (EO→CO→EP→CP, etc.)</li>
      </ol>

      <h3>
        <a href="https://ja.wikipedia.org/wiki/CFOP%E3%83%A1%E3%82%BD%E3%83%83%E3%83%89"
          >CFOP Method (Fridrich Method)</a
        >
      </h3>
      <ol>
        <li>Cross</li>
        <li>F2L</li>
        <li>OLL</li>
        <li>PLL</li>
      </ol>

      <h3><a href="http://cube.rider.biz/zz.php">ZZ Method</a></h3>
      <ol>
        <li>EO Line</li>
        <li>F2L</li>
        <li>LL (COLL→EPLL, etc.)</li>
      </ol>

      <h3><a href="https://lar5.com/cube/">Petrus Method</a></h3>
      <ol>
        <li>2x2x2 Block</li>
        <li>2x2x3 Block</li>
        <li>EO</li>
        <li>First two layers</li>
        <li>LL (COLL→EPLL, etc.)</li>
      </ol>

      <h3>
        <a href="http://kasocube.blog.shinobi.jp/Entry/116/">Roux Method</a>
      </h3>
      <ol>
        <li>FB(First Block)</li>
        <li>SB(Second Block)</li>
        <li>CMLL</li>
        <li>LSE(Last Six Edge)</li>
      </ol>

      <h3><a href="http://rubikscube.info/ortega.php">Ortega Method</a></h3>
      <ol>
        <li>U-face CO</li>
        <li>D-face CO</li>
        <li>CP of all corners</li>
        <li>3 U-face edges</li>
        <li>3 D-face edges</li>
        <li>Last U or D edge</li>
        <li>Last U or D edge + middle-layer EO</li>
        <li>U-layer EP</li>
      </ol>

      <h3>
        <a href="http://rubikscube.info/waterman/index.php">Waterman Method</a>
      </h3>
      <ol>
        <li>First layer</li>
        <li>Opposite-face corners</li>
        <li>2 R-face (opposite-face) edges</li>
        <li>2 R-face (opposite-face) edges + M-slice EO</li>
        <li>M-slice EP</li>
      </ol>

      <h3>
        <a href="https://www.speedsolving.com/wiki/index.php/8355_Method">8835 Method</a>
      </h3>
      <ol>
        <li>Cross</li>
        <li>3 corners</li>
        <li>3 E-slice edges</li>
        <li>3 U-face edges</li>
        <li>Last 2 edges</li>
        <li>Last 5 corners</li>
      </ol>

      <h3>
        <a href="https://mzrg.com/rubik/methods/TF/">Triangular Francisco Method</a>
      </h3>
      <ol>
        <li>Triangle</li>
        <li>Middle layer</li>
        <li>ESO(Edge Slot + Orient)</li>
        <li>CSO(Corner Slot + Orient)</li>
        <li>PLL</li>
      </ol>

      <h3><a href="https://mzrg.com/rubik/methods/tripod/">Tripod Method</a></h3>
      <ol>
        <li>2x2x2 block</li>
        <li>2x2x3 block</li>
        <li>F2L-1</li>
        <li>2x2 block on U</li>
        <li>Corner-edge pair</li>
        <li>L5P(Last 5 Pieces)</li>
      </ol>

      <h3>
        <a href="https://www.ryanheise.com/cube/heise_method.html">Heise Method</a>
      </h3>
      <ol>
        <li>2x2x1 blocks x4</li>
        <li>Joining blocks + EO</li>
        <li>EP + 2 corners</li>
        <li>Last 3 corners</li>
      </ol>

      <h3>
        <a href="https://www.ryanheise.com/cube/human_thistlethwaite_algorithm.html">Human Thistlethwaite Algorithm</a>
      </h3>

      <h3>
        <a href="https://www.speedsolving.com/wiki/index.php/Snyder_Method">Snyder Method</a>
      </h3>

      <h3>
        <a href="https://www.speedsolving.com/wiki/index.php/Hahn_Method">Hahn Method</a>
      </h3>

      <h3>
        <a href="https://www.stefan-pochmann.info/spocc/blindsolving/3x3/old.php"
          >Old Pochmann Method (Classic Pochmann Method)</a
        >
      </h3>

      <h3>
        <a href="https://www.stefan-pochmann.info/spocc/blindsolving/M2R2/">M2/R2 Method</a>
      </h3>

      <h3>
        <a href="https://www.speedsolving.com/wiki/index.php/TuRBo">TuRBo Method</a>
      </h3>

      <h3>
        <a href="https://www.speedsolving.com/wiki/index.php/Beyer-Hardwick_Method">Beyer-Hardwick Method</a>
      </h3>
    </template>
  </div>
</template>
