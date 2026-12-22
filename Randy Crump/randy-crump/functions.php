<?php
defined( 'ABSPATH' ) || exit;
require_once __DIR__ . '/inc/content.php';
require_once __DIR__ . '/inc/stories.php';
require_once __DIR__ . '/inc/setup.php';
if ( is_admin() ) {
    require_once __DIR__ . '/inc/editor.php';
}

add_action( 'after_setup_theme', function () {
    add_theme_support( 'title-tag' );
    add_theme_support( 'post-thumbnails' );
    add_theme_support( 'automatic-feed-links' );
    add_theme_support( 'responsive-embeds' );
    add_theme_support( 'html5', array( 'gallery', 'caption', 'style', 'script', 'search-form' ) );
    register_nav_menu( 'primary', __( 'Main navigation', 'randy-crump' ) );
} );

add_action( 'wp_enqueue_scripts', function () {
    $base = get_template_directory_uri();
    $v = wp_get_theme( get_template() )->get( 'Version' );
    wp_enqueue_style( 'rc-base', $base . '/assets/style.css', array(), $v );
    wp_enqueue_style( 'rc-author', $base . '/assets/author.css', array( 'rc-base' ), $v );
    wp_enqueue_style( 'rc-theme', $base . '/style.css', array( 'rc-author' ), $v );
    wp_add_inline_style( 'rc-theme', rc_design() );
    wp_enqueue_script( 'rc-site', $base . '/assets/site.js', array(), $v, true );
    $ui = array( 'skyline' => rc_media_src( rc_val( 'invite.skyline' ) ), 'motion' => (bool) rc_val( 'design.motion' ) );
    foreach ( array( 'brand.open', 'brand.close', 'brand.menu', 'publisher.email', 'publisher.prefix', 'form.copied', 'form.selected', 'form.required' ) as $key ) {
        $ui[ explode( '.', $key )[1] ] = rc_val( $key );
    }
    wp_add_inline_script( 'rc-site', 'window.rcSite = ' . wp_json_encode( $ui, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_QUOT | JSON_HEX_APOS ) . ';', 'before' );
} );

add_action( 'wp_head', function () {
    if ( ! has_site_icon() ) {
        echo '<link rel="icon" href="' . esc_url( get_template_directory_uri() . '/assets/monogram.svg' ) . '" type="image/svg+xml">';
    }
    $layout = rc_layout();
    $desc = 'story' === $layout ? get_the_excerpt( get_queried_object_id() ) : rc_val( 'seo.' . $layout );
    if ( $desc && ! defined( 'WPSEO_VERSION' ) && ! defined( 'RANK_MATH_VERSION' ) ) {
        echo '<meta name="description" content="' . esc_attr( wp_strip_all_tags( $desc ) ) . '">';
    }
} );

add_action( 'admin_bar_menu', function ( $bar ) {
    if ( is_admin() || ! current_user_can( 'edit_theme_options' ) ) return;
    $tab = rc_layout();
    $bar->add_node( array(
        'id' => 'rc-content',
        'title' => __( 'Edit author site', 'randy-crump' ),
        'href' => rc_editor_url( 'story' === $tab ? 'blog' : $tab ),
    ) );
}, 90 );
