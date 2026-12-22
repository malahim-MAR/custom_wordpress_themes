<div class="filters row"><a class="chip" href="<?php echo esc_url(iflight_url('blog')); ?>">All posts</a>
<?php foreach(get_categories(['hide_empty'=>false,'exclude'=>get_option('default_category')]) as $cat): ?>
<a class="chip" <?php if(is_category($cat->term_id)): ?>aria-current="page"<?php endif; ?> href="<?php echo esc_url(get_category_link($cat)); ?>"><?php echo esc_html($cat->name); ?></a>
<?php endforeach; get_search_form(); ?></div>
