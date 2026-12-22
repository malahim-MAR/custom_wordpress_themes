<?php get_header(); ?>
<section class="wrap pad"><div class="label">Bill Frank’s blog</div><h1>Flight notes</h1>
<?php get_template_part('template-parts/filters');
if(have_posts() && !is_paged()){ the_post(); get_template_part('template-parts/post-card',null,['featured'=>true]); }
if(have_posts() || !$wp_query->post_count) iflight_grid($wp_query);
the_posts_pagination(); ?></section>
<?php get_footer(); ?>
