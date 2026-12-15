<!doctype html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo('charset'); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<?php wp_head(); ?>
</head>
<body <?php body_class(is_front_page()?'landing':''); ?>>
<?php wp_body_open(); ?>
<a href="#main" class="screen-reader-text">Skip to content</a>
<header id="mast">
<div class="wrap bar"><?php iflight_logo(); ?>
<button id="toggle" aria-expanded="false" aria-controls="drawer"><span>Menu</span><i></i></button></div>
<div id="drawer" aria-hidden="true" inert>
<div class="wrap split">
<nav aria-label="Primary"><?php wp_nav_menu(['theme_location'=>'primary','container'=>false,'menu_class'=>'routes','fallback_cb'=>'iflight_menu','depth'=>1]); ?></nav>
<div class="navbook"><?php iflight_cover(); iflight_buy(); ?></div>
<div class="row"><?php iflight_links(iflight_networks()); ?></div>
</div></div>
<div class="progress"></div>
</header>
<main id="main" tabindex="-1">
