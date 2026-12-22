<?php
get_header();
$rc_layout = rc_layout();
if ( have_posts() ) the_post();
if ( is_page() && post_password_required() ) {
    echo '<main id="main" class="wrap section">' . get_the_password_form() . '</main>';
} elseif ( isset( rc_pages()[ $rc_layout ] ) ) {
    get_template_part( 'parts/' . $rc_layout );
    if ( is_page() && trim( get_the_content() ) ) {
        echo '<div class="wrap section rc-extra">';
        the_content();
        echo '</div>';
    }
} else {
    ?>
    <main id="main" class="wrap section"><h1><?php the_title(); ?></h1>
    <div class="rc-extra"><?php the_content(); wp_link_pages(); ?></div></main>
    <?php
}
get_footer();
