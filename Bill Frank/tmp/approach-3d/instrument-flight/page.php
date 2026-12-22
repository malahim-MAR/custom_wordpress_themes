<?php get_header(); while(have_posts()): the_post(); ?>
<article <?php post_class('reading pad'); ?>><h1><?php the_title(); ?></h1>
<?php the_post_thumbnail('large'); the_content(); wp_link_pages(); if(comments_open()||get_comments_number()) comments_template(); ?>
</article><?php endwhile; get_footer(); ?>
