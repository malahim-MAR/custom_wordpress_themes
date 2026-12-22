<?php if ( rc_val( 'quote.visible' ) ) : ?>
<figure class="quotation">
<div class="wrap"> <span class="quote-mark" aria-hidden="true">“</span> <blockquote><?php echo rc_html( 'quote.body' ); ?></blockquote> <figcaption class="signature"><?php echo rc_text( 'quote.author' ); ?></figcaption> </div>
 </figure>
<?php endif; ?>
