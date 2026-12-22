<?php
/* Template Name: Classic Approach */

?>
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo('charset'); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<?php wp_head(); ?>
</head>
<body <?php body_class('simulator'); ?>>
<?php wp_body_open(); ?>
<main class="game" aria-label="Fly the Approach">
  <a class="back" href="<?php echo esc_url(home_url('/')); ?>"><span aria-hidden="true">←</span> Back</a>
  <canvas width="1280" height="720" tabindex="0" aria-label="Approach game" aria-describedby="guide">Enable Canvas to play.</canvas>
  <div class="brief">
    <div class="briefing">
      <div class="label">Highway in the Sky</div>
      <h1>Fly the Approach</h1>
      <p>Fly through the magenta gates at 100 knots. Lower gear and flaps before 200 feet. If the runway stays hidden, go around.</p>
      <label><span class="screen-reader-text">Difficulty</span><select id="level"><option>Easy · Calm</option><option>Medium · Crosswind</option><option>Hard · Turbulence</option></select></label>
      <div class="row"><button id="start" disabled>Start flight</button><button id="share" hidden>Share score</button></div>
      <small id="best"></small>
      <details id="guide"><summary>Flight controls</summary>
        <p>Use arrows or WASD to pitch and bank. Hold A to bank left or tap it to toggle heading and altitude hold. Use + / − for power, G for gear, F for flaps, Space for go-around and P to pause.</p>
        <p>On touchscreens, drag the stick. On a gamepad use the left stick, triggers for power, A/B for gear and flaps, X for hold, Y for go-around and Start to pause.</p>
        <p>Keep the yellow wings on the magenta bars. Hard requires a go-around at minimums. For entertainment only. Never use for training or navigation.</p>
      </details>
      <noscript>Enable JavaScript to play.</noscript>
    </div>
  </div>
  <div class="console"><button id="pause" disabled>Pause</button><button id="sound" aria-pressed="false">Sound off</button><span role="status" aria-live="polite"></span></div>
  <div class="controls">
    <div class="stick" aria-hidden="true"><i></i></div>
    <div class="row">
    <?php foreach(['less'=>'− Power','more'=>'+ Power','gear'=>'Gear','flaps'=>'Flaps','ap'=>'AP','go'=>'TO/GA'] as $key=>$name): ?>
      <button data-key="<?php echo esc_attr($key); ?>"><?php echo esc_html($name); ?></button>
    <?php endforeach; ?>
    </div>
  </div>
</main>
<?php wp_footer(); ?>
</body></html>
