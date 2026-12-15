<?php
$_SERVER['HTTP_HOST']='127.0.0.1:8791';
$_SERVER['SERVER_PROTOCOL']='HTTP/1.1';
define('WP_INSTALLING',true);
require 'wordpress/wp-load.php';
require_once ABSPATH.'wp-admin/includes/upgrade.php';
wp_install('Bill Frank','tester','local@example.org',false,'',wp_generate_password(40));
echo home_url();
switch_theme('instrument-flight');
