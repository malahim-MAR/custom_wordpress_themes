<footer class="site-footer">
<div class="wrap"> <?php rc_invitation(); ?>
<div class="footer-links">
<div class="footer-brand"> <a class="signature" href="<?php echo esc_url( home_url( '/' ) ); ?>" aria-label="<?php echo rc_attr( 'brand.signature' ); ?>"><?php echo rc_text( 'brand.signature' ); ?></a>
<p><?php echo rc_html( 'foot.bio' ); ?></p> <span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg> <?php echo rc_text( 'foot_inner.location' ); ?> </span> </div>
<nav aria-label="Explore the site">
<h3><?php echo rc_html( 'foot.explore' ); ?></h3><?php foreach ( rc_val( 'foot.links' ) as $row ) : ?><a href="<?php echo rc_url( $row['url'] ); ?>"><?php echo esc_html( $row['text'] ); ?></a><?php endforeach; ?></nav>
<nav aria-label="Reader resources">
<h3><?php echo rc_html( 'foot.readers' ); ?></h3>
<button type="button" data-dialog="excerpt"><?php echo rc_text( 'foot.reader0' ); ?></button>
<button type="button" data-dialog="order"><?php echo rc_text( 'foot.reader1' ); ?></button> <a href="<?php echo rc_link( 'foot.reader2_url' ); ?>"><?php echo rc_text( 'foot.reader2' ); ?></a> <a href="<?php echo rc_link( 'foot.reader3_url' ); ?>"><?php echo rc_text( 'foot.reader3' ); ?></a> </nav>
<div class="footer-contact">
<h3><?php echo rc_html( 'foot_inner.inquiries' ); ?></h3>
<p><?php echo rc_html( 'publisher.name' ); ?></p>
<div class="publisher-links"> <a href="<?php echo rc_publisher_url( 'email' ); ?>"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><rect x="2" y="4.5" width="20" height="15" rx="2"></rect><path d="m3 6 9 7 9-7"></path></svg> <?php echo rc_text( 'publisher.email' ); ?> </a> <a href="<?php echo rc_publisher_url( 'phone' ); ?>"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="M21 17.3v2.5a2 2 0 0 1-2.1 2C10.4 21 3 13.6 2.2 5.1a2 2 0 0 1 2-2.1h3a2 2 0 0 1 2 1.7l.7 3.1c.2.8 0 1.5-.6 2l-1.2 1.1a16 16 0 0 0 5.2 5.1l1.1-1.2c.5-.6 1.2-.8 2-.6l3 .7c1 .2 1.6 1.1 1.6 2.4Z"></path></svg> <?php echo rc_text( 'publisher.phone' ); ?> </a> </div>
 </div>
 </div>
<div class="copyright"> <span><?php echo rc_text( 'foot_inner.copyright' ); ?></span> <a href="#top" class="return-top"> <?php echo rc_text( 'foot_inner.top' ); ?> <span class="circle"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="M12 21V4M5 11l7-7 7 7"></path></svg></span></a> </div>
 </div>
 </footer>
