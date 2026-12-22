<section class="hero">
  <div class="sky" aria-hidden="true">
    <img class="skybg"  src="<?php echo esc_url(iflight_poster()); ?>" alt="" width="1942" height="809" fetchpriority="high">
    <?php if(iflight_video(get_theme_mod('if_video',''))): ?>
      <video muted loop playsinline preload="none" poster="<?php echo esc_url(iflight_poster()); ?>" data-src="<?php echo esc_url(get_theme_mod('if_video')); ?>"></video>
    <?php endif; ?>
  </div>
  <div class="wrap hero-inner">
    <div class="copy">
      <div class="label">A practical guide by Bill Frank</div>
      <h1>The Art and Practice of <strong>Instrument Flying</strong></h1>
      <p>What is the airplane doing now? What will it do next? Bill Frank explores the decisions behind every change in a flight plan.</p>
      <div class="row"><?php iflight_buy(); iflight_sim(); ?></div>
    </div>
    <a class="down" href="#book">Inside the book <span aria-hidden="true">↓</span></a>
  </div>
  <button id="motion" aria-label="Pause animation">Ⅱ</button>
</section>
