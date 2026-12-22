<?php
defined( 'ABSPATH' ) || exit;

function rc_story_query( $args = array() ) {
    $starter = (int) get_option( 'rc_sample_post' );
    return new WP_Query( wp_parse_args( $args, array(
        'post_type' => 'post', 'post_status' => 'publish', 'has_password' => false,
        'ignore_sticky_posts' => true, 'post__not_in' => $starter ? array( $starter ) : array(),
        'orderby' => array( 'date' => 'DESC', 'ID' => 'DESC' ),
    ) ) );
}

function rc_category( $post ) {
    $items = get_the_category( $post->ID );
    return $items ? $items[0]->name : '';
}
function rc_post_meta_line( $post ) {
    $time = absint( get_post_meta( $post->ID, '_rc_minutes', true ) );
    if ( ! $time ) $time = max( 1, ceil( str_word_count( wp_strip_all_tags( $post->post_content ) ) / 200 ) );
    echo '<span>' . esc_html( rc_category( $post ) ) . '</span>' . absint( $time ) . ' ' . rc_text( 'listing.minutes' );
}

function rc_post_picture( $item, $priority = false ) {
    $id = get_post_thumbnail_id( $item );
    $src = $id ? wp_get_attachment_image_url( $id, 'full' ) : '';
    $alt = $id ? get_post_meta( $id, '_wp_attachment_image_alt', true ) : '';
    $fallback = get_post_meta( $item->ID, '_rc_fallback', true );
    if ( ! $src ) $src = rc_media_src( $fallback ?: rc_val( 'listing.fallback' ) );
    if ( ! $alt ) $alt = get_the_title( $item );
    printf( '<img src="%s" alt="%s" %s>', esc_url( $src ), esc_attr( $alt ), $priority ? 'fetchpriority="high"' : 'loading="lazy"' );
}
function rc_story_image() {
    rc_post_picture( get_post(), true );
    $caption = get_post_meta( get_the_ID(), '_rc_caption', true );
    if ( ! $caption ) $caption = wp_get_attachment_caption( get_post_thumbnail_id() );
    if ( $caption ) echo '<figcaption>' . esc_html( $caption ) . '</figcaption>';
}
function rc_byline() {
    $by = get_post_meta( get_the_ID(), '_rc_byline', true );
    $note = get_post_meta( get_the_ID(), '_rc_chapter', true );
    echo $by ? esc_html( $by ) : rc_text( 'article.byline' );
    if ( $note ) echo '<span>' . esc_html( $note ) . '</span>';
}
function rc_card( $item, $featured = false ) {
    get_template_part( 'parts/card', null, compact( 'item', 'featured' ) );
}
function rc_latest() {
    $query = rc_story_query( array( 'posts_per_page' => 3, 'no_found_rows' => true ) );
    foreach ( $query->posts as $post ) rc_card( $post );
    if ( ! $query->posts ) echo '<p>' . rc_text( 'listing.empty' ) . '</p>';
}
function rc_blog_feed() {
    $page = max( 1, absint( $_GET['story-page'] ?? 1 ) );
    $feed = rc_story_query( array( 'posts_per_page' => 13, 'paged' => $page ) );
    $posts = $feed->posts;
    if ( ! $posts ) {
        echo '<p>' . rc_text( 'listing.empty' ) . '</p>';
        return;
    }
    if ( 1 === $page ) rc_card( array_shift( $posts ), true );
    if ( $posts ) {
        $topics = array_unique( array_filter( array_map( 'rc_category', $posts ) ) );
        ?>
        <div class="section-head">
            <h2><?php echo rc_html( 'listing.more' ); ?></h2>
            <div class="filters" role="group" aria-label="Filter more stories">
                <button type="button" data-filter="*" aria-pressed="true"><?php echo rc_text( 'listing.all' ); ?></button>
                <?php foreach ( $topics as $topic ) : ?>
                <button type="button" data-filter="<?php echo esc_attr( $topic ); ?>" aria-pressed="false"><?php echo esc_html( $topic ); ?></button>
                <?php endforeach; ?>
            </div>
        </div>
        <div class="post-grid"><?php foreach ( $posts as $post ) rc_card( $post ); ?></div>
        <?php
    }
    if ( $feed->max_num_pages > 1 ) {
        echo '<nav class="rc-pagination" aria-label="Stories">' . wp_kses_post( paginate_links( array(
            'base' => add_query_arg( 'story-page', '%#%' ), 'format' => '',
            'total' => $feed->max_num_pages, 'current' => $page,
        ) ) ) . '</nav>';
    }
}
function rc_next_story() {
    $args = array( 'no_found_rows' => true, 'posts_per_page' => 1 );
    $previous = get_previous_post();
    if ( $previous && ! $previous->post_password && (int) get_option( 'rc_sample_post' ) !== $previous->ID ) return $previous;
    $posts = rc_story_query( $args )->posts;
    return $posts && $posts[0]->ID !== get_the_ID() ? $posts[0] : null;
}
