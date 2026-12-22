<main id="main">
<section class="hero">
<div class="scene"> <img class="hero-portrait" src="<?php echo rc_img( 'hero.portrait' ); ?>" style="object-fit: cover; object-position: var(--rc-crop, 100%) center;" width="1200" height="1800" fetchpriority="high" alt="<?php echo rc_attr( 'hero.portrait_alt' ); ?>"> </div>
<div class="wrap hero-inner">
<div class="hero-text">
<p class="eyebrow"><?php echo rc_html( 'hero.kicker' ); ?></p>
<h1><?php echo rc_html( 'hero.heading' ); ?></h1>
<p class="subtitle"><?php echo rc_html( 'hero.subtitle' ); ?></p>
<div class="actions"> <a href="<?php echo rc_link( 'hero.explore_url' ); ?>" class="btn"> <?php echo rc_text( 'hero.explore' ); ?> <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"> <path d="M3 12h17m-6-6 6 6-6 6"></path></svg></a>
<button type="button" class="btn outline" data-dialog="excerpt"> <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"> <path d="M12 6c-2.6-2-6.3-2.4-10-1.9v15c3.7-.5 7.4-.1 10 1.9 2.6-2 6.3-2.4 10-1.9v-15C18.3 3.6 14.6 4 12 6Zm0 0v15"></path></svg> <?php echo rc_text( 'hero.sample' ); ?> </button> </div>
 </div>
 </div>
 </section>
 <?php get_template_part( 'parts/quotation' ); ?> <?php if ( rc_val( 'memoir.visible' ) ) : ?>
<section class="section home-book" id="about-the-book" aria-labelledby="memoir-heading">
<div class="wrap split">
<div class="copy">
<p class="eyebrow"><?php echo rc_html( 'memoir.kicker' ); ?></p>
<h2 id="memoir-heading"><?php echo rc_html( 'memoir.heading' ); ?></h2>
<p class="lead"><?php echo rc_html( 'memoir.lead' ); ?></p>
<p><?php echo rc_html( 'memoir.body' ); ?></p>
<p><?php echo rc_html( 'memoir.body2' ); ?></p> <a class="text-link" href="<?php echo rc_link( 'memoir.button_url' ); ?>"> <?php echo rc_text( 'memoir.button' ); ?> <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"> <path d="M3 12h17m-6-6 6 6-6 6"></path></svg></a> </div>
<div class="book-setting"> <img class="setting-photo" src="<?php echo rc_img( 'memoir.setting' ); ?>" width="1536" height="1024" alt="" loading="lazy">
<div class="book-stage">
<div class="book-shadow"></div>
<div class="book-object">
<div class="leaves"></div>
<div class="cover"> <img src="<?php echo rc_img( 'order.cover' ); ?>" alt="<?php echo rc_attr( 'order.cover_alt' ); ?>" width="1200" height="1800" loading="lazy"> </div>
 </div>
 </div>
 </div>
 </div>
<dl class="numbers wrap home-numbers"><?php foreach ( rc_val( 'memoir.stats' ) as $i => $row ) : ?> <div><dt><?php echo esc_html( $row['label'] ); ?></dt><dd><?php echo esc_html( $row['number'] ); ?></dd></div> <?php endforeach; ?></dl>
 </section>
 <?php endif; ?><?php if ( rc_val( 'bio.visible' ) ) : ?>
<section class="section home-author" id="about-the-author" aria-labelledby="bio-heading">
<div class="wrap intro-author split">
<figure class="author-photo"> <img src="<?php echo rc_img( 'bio.portrait' ); ?>" alt="<?php echo rc_attr( 'bio.portrait_alt' ); ?>" loading="lazy"> <img src="<?php echo rc_img( 'bio.snapshot' ); ?>" alt="<?php echo rc_attr( 'bio.snapshot_alt' ); ?>" class="snapshot" loading="lazy"> <figcaption> <a class="credit" href="<?php echo rc_link( 'bio.credit_url' ); ?>" target="_blank" rel="noopener"><?php echo rc_text( 'bio.credit' ); ?></a> </figcaption> </figure>
<div class="copy">
<p class="eyebrow"><?php echo rc_html( 'bio.kicker' ); ?></p>
<h2 id="bio-heading"><?php echo rc_html( 'bio.heading' ); ?></h2>
<p class="lead"><?php echo rc_html( 'bio.lead' ); ?></p>
<p><?php echo rc_html( 'bio.body' ); ?></p>
<p><?php echo rc_html( 'bio.body2' ); ?></p> <a href="<?php echo rc_link( 'bio.button_url' ); ?>" class="text-link"> <?php echo rc_text( 'bio.button' ); ?> <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"> <path d="M3 12h17m-6-6 6 6-6 6"></path></svg></a> </div>
 </div>
 </section>
 <?php endif; ?><?php if ( rc_val( 'local.visible' ) ) : ?>
