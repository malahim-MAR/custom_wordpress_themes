<?php
/* Template Name: About the Author */
get_header(); ?>
<section class="wrap pad split"><div><div class="label">About the author</div><h1>H. William “Bill” Frank</h1>
<p>Bill Frank learned to fly at the US Air Force Academy. After graduating in 1974, he continued his studies at Ohio State and flew charter flights while building his career as an instructor.</p>
<p>Over 50 years of teaching and more than 100 aviation safety articles, Bill has returned to one question. How can pilots get the most out of the technology in front of them?</p>
<div class="row"><?php foreach(['ATP · Single & multi-engine','Platinum CSIP','EFTI'] as $badge) echo '<span class="chip">'.esc_html($badge).'</span>'; ?></div>
<?php iflight_content(); ?></div><?php iflight_portrait(); ?></section>
<?php get_template_part('template-parts/timeline'); ?>
<section class="wrap pad split"><div><h2>Speaking & instruction</h2><p>Bill speaks to Cirrus, TBM and Epic type clubs about automation, approach planning and managing risk in single-pilot operations.</p><?php iflight_buy(); ?></div><blockquote>“Push no button before its time.”</blockquote></section>
<?php get_footer(); ?>
