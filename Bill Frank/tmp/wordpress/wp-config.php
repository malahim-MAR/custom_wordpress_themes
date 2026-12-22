<?php
define('DB_NAME','flight');
define('DB_USER','root');
define('DB_PASSWORD','');
define('DB_HOST','127.0.0.1:33317');
define('DB_CHARSET','utf8mb4');
define('WP_DEBUG',true);
define('WP_DEBUG_LOG',true);
define('WP_DEBUG_DISPLAY',false);
define('DISABLE_WP_CRON',true);
define('WP_HTTP_BLOCK_EXTERNAL',true);
$table_prefix='wp_';
require __DIR__.'/wp-settings.php';
