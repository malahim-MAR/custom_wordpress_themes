</main>
<footer class="sitefoot">
  <div class="wrap">
    <div class="row spread"><?php iflight_logo(); ?><nav aria-label="Quick links"><?php iflight_menu(); ?></nav></div>
    <div class="row social"><?php iflight_links(iflight_networks()); ?></div>
    <hr>
    <div class="row spread"><span><?php echo esc_html(get_theme_mod('if_footer') ?: '© 2026 Bill Frank'); ?> · The Nation Publishers</span>
    <span>Charts are for demonstration only. Do not use for navigation.</span></div>
  </div>
</footer>
<?php wp_footer(); ?>
</body></html>
