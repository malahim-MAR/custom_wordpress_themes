<?php get_header(); get_template_part('template-parts/hero'); ?>
<section id="book" class="wrap pad">
  <div class="split intro reveal">
    <div><div class="label">About the book</div><h2>Slow is fast.</h2></div>
    <div>
      <p>A new clearance comes just as you’re setting up the approach. You reach for the panel. What should happen next?</p>
      <p>Bill Frank draws on five decades of teaching pilots to explain how to stay ahead of the airplane, from departure to the missed approach.</p>
      <a class="link" href="<?php echo esc_url(iflight_url('about-book')); ?>">Explore the book →</a>
    </div>
  </div>
  <?php iflight_content(); get_template_part('template-parts/stats'); ?>
</section>
<?php get_template_part('template-parts/chapter-card'); ?>
<section class="wrap split pad author">
  <div class="reveal">
    <div class="label">About the author</div><h2>Meet Bill Frank</h2>
    <p>From his first flights at the US Air Force Academy to teaching in Cirrus, TBM and Epic aircraft, Bill has spent a lifetime watching how pilots learn.</p>
    <a class="link" href="<?php echo esc_url(iflight_url('about-author')); ?>">Read Bill’s story →</a>
  </div>
  <?php if(get_theme_mod('if_portrait') || has_post_thumbnail(get_option('iflight_pages',[])['about-author']??0)) iflight_portrait();
  else get_template_part('template-parts/foreword'); ?>
</section>
<section class="practice"><div class="wrap pad split">
  <div class="reveal"><div class="label">Runway 36</div><h2>Fly the approach</h2>
    <p>Fly through five checkpoints. Land on runway 36 or explore the valley in Freestyle mode.</p><?php iflight_sim(); ?>
  </div>
  <a class="preview reveal" href="<?php echo esc_url(iflight_url('flight-simulator')); ?>"><img width="960" height="540" src="<?php echo esc_url(iflight_image('approach.jpg')); ?>" loading="lazy" alt="Play the approach game"></a>
</div></section>
<?php $notes=new WP_Query(['posts_per_page'=>3,'ignore_sticky_posts'=>true,'no_found_rows'=>true]);
if($notes->have_posts() && !($notes->post_count===1 && $notes->posts[0]->post_name==='hello-world')): ?>
<section class="wrap pad"><div class="row spread"><h2>Latest flight notes</h2><a class="link" href="<?php echo esc_url(iflight_url('blog')); ?>">All posts →</a></div>
<?php iflight_grid($notes); ?></section>
<?php endif; get_template_part('template-parts/cta-band'); get_footer(); ?>
