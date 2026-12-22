<?php get_header(); while(have_posts()): the_post(); ?>
<article <?php post_class('reading pad'); ?>>
<nav aria-label="Breadcrumb" class="meta"><?php foreach(iflight_trail() as $i=>[$name,$url]){ if($i===2) echo esc_html($name); else echo '<a href="'.esc_url($url).'">'.esc_html($name).'</a> / '; } ?></nav>
<h1><?php the_title(); ?></h1>
<p class="meta"><?php the_author_posts_link(); ?> · <?php echo esc_html(get_the_date()); ?> · <?php echo (int)iflight_minutes(); ?> min read</p>
<?php the_post_thumbnail('large'); ?>
<nav id="contents" class="card" aria-label="Table of contents" hidden><b>On this page</b></nav>
<div class="entry"><?php the_content(); wp_link_pages(); ?></div>
<?php the_tags('<p>Tags · ',', ','</p>'); $share=rawurlencode(get_permalink()); ?>
<div class="row">Share <a class="chip" href="<?php echo esc_url('https://www.linkedin.com/sharing/share-offsite/?url='.$share); ?>">LinkedIn</a><a class="chip" href="<?php echo esc_url('https://www.facebook.com/sharer/sharer.php?u='.$share); ?>">Facebook</a><button class="chip" data-copy>Copy link</button></div>
<aside class="card"><h2><?php the_author(); ?></h2><?php echo esc_html(get_the_author_meta('description')); ?> <?php the_author_posts_link(); ?></aside>
<?php the_post_navigation(['prev_text'=>'← %title','next_text'=>'%title →']); ?>
</article>
<section class="wrap"><h2>Related posts</h2>
<?php iflight_grid(new WP_Query(['category__in'=>wp_get_post_categories(get_the_ID()),'post__not_in'=>[get_the_ID()],'posts_per_page'=>3,'ignore_sticky_posts'=>true,'no_found_rows'=>true])); ?></section>
<div class="reading pad"><?php if(comments_open()||get_comments_number()) comments_template(); ?></div>
<?php endwhile; get_template_part('template-parts/cta-band'); get_footer(); ?>
