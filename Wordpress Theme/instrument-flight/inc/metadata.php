<?php
defined('ABSPATH') || exit;
function iflight_trail(){
    $items=[['Home',home_url('/')]];
    if(!is_front_page()){
        if(is_singular('post')) $items[]=['Blog',iflight_url('blog')];
        $items[]=[is_home()?'Blog':get_the_title(get_queried_object_id()),is_home()?iflight_url('blog'):get_permalink(get_queried_object_id())];
    }
    return $items;
}
add_action('wp_head',function(){
    if(!is_singular() && !is_home()) return;
    $title=wp_get_document_title();
    $trail=iflight_trail();
    $url=end($trail)[1];
    $article=is_singular('post');
    $img=($article?get_the_post_thumbnail_url(null,'large'):false) ?: iflight_cover_url();
    $desc=$article?wp_strip_all_tags(get_the_excerpt()):'The Art and Practice of Instrument Flying, a practical guide for pilots of technically advanced aircraft by Bill Frank.';
    echo '<meta name="description" content="'.esc_attr($desc).'">';
    foreach(['og:title'=>$title,'og:url'=>$url,'og:type'=>$article?'article':'website','og:image'=>$img,'og:description'=>$desc,'twitter:card'=>'summary_large_image','twitter:title'=>$title,'twitter:image'=>$img,'twitter:description'=>$desc] as $key=>$v)
        printf('<meta %s="%s" content="%s">'."\n",str_starts_with($key,'og:')?'property':'name',esc_attr($key),esc_attr($v));
    $list=[];
    foreach($trail as $i=>[$name,$link]) $list[]=['@type'=>'ListItem','position'=>$i+1,'name'=>$name,'item'=>$link];
    $graph=[['@type'=>'BreadcrumbList','itemListElement'=>$list]];
    if(is_front_page() || is_page_template(['page-about-book.php','page-about-author.php']) || is_page(['about-book','about-author'])){
        $person=iflight_url('about-author').'#bill';
        $graph[]=['@type'=>'Person','@id'=>$person,'name'=>'Bill Frank','alternateName'=>'H. William Frank','jobTitle'=>'Flight instructor'];
        $graph[]=array_filter(['@type'=>'Book','name'=>'The Art and Practice of Instrument Flying: A Practical Guide','image'=>$img,'url'=>iflight_url('about-book'),'author'=>['@id'=>$person],'publisher'=>['@type'=>'Organization','name'=>'The Nation Publishers'],'numberOfPages'=>211,'bookEdition'=>'First','isbn'=>get_theme_mod('if_isbn13')?:get_theme_mod('if_isbn10')]);
    }
    if($article) $graph[]=['@type'=>'BlogPosting','headline'=>get_the_title(),'image'=>$img,'url'=>$url,'datePublished'=>get_the_date('c'),'dateModified'=>get_the_modified_date('c'),'author'=>['@type'=>'Person','name'=>get_the_author_meta('display_name',(int)get_post_field('post_author',get_queried_object_id()))]];
    echo '<script type="application/ld+json">'.wp_json_encode(['@context'=>'https://schema.org','@graph'=>$graph],JSON_HEX_TAG|JSON_HEX_AMP|JSON_HEX_APOS|JSON_HEX_QUOT).'</script>';
});
