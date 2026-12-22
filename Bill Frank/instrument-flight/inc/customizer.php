<?php
defined('ABSPATH') || exit;
function iflight_palette(){
    return ['indigo'=>'#2B2F7E','violet'=>'#6B3FA0','magenta'=>'#E6338F','orange'=>'#FF8A3D','gold'=>'#F7C948'];
}
function iflight_video($value){
    $url=esc_url_raw($value);
    return preg_match('/\.(mp4|webm)$/i',(string)wp_parse_url($url,PHP_URL_PATH)) ? $url : '';
}
function iflight_stores(){
    return ['amazon'=>'Amazon','barnes'=>'Barnes & Noble','publisher'=>'The Nation Publishers'];
}
function iflight_networks(){
    return ['facebook'=>'Facebook','instagram'=>'Instagram','linkedin'=>'LinkedIn','youtube'=>'YouTube','x'=>'X'];
}
add_action('customize_register',function($wp){
    $wp->add_section('iflight',['title'=>__('Instrument Flight','instrument-flight'),'priority'=>28]);
    $fields=['cover'=>'Book cover','portrait'=>'Author photo','poster'=>'Hero poster','video'=>'Background video (MP4 / WebM)','isbn10'=>'ISBN-10','isbn13'=>'ISBN-13','footer'=>'Copyright line','sample'=>'Sample chapter URL','newsletter'=>'Newsletter POST action']+iflight_stores()+iflight_networks()+array_map('ucfirst',array_combine(array_keys(iflight_palette()),array_keys(iflight_palette())));
    foreach($fields as $key=>$label){
        $id="if_$key";
        $img=in_array($key,['cover','portrait','poster'],true);
        $color=isset(iflight_palette()[$key]);
        $type=in_array($key,['isbn10','isbn13','footer'],true)?'text':'url';
        $sanitize=$color?'sanitize_hex_color':($key==='video'?'iflight_video':($type==='url'?'esc_url_raw':'sanitize_text_field'));
        $wp->add_setting($id,['sanitize_callback'=>$sanitize,'default'=>iflight_palette()[$key]??'']);
        $args=['section'=>'iflight','label'=>$label];
        if($img) $wp->add_control(new WP_Customize_Image_Control($wp,$id,$args));
        elseif($key==='video') $wp->add_control(new WP_Customize_Upload_Control($wp,$id,$args+['mime_type'=>'video']));
        elseif($color) $wp->add_control(new WP_Customize_Color_Control($wp,$id,$args));
        else $wp->add_control($id,$args+['type'=>$type]);
    }
});
