<?php get_header(); ?>
<main id="main" class="wrap section">
    <p class="eyebrow">404</p>
    <h1><?php esc_html_e( 'Page not found', 'randy-crump' ); ?></h1>
    <div class="actions"><a class="btn" href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'Return home', 'randy-crump' ); ?></a></div>
</main>
<?php get_footer(); ?>
