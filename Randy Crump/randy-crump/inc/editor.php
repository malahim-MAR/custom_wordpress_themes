<?php
defined( 'ABSPATH' ) || exit;

add_action( 'admin_menu', function () {
    add_menu_page( 'Author Site', 'Author Site', 'edit_theme_options', 'rc-author-site', 'rc_editor', 'dashicons-book-alt', 3 );
} );
add_action( 'admin_notices', function () {
    if ( get_option( 'rc_installed' ) || ! current_user_can( 'manage_options' ) ) return;
    if ( 'rc-author-site' === ( $_GET['page'] ?? '' ) ) return;
    echo '<div class="notice notice-info"><p><strong>Randy Crump</strong> &nbsp; <a href="' . esc_url( rc_editor_url() ) . '">Set up the five author pages and blog stories</a>.</p></div>';
} );

function rc_page_tab( $id ) {
    return array_search( (int) $id, get_option( 'rc_pages', array() ), true );
}
add_action( 'admin_enqueue_scripts', function ( $screen ) {
    $is_page = 'post.php' === $screen && rc_page_tab( $_GET['post'] ?? 0 );
    if ( ! $is_page && 'toplevel_page_rc-author-site' !== $screen ) return;
    if ( ! current_user_can( 'edit_theme_options' ) ) return;
    wp_enqueue_media();
    wp_enqueue_style( 'rc-editor', get_template_directory_uri() . '/admin/editor.css', array(), '1.0.0' );
    wp_enqueue_script( 'rc-editor', get_template_directory_uri() . '/admin/editor.js', array(), '1.0.0', true );
} );

