<section class="hero">
  <div class="sky" aria-hidden="true">
    <img class="skybg" <?php if(!get_theme_mod('if_poster')): ?>srcset="<?php echo esc_url(iflight_image('dawn-small.webp')); ?> 950w, <?php echo esc_url(iflight_poster()); ?> 1942w" sizes="100vw"<?php endif; ?> src="<?php echo esc_url(iflight_poster()); ?>" alt="" width="1942" height="809" fetchpriority="high">
    <?php if(iflight_video(get_theme_mod('if_video',''))): ?>
      <video muted loop playsinline preload="none" poster="<?php echo esc_url(iflight_poster()); ?>" data-src="<?php echo esc_url(get_theme_mod('if_video')); ?>"></video>
    <?php endif; ?>
  </div>
  <div class="wrap hero-inner">
    <div class="copy">
      <div class="label">A practical guide by Bill Frank</div>
      <h1>The Art and Practice of <strong>Instrument Flying</strong></h1>
      <p>Real-world lessons for instrument pilots flying modern pistons, turboprops and light jets.</p>
      <div class="row"><?php iflight_buy(); iflight_sim(); ?></div>
    </div>
    <div class="display"><?php iflight_cover(true); ?></div>
  </div>
  <button id="motion" aria-label="Pause animation">Ⅱ</button>
</section>
