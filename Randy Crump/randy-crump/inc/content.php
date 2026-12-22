<?php
defined( 'ABSPATH' ) || exit;

// Each section has its own option. Changes to one page never replace another page's fields.
function rc_sections() {
    static $sections;
    if ( ! isset( $sections ) ) {
        $sections = wp_json_file_decode( __DIR__ . '/sections.json', array( 'associative' => true ) );
    }
    return $sections;
}

function rc_val( $path ) {
    list( $section, $field ) = explode( '.', $path, 2 );
    $values = get_option( 'rc_content_' . $section, array() );
    return $values[ $field ] ?? rc_sections()[ $section ]['fields'][ $field ][2] ?? '';
}

function rc_text( $key ) { return esc_html( rc_val( $key ) ); }
function rc_attr( $key ) { return esc_attr( rc_val( $key ) ); }
function rc_link( $key ) { return rc_url( rc_val( $key ) ); }
function rc_img( $key )  { return rc_media_url( rc_val( $key ) ); }

function rc_tabs() {
    return array(
        'global' => 'Site settings', 'home' => 'Home', 'book' => 'About the Book',
        'author' => 'About the Author', 'blog' => 'Blog & stories', 'contact' => 'Contact',
        'shared' => 'Shared sections', 'footer' => 'Footer',
    );
}
function rc_editor_url( $tab = 'global' ) {
    return add_query_arg( array( 'page' => 'rc-author-site', 'tab' => $tab ), admin_url( 'admin.php' ) );
}
function rc_pages() {
    return array( 'home' => 'Home', 'book' => 'About the Book', 'author' => 'About the Author', 'blog' => 'Blog', 'contact' => 'Contact' );
}
function rc_layout() {
    if ( is_singular( 'post' ) ) return 'story';
    if ( is_page() ) {
        $key = array_search( get_queried_object_id(), get_option( 'rc_pages', array() ), true );
        if ( $key && isset( rc_pages()[ $key ] ) ) return $key;
        return 'page';
    }
    if ( is_front_page() ) return 'home';
    return is_home() ? 'blog' : 'page';
}

function rc_media_src( $value ) {
    if ( is_numeric( $value ) ) return wp_get_attachment_image_url( (int) $value, 'full' ) ?: '';
    if ( 0 === strpos( $value, 'assets/images/' ) ) {
        return get_template_directory_uri() . '/' . $value;
    }
    return esc_url_raw( $value, array( 'http', 'https' ) );
}
function rc_media_url( $value ) { return esc_url( rc_media_src( $value ) ); }

// Internal destinations follow the page ID even if the page slug or permalink format changes.
function rc_url( $value ) {
    if ( ! preg_match( '/^@(home|book|author|blog|contact)([?#].*)?$/', $value, $m ) ) {
        return esc_url( $value );
    }
    $id = get_option( 'rc_pages', array() )[ $m[1] ] ?? 0;
    $url = $id ? get_permalink( $id ) : home_url( '/' );
    $tail = $m[2] ?? '';
    if ( 0 === strpos( $tail, '?' ) && false !== strpos( $url, '?' ) ) $tail = '&' . substr( $tail, 1 );
    return esc_url( $url . $tail );
}

function rc_allowed( $rich = false ) {
    $tags = array(
        'strong' => array(), 'b' => array(), 'em' => array(), 'i' => array(), 'br' => array(),
        'a' => array( 'href' => true, 'title' => true ),
        'button' => array( 'type' => true, 'data-dialog' => true ),
    );
    if ( $rich ) $tags += array( 'p' => array(), 'blockquote' => array(), 'ul' => array(), 'ol' => array(), 'li' => array(), 'hr' => array() );
    return $tags;
}
function rc_inline( $s, $rich = false ) {
    $s = wp_kses( $s, rc_allowed( $rich ) );
    return preg_replace_callback( '~href=(["\'])(@(?:home|book|author|contact|blog)(?:[?#][^"\']*)?)\1~', function ( $m ) {
        return 'href="' . rc_url( html_entity_decode( $m[2], ENT_QUOTES, 'UTF-8' ) ) . '"';
    }, $s );
}
function rc_html( $key ) { return rc_inline( rc_val( $key ), 'excerpt.prose' === $key ); }

