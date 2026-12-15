<?php get_header(); ?>
<section class="wrap pad"><h1><?php
if(is_search()) echo esc_html(sprintf(__('Search results for “%s”','instrument-flight'),get_search_query(false)));
elseif(is_archive()) the_archive_title();
else esc_html_e('Flight notes','instrument-flight');
?></h1>
<?php the_archive_description(); get_template_part('template-parts/filters'); iflight_grid($wp_query); the_posts_pagination(); ?>
</section><?php get_footer(); ?>
