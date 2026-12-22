<section class="tint" id="chapters"><div class="wrap pad">
<div class="label">11 chapters</div><h2>What’s inside</h2>
<div class="chapters"><?php $n=0; foreach(iflight_chapters() as $name=>$text): ?>
<details id="chapter-<?php echo (int)++$n; ?>"><summary><span><?php echo esc_html(sprintf('%02d',$n)); ?></span><?php echo esc_html($name); ?></summary><p><?php echo esc_html($text); ?></p></details>
<?php endforeach; ?></div></div></section>
