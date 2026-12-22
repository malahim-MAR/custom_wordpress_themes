<?php get_header(); ?>
<main id="main">
<?php while ( have_posts() ) : the_post();
    if ( post_password_required() ) {
        echo '<div class="section wrap">' . get_the_password_form() . '</div>';
    } else {
        get_template_part( 'parts/story' );
    }
endwhile; ?>
</main>
<?php get_footer(); ?>
