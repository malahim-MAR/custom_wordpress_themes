<header class="masthead">
<div class="wrap header-inner"> <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="signature" aria-label="<?php echo rc_attr( 'brand.signature' ); ?>"><?php echo rc_text( 'brand.signature' ); ?></a>
<nav id="navigation" aria-label="Main menu"><?php rc_navigation(); ?></nav>
<div class="nav-actions">
<button type="button" class="btn buy" data-dialog="order"> <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"> <path d="M4.5 7h15l1 14h-17l1-14Z"></path> <path d="M8.5 9V6a3.5 3.5 0 1 1 7 0v3"></path></svg> <?php echo rc_text( 'brand.buy' ); ?> </button>
<button class="menu-toggle" type="button" aria-controls="navigation" aria-expanded="false" aria-label="Open navigation"> <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"> <path d="M2 6h20M2 12h20M2 18h20"></path></svg><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"> <path d="m5 5 14 14M5 19 19 5"></path> </svg> </button> </div>
 </div>
 </header>