function rc_publisher_url( $type ) {
    return 'email' === $type ?
        esc_url( 'mailto:' . sanitize_email( rc_val( 'publisher.email' ) ) . '?subject=' . rawurlencode( rc_val( 'publisher.subject' ) ) ) :
        esc_url( 'tel:' . preg_replace( '/[^0-9+]/', '', rc_val( 'publisher.phone' ) ) );
}

function rc_navigation() {
    $menu = get_nav_menu_locations()['primary'] ?? 0;
    $items = $menu ? wp_get_nav_menu_items( $menu ) : array();
    $active = rc_layout();
    if ( 'story' === $active ) $active = 'blog';
    $ids = get_option( 'rc_pages', array() );
    if ( $items ) {
        foreach ( $items as $item ) {
            $current = ( (int) $item->object_id === ( $ids[ $active ] ?? 0 ) && 'page' === $item->object ) ||
                ( is_singular() && get_permalink() === $item->url );
            printf( '<a href="%s"%s%s>%s</a>', esc_url( $item->url ), $current ? ' aria-current="page"' : '',
                '_blank' === $item->target ? ' target="_blank" rel="noopener"' : '', esc_html( $item->title ) );
        }
        return;
    }
    foreach ( rc_pages() as $key => $title ) {
        $label = isset( $ids[ $key ] ) ? get_the_title( $ids[ $key ] ) : $title;
        printf( '<a href="%s"%s>%s</a>', rc_url( '@' . $key ), $active === $key ? ' aria-current="page"' : '', esc_html( $label ) );
    }
}
function rc_invitation() {
    $key = array( 'book' => 'invite_book', 'contact' => 'invite_contact' )[ rc_layout() ] ?? 'invite';
    if ( rc_val( $key . '.visible' ) ) get_template_part( 'parts/' . $key );
}
function rc_fonts() {
    return array( 'DM Serif Display', 'DM Sans', 'Manrope', 'Newsreader', 'Georgia', 'Arial', 'Allison' );
}
function rc_design() {
    $vars = '--rc-crop:' . absint( rc_val( 'hero.desktop' ) ) . '%;';
    foreach ( array( 'paper','sand','ink','muted','rust','hover','gold','hero','button','shade' ) as $key ) {
        $vars .= '--rc-' . $key . ':' . sanitize_hex_color( rc_val( 'design.' . $key ) ) . ';';
        if ( ! in_array( $key, array( 'hero', 'button', 'shade' ), true ) ) $vars .= '--' . $key . ':var(--rc-' . $key . ');';
    }
    foreach ( array( 'display' => 'serif', 'body' => 'sans', 'sub' => 'subtitle' ) as $field => $var ) {
        $font = rc_val( 'design.' . $field );
        if ( in_array( $font, rc_fonts(), true ) ) {
            $vars .= '--' . $var . ':"' . $font . '",' . ( 'display' === $field ? 'serif' : 'sans-serif' ) . ';';
        }
    }
    $url = esc_url_raw( rc_media_src( rc_val( 'quote.image' ) ) );
    $background = wp_json_encode( $url, JSON_HEX_TAG | JSON_UNESCAPED_SLASHES );
    return ':root{' . $vars . '--quote-photo:url(' . $background . ')}.subtitle{font-family:var(--subtitle)}'
        . '@media(max-width:980px){:root{--rc-crop:' . absint( rc_val( 'hero.mobile' ) ) . '%;}}'
        . '.hero{--shade:var(--rc-shade)}.hero-text h1 em{color:var(--rc-hero)}'
        . '.index .masthead .buy,.hero .btn:not(.outline),.drawer-base .btn{background:var(--rc-button);border-color:var(--rc-button)}';
}
