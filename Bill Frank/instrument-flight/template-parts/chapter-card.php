<section class="tint" id="chapters"><div class="wrap pad">
<div class="label">11 chapters</div><h2>Explore the chapters</h2>
<div class="chapters"><?php $pages=[7,29,40,60,76,85,129,137,169,175,194]; $n=0; foreach(iflight_chapters() as $name=>$text): ?>
<details id="chapter-<?php echo (int)++$n; ?>"><summary><span><?php echo esc_html(sprintf('%02d',$n)); ?></span><?php echo esc_html($name); ?></summary><p><b>Page <?php echo (int)$pages[$n-1]; ?></b><br><?php echo esc_html($text); ?></p></details>
<?php endforeach; ?></div></div></section>
