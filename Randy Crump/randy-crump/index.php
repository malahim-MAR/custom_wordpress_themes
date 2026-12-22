<?php get_header(); ?>
<main id="main" class="wrap section">
    <div class="blog-title">
        <h1><?php echo esc_html( is_search() ? sprintf( __( 'Search results for “%s”', 'randy-crump' ), get_search_query( false ) ) : wp_strip_all_tags( get_the_archive_title() ) ); ?></h1>
    </div>
    <div class="post-grid">
    <?php while ( have_posts() ) { the_post(); rc_card( get_post() ); } ?>
    </div>
    <?php if ( ! have_posts() && ! $wp_query->post_count ) echo '<p>' . rc_text( 'listing.empty' ) . '</p>'; ?>
    <?php the_posts_pagination(); ?>
</main>
<?php get_footer(); ?>
