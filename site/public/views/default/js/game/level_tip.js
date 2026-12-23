// console.log(getParam());
$(function(){
    var urlparam = getParam();
    var aha_lv_id = "lab_depot_001";
    var level_id = 1;
    if(urlparam.lv_id){
        aha_lv_id = urlparam.lv_id;
        level_id = ~~(aha_lv_id.substring(10));
    }
    var cur_popup = LANG_tip_zh_CN[aha_lv_id+"_popup"];
    // console.log(cur_tip);
    $(".level-tip-content").html(cur_popup.tip);
    setTimeout(function(){
        if($(".level-tip-content")[0].scrollHeight>$(".level-tip-content").height()){
            $(".level-tip-scroll-tip").show();
        } else {
            $(".level-tip-scroll-tip").hide();
        }
    },100)
})