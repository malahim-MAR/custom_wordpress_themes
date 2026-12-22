<?php
defined('ABSPATH') || exit;
function iflight_pages(){
    return ['home'=>'Home','about-author'=>'About the Author','about-book'=>'About the Book','blog'=>'Blog','flight-simulator'=>'Flight Simulator'];
}
add_action('after_switch_theme',function(){
    if(get_option('iflight_installed')) return;
    $ids=[];
    foreach(iflight_pages() as $slug=>$label){
        $page=get_page_by_path($slug);
        // Preserve existing content and non-public pages.
        if($page && $page->post_status!=='publish') continue;
        $id=$page ? $page->ID : wp_insert_post(['post_type'=>'page','post_name'=>$slug,'post_title'=>$label,'post_status'=>'publish']);
        if(!$id) continue;
        if(!$page && !in_array($slug,['home','blog'],true)) update_post_meta($id,'_wp_page_template',"page-$slug.php");
        $ids[$slug]=$id;
    }
    if(isset($ids['home'],$ids['blog'])){
        update_option('page_on_front',$ids['home']);
        update_option('page_for_posts',$ids['blog']);
        update_option('show_on_front','page');
    }
    if(!has_nav_menu('primary')){
        $menu=wp_create_nav_menu('Instrument Flight');
        if(!is_wp_error($menu)){
            foreach($ids as $id) wp_update_nav_menu_item($menu,0,['menu-item-object-id'=>$id,'menu-item-object'=>'page','menu-item-type'=>'post_type','menu-item-status'=>'publish']);
            $locations=get_theme_mod('nav_menu_locations',[]);
            $locations['primary']=$menu;
            set_theme_mod('nav_menu_locations',$locations);
        }
    }
    foreach(['Approaches','Weather','Automation','Risk Management','Emergencies'] as $category){
        if(!term_exists($category,'category')) wp_insert_term($category,'category');
    }
    update_option('iflight_pages',$ids);
    update_option('iflight_installed',1);
});
