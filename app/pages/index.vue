<!--
  移植元: legacy/pages/index.vue
  tribox と Issues のリンク、Megaminx の記録、シニアランキングは、運営者の指示で更新した
  (Constitution 1.2.0 の原則 IV の例外。内容と出典は specs/004-top-page/spec.md に記録)
-->
<script setup lang="ts">
import { useLang } from '~/i18n/lang'

const lang = useLang()
</script>

<template>
  <div>
    <template v-if="lang === 'ja'">
      <h1>roudai.netとは</h1>
      <p>
        ルービックキューブの手順、解法その他についてまとめています。
        中級～上級者向けのため、これからスピードキューブを始める初心者の方にはおすすめしません（というか見ても分かりません）。
      </p>
      <p>
        ルービックキューブを揃えてみたい！という方は、下記をどうぞ。<br />
        <a href="https://select.tribox.com/pages/start">tribox はじめてのスピードキューブ</a>
      </p>
      <p>
        ホームページへのご意見、ご要望等は、GitHubの<a href="https://github.com/roudai/roudainet/issues">Issues</a
        >へよろしくお願いします（通常の掲示板と同様の使い方で結構です）。
      </p>

      <h2>管理人について</h2>
      <p>ハンドルネーム：ろーだい</p>
      <ul>
        <li>ツイッター : <a href="https://twitter.com/roudainet">@roudainet</a></li>
        <li>Youtube : <a href="https://www.youtube.com/user/roudai">roudai</a></li>
        <li>公式記録 : <a href="https://www.worldcubeassociation.org/persons/2009ISHI01">2009ISHI01</a></li>
      </ul>
      <h2>主な公式記録（平均）</h2>
      <ul>
        <li>3x3x3 13.02</li>
        <li>3x3x3 Fewest Moves 32.00</li>
        <li>4x4x4 43.15</li>
        <li>5x5x5 1:32.83</li>
        <li>Megaminx 1:02.42</li>
        <li>Pyraminx 6.26</li>
        <li>Clock 8.98</li>
        <li>Skewb 7.98</li>
      </ul>
      <h2>主な成績</h2>
      <ul>
        <li>アジア大会2012 ルービッククロック3位</li>
        <li>日本大会2013 ルービッククロック3位、ピラミンクス3位</li>
        <li>アジア大会2014 最少手数3位</li>
        <li>日本大会2016 最少手数3位</li>
      </ul>
      <h2>シニアランキング（40歳以上、2026年11月時点）</h2>
      <ul>
        <li>Megaminx 単発 52.87 <a href="https://wca-seniors.org/Senior_Rankings.html#minx">世界2位</a></li>
        <li>Megaminx 平均 1:02.42 <a href="https://wca-seniors.org/Senior_Rankings.html#minx-average">世界2位</a></li>
      </ul>
    </template>
    <template v-else>
      <h1>About roudai.net</h1>
      <p>
        This site collects algorithms, methods, and other notes on the Rubik's Cube. It is aimed at intermediate to
        advanced cubers, so it is not recommended for beginners who are just starting speedcubing (you probably won't
        find it useful yet).
      </p>
      <p>
        The English pages on this site are translated from the original Japanese with the help of AI, so some wording
        may be unnatural or inaccurate. If something is unclear, please refer to the Japanese page, and feel free to
        report mistakes through the Issues below.
      </p>
      <p>
        If you want to learn how to solve the Rubik's Cube, try the page below (in Japanese).<br />
        <a href="https://select.tribox.com/pages/start">tribox: Your first speedcube</a>
      </p>
      <p>
        Please send comments and requests about this site to the
        <a href="https://github.com/roudai/roudainet/issues">Issues</a> on GitHub (feel free to use it like a regular
        message board).
      </p>

      <h2>About the author</h2>
      <p>Handle: roudai</p>
      <ul>
        <li>Twitter: <a href="https://twitter.com/roudainet">@roudainet</a></li>
        <li>YouTube: <a href="https://www.youtube.com/user/roudai">roudai</a></li>
        <li>WCA profile: <a href="https://www.worldcubeassociation.org/persons/2009ISHI01">2009ISHI01</a></li>
      </ul>
      <h2>Main official results (average)</h2>
      <ul>
        <li>3x3x3 13.02</li>
        <li>3x3x3 Fewest Moves 32.00</li>
        <li>4x4x4 43.15</li>
        <li>5x5x5 1:32.83</li>
        <li>Megaminx 1:02.42</li>
        <li>Pyraminx 6.26</li>
        <li>Clock 8.98</li>
        <li>Skewb 7.98</li>
      </ul>
      <h2>Main achievements</h2>
      <ul>
        <li>Asian Championship 2012: 3rd place in Rubik's Clock</li>
        <li>Japan Championship 2013: 3rd place in Rubik's Clock and Pyraminx</li>
        <li>Asian Championship 2014: 3rd place in Fewest Moves</li>
        <li>Japan Championship 2016: 3rd place in Fewest Moves</li>
      </ul>
      <h2>Senior rankings (age 40 and over, as of November 2026)</h2>
      <ul>
        <li>Megaminx single 52.87 <a href="https://wca-seniors.org/Senior_Rankings.html#minx">2nd in the world</a></li>
        <li>
          Megaminx average 1:02.42
          <a href="https://wca-seniors.org/Senior_Rankings.html#minx-average">2nd in the world</a>
        </li>
      </ul>
    </template>
  </div>
</template>
