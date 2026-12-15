<?php get_header(); get_template_part('template-parts/hero'); ?>
<section id="book" class="wrap pad">
  <div class="split book-story">
    <div class="display"><?php iflight_cover(); ?></div>
    <div class="reveal">
      <div class="label">Inside the book</div>
      <h2>“Slow is fast.”</h2>
      <p>A controller changes your clearance just as you finish programming the approach. Your hand moves toward the panel. What do you expect the airplane to do when you press that button?</p>
      <p>Bill Frank has spent five decades watching pilots answer that question. In the opening chapter, he explains why a short pause can save the time it takes to undo a wrong command.</p>
      <p>Written for instrument pilots and students flying modern piston aircraft, turboprops and light jets, the book follows a flight from the first clearance to the decision to land or go around.</p>
      <a class="link" href="<?php echo esc_url(iflight_url('about-book')); ?>">Explore the book →</a>
    </div>
  </div>
  <?php iflight_content(); get_template_part('template-parts/stats'); ?>
</section>
<section class="story-band"><div class="wrap pad">
  <div class="label">Chapter 2 · Understanding Risks</div>
  <h2>What Bill missed on his first jet flight</h2>
  <div class="story-grid">
    <p>On the flight from Peterson Field in Colorado to Luke Air Force Base in Arizona, Bill wanted to impress his instructor. From the moment the gear came up until short final, his eyes stayed on the instruments.</p>
    <p>He never looked outside. A thunderstorm could have been right in front of him. Bill tells this story to explain how learning a new airplane can narrow even an experienced pilot’s attention.</p>
  </div>
  <a class="link" href="<?php echo esc_url(iflight_url('about-author')); ?>">Meet the instructor →</a>
</div></section>
<?php get_template_part('template-parts/chapter-card'); ?>
<section class="wrap split pad author">
  <div class="reveal">
    <div class="label">About the author</div><h2>Bill Frank</h2>
    <p>Bill learned to fly at the United States Air Force Academy. While studying at Ohio State, he earned advanced ratings, taught students and flew charter trips.</p>
    <p>Today he teaches in Cirrus and Epic aircraft. He has written more than 100 articles on aviation safety and received the FAA Wright Brothers Master Pilot Award in 2023.</p>
    <a class="link" href="<?php echo esc_url(iflight_url('about-author')); ?>">Read Bill’s story →</a>
  </div>
  <?php if(get_theme_mod('if_portrait') || has_post_thumbnail(get_option('iflight_pages',[])['about-author']??0)) iflight_portrait();
  else get_template_part('template-parts/foreword'); ?>
</section>
<section class="practice"><div class="wrap pad split">
  <div class="reveal"><div class="label">Flight simulator</div><h2>Fly the approach</h2>
    <p>Take the controls over Sunset International. Follow five gold rings toward runway 36 in Landing mode, or choose Freestyle to fly a route over the valley.</p>
    <p>Each mode offers five levels. Start in calm air and try a gusty approach when you’re ready.</p>
    <?php iflight_sim(); ?><small>For entertainment only. Never use for flight training.</small>
  </div>
  <a class="preview reveal" href="<?php echo esc_url(iflight_url('flight-simulator')); ?>"><img width="1120" height="630" src="<?php echo esc_url(iflight_image('approach.jpg')); ?>" loading="lazy" alt="Jet approaching the first gold checkpoint over Sunset International"></a>
</div></section>
<?php $notes=new WP_Query(['posts_per_page'=>3,'ignore_sticky_posts'=>true,'no_found_rows'=>true]);
if($notes->have_posts() && !($notes->post_count===1 && $notes->posts[0]->post_name==='hello-world')): ?>
<section class="wrap pad"><div class="row spread"><h2>Latest flight notes</h2><a class="link" href="<?php echo esc_url(iflight_url('blog')); ?>">All posts →</a></div>
<?php iflight_grid($notes); ?></section>
<?php endif; get_template_part('template-parts/cta-band'); get_footer(); ?>
