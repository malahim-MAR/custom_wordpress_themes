<?php
get_template_part( 'home' === rc_layout() ? 'parts/foot_home' : 'parts/foot_inner' );
get_template_part( 'parts/order' );
get_template_part( 'parts/excerpt' );
wp_footer();
?>
</body>
</html>
