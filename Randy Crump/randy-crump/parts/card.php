<?php
$item = $args['item'];
$featured = $args['featured'];
$category = rc_category( $item );
?>
<article class="<?php echo $featured ? 'post feature' : 'post'; ?>" data-topic="<?php echo esc_attr( $category ); ?>"><a href="<?php echo esc_url( get_permalink( $item ) ); ?>">
<div class="post-image"><?php rc_post_picture( $item, $featured ); ?></div>
<div class="post-copy">
<div class="meta"><?php rc_post_meta_line( $item ); ?></div>
<h3><?php echo esc_html( get_the_title( $item ) ); ?></h3>
<p><?php echo esc_html( wp_strip_all_tags( get_the_excerpt( $item ) ) ); ?></p><span class="text-link"> <?php echo rc_text( 'listing.read' ); ?> <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="M3 12h17m-6-6 6 6-6 6"></path></svg></span></div>
</a></article>
