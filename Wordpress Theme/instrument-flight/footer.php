</main>
<footer class="sitefoot">
 <div class="wrap">
  <div class="foot-grid">
   <div><?php iflight_logo(); ?>
    <p>Author of <cite>The Art and Practice of Instrument Flying</cite> and instructor in Cirrus and Epic aircraft.</p>
    <div class="row social"><?php iflight_links(iflight_networks()); ?></div>
   </div>
   <nav aria-label="Footer"><h2>Explore</h2><?php iflight_menu(); ?></nav>
   <div><h2>The book</h2>
    <a href="<?php echo esc_url(iflight_url('about-book').'#chapters'); ?>">Browse chapters</a>
    <a href="<?php echo esc_url(iflight_url('about-book').'#order'); ?>">Ordering information</a>
    <?php if(get_theme_mod('if_sample')): ?><a href="<?php echo esc_url(get_theme_mod('if_sample')); ?>">Sample chapter</a><?php endif; ?>
   </div>
   <div><h2>Publisher</h2>
    <a href="https://www.thenationpublishers.com/">The Nation Publishers</a>
    <a href="mailto:support@thenationpublishers.com">Bulk orders and inquiries ↗</a>
    <?php if(get_privacy_policy_url()) the_privacy_policy_link(); ?>
   </div>
  </div>
  <div class="foot-base"><span><?php echo esc_html(get_theme_mod('if_footer') ?: '© '.wp_date('Y').' Bill Frank'); ?></span>
  <span>Charts are for illustration only. Do not use for navigation.</span></div>
 </div>
</footer>
<?php wp_footer(); ?>
</body></html>
