<?php
defined( 'ABSPATH' ) || exit;
foreach ( ['template-tags','customizer','setup-pages','metadata'] as $if_module ) {
    require_once get_theme_file_path( "inc/$if_module.php" );
}
add_action('after_setup_theme', function(){
    load_theme_textdomain('instrument-flight',get_template_directory().'/languages');
    add_theme_support( 'title-tag' );
    add_theme_support( 'post-thumbnails' );
    add_theme_support( 'automatic-feed-links' );
    add_theme_support( 'responsive-embeds' );
    add_theme_support( 'align-wide' );
    add_theme_support( 'wp-block-styles' );
    add_theme_support('html5',['comment-form','comment-list','gallery','caption','search-form','style','script']);
    register_nav_menu('primary',__('Primary','instrument-flight'));
    $GLOBALS['content_width'] = 720;
});
add_filter('should_load_separate_core_block_assets','__return_true');
function iflight_game_view(){
    return is_page_template('page-classic-approach.php') || is_page_template('page-flight-simulator.php') || (is_page('flight-simulator') && !get_page_template_slug());
}
add_action('wp',function(){
    if(iflight_game_view()) show_admin_bar(false);
});
add_action('wp_enqueue_scripts',function(){
    $v=wp_get_theme()->get('Version');
    wp_enqueue_style('iflight',get_theme_file_uri('assets/css/main.css'),[],$v);
    wp_style_add_data('iflight','path',get_theme_file_path('assets/css/main.css'));
    $palette='';
    foreach(iflight_palette() as $key=>$default){
        $value=sanitize_hex_color(get_theme_mod("if_$key",$default));
        if($value && $value!==$default) $palette.="--$key:$value;";
    }
    if($palette) wp_add_inline_style('iflight',":root{".$palette."}");
    $game = iflight_game_view();
    if(!$game || is_page_template('page-classic-approach.php')) wp_enqueue_script('iflight',get_theme_file_uri($game ? 'assets/js/simulator.js' : 'assets/js/main.js'),[],$v,true);
    if(is_singular() && comments_open() && get_option('thread_comments')) wp_enqueue_script('comment-reply');
});
add_filter('script_loader_tag',function($tag,$handle){
    return $handle==='iflight' ? str_replace('<script ','<script defer ',$tag) : $tag;
},10,2);
add_action('wp_head',function(){ ?>
<link rel="preload" href="<?php echo esc_url(get_theme_file_uri('assets/fonts/barlow.woff2')); ?>" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="<?php echo esc_url(get_theme_file_uri('assets/fonts/inter.woff2')); ?>" as="font" type="font/woff2" crossorigin>
<?php if(is_front_page()): ?><link rel="preload" as="image" <?php if(!get_theme_mod('if_poster')): ?>imagesrcset="<?php echo esc_url(iflight_image('dawn-small.webp')); ?> 950w, <?php echo esc_url(iflight_poster()); ?> 1942w" imagesizes="100vw"<?php endif; ?> href="<?php echo esc_url(iflight_poster()); ?>"><?php endif;
},1);
