<?php
/* Template Name: About the Author */
get_header(); ?>
<section class="wrap pad split"><div><div class="label">About the author</div><h1>Bill Frank</h1>
<p>Bill Frank learned to fly at the US Air Force Academy. After graduating in 1974, he continued his studies at Ohio State and flew charter flights while building his career as an instructor.</p>
<p>Bill continued flying charter and teaching independently until 1982. His work today includes initial operating experience and recurrent training in Epic aircraft. He also teaches Cirrus pilots as a Platinum Cirrus Standardized Instructor Pilot.</p>
<div class="row"><?php foreach(['Airline Transport Pilot','Platinum CSIP','EFTI'] as $badge) echo '<span class="chip">'.esc_html($badge).'</span>'; ?></div>
<?php iflight_content(); ?></div><?php iflight_portrait(); ?></section>
<?php get_template_part('template-parts/timeline'); ?>
<section class="wrap pad split"><div><h2>Speaking & instruction</h2><p>Bill has written more than 100 articles about aviation safety. He speaks at seminars for Cirrus, TBM and Epic owners and draws on his experience with Pilatus, TBM and Epic turboprops.</p><?php iflight_buy(); ?></div><blockquote>“Push no button before its time.”</blockquote></section>
<?php get_footer(); ?>
