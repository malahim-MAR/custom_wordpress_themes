<article class="story wrap section" id="<?php echo esc_attr( get_post_field( "post_name" ) ); ?>">
<div class="story-top"> <a class="back text-link" href="<?php echo rc_link( 'article.back_url' ); ?>"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="M21 12H4m6-6-6 6 6 6"></path></svg> <?php echo rc_text( 'article.back' ); ?> </a>
<div class="meta"><?php rc_post_meta_line( get_post() ); ?></div>
<h1><?php echo esc_html( get_the_title() ); ?></h1>
<div class="author-line"><img src="<?php echo rc_img( 'article.portrait' ); ?>" alt="" loading="lazy">
<div><?php rc_byline(); ?></div>
</div>
 </div>
<figure><?php rc_story_image(); ?></figure>
<div class="prose"><?php the_content(); wp_link_pages(); ?></div>
<div class="afterword">
<p><?php echo rc_html( 'article.credit' ); ?></p>
<button type="button" class="btn buy" data-dialog="order"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="M4.5 7h15l1 14h-17l1-14Z"></path><path d="M8.5 9V6a3.5 3.5 0 1 1 7 0v3"></path></svg> <?php echo rc_text( 'article.order' ); ?> </button> </div>
 <?php $next = rc_next_story(); if ( $next ) : ?><div class="next-story">
<p class="eyebrow"><?php echo rc_html( 'article.next' ); ?></p> <a href="<?php echo esc_url( get_permalink( $next ) ); ?>" class="next-link"><?php echo esc_html( get_the_title( $next ) ); ?> <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="M3 12h17m-6-6 6 6-6 6"></path></svg></a> </div><?php endif; ?> </article>
