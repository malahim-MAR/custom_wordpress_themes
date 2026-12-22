<dialog id="excerpt" aria-labelledby="excerpt-heading">
<button type="button" aria-label="Close" class="circle close" data-close> <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"> <path d="m5 5 14 14M5 19 19 5"></path> </svg> </button>
<div class="sample-body">
<p class="eyebrow"><?php echo rc_html( 'excerpt.kicker' ); ?></p>
<h2 id="excerpt-heading"><?php echo rc_html( 'excerpt.heading' ); ?></h2>
<p class="excerpt-source"><?php echo rc_html( 'excerpt.body' ); ?></p>
<div class="prose"><?php echo rc_html( 'excerpt.prose' ); ?></div>
<div class="actions">
<button type="button" class="btn buy" data-dialog="order"> <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"> <path d="M4.5 7h15l1 14h-17l1-14Z"></path> <path d="M8.5 9V6a3.5 3.5 0 1 1 7 0v3"></path></svg> <?php echo rc_text( 'excerpt.buy' ); ?> </button>
<button type="button" class="text-link" data-close><?php echo rc_text( 'excerpt.close' ); ?></button> </div>
 </div>
 </dialog>
