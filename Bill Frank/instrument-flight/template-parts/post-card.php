<article id="post-<?php the_ID(); ?>" <?php post_class(empty($args['featured'])?'card postcard':'feature split card postcard'); ?>>
<a tabindex="-1" aria-hidden="true" href="<?php the_permalink(); ?>"><?php if(has_post_thumbnail()) the_post_thumbnail('large',['alt'=>'']); else { ?><img loading="lazy" width="800" height="450" src="<?php echo esc_url(iflight_image('sky.webp')); ?>" alt=""><?php } ?></a>
<div><div class="meta"><?php the_category(', '); ?> · <?php echo esc_html(get_the_date()); ?> · <?php echo (int)iflight_minutes(); ?> min read</div>
<h2><a href="<?php the_permalink(); ?>"><?php echo esc_html(get_the_title()?:__('Untitled','instrument-flight')); ?></a></h2>
<?php the_excerpt(); ?></div></article>
