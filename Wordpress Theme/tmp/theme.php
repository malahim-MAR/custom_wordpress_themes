<?php
$_SERVER['HTTP_HOST']='127.0.0.1:8791';
$_SERVER['SERVER_PROTOCOL']='HTTP/1.1';
require 'wordpress/wp-load.php';
foreach(get_categories(['hide_empty'=>false]) as $c)echo $c->term_id.$c->name.' ';
require 'wordpress/wp-admin/includes/admin.php';
require 'wordpress/wp-content/plugins/theme-check/checkbase.php';
require 'wordpress/wp-content/plugins/theme-check/main.php';
ob_start(); check_main('instrument-flight'); echo strip_tags(str_replace('</li>',"\n",ob_get_clean()));
