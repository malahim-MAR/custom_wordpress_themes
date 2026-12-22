<main id="main">
<section class="wrap section split author-intro">
<div class="copy">
<p class="eyebrow"><?php echo rc_html( 'about.kicker' ); ?></p>
<h1><?php echo rc_html( 'about.heading' ); ?></h1>
<p class="lead"><?php echo rc_html( 'about.lead' ); ?></p>
<p><?php echo rc_html( 'about.body' ); ?></p>
<p><?php echo rc_html( 'about.body2' ); ?></p> <a href="<?php echo rc_link( 'about.button_url' ); ?>" class="btn"> <?php echo rc_text( 'about.button' ); ?> <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="M3 12h17m-6-6 6 6-6 6"></path></svg></a> </div>
<figure class="author-photo"> <img src="<?php echo rc_img( 'about.portrait' ); ?>" alt="<?php echo rc_attr( 'about.portrait_alt' ); ?>" fetchpriority="high"> <figcaption><a class="credit" href="<?php echo rc_link( 'about.credit_url' ); ?>" target="_blank" rel="noopener"><?php echo rc_text( 'about.credit' ); ?></a></figcaption> </figure>
 </section>
 <?php if ( rc_val( 'orgs.visible' ) ) : ?>
<section class="section work">
<div class="wrap">
<p class="eyebrow"><?php echo rc_html( 'orgs.kicker' ); ?></p>
<h2><?php echo rc_html( 'orgs.heading' ); ?></h2> <?php get_template_part( 'parts/work' ); ?> <a href="<?php echo rc_link( 'orgs.button_url' ); ?>" class="text-link"> <?php echo rc_text( 'orgs.button' ); ?> <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="M3 12h17m-6-6 6 6-6 6"></path></svg></a> </div>
 </section>
 <?php endif; ?><?php if ( rc_val( 'press.visible' ) ) : ?>
<section class="wrap section split archives" id="in-print">
<button type="button" class="clipping" data-dialog="archive" aria-label="Enlarge the Black Enterprise magazine clipping"> <img src="<?php echo rc_img( 'archive.image' ); ?>" alt="<?php echo rc_attr( 'archive.preview' ); ?>" loading="lazy"> <span class="circle"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6"></path></svg></span> </button>
<div class="copy">
<p class="eyebrow"><?php echo rc_html( 'press.kicker' ); ?></p>
<h2><?php echo rc_html( 'press.heading' ); ?></h2>
<div class="press">
<h3><?php echo rc_html( 'press.press0' ); ?></h3>
<p><?php echo rc_html( 'press.detail0' ); ?></p>
<button class="text-link" data-dialog="archive"> <?php echo rc_text( 'press.button' ); ?> <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6"></path></svg></button> </div>
<div class="press">
<h3><?php echo rc_html( 'press.press1' ); ?></h3>
<p><?php echo rc_html( 'press.detail1' ); ?></p> </div>
 </div>
 </section>
 <?php endif; ?><?php get_template_part( 'parts/archive' ); ?> <?php get_template_part( 'parts/quotation' ); ?> </main>
