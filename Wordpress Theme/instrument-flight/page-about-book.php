<?php
/* Template Name: About the Book */
get_header(); ?>
<section class="wrap pad"><div class="split"><div class="center"><?php iflight_cover(); ?></div>
<div><div class="label">A Practical Guide</div><h1>The Art and Practice of Instrument Flying</h1>
<p>In the introduction, Bill Frank remembers reading Robert Pirsig’s <cite>Zen and the Art of Motorcycle Maintenance</cite>. The question that stayed with him was how people relate to the machines they use.</p>
<p>In a modern cockpit, that relationship plays out on a screen. A pilot enters a route, selects a mode and watches the airplane respond. What happens when the response comes as a surprise?</p>
<p>Across eleven chapters, Bill brings that question to departures, weather decisions, busy arrivals and missed approaches. The examples draw on his work with instrument pilots and students flying piston aircraft, turboprops and light jets.</p>
<div class="row"><?php iflight_buy(); if(get_theme_mod('if_sample')): ?><a class="link" href="<?php echo esc_url(get_theme_mod('if_sample')); ?>">Download a sample chapter</a><?php endif; ?></div>
<?php iflight_content(); ?></div></div>
<?php get_template_part('template-parts/benefits'); ?></section>
<?php get_template_part('template-parts/chapter-card'); get_template_part('template-parts/foreword'); ?>
<section class="tint" id="order"><div class="wrap pad split"><div><h2>Order the book</h2>
<div class="row stores"><?php iflight_links(iflight_stores()); ?></div>
<?php if(!array_filter(array_map(fn($k)=>get_theme_mod("if_$k"),array_keys(iflight_stores())))): ?><p>Contact <a href="mailto:support@thenationpublishers.com">The Nation Publishers</a> for ordering information.</p><?php endif; ?>
<h3>Note on charts</h3><p>All charts and approach plates are for demonstration only. Do not use them for navigation.</p></div>
<table><caption>Book details</caption><tbody>
<?php foreach(['Publisher'=>'The Nation Publishers','Edition'=>'First','Pages'=>211,'ISBN-10'=>get_theme_mod('if_isbn10'),'ISBN-13'=>get_theme_mod('if_isbn13')] as $key=>$value): if(!$value) continue; ?>
<tr><th scope="row"><?php echo esc_html($key); ?></th><td><?php echo esc_html($value?:'Pending'); ?></td></tr>
<?php endforeach; ?></tbody></table></div></section>
<?php get_footer(); ?>