function rc_control( $name, $label, $kind, $value ) {
    $id = wp_unique_id( 'rc-field-' );
    $attrs = ' name="' . esc_attr( $name ) . '" id="' . esc_attr( $id ) . '"';
    echo '<div class="rc-input rc-' . esc_attr( $kind ) . '"><label for="' . esc_attr( $id ) . '">' . esc_html( $label ) . '</label>';
    switch ( $kind ) {
        case 'image':
            $src = rc_media_src( $value );
            echo '<div class="rc-photo"><img alt="" ' . ( $src ? 'src="' . esc_url( $src ) . '"' : 'hidden' ) . '><div>';
            echo '<button type="button" class="button rc-choose">Choose image</button> ';
            echo '<input type="text" ' . $attrs . ' value="' . esc_attr( $value ) . '" placeholder="Media ID or image URL"></div></div>';
            break;
        case 'inline':
        case 'rich':
            echo '<textarea rows="' . ( 'rich' === $kind ? 14 : 3 ) . '" ' . $attrs . '>' . esc_textarea( $value ) . '</textarea>';
            break;
        case 'position':
            echo '<input type="range" min="0" max="100"' . $attrs . ' value="' . absint( $value ) . '"> <output>' . absint( $value ) . '%</output>';
            break;
        case 'font':
            echo '<select ' . $attrs . '>';
            foreach ( rc_fonts() as $font ) echo '<option ' . selected( $font, $value, false ) . '>' . esc_html( $font ) . '</option>';
            echo '</select>';
            break;
        case 'check':
            echo '<input type="checkbox" ' . $attrs . ' value="1" ' . checked( $value, '1', false ) . '>';
            break;
        default:
            $type = in_array( $kind, array( 'color', 'email' ), true ) ? $kind : 'text';
            echo '<input type="' . $type . '" ' . $attrs . ' value="' . esc_attr( $value ) . '"' . ( 'link' === $kind ? ' list="rc-links"' : '' ) . ( 'email' === $kind ? ' required' : '' ) . '>';
    }
    echo '</div>';
}
function rc_row( $name, $cols, $row, $index ) {
    echo '<div class="rc-row"><div class="rc-tools">';
    foreach ( array( 'up'=>'Move up', 'down'=>'Move down', 'delete'=>'Remove' ) as $key=>$label ) {
        echo '<button class="button-link" type="button" data-row="' . esc_attr( $key ) . '">' . esc_html( $label ) . '</button>';
    }
    echo '</div>';
    foreach ( $cols as $col => $schema ) {
        rc_control( $name . '[' . $index . '][' . $col . ']', $schema[0], $schema[1], $row[ $col ] ?? '' );
    }
    echo '</div>';
}
function rc_fields( $tab ) {
    ?>
    <div class="rc-fields">
    <p class="rc-tip">Choose a section to edit. For internal links, use @home, @book, @author, @blog or @contact. You can also paste a full URL.</p>
    <datalist id="rc-links">
        <?php foreach ( rc_pages() as $k => $name ) echo '<option value="@' . esc_attr( $k ) . '">' . esc_html( $name ) . '</option>'; ?>
        <option value="@home#faqs"><option value="@home#milestones"><option value="@book#chapters">
        <option value="@contact?topic=speaking"><option value="@contact?topic=book">
    </datalist>
    <?php foreach ( rc_sections() as $section => $spec ) :
        if ( $spec['tab'] !== $tab ) continue; ?>
        <details id="rc-<?php echo esc_attr( $section ); ?>">
        <summary><?php echo esc_html( $spec['label'] ); ?></summary>
        <div class="rc-controls">
        <?php foreach ( $spec['fields'] as $key => $field ) :
            list( $label, $kind, $default ) = $field;
            $name = 'rc[' . $section . '][' . $key . ']';
            $value = rc_val( $section . '.' . $key );
            if ( 'list' !== $kind ) {
                rc_control( $name, $label, $kind, $value );
                continue;
            } ?>
            <div class="rc-list">
                <h3><?php echo esc_html( $label ); ?></h3>
                <div class="rc-rows"><?php foreach ( $value as $i => $row ) rc_row( $name, $field[3], $row, $i ); ?></div>
                <template><?php rc_row( $name, $field[3], array(), 'NEWROW' ); ?></template>
                <button type="button" class="button rc-add">Add item</button>
            </div>
        <?php endforeach; ?>
        </div></details>
    <?php endforeach; ?>
    <input type="hidden" name="rc_complete" value="1">
    </div>
    <?php
}
function rc_editor() {
    if ( ! current_user_can( 'edit_theme_options' ) ) return;
    $tab = sanitize_key( $_GET['tab'] ?? 'global' );
    $tabs = rc_tabs();
    if ( ! isset( $tabs[ $tab ] ) ) $tab = 'global';
    $id = get_option( 'rc_pages', array() )[ $tab ] ?? 0;
    $view = $id ? get_permalink( $id ) : home_url( '/' );
    ?>
    <div class="wrap rc-admin">
        <h1>Author Site</h1>
        <?php if ( isset( $_GET['updated'] ) ) echo '<div class="notice notice-success is-dismissible"><p>Changes saved.</p></div>'; ?>
        <?php if ( ! get_option( 'rc_installed' ) && current_user_can( 'manage_options' ) ) : ?>
        <form class="rc-install" method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
            <h2>Set up the author website</h2>
            <p>Create and publish Home, About the Book, About the Author, Blog and Contact. Existing pages and posts are kept. This setup runs once.</p>
            <?php wp_nonce_field( 'rc_install' ); ?>
            <input type="hidden" name="action" value="rc_install">
            <p><label><input type="checkbox" name="front" checked> Make the new Home page the site homepage</label></p>
            <p><label><input type="checkbox" name="stories" checked> Publish the four approved stories with photographs and categories</label></p>
            <button type="submit" class="button button-primary">Create author site</button>
        </form>
        <?php endif; ?>
        <div class="rc-shell">
        <aside>
            <strong><?php echo rc_text( 'brand.signature' ); ?></strong>
            <?php foreach ( $tabs as $key => $label ) : ?>
                <a href="<?php echo esc_url( rc_editor_url( $key ) ); ?>" <?php if ( $key === $tab ) echo 'aria-current="page"'; ?>><?php echo esc_html( $label ); ?></a>
            <?php endforeach; ?>
            <hr>
            <a href="<?php echo esc_url( admin_url( 'nav-menus.php' ) ); ?>">Navigation menus ↗</a>
            <a href="<?php echo esc_url( admin_url( 'edit.php' ) ); ?>">Manage posts ↗</a>
            <a href="<?php echo esc_url( admin_url( 'upload.php' ) ); ?>">Media Library ↗</a>
        </aside>
        <form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
            <?php wp_nonce_field( 'rc_save_' . $tab ); ?>
            <input type="hidden" name="action" value="rc_save">
            <input type="hidden" name="tab" value="<?php echo esc_attr( $tab ); ?>">
            <div class="rc-top">
                <h2><?php echo esc_html( $tabs[ $tab ] ); ?></h2>
                <a class="button" href="<?php echo esc_url( $view ); ?>" target="_blank" rel="noopener">View site ↗</a>
                <button type="submit" class="button button-primary">Save changes</button>
            </div>
            <?php if ( 'blog' === $tab ) : ?>
            <p>Use <a href="<?php echo esc_url( admin_url( 'edit.php' ) ); ?>">Posts</a> for each story’s title, excerpt, body, category, featured image and chapter note. The newest post leads the blog.</p>
            <?php elseif ( in_array( $tab, array( 'home', 'book', 'author', 'contact' ), true ) ) : ?>
            <p>Find the cover, album, quotation, organizations and pop-ups in <a href="<?php echo esc_url( rc_editor_url( 'shared' ) ); ?>">Shared sections</a>. The recipient email is in <a href="<?php echo esc_url( rc_editor_url() ); ?>#rc-publisher">Site settings</a>.</p>
            <?php endif; ?>
            <?php rc_fields( $tab ); ?>
        </form>
        </div>
    </div>
    <?php
}

