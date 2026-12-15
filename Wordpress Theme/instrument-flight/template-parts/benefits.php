<div class="cards">
<?php foreach(['Know the panel'=>'Connect the modes you select with the behavior you expect from the airplane.','Stay ahead of ATC'=>'Think through a runway change before it turns into a scramble.','Plan for the miss'=>'Give the missed approach as much thought as the landing.'] as $head=>$text): ?>
<div class="card reveal"><h3><?php echo esc_html($head); ?></h3><?php echo esc_html($text); ?></div>
<?php endforeach; ?></div>
