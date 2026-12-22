<!doctype html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<?php wp_head(); ?>
</head>
<?php
$rc_classes = array( 'home'=>'index', 'author'=>'about-the-author', 'book'=>'about-the-book', 'blog'=>'blogs', 'story'=>'blog-detail', 'contact'=>'contact' );
$rc_class = $rc_classes[ rc_layout() ] ?? 'rc-page';
if ( ! rc_val( 'design.motion' ) ) $rc_class .= ' rc-static';
?>
<body id="top" <?php body_class( $rc_class ); ?>>
<?php wp_body_open(); ?>
<a class="skip" href="#main"><?php echo rc_text( 'brand.skip' ); ?></a>
<?php get_template_part( 'parts/masthead' ); ?>
