var AHA_VAR = {},
    USERINFO;

// if(!Is_develop){
//     if(!toolFunc.getLocalStorage("aha_token") || !toolFunc.getLocalStorage("aha_userInfo")){
//         window.location.href = AhaHostUrl;
//     } else {
//         USERINFO = JSON.parse(toolFunc.getLocalStorage("aha_userInfo"));
//         if(parseInt(USERINFO.is_actived)!==1){
//             window.location.href = AhaHostUrl;
//         }
//     }
// }

//获取用户信息
if(toolFunc.getLocalStorage("aha_userInfo")){
    USERINFO = JSON.parse(toolFunc.getLocalStorage("aha_userInfo"));
}

jQuery(function(){
    var level_id;
    if(aha_lv_id){
        level_id = ~~(aha_lv_id.substring(10));
    }
    /**
     * 1,move
     * 2,turn('left')
     * 3,turn('right)
     * 6,toggle()
     * 8,for
     * 13,build
     */
    if (level_id >= 2 && level_id <= 72) {
        jQuery(".spell-function-turn-left").parent().removeClass("hidden");
    }
    if (level_id >= 3 && level_id <= 72) {
        jQuery(".spell-function-turn-right").parent().removeClass("hidden");
    }
    if (level_id >= 6 && level_id <= 12) {
        jQuery(".spell-function-toggle").parent().removeClass("hidden");
    }
    if (level_id >= 8) {
        jQuery(".spell-loop-for").parent().removeClass("hidden");
    }
    if (level_id >= 15 && level_id<=24) {
        jQuery(".spell-function-push").parent().removeClass("hidden");
    }
    if (level_id >= 17 && level_id<=24) {
        jQuery(".spell-function-pickUp").parent().removeClass("hidden");
    }
    if (level_id >= 25 && level_id <= 34) {
        jQuery(".spell-function-build").parent().removeClass("hidden");
    }
    if (level_id >= 32 && level_id <=34) {
        jQuery(".level-controls-next").removeClass("unvisible");
        jQuery(".spell-function-if").parent().removeClass("hidden");
        jQuery('.spell-function-isBroken').parent().removeClass('hidden');
    }
    if (level_id >= 35) {
        jQuery('.spell-function-isBroken').parent().addClass('hidden');
    }
    if (level_id == 35 || level_id == 36) {
        jQuery(".level-controls-next").removeClass("unvisible");
        jQuery(".spell-function-if").parent().removeClass("hidden");
        jQuery('.spell-function-isLightOn').parent().removeClass('hidden');
        jQuery('.spell-function-toggle').parent().removeClass('hidden');
    }
    if (level_id >= 37) {
        jQuery(".spell-function-if").parent().addClass("hidden");
        jQuery('.spell-function-isLightOn').parent().addClass('hidden');
        jQuery(".level-controls-next").addClass("unvisible");
    }

    if (level_id == 37 || level_id==39 ) {
        jQuery(".spell-function-pickUp").parent().removeClass("hidden");
    }
    if (level_id >= 37 && level_id<=48) {
        jQuery(".spell-function-if").parent().addClass("hidden");
    }
    if (level_id >= 37 && level_id <= 39) {
        jQuery(".spell-function-fire").parent().removeClass("hidden");
    }
    if (level_id == 38 || level_id >= 40) {
        jQuery(".spell-function-pickUp").parent().addClass("hidden");
    }
    if (level_id == 40 || level_id == 41 || level_id == 43 || level_id == 47) {
        jQuery(".spell-function-push").parent().addClass("hidden");
        jQuery(".spell-function-fire").parent().addClass("hidden");
        jQuery(".spell-function-hit").parent().removeClass("hidden");
    }
    if (level_id == 42 || (level_id >= 44 && level_id<=46)){
        jQuery(".spell-function-push").parent().removeClass("hidden");
        jQuery(".spell-function-fire").parent().addClass("hidden");
        jQuery(".spell-function-hit").parent().addClass("hidden");
    }
    if (level_id==48) {
        jQuery(".level-controls-next").removeClass("unvisible");
        jQuery(".spell-function-push").parent().removeClass("hidden");
        jQuery(".spell-function-fire").parent().removeClass("hidden");
        jQuery(".spell-function-hit").parent().removeClass("hidden");
    }
    if (level_id >= 49) {
        jQuery(".level-controls-next").addClass("unvisible");
        jQuery(".spell-function-pickUp").parent().addClass("hidden");
        jQuery(".spell-function-hit").parent().addClass("hidden");
        jQuery(".spell-function-push").parent().addClass("hidden");
        jQuery(".spell-function-fire").parent().addClass("hidden");
        jQuery(".spell-function-say").parent().removeClass("hidden");
    }
    if (level_id >= 50) {
        jQuery(".spell-function-get").parent().removeClass("hidden");
    }
    if (level_id >= 55) {
        jQuery(".level-controls-group").animate({scrollTop: 0});
        jQuery(".level-controls-next").removeClass("unvisible");
        jQuery(".spell-function-if").parent().removeClass("hidden");
    }
    if (level_id >= 55){
        jQuery(".spell-function-if").parent().removeClass("hidden");
    }
    if (level_id >= 61) {
        jQuery(".level-controls-next").addClass("unvisible");
        jQuery(".spell-function-build").parent().addClass("hidden");
        jQuery(".spell-function-get").parent().addClass("hidden");
        jQuery(".spell-function-say").parent().addClass("hidden");
        jQuery(".spell-function-toggle").parent().removeClass("hidden");
        jQuery(".spell-function-turn-left").parent().removeClass("hidden");
        jQuery(".spell-function-turn-right").parent().removeClass("hidden");
    }
    if (level_id >= 65) {
        jQuery(".level-controls-before").addClass("unvisible");
        jQuery(".level-controls-next").removeClass("unvisible");
        jQuery(".spell-function-get").parent().removeClass("hidden");
        jQuery(".spell-function-say").parent().removeClass("hidden");
        jQuery(".spell-function-toggle").parent().addClass("hidden");
    }
    if (level_id >= 67) {
        jQuery(".level-controls-next").addClass("unvisible");
        jQuery(".level-controls-before").addClass("unvisible");
        jQuery(".spell-function-get").parent().addClass("hidden");
        jQuery(".spell-function-say").parent().addClass("hidden");
        jQuery(".spell-function-toggle").parent().removeClass("hidden");
    }
    if (level_id >= 68) {
        jQuery(".spell-function-isLightOn").parent().removeClass('hidden');
        jQuery(".level-controls-next").removeClass("unvisible");
    }
    if (level_id >= 70) {
        jQuery(".spell-function-hasBlocked").parent().removeClass('hidden');
    }
    if (level_id >= 73) {
        jQuery(".level-controls-before").addClass("unvisible");
        jQuery(".level-controls-next").addClass("unvisible");
        jQuery(".spell-function-isLightOn").parent().addClass('hidden');
        jQuery(".spell-function-hasBlocked").parent().addClass('hidden');
        jQuery(".spell-function-move").parent().addClass("hidden");
        jQuery(".spell-function-toggle").parent().addClass("hidden");
        jQuery(".spell-function-turn-left").parent().addClass("hidden");
        jQuery(".spell-function-turn-right").parent().addClass("hidden");
        jQuery(".spell-function-get").parent().removeClass("hidden");
        jQuery(".spell-function-say").parent().removeClass("hidden");
    }
    //控制按钮栏滑动
    jQuery(".level-controls-before").click(function(){
        var scroll_top = jQuery(".level-controls-group").scrollTop();
        if(scroll_top>0){
            jQuery(".level-controls-group").animate({scrollTop:0})
            jQuery(".level-controls-before").addClass("unvisible");
            jQuery(".level-controls-next").removeClass("unvisible");
        }
    });
    jQuery(".level-controls-next").click(function(){
        var ctrl_height = jQuery(".level-controls-group").height();
        var scr_height = jQuery(".level-controls-group")[0].scrollHeight;
        if(scr_height-ctrl_height>0){
            jQuery(".level-controls-group").animate({scrollTop:(scr_height-ctrl_height)});
            jQuery(".level-controls-before").removeClass("unvisible");
            jQuery(".level-controls-next").addClass("unvisible");
        }
    });

    
    
});
