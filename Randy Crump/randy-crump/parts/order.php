<dialog id="order" aria-labelledby="order-heading">
<button type="button" aria-label="Close" class="circle close" data-close> <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"> <path d="m5 5 14 14M5 19 19 5"></path> </svg> </button>
<div class="order-inner">
<div> <img src="<?php echo rc_img( 'order.cover' ); ?>" alt="<?php echo rc_attr( 'order.cover_alt' ); ?>" loading="lazy"> </div>
<div>
<p class="eyebrow"><?php echo rc_html( 'order.kicker' ); ?></p>
<h2 id="order-heading"><?php echo rc_html( 'order.heading' ); ?></h2>
<p><?php echo rc_html( 'order.body' ); ?></p>
<div class="publisher-links"> <a href="<?php echo rc_publisher_url( 'email' ); ?>"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"> <rect x="2" y="4.5" width="20" height="15" rx="2"></rect> <path d="m3 6 9 7 9-7"></path></svg> <?php echo rc_text( 'publisher.email' ); ?> </a> <a href="<?php echo rc_publisher_url( 'phone' ); ?>"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"> <path d="M21 17.3v2.5a2 2 0 0 1-2.1 2C10.4 21 3 13.6 2.2 5.1a2 2 0 0 1 2-2.1h3a2 2 0 0 1 2 1.7l.7 3.1c.2.8 0 1.5-.6 2l-1.2 1.1a16 16 0 0 0 5.2 5.1l1.1-1.2c.5-.6 1.2-.8 2-.6l3 .7c1 .2 1.6 1.1 1.6 2.4Z"></path></svg> <?php echo rc_text( 'publisher.phone' ); ?> </a> </div>
 <a href="<?php echo rc_link( 'order.button_url' ); ?>" class="btn"> <?php echo rc_text( 'order.button' ); ?> <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"> <path d="M3 12h17m-6-6 6 6-6 6"></path></svg></a> </div>
 </div>
 </dialog>
