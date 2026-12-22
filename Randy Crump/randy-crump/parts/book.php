<main id="main">
<section class="book-intro">
<div class="wrap split section">
<div class="still-life">
<div class="book-stage">
<div class="book-shadow"></div>
<div class="book-object">
<div class="leaves"></div>
<div class="cover"><img src="<?php echo rc_img( 'order.cover' ); ?>" alt="<?php echo rc_attr( 'order.cover_alt' ); ?>" width="1200" height="1800" fetchpriority="high"></div>
</div>
</div>
</div>
<div class="copy">
<p class="eyebrow"><?php echo rc_html( 'book_intro.kicker' ); ?></p>
<h1><?php echo rc_html( 'book_intro.heading' ); ?></h1>
<p class="subtitle"><?php echo rc_html( 'book_intro.subtitle' ); ?></p>
<p class="byline"><?php echo rc_html( 'book_intro.byline' ); ?></p>
<p><?php echo rc_html( 'book_intro.body' ); ?></p>
<div class="actions">
<button type="button" class="btn buy" data-dialog="order"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="M4.5 7h15l1 14h-17l1-14Z"></path><path d="M8.5 9V6a3.5 3.5 0 1 1 7 0v3"></path></svg> <?php echo rc_text( 'book_intro.button0' ); ?> </button>
<button type="button" class="btn outline" data-dialog="excerpt"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="M12 6c-2.6-2-6.3-2.4-10-1.9v15c3.7-.5 7.4-.1 10 1.9 2.6-2 6.3-2.4 10-1.9v-15C18.3 3.6 14.6 4 12 6Zm0 0v15"></path></svg> <?php echo rc_text( 'book_intro.button1' ); ?> </button></div>
 </div>
 </div>
 </section>
 <?php if ( rc_val( 'journey.visible' ) ) : ?>
<section class="wrap section split journey">
<div class="copy">
<p class="eyebrow"><?php echo rc_html( 'journey.kicker' ); ?></p>
<h2><?php echo rc_html( 'journey.heading' ); ?></h2>
<p class="lead"><?php echo rc_html( 'journey.lead' ); ?></p>
<p><?php echo rc_html( 'journey.body' ); ?></p>
<p><?php echo rc_html( 'journey.body2' ); ?></p>
<p><?php echo rc_html( 'journey.body3' ); ?></p> </div>
<div class="gallery" role="region" aria-label="Dream Chasing photo album" aria-roledescription="carousel" data-count="<?php echo count( rc_val( 'gallery.photos' ) ); ?>">
<div aria-live="polite" aria-atomic="true"><?php foreach ( rc_val( 'gallery.photos' ) as $i => $row ) : ?> <figure<?php if ( $i ) echo ' hidden'; ?>><img src="<?php echo rc_media_url( $row['image'] ); ?>" alt="<?php echo esc_attr( $row['alt'] ); ?>" loading="lazy"><figcaption><?php echo esc_html( $row['long'] ); ?></figcaption></figure> <?php endforeach; ?></div>
<div class="gallery-bar"> <span class="kicker"><span id="current-photo">01</span> &nbsp;/&nbsp; <?php echo esc_html( sprintf( '%02d', count( rc_val( 'gallery.photos' ) ) ) ); ?></span>
<button type="button" class="circle" aria-label="Previous photo" data-step="-1"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="M21 12H4m6-6-6 6 6 6"></path></svg></button>
<button type="button" class="circle" aria-label="Next photo" data-step="1"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="M3 12h17m-6-6 6 6-6 6"></path></svg></button> </div>
 </div>
 </section>
 <?php endif; ?><?php if ( rc_val( 'journey.visible' ) ) : ?>
<dl class="numbers wrap"><?php foreach ( rc_val( 'journey.stats' ) as $i => $row ) : ?> <div><dt><?php echo esc_html( $row['label'] ); ?></dt><dd><?php echo esc_html( $row['number'] ); ?></dd></div> <?php endforeach; ?></dl>
 <?php endif; ?><?php if ( rc_val( 'chapters.visible' ) ) : ?>
<section class="section chapters" id="chapters">
<div class="wrap split">
<div class="copy">
<p class="eyebrow"><?php echo rc_html( 'chapters.kicker' ); ?></p>
<h2><?php echo rc_html( 'chapters.heading' ); ?></h2>
<p><?php echo rc_html( 'chapters.body' ); ?></p>
<button type="button" class="btn outline" data-dialog="excerpt"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="M12 6c-2.6-2-6.3-2.4-10-1.9v15c3.7-.5 7.4-.1 10 1.9 2.6-2 6.3-2.4 10-1.9v-15C18.3 3.6 14.6 4 12 6Zm0 0v15"></path></svg> <?php echo rc_text( 'chapters.button' ); ?> </button> </div>
<div class="contents"><?php foreach ( rc_val( 'chapters.items' ) as $i => $row ) : ?> <details><summary><span><?php echo esc_html( sprintf( '%02d', $i + 1 ) ); ?></span><?php echo esc_html( $row['title'] ); ?><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="M5 12h14M12 5v14"></path></svg></summary><p><?php echo rc_inline( $row['body'] ); ?></p></details> <?php endforeach; ?></div>
 </div>
 </section>
 <?php endif; ?><?php get_template_part( 'parts/quotation' ); ?> </main>
