<section class="cta"><div class="wrap row spread">
  <div><h2>The Art and Practice of Instrument Flying</h2><span>Bill Frank · First edition</span></div>
  <?php iflight_buy(); ?>
  <?php $action=get_theme_mod('if_newsletter'); if($action): ?>
  <form method="post" action="<?php echo esc_url($action); ?>">
    <label for="signup">Flight notes by email</label>
    <div class="row"><input type="email" name="email" id="signup" autocomplete="email" required placeholder="Email address"><button class="btn">Subscribe</button></div>
  </form>
  <?php endif; ?>
</div></section>
