<footer class="site-footer">
<div class="wrap"> <?php rc_invitation(); ?>
<div class="footer-links">
<div class="footer-brand"> <a class="signature" href="<?php echo esc_url( home_url( '/' ) ); ?>" aria-label="<?php echo rc_attr( 'brand.signature' ); ?>"><?php echo rc_text( 'brand.signature' ); ?></a>
<p><?php echo rc_html( 'foot.bio' ); ?></p> </div>
<nav aria-label="Explore the site">
<h3><?php echo rc_html( 'foot.explore' ); ?></h3><?php foreach ( rc_val( 'foot.links' ) as $row ) : ?><a href="<?php echo rc_url( $row['url'] ); ?>"><?php echo esc_html( $row['text'] ); ?></a><?php endforeach; ?></nav>
<nav aria-label="Reader resources">
<h3><?php echo rc_html( 'foot.readers' ); ?></h3>
<button type="button" data-dialog="excerpt"><?php echo rc_text( 'foot.reader0' ); ?></button>
<button type="button" data-dialog="order"><?php echo rc_text( 'foot.reader1' ); ?></button> <a href="<?php echo rc_link( 'foot.reader2_url' ); ?>"><?php echo rc_text( 'foot.reader2' ); ?></a> <a href="<?php echo rc_link( 'foot.reader3_url' ); ?>"><?php echo rc_text( 'foot.reader3' ); ?></a> </nav>
<div class="footer-contact">
<h3><?php echo rc_html( 'foot_home.social' ); ?></h3>
<div class="publisher-links"> <a href="<?php echo rc_link( 'foot_home.instagram' ); ?>" aria-label="Instagram"> <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"> <rect x="3" y="3" width="18" height="18" rx="5"></rect> <circle cx="12" cy="12" r="4"></circle> <path d="M17.5 6.5h.01"></path> </svg> </a> <a href="<?php echo rc_link( 'foot_home.facebook' ); ?>" aria-label="Facebook"> <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"> <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path> </svg> </a> <a href="<?php echo rc_link( 'foot_home.tiktok' ); ?>" aria-label="TikTok"> <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"> <path d="M9 12a4 4 0 1 0 4 4V3c.5 2.8 2.7 4.8 6 5"></path> </svg> </a> </div>
 </div>
 </div>
<div class="copyright">
<div style="display: flex;gap:10px; align-items:center"> <span><?php echo rc_text( 'foot_home.copyright' ); ?></span> <a href="<?php echo rc_link( 'foot_home.credit' ); ?>" target="_blank"> <img src="<?php echo rc_img( 'foot_home.logo' ); ?>" alt="<?php echo rc_attr( 'foot_home.logo_alt' ); ?>" style="width: 120px; filter: brightness(0) invert(1);"> </a> </div>
 <a href="#top" class="return-top" aria-label="Back to top"> <span class="circle"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"> <path d="M12 21V4M5 11l7-7 7 7"></path></svg></span></a> </div>
 </div>
 </footer>