add_action( 'admin_post_rc_install', function () {
    if ( ! current_user_can( 'manage_options' ) || ! current_user_can( 'publish_pages' ) ) wp_die( 'Permission denied.' );
    check_admin_referer( 'rc_install' );
    $result = rc_build_site( isset( $_POST['front'] ), isset( $_POST['stories'] ) );
    if ( is_wp_error( $result ) ) wp_die( esc_html( $result->get_error_message() ) );
    wp_safe_redirect( rc_editor_url() );
    exit;
} );

function rc_clean( $kind, $value, $default ) {
    if ( ! is_string( $value ) ) return $default;
    $value = trim( $value );
    switch ( $kind ) {
        case 'position': return (string) min( 100, absint( $value ) );
        case 'check': return $value ? '1' : '0';
        case 'color': return sanitize_hex_color( $value ) ?: $default;
        case 'font': return in_array( $value, rc_fonts(), true ) ? $value : $default;
        case 'email': return is_email( $value ) ? sanitize_email( $value ) : $default;
        case 'rich':
        case 'inline': return wp_kses( $value, rc_allowed( 'rich' === $kind ) );
        case 'image':
            if ( ctype_digit( $value ) && wp_attachment_is_image( (int) $value ) ) return (int) $value;
            if ( preg_match( '~^assets/images/[\w.-]+\.(?:png|jpe?g|webp|gif)$~i', $value ) ) return $value;
            return esc_url_raw( $value, array( 'http', 'https' ) ) ?: $default;
        case 'link':
            if ( preg_match( '~^@(home|book|author|contact|blog)([?#][a-zA-Z0-9_#?&=.%-]*)?$~', $value ) ) return $value;
            return esc_url_raw( $value, array( 'https','http','tel','mailto' ) );
        default: return sanitize_text_field( $value );
    }
}
function rc_save_fields( $tab ) {
    if ( empty( $_POST['rc_complete'] ) || ! current_user_can( 'edit_theme_options' ) ) return false;
    $input = wp_unslash( $_POST['rc'] ?? array() );
    foreach ( rc_sections() as $section => $spec ) {
        if ( $tab !== $spec['tab'] ) continue;
        $out = array();
        foreach ( $spec['fields'] as $key => $field ) {
            list( $label, $kind, $default ) = $field;
            $value = $input[ $section ][ $key ] ?? '';
            if ( 'list' === $kind ) {
                $out[ $key ] = array();
                foreach ( (array) $value as $row ) {
                    if ( ! is_array( $row ) ) continue;
                    $clean = array();
                    foreach ( $field[3] as $col => $def ) $clean[ $col ] = rc_clean( $def[1], $row[ $col ] ?? '', '' );
                    if ( array_filter( $clean, 'strlen' ) ) $out[ $key ][] = $clean;
                }
            } else {
                $out[ $key ] = rc_clean( $kind, $value, $default );
            }
        }
        update_option( 'rc_content_' . $section, $out );
    }
    return true;
}
add_action( 'admin_post_rc_save', function () {
    $tab = sanitize_key( $_POST['tab'] ?? '' );
    if ( ! isset( rc_tabs()[ $tab ] ) || ! current_user_can( 'edit_theme_options' ) ) wp_die( 'Permission denied.' );
    check_admin_referer( 'rc_save_' . $tab );
    if ( ! rc_save_fields( $tab ) ) wp_die( 'The form was incomplete. No changes were saved.' );
    wp_safe_redirect( add_query_arg( 'updated', 1, rc_editor_url( $tab ) ) );
    exit;
} );

