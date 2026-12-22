<?php if(post_password_required()) return; ?>
<section id="comments">
<?php if(have_comments()): ?><h2>Comments</h2><ol><?php wp_list_comments(['style'=>'ol','avatar_size'=>42]); ?></ol><?php the_comments_pagination(); endif; comment_form(); ?>
</section>
