<?php
/* Template Name: Flight Simulator */
defined('ABSPATH') || exit;
$flight = file_get_contents(get_theme_file_path('assets/approach.html'));
$home = '<a target="_top" style="color:white;margin-left:20px;font-size:13px" href="'.esc_url(home_url('/')).'">Back to site</a>';
$flight = str_replace('<button id="guide">How to fly</button>', '<button id="guide">How to fly</button>'.$home, $flight);
?>
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo('charset'); ?>">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<iframe title="Fly the Approach" style="position:fixed;inset:0;border:none;width:100%;height:100%;z-index:1000" srcdoc="<?php echo htmlspecialchars($flight, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'); ?>"></iframe>
<?php wp_footer(); ?>
</body></html>