<section class="section home-work" id="in-milwaukee" aria-labelledby="work-heading">
<div class="wrap split">
<div class="local-story">
<p class="eyebrow"><?php echo rc_html( 'local.kicker' ); ?></p>
<h2 id="work-heading"><?php echo rc_html( 'local.heading' ); ?></h2> <?php get_template_part( 'parts/work' ); ?> <a href="<?php echo rc_link( 'local.button_url' ); ?>" class="text-link"> <?php echo rc_text( 'local.button' ); ?> <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="M3 12h17m-6-6 6 6-6 6"></path></svg></a> </div>
<div class="gallery album" role="region" aria-label="Dream Chasing photo album" aria-roledescription="carousel" data-count="<?php echo count( rc_val( 'gallery.photos' ) ); ?>">
<div class="album-stack" aria-live="polite" aria-atomic="true"><?php foreach ( rc_val( 'gallery.photos' ) as $i => $row ) : ?> <figure<?php if ( $i ) echo ' hidden'; ?>><img src="<?php echo rc_media_url( $row['image'] ); ?>" alt="<?php echo esc_attr( $row['alt'] ); ?>" loading="lazy"><figcaption><?php echo esc_html( $row['short'] ); ?></figcaption></figure> <?php endforeach; ?></div>
<div class="gallery-bar"> <span class="kicker"><span id="current-photo">01</span> &nbsp;/&nbsp; <?php echo esc_html( sprintf( '%02d', count( rc_val( 'gallery.photos' ) ) ) ); ?></span>
<button type="button" class="circle" aria-label="Previous photo" data-step="-1"> <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"> <path d="M21 12H4m6-6-6 6 6 6"></path> </svg> </button>
<button type="button" class="circle" aria-label="Next photo" data-step="1"> <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"> <path d="M3 12h17m-6-6 6 6-6 6"></path> </svg> </button> </div>
 </div>
 </div>
 </section>
 <?php endif; ?><?php if ( rc_val( 'timeline.visible' ) ) : ?>
<section class="section milestones" id="milestones" aria-labelledby="milestones-heading">
<div class="wrap split">
<div class="history">
<p class="eyebrow"><?php echo rc_html( 'timeline.kicker' ); ?></p>
<h2 id="milestones-heading"><?php echo rc_html( 'timeline.heading' ); ?></h2>
<ol class="timeline"><?php foreach ( rc_val( 'timeline.items' ) as $i => $row ) : ?> <li><time><?php echo esc_html( $row['date'] ); ?></time><div><h3><?php echo esc_html( $row['title'] ); ?></h3><p><?php echo rc_inline( $row['body'] ); ?></p></div></li> <?php endforeach; ?></ol>
 </div>
<figure class="press-feature">
<button type="button" class="clipping" data-dialog="archive" aria-label="Enlarge the Black Enterprise magazine clipping"> <img src="<?php echo rc_img( 'archive.image' ); ?>" alt="<?php echo rc_attr( 'archive.preview' ); ?>" loading="lazy"> <span class="circle"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"> <path d="M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6"></path></svg></span> </button> <figcaption><?php echo rc_html( 'timeline.caption' ); ?></figcaption>
<button type="button" class="text-link" data-dialog="archive"> <?php echo rc_text( 'timeline.button' ); ?> <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"> <path d="M3 12h17m-6-6 6 6-6 6"></path> </svg> </button> </figure>
 </div>
 </section>
 <?php endif; ?><?php get_template_part( 'parts/archive' ); ?> <?php if ( rc_val( 'journal.visible' ) ) : ?>
<section class="journal-section section">
<div class="wrap">
<div class="section-head">
<div>
<p class="eyebrow"><?php echo rc_html( 'journal.kicker' ); ?></p>
<h2><?php echo rc_html( 'journal.heading' ); ?></h2> </div>
 <a href="<?php echo rc_link( 'journal.all_url' ); ?>" class="text-link"> <?php echo rc_text( 'journal.all' ); ?> <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"> <path d="M3 12h17m-6-6 6 6-6 6"></path></svg></a> </div>
<div class="post-grid"><?php rc_latest(); ?></div>
 </div>
 </section>
 <?php endif; ?><?php if ( rc_val( 'faq.visible' ) ) : ?>
<section class="section reader-faq" id="faqs" aria-labelledby="faq-heading">
<div class="wrap split">
<div class="copy">
<p class="eyebrow"><?php echo rc_html( 'faq.kicker' ); ?></p>
<h2 id="faq-heading"><?php echo rc_html( 'faq.heading' ); ?></h2> <a class="text-link" href="<?php echo rc_link( 'faq.button_url' ); ?>"> <?php echo rc_text( 'faq.button' ); ?> <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"> <path d="M3 12h17m-6-6 6 6-6 6"></path></svg></a> </div>
<div class="contents"><?php foreach ( rc_val( 'faq.items' ) as $i => $row ) : ?> <details<?php if ( 0 === $i && rc_val( "faq.open" ) ) echo " open"; ?>><summary><?php echo esc_html( $row['title'] ); ?><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="M5 12h14M12 5v14"></path></svg></summary><p><?php echo rc_inline( $row['body'] ); ?></p></details> <?php endforeach; ?></div>
 </div>
 </section>
 <?php endif; ?></main>
