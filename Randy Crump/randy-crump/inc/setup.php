<?php
defined( 'ABSPATH' ) || exit;

// Only create content automatically on a fresh WordPress install. Existing sites opt in.
add_action( 'after_switch_theme', function () {
    if ( get_option( 'rc_installed' ) || ! current_user_can( 'manage_options' ) ) return;
    $posts = get_posts( array( 'post_type' => array( 'post', 'page' ), 'numberposts' => 3 ) );
    foreach ( $posts as $post ) {
        if ( ! in_array( $post->post_name, array( 'hello-world', 'sample-page' ), true ) ) return;
    }
    if ( 'posts' === get_option( 'show_on_front' ) && ( ! $posts || get_option( 'fresh_site' ) ) ) rc_build_site( true, true );
} );

function rc_import_photo( $row, $post_id ) {
    require_once ABSPATH . 'wp-admin/includes/image.php';
    $file = get_template_directory() . '/' . $row['image'];
    $upload = wp_upload_bits( wp_basename( $file ), null, file_get_contents( $file ) );
    if ( $upload['error'] ) return false;
    $photo = wp_insert_attachment( array(
        'post_mime_type' => wp_get_image_mime( $file ),
        'post_title' => $row['title'], 'post_excerpt' => $row['caption'],
        'post_status' => 'inherit',
    ), $upload['file'], $post_id, true );
    if ( is_wp_error( $photo ) ) return false;
    update_post_meta( $photo, '_wp_attachment_image_alt', $row['alt'] );
    wp_update_attachment_metadata( $photo, wp_generate_attachment_metadata( $photo, $upload['file'] ) );
    return set_post_thumbnail( $post_id, $photo );
}

function rc_build_site( $front, $stories ) {
    if ( ! current_user_can( 'manage_options' ) || ! current_user_can( 'publish_pages' ) ) return;
    if ( get_option( 'rc_installed' ) ) return;
    if ( ! add_option( 'rc_setup_lock', time(), '', false ) ) {
        if ( time() - (int) get_option( 'rc_setup_lock' ) < 300 ) return;
        update_option( 'rc_setup_lock', time(), false );
    }
    try {
        $ids = get_option( 'rc_pages', array() );
        foreach ( rc_pages() as $key => $label ) {
            if ( ! empty( $ids[ $key ] ) && get_post( $ids[ $key ] ) ) continue;
            $id = wp_insert_post( array(
                'post_title' => $label, 'post_type' => 'page', 'post_status' => 'publish',
                'post_name' => 'blog' === $key ? 'blogs' : sanitize_title( $label ),
                'comment_status' => 'closed',
            ), true );
            if ( is_wp_error( $id ) ) return $id;
            $ids[ $key ] = $id;
            update_option( 'rc_pages', $ids );
        }
        if ( $stories && current_user_can( 'publish_posts' ) ) {
            $starter = get_post( 1 );
            if ( $starter && 'post' === $starter->post_type && 'hello-world' === $starter->post_name ) {
                update_option( 'rc_sample_post', 1 );
            }
            $done = get_option( 'rc_seed_posts', array() );
            $rows = wp_json_file_decode( __DIR__ . '/stories.json', array( 'associative' => true ) );
            foreach ( $rows as $i => $row ) {
                if ( ! empty( $done[ $row['slug'] ] ) ) continue;
                $cat = term_exists( $row['category'], 'category' );
                if ( ! $cat ) $cat = wp_insert_term( $row['category'], 'category' );
                if ( is_wp_error( $cat ) ) return $cat;
                $date = gmdate( 'Y-m-d H:i:s', time() - ( $i + 1 ) * DAY_IN_SECONDS );
                $id = wp_insert_post( wp_slash( array(
                    'post_type' => 'post', 'post_status' => 'publish', 'post_name' => $row['slug'],
                    'post_date_gmt' => $date, 'post_date' => get_date_from_gmt( $date ),
                    'post_title' => $row['title'], 'post_excerpt' => $row['excerpt'],
                    'post_category' => array( (int) $cat['term_id'] ), 'post_content' => $row['content'],
                    'comment_status' => 'closed', 'ping_status' => 'closed',
                    'meta_input' => array( '_rc_chapter' => $row['chapter'], '_rc_minutes' => $row['minutes'] ),
                ) ), true );
                if ( is_wp_error( $id ) ) return $id;
                $done[ $row['slug'] ] = $id;
                update_option( 'rc_seed_posts', $done );
                if ( ! rc_import_photo( $row, $id ) ) {
                    update_post_meta( $id, '_rc_fallback', $row['image'] );
                    update_post_meta( $id, '_rc_caption', $row['caption'] );
                }
            }
        }
        if ( ! has_nav_menu( 'primary' ) ) {
            $menu = wp_create_nav_menu( 'Author navigation ' . $ids['home'] );
            if ( ! is_wp_error( $menu ) ) {
                foreach ( $ids as $id ) {
                    wp_update_nav_menu_item( $menu, 0, array(
                        'menu-item-type' => 'post_type', 'menu-item-object' => 'page',
                        'menu-item-object-id' => $id, 'menu-item-status' => 'publish',
                    ) );
                }
                $locations = get_nav_menu_locations();
                $locations['primary'] = $menu;
                set_theme_mod( 'nav_menu_locations', $locations );
            }
        }
        if ( $front ) {
            update_option( 'page_on_front', $ids['home'] );
            update_option( 'show_on_front', 'page' );
        }
        update_option( 'rc_installed', 1 );
    } finally {
        delete_option( 'rc_setup_lock' );
    }
}
