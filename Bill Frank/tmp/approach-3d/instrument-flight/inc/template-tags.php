<?php
defined('ABSPATH') || exit;
function iflight_url($slug){
    $id=get_option('iflight_pages',[])[$slug]??0;
    if($slug==='home') return home_url('/');
    return $id && get_post_status($id)==='publish' ? get_permalink($id) : home_url("/$slug/");
}
function iflight_image($name){return get_theme_file_uri('assets/img/'.$name);}
function iflight_cover_url(){ return get_theme_mod('if_cover') ?: iflight_image('cover.webp'); }
function iflight_poster(){return get_theme_mod('if_poster') ?: iflight_image('dawn.webp');}
function iflight_cover($hero=false){ ?>
<div class="volume"><img <?php if(!get_theme_mod('if_cover')): ?>srcset="<?php echo esc_url(iflight_image('cover-small.webp')); ?> 460w, <?php echo esc_url(iflight_cover_url()); ?> 880w" sizes="(max-width: 759px) 60vw, 380px"<?php endif; ?> src="<?php echo esc_url(iflight_cover_url()); ?>" alt="The Art and Practice of Instrument Flying by Bill Frank" width="880" height="1139" <?php if($hero): ?>fetchpriority="high"<?php else: ?>loading="lazy"<?php endif; ?>></div>
<?php }
function iflight_portrait(){
    $url=get_theme_mod('if_portrait') ?: get_the_post_thumbnail_url(get_option('iflight_pages',[])['about-author']??0,'large');
    if($url) echo '<img class="portrait" loading="lazy" width="500" height="540" src="'.esc_url($url).'" alt="Bill Frank">';
    else echo '<div class="monogram" aria-hidden="true">BF</div>';
}
function iflight_links($links){
    foreach($links as $key=>$label){
        $url=get_theme_mod("if_$key");
        if($url) echo '<a href="'.esc_url($url).'">'.esc_html($label).'</a> ';
    }
}
function iflight_menu(){
    echo '<ul class="routes">';
    foreach(iflight_pages() as $slug=>$title) echo '<li><a href="'.esc_url(iflight_url($slug)).'">'.esc_html($title).'</a></li>';
    echo '</ul>';
}
function iflight_logo(){ ?>
<a class="brand" href="<?php echo esc_url(home_url('/')); ?>"><svg width="64" height="34" viewBox="0 0 76 40" fill="currentColor" aria-hidden="true"><path d="M38 1Q34 2 34 17L1 26V30L34 25L35 33L28 37V39L38 37L48 39V37L41 33L42 25L75 30V26L42 17Q42 2 38 1"/><path fill="var(--orange)" d="M9 11L30 15V19L9 14ZM67 11L46 15V19L67 14Z"/></svg>Bill Frank</a>
<?php }
function iflight_buy(){ ?>
<a class="btn" href="<?php echo esc_url(iflight_url('about-book').'#order'); ?>">Buy the book <span aria-hidden="true">↗</span></a>
<?php }
function iflight_sim(){ ?>
<a class="btn outline" href="<?php echo esc_url(iflight_url('flight-simulator')); ?>"><svg width="23" height="23" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" stroke="currentColor" fill="none" stroke-width="1.4"/><path d="M10 8L16 12L10 16Z" fill="currentColor"/></svg>Fly the simulator</a>
<?php }
function iflight_minutes(){ return max(1,(int)ceil(str_word_count(wp_strip_all_tags(get_the_content()))/220)); }
function iflight_chapters(){
    return [
    'The Basics'=>'What happens between pressing a button and seeing the airplane respond? Start with the pilot–machine interface.',
    'Understanding Risks'=>'Consider how experience, currency and conditions shape a go or no-go decision.',
    'Departures'=>'Read a departure with the terrain, the clearance and the first turn in mind.',
    'Enroute'=>'Use quiet stretches in cruise to think through the next change of plan.',
    'Arrivals'=>'Work backward from the approach to understand where altitude and speed matter.',
    'Approaches'=>'Follow the Highway in the Sky and explore how pilots cross-check what the flight director commands.',
    'The Missed Approach'=>'Consider what changes in the cockpit when a descent suddenly becomes a climb.',
    'Weather'=>'“Nothing good ever happens in a cloud.” Explore what weather information can and cannot tell a pilot.',
    'Emergencies'=>'Think through the priorities that compete for attention when equipment fails.',
    'ATC Curveballs and “Gotchas”'=>'What happens when a controller asks you to keep your speed up or changes the runway late?',
    'Conclusions'=>'Return to the habits that turn instrument knowledge into everyday flying practice.'
    ];
}
function iflight_grid($query){
    if(!$query->have_posts()){ echo '<p class="card">No articles here yet. Try another topic or check back for new flight notes.</p>'; return; }
    echo '<div class="cards">';
    while($query->have_posts()){ $query->the_post(); get_template_part('template-parts/post-card'); }
    echo '</div>';
    wp_reset_postdata();
}
function iflight_content(){
    while(have_posts()){ the_post(); the_content(); wp_link_pages(); }
}