function rc_post_fields() {
    return array(
        'chapter' => 'Chapter or source note', 'byline' => 'Byline override',
        'minutes' => 'Minutes to read (leave empty to calculate)', 'caption' => 'Featured photo caption override',
    );
}
add_action( 'add_meta_boxes', function ( $type, $post ) {
    if ( 'post' === $type ) {
        add_meta_box( 'rc-story', 'Story details', function ( $item ) {
            wp_nonce_field( 'rc_story_' . $item->ID, 'rc_story_nonce' );
            foreach ( rc_post_fields() as $key => $label ) {
                printf( '<p><label>%s<input class="widefat" type="%s" name="rc_story[%s]" value="%s"></label></p>',
                    esc_html( $label ), 'minutes' === $key ? 'number' : 'text', esc_attr( $key ),
                    esc_attr( get_post_meta( $item->ID, '_rc_' . $key, true ) ) );
            }
        }, 'post', 'normal' );
    }
    if ( 'page' === $type && rc_page_tab( $post->ID ) && current_user_can( 'edit_theme_options' ) ) {
        add_meta_box( 'rc-page', 'Author Site • Page sections', function ( $item ) {
            $tab = rc_page_tab( $item->ID );
            wp_nonce_field( 'rc_page_' . $item->ID, 'rc_page_nonce' );
            echo '<p>Customize the design below or open <a href="' . esc_url( rc_editor_url( $tab ) ) . '">Author Site</a>. Blocks in the standard editor appear after the designed sections.</p>';
            rc_fields( $tab );
        }, 'page', 'normal', 'high' );
    }
}, 10, 2 );

add_action( 'save_post', function ( $id ) {
    if ( wp_is_post_revision( $id ) || wp_is_post_autosave( $id ) || ! current_user_can( 'edit_post', $id ) ) return;
    if ( isset( $_POST['rc_page_nonce'] ) && wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['rc_page_nonce'] ) ), 'rc_page_' . $id ) ) {
        $tab = rc_page_tab( $id );
        if ( $tab ) rc_save_fields( $tab );
    }
    if ( ! isset( $_POST['rc_story_nonce'] ) || ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['rc_story_nonce'] ) ), 'rc_story_' . $id ) ) return;
    foreach ( rc_post_fields() as $key => $label ) {
        $raw = wp_unslash( $_POST['rc_story'][ $key ] ?? '' );
        $val = 'minutes' === $key && '' !== $raw ? absint( $raw ) : sanitize_text_field( $raw );
        update_post_meta( $id, '_rc_' . $key, wp_slash( $val ) );
    }
} );
