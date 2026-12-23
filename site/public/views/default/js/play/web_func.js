/**
 * 设置右侧
 */
var language;
window._hmt = window._hmt || [];
    if(!localStorage.language){localStorage.language= "python";language="python"}

    var hasDefaultCode=false;
jQuery(function () {
    //关闭支付模态框
    jQuery(".purchase-close").click(function () {
        jQuery(".purchase-tip").hide();
    });
    //点击购买按钮
    // jQuery("#buyGameNow").click(function(){
    //     //http://aha_test2.com/pay/

    //     // jQuery(".purchase-tip-content").hide();
    //     // jQuery(".purchase-paybox").removeClass("hidden");
    //     // self.showLoginBox();
    // });

    if (USERINFO) {
        //设置支付用户ID
        jQuery("input[name='user_id']").val(USERINFO.id);
    }

    if (localStorage.language === "python") {
        jQuery(".spell-function-get").attr("data-mtpis","get()");
        jQuery(".spell-function-say").attr("data-mtpis","say()");
    } else {
        jQuery(".spell-function-get").attr("data-mtpis","cin");
        jQuery(".spell-function-say").attr("data-mtpis","cout");
    }
});

function set_action_button_func() {
    /**
     * 1,move
     * 2,turn('left')
     * 3,turn('right)
     * 6,toggle()
     * 8,for
     * 13,build
     */
    var level_id;
    if (aha_lv_id) {
        level_id = ~~(aha_lv_id.substring(10));
        console.log("现在进行到第" + aha_lv_id + "关");
    }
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
    if (level_id >= 15 && level_id <= 24) {
        jQuery(".spell-function-push").parent().removeClass("hidden");
    }
    if (level_id >= 17 && level_id <= 24) {
        jQuery(".spell-function-pickUp").parent().removeClass("hidden");
    }
    if (level_id >= 25 && level_id <= 34) {
        jQuery(".spell-function-build").parent().removeClass("hidden");
    }
    if (level_id >= 32 && level_id <=34) {
        jQuery('.spell-function-isBroken').parent().removeClass('hidden');
    }
    if (level_id >= 35) {
        jQuery('.spell-function-isBroken').parent().addClass('hidden');
    }
    if (level_id == 35 || level_id == 36) {
        jQuery(".spell-function-build").parent().addClass("hidden");
        jQuery('.spell-function-isLightOn').parent().removeClass('hidden');
        jQuery('.spell-function-toggle').parent().removeClass('hidden');
    }
    if (level_id >= 37) {
        jQuery(".spell-function-if").parent().addClass("hidden");
        jQuery('.spell-function-isLightOn').parent().addClass('hidden');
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
    if (level_id >= 55) {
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
}

function get_default_code_levelId() {
    var lvId = aha_lv_id.substring(aha_lv_id.length - 3);
    var saveLvKey = "";
    var saveLvNum = 0;
    if (lvId>=13&& lvId<=24) {
        saveLvNum = parseInt(lvId) + 49;
        // saveLvKey = "lab_depot_" + (Array(length).join('0') + saveLvNum).slice(-3);
        saveLvKey = "lab_depot_" + (Array(3).join('0') + saveLvNum).slice(-3);
    }else if (lvId>=25&&lvId<=36) {
        saveLvNum = parseInt(lvId) - 12;
        // saveLvKey = "lab_depot_" + (Array(length).join('0') + saveLvNum).slice(-3);
        saveLvKey = "lab_depot_" + (Array(3).join('0') + saveLvNum).slice(-3);
    }else if (lvId>=37&&lvId<=48){
        saveLvNum = parseInt(lvId) + 37;
        // saveLvKey = "lab_depot_" + (Array(length).join('0') + saveLvNum).slice(-3);
        saveLvKey = "lab_depot_" + (Array(3).join('0') + saveLvNum).slice(-3);
    }else if (lvId>=49&&lvId<=60) {
        saveLvNum = parseInt(lvId) -24;
        // saveLvKey = "lab_depot_" + (Array(length).join('0') + saveLvNum).slice(-3);
        saveLvKey = "lab_depot_" + (Array(3).join('0') + saveLvNum).slice(-3);
    }else if (lvId>=61&&lvId<=72) {
        saveLvNum = parseInt(lvId) -11;
        // saveLvKey = "lab_depot_" + (Array(length).join('0') + saveLvNum).slice(-3);
        saveLvKey = "lab_depot_" + (Array(3).join('0') + saveLvNum).slice(-3);
    }else if (lvId>=73&&lvId<=85) {
        saveLvNum = parseInt(lvId) -36;
        // saveLvKey = "lab_depot_" + (Array(length).join('0') + saveLvNum).slice(-3);
        saveLvKey = "lab_depot_" + (Array(3).join('0') + saveLvNum).slice(-3);
    }else {
        saveLvNum = parseInt(lvId);
        // saveLvKey = "lab_depot_" + (Array(length).join('0') + saveLvNum).slice(-3);
        saveLvKey = "lab_depot_" + (Array(3).join('0') + saveLvNum).slice(-3);
    }
    // if (lvId > 36 && lvId <= 48) {
    //     var saveLowLvId = lvId + 13;
    //     saveLvKey = "lab_depot_" + saveLowLvId;
    // } else if (lvId >= 49) {
    //     var saveUpLvId = lvId - 12;
    //     saveLvKey = "lab_depot_" + saveUpLvId;
    // } else {
    //     saveLvKey = aha_lv_id;
    // }
    return saveLvKey;
}

function set_guide_right_func() {
    //解除监听事件
    jQuery(document).off("click", ".spell-function-move,.spell-function-turn-right,.spell-loop-for,.level-controls-bottom");
    if (jQuery.fn.ahaToastEvent) {
        jQuery.fn.closeAhaToast();
    }
    var level_id,
        ahaToast;
    if (aha_lv_id) {
        level_id = aha_lv_id.substring(10);
    }
    // var default_codes = toolFunc.getLocalStorage("ahagame_default_codes");
    // if (default_codes) {
    //     default_codes = JSON.parse(default_codes);
    //     if (default_codes[aha_lv_id]) {
    //         return;
    //     }
    // }
    if (hasDefaultCode) {
        return;
    }
    var default_codes;
    if (language === "python") {
        default_codes = toolFunc.getLocalStorage("ahagame_default_python_codes") || toolFunc.getLocalStorage("ahagame_default_codes");
        if (default_codes) {
            default_codes = JSON.parse(default_codes);
            // 由于有新添加的关卡，所以要做映射
            var saveLvKey = get_default_code_levelId();
            if (default_codes[saveLvKey]) {
                return;
            }
        }
    } else {
        default_codes = toolFunc.getLocalStorage("ahagame_default_c_cpp_codes");
        if (default_codes) {
            default_codes = JSON.parse(default_codes);
            var saveLvKey = get_default_code_levelId();
            if (default_codes[saveLvKey]) {
                return;
            }
        }
    }
    var cur_guide_right_config = AHA_VAR["GUIDE_RIGHT_CONFIG"]["level_lab_depot_" + level_id];
    if (language === "python") {
        if (cur_guide_right_config && cur_guide_right_config["tips"]) {
            //关卡强引导
            var curTip = cur_guide_right_config["tips"][0];
            var pointer_drection = AHA_VAR["GUIDE_RIGHT_CONFIG"]["Pointer_drection"][curTip["type"]];
            ahaToast = jQuery(".level-app-guide").ahaToast({
                drection: pointer_drection,
                content: curTip["content"],
                type: curTip["type"]
            });
            //第一关
            if (level_id === "001") {
                var level001_tip_index = 1;
                jQuery(document).on("click", ".spell-function-move", function () {
                    if (level001_tip_index <= 3) {
                        ahaToast.setContent("点击三次forward，表示向前走三步（" + level001_tip_index + "/3）")
                        if (level001_tip_index >= 3) {
                            ahaToast.hide();

                            var cur_guide_right_config = AHA_VAR["GUIDE_RIGHT_CONFIG"]["level_lab_depot_" + level_id];
                            var curTip = cur_guide_right_config["tips"][1];
                            var pointer_drection = AHA_VAR["GUIDE_RIGHT_CONFIG"]["Pointer_drection"][curTip["type"]]
                            ahaToast.reload({
                                drection: pointer_drection,
                                content: curTip["content"],
                                type: curTip["type"]
                            })
                        }
                        level001_tip_index++;
                    }
                });
                jQuery(document).on("click", ".level-controls-bottom", function () {
                    if (level001_tip_index > 3) {
                        ahaToast.hide();
                    }
                })

            }

            //第八关
            if (level_id === "008") {
                var level008_tip_index = 1;
                jQuery(document).on("click", ".spell-function-move", function () {
                    if (level008_tip_index == 4) {
                        level008_tip_index++;
                        ahaToast.hide();
                        var cur_guide_right_config = AHA_VAR["GUIDE_RIGHT_CONFIG"]["level_lab_depot_" + level_id];
                        var curTip = cur_guide_right_config["tips"][4];
                        var pointer_drection = AHA_VAR["GUIDE_RIGHT_CONFIG"]["Pointer_drection"][curTip["type"]];
                        var left = window.innerHeight * 122 / 100 + 138;
                        var top = window.innerHeight * 5 / 100 + 85;
                        ahaToast.reload({
                            drection: pointer_drection,
                            content: curTip["content"],
                            type: curTip["type"],
                            setPos: {
                                "left": left,
                                "top": top
                            }
                        }, function () {
                            var pos = editor.selection.getCursor();
                            editor.gotoLine(pos.row, 12);
                            editor.focus();
                            if (level008_tip_index == 5) {
                                level008_tip_index++;
                                jQuery("#ace-editor").find("textarea").one('input propertychange', function () {
                                    ahaToast.hide();
                                    var cur_guide_right_config = AHA_VAR["GUIDE_RIGHT_CONFIG"]["level_lab_depot_" + level_id];
                                    var curTip = cur_guide_right_config["tips"][5];
                                    var pointer_drection = AHA_VAR["GUIDE_RIGHT_CONFIG"]["Pointer_drection"][curTip["type"]]
                                    editor.gotoLine(pos.row, 12);
                                    // editor.insert("\n\t");
                                    editor.gotoLine(3, 5);
                                    ahaToast.reload({
                                        drection: pointer_drection,
                                        content: curTip["content"],
                                        type: curTip["type"]
                                    })

                                })
                            }

                        })
                    }
                });

                jQuery(document).on("click", ".spell-function-toggle", function () {
                    if (level008_tip_index == 6) {
                        level008_tip_index++;
                        ahaToast.hide();
                        var cur_guide_right_config = AHA_VAR["GUIDE_RIGHT_CONFIG"]["level_lab_depot_" + level_id];
                        var curTip = cur_guide_right_config.tips[6];
                        var pointer_drection = GUIDE_RIGHT_CONFIG.Pointer_drection[curTip.type]
                        ahaToast.reload({
                            drection: pointer_drection,
                            content: curTip.content,
                            type: curTip.type
                        })
                    }
                });

                jQuery(document).on("click", ".spell-loop-for", function () {
                    if (level008_tip_index == 1) {
                        level008_tip_index++;
                        ahaToast.hide();
                        var cur_guide_right_config = AHA_VAR["GUIDE_RIGHT_CONFIG"]["level_lab_depot_" + level_id];
                        var curTip = cur_guide_right_config["tips"][1];
                        var pointer_drection = AHA_VAR["GUIDE_RIGHT_CONFIG"]["Pointer_drection"][curTip["type"]];
                        var left = window.innerHeight * 122 / 100 + 153;
                        var top = window.innerHeight * 5 / 100 + 55;
                        ahaToast.reload({
                            drection: pointer_drection,
                            content: curTip["content"],
                            type: curTip["type"],
                            setPos: {
                                "left": left,
                                "top": top
                            }
                        }, function () {
                            var value = "for i in range():\n";
                            editor.setValue(value);
                            editor.gotoLine(1, 15);
                            editor.focus();
                            if (level008_tip_index == 2) {
                                jQuery("#ace-editor").find("textarea").one('input propertychange', function () {
                                    ahaToast.hide();
                                    level008_tip_index++;
                                    var cur_guide_right_config = AHA_VAR["GUIDE_RIGHT_CONFIG"]["level_lab_depot_" + level_id];
                                    var curTip = cur_guide_right_config["tips"][2];
                                    var pointer_drection = AHA_VAR["GUIDE_RIGHT_CONFIG"]["Pointer_drection"][curTip["type"]];
                                    editor.gotoLine(2, 0);
                                    // editor.insert("\n");
                                    // editor.gotoLine(2, 0);
                                    editor.focus();
                                    ahaToast.reload({
                                            drection: pointer_drection,
                                            content: curTip["content"],
                                            type: curTip["type"]
                                        }, function () {
                                            if (level008_tip_index == 3) {
                                                var spaceNum = 0;
                                                jQuery("#ace-editor").find("textarea").keydown(function () {
                                                    var theEvent = window.event || arguments.callee.caller.arguments[0];
                                                    if (theEvent.keyCode == 32) {
                                                        spaceNum++;
                                                    }

                                                    if (theEvent.keyCode == 9 || spaceNum == 4) {
                                                        ahaToast.hide();
                                                        level008_tip_index++;
                                                        var cur_guide_right_config = AHA_VAR["GUIDE_RIGHT_CONFIG"]["level_lab_depot_" + level_id];
                                                        var curTip = cur_guide_right_config["tips"][3];
                                                        var pointer_drection = AHA_VAR["GUIDE_RIGHT_CONFIG"]["Pointer_drection"][curTip["type"]];
                                                        ahaToast.reload({
                                                            drection: pointer_drection,
                                                            content: curTip["content"],
                                                            type: curTip["type"]
                                                        })
                                                        jQuery("#ace-editor").find("textarea").unbind();
                                                    }
                                                })
                                            }
                                        }
                                    )
                                });
                            }
                        })
                    }
                });

                jQuery(document).on("click", ".level-controls-bottom", function () {
                    if (level008_tip_index > 5) {
                        ahaToast.hide();
                    }
                });
            }

        }
    } else {
        if (cur_guide_right_config && cur_guide_right_config["tips"]) {
            //关卡强引导
            var curTip = cur_guide_right_config["tips"][0];
            var pointer_drection = AHA_VAR["GUIDE_RIGHT_CONFIG"]["Pointer_drection"][curTip["type"]];
            ahaToast = jQuery(".level-app-guide").ahaToast({
                drection: pointer_drection,
                content: curTip["content"],
                type: curTip["type"]
            });
            //第一关
            if (level_id === "001") {
                var level001_tip_index = 1;
                jQuery(document).on("click", ".spell-function-move", function () {
                    if (level001_tip_index <= 3) {
                        ahaToast.setContent("点击三次点击三次forward，表示向前走三步（" + level001_tip_index + "/3）")
                        if (level001_tip_index >= 3) {
                            ahaToast.hide();

                            var cur_guide_right_config = AHA_VAR["GUIDE_RIGHT_CONFIG"]["level_lab_depot_" + level_id];
                            var curTip = cur_guide_right_config["tips"][1];
                            var pointer_drection = AHA_VAR["GUIDE_RIGHT_CONFIG"]["Pointer_drection"][curTip["type"]]
                            ahaToast.reload({
                                drection: pointer_drection,
                                content: curTip["content"],
                                type: curTip["type"]
                            })
                        }
                        level001_tip_index++;
                    }
                });
                jQuery(document).on("click", ".level-controls-bottom", function () {
                    if (level001_tip_index > 3) {
                        ahaToast.hide();
                    }
                })

            }

            //第八关
            if (level_id === "008") {
                var level008_tip_index = 1;
                jQuery(document).on("click", ".spell-function-move", function () {
                    if (level008_tip_index == 4) {
                        level008_tip_index++;
                        ahaToast.hide();
                        var cur_guide_right_config = AHA_VAR["GUIDE_RIGHT_CONFIG"]["level_lab_depot_" + level_id];
                        var curTip = cur_guide_right_config["tips"][4];
                        var pointer_drection = AHA_VAR["GUIDE_RIGHT_CONFIG"]["Pointer_drection"][curTip["type"]];
                        var left = window.innerHeight * 122 / 100 + 138;
                        var top = window.innerHeight * 10 / 100 + 110;
                        ahaToast.reload({
                            drection: pointer_drection,
                            content: curTip["content"],
                            type: curTip["type"],
                            setPos: {
                                "left": left,
                                "top": top
                            }
                        }, function () {
                            var pos = editor.selection.getCursor();
                            editor.gotoLine(pos.row, 17);
                            editor.focus();
                            if (level008_tip_index == 5) {
                                level008_tip_index++;
                                jQuery("#ace-editor").find("textarea").one('input propertychange', function () {
                                    ahaToast.hide();
                                    var cur_guide_right_config = AHA_VAR["GUIDE_RIGHT_CONFIG"]["level_lab_depot_" + level_id];
                                    var curTip = cur_guide_right_config["tips"][5];
                                    var pointer_drection = AHA_VAR["GUIDE_RIGHT_CONFIG"]["Pointer_drection"][curTip["type"]]
                                    //editor.gotoLine(pos.row, 13);
                                    // editor.insert("\n\t");
                                    editor.gotoLine(pos.row+1, 8);
                                    ahaToast.reload({
                                        drection: pointer_drection,
                                        content: curTip["content"],
                                        type: curTip["type"]
                                    })

                                })
                            }

                        })
                    }
                });

                jQuery(document).on("click", ".spell-function-toggle", function () {
                    if (level008_tip_index == 6) {
                        level008_tip_index++;
                        ahaToast.hide();
                        var cur_guide_right_config = AHA_VAR["GUIDE_RIGHT_CONFIG"]["level_lab_depot_" + level_id];
                        var curTip = cur_guide_right_config.tips[6];
                        var pointer_drection = GUIDE_RIGHT_CONFIG.Pointer_drection[curTip.type]
                        ahaToast.reload({
                            drection: pointer_drection,
                            content: curTip.content,
                            type: curTip.type
                        })
                    }
                });

                jQuery(document).on("click", ".spell-loop-for", function () {
                    if (level008_tip_index == 1) {
                        level008_tip_index++;
                        ahaToast.hide();
                        var cur_guide_right_config = AHA_VAR["GUIDE_RIGHT_CONFIG"]["level_lab_depot_" + level_id];
                        var curTip = cur_guide_right_config["tips"][1];
                        var pointer_drection = AHA_VAR["GUIDE_RIGHT_CONFIG"]["Pointer_drection"][curTip["type"]]
                        var left = window.innerWidth>=1500?"140vh":window.innerWidth>=1000?"147vh":"154vh";
                        var top = window.innerHeight * 6 / 100 + 90;
                        ahaToast.reload({
                            drection: pointer_drection,
                            content: curTip["content"],
                            type: curTip["type"],
                            setPos: {
                                "left": left,
                                "top": top
                            }
                        }, function () {
                            // editor.setValue("...");
                            editor.gotoLine(4, 18);
                            editor.focus();
                            if (level008_tip_index == 2) {
                                jQuery("#ace-editor").find("textarea").one('input propertychange', function () {
                                    ahaToast.hide();
                                    level008_tip_index++;
                                    var cur_guide_right_config = AHA_VAR["GUIDE_RIGHT_CONFIG"]["level_lab_depot_" + level_id];
                                    var curTip = cur_guide_right_config["tips"][2];
                                    var pointer_drection = AHA_VAR["GUIDE_RIGHT_CONFIG"]["Pointer_drection"][curTip["type"]];
                                    editor.gotoLine(6, 4);
                                    // editor.insert("\n");
                                    // editor.gotoLine(2, 0);
                                    editor.focus();
                                    ahaToast.reload({
                                            drection: pointer_drection,
                                            content: curTip["content"],
                                            type: curTip["type"]
                                        }, function () {
                                            if (level008_tip_index == 3) {
                                                var spaceNum = 0;
                                                jQuery("#ace-editor").find("textarea").keydown(function () {
                                                    var theEvent = window.event || arguments.callee.caller.arguments[0]; 
                                                    if (theEvent.keyCode == 32) {
                                                        spaceNum++;
                                                    }

                                                    if (theEvent.keyCode == 9 || spaceNum == 4) {
                                                        ahaToast.hide();
                                                        level008_tip_index++;
                                                        var cur_guide_right_config = AHA_VAR["GUIDE_RIGHT_CONFIG"]["level_lab_depot_" + level_id];
                                                        var curTip = cur_guide_right_config["tips"][3];
                                                        var pointer_drection = AHA_VAR["GUIDE_RIGHT_CONFIG"]["Pointer_drection"][curTip["type"]];
                                                        ahaToast.reload({
                                                            drection: pointer_drection,
                                                            content: curTip["content"],
                                                            type: curTip["type"]
                                                        })
                                                        jQuery("#ace-editor").find("textarea").unbind();
                                                    }
                                                })
                                            }
                                        }
                                    )
                                });
                            }
                        })
                    }
                });

                jQuery(document).on("click", ".level-controls-bottom", function () {
                    if (level008_tip_index > 5) {
                        ahaToast.hide();
                    }
                });
            }

        }
    }

}

function set_runbtn_status_func(status) {
    //status 0(不能点击) 1(正常) 2(运行中...)
    GLOBAL["runStatus"] = status || 0;
    var status = status || 0;
    if (status == 0) {
        jQuery("#run_button").removeClass("normal").removeClass("active");
        jQuery("#run_button").prop("disabled", true);
    } else if (status == 1) {
        jQuery("#run_button").addClass("normal");
        jQuery("#run_button").prop("disabled", false);
        set_guide_right_func();
    } else if (status == 2) {
        jQuery("#run_button").removeClass("normal").addClass("active");
        jQuery("#run_button").prop("disabled", true);
    }
}

function set_tipbtn_status_func(status) {
    //status 0(不能点击) 1(正常)
    var status = status || 0;
    if (status == 0) {
        jQuery(".level-controls-top-btn").removeClass("abled")
        jQuery(".level-controls-top-btn").prop("disabled", true);
    } else if (status == 1) {
        jQuery(".level-controls-top-btn").addClass("abled");
        jQuery(".level-controls-top-btn").prop("disabled", false);
    }
}

function aha_set_var(var_name, var_value) {
    AHA_VAR[var_name] = var_value;
}


function aha_get_var(var_name) {
    switch (var_name) {
        case "aha_localstorage_music":
            return localStorage.music;
            break;
        case "main_game_width":
            return parseInt(jQuery("#canvas-wrapper").css("width").replace("px", ""));
            break;
        case "main_web_game_width":
            return jQuery(window).width();
            break;
        case "main_web_game_height":
            return jQuery(window).height() - 3;
            break;
        case "aether_get_statement_count":
            if (aha_app == 8) {
                var code_rows = GLOBAL["shareRowCount"];
            } else {
                if (language !== "c_cpp") {
                    var code_rows;
                    var level_id = ~~(aha_lv_id.substring(10));
                    if (level_id >= 61 && level_id <= 72) {
                        var formatted_code = aether.beautify(aether.raw);
                        var arry_formatted_code = formatted_code.split('\n');
                        // 正确格式代码总行数+1
                        var line_num = arry_formatted_code.length - 1;
                        // 获取空白行数
                        var blank_line = 0;
                        var multiLineCommentIndex = 0;
                        var commentLineCount = 0;
                        for (var i = 1; i <= line_num; i++) {
                            if (arry_formatted_code[i].trim() == "") {
                                blank_line++;
                            } else if (arry_formatted_code[i].indexOf("'''") != -1) { //TODO priority=high; advice=add more complex and completed regex match instead of indexOf; reason=too simple to match, easily to get wrong match
                                if (multiLineCommentIndex == 0) {
                                    multiLineCommentIndex = 1;
                                } else if (multiLineCommentIndex == 1) {
                                    multiLineCommentIndex = 0;
                                    commentLineCount++;
                                }
                            } else if (arry_formatted_code[i].trim().indexOf("#") == 0) {
                                commentLineCount++;
                            }
                            if (multiLineCommentIndex == 1) {
                                commentLineCount++;
                            }
                        }
                        line_num = line_num - blank_line - commentLineCount;
                        code_rows = line_num;
                    } else {
                        code_rows = aether.getStatementCount() - Math.floor(aether.pure.split("'''\n").length / 2) - (aether.pure.split("for i in range").length - 1) * 2 + (aether.pure.split(/else[\s]*\:/g).length - 1);
                    }

                } else {
                    var code_rows = window.cpp_line_num; //TODO priority=middle; advice=define code_rows out of the if statement;
                }
            }

            return code_rows;
            break;
        case "aha_get_function_used":
            if (language !== "c_cpp") {
                return getIsFunctionUsed();
            } else {
                return isCPPFunctionUsed();
            }
            break;
        case "aha_get_while_used":
            if (language !== "c_cpp") {
                return deepSearchWhileUsed(aether.ast.body);
            } else {
                // return isCPPWhileUsed(window.formatted_code);
                return window.whileUsed;
            }
            break;
    }
}

function tranversalAST(node, fn) {
    var child, grandchild, key, _i, _len;
    for (key in node) {
        child = node[key];
        if (_.isArray(child)) {
            for (_i = 0, _len = child.length; _i < _len; _i++) {
                grandchild = child[_i];
                if (_.isString(grandchild != null ? grandchild.type : void 0)) {
                    tranversalAST(grandchild, fn);
                }
            }
        } else if (_.isString(child != null ? child.type : void 0)) {
            tranversalAST(child, fn);

        }
    }
    return fn(node);
}


function getIsFunctionUsed() {
    var functionNameArray = [],root;
    if (aether.language.usesFunctionWrapping()) {
        root = aether.ast.body[0].body;
    } else {
        root = aether.ast.body;
    }
    // 获取所有函数名
    tranversalAST(root, function (node) {
        var _ref;
        if (node.type == null) {
            return;
        }
        if (node.userCode === false) {
            return;
        }
        if (node.type === 'FunctionDeclaration'){
            functionNameArray.push(node.id.name);
        }
    });
    if (functionNameArray.length == 0) {
        // 未定义函数，返回false
        return false;
    }
    // 检查所有函数是否都被调用
    tranversalAST(root, function (node) {
        if (node.type == null) {
            return;
        }
        if (node.userCode === false) {
            return;
        }
        // CallExpression为判断条件中对变量的调用
        if (node.type === 'CallExpression'){
            if (typeof node.callee != 'undefined' && typeof node.callee.name != 'undefined') {
                removeItemByName(node.callee.name, functionNameArray);
            }
        }

    });

    return (functionNameArray.length == 0);

}

function removeItemByName(item, array) {
    var index = jQuery.inArray(item, array);
    if (index >= 0) {
        // 对函数已调用，将该函数名pop出数组
        array.splice(index, 1);
    }
}


function deepSearchWhileUsed(body) {
    var whileUsed = false;
    var root;
    if (aether.language.usesFunctionWrapping()) {
        root = aether.ast.body[0].body;
    } else {
        root = aether.ast.body;
    }
    // 获取所有函数名
    tranversalAST(root, function (node) {
        var _ref;
        if (node.type == null) {
            return;
        }
        if (node.userCode === false) {
            return;
        }
        if (node.type === 'WhileStatement'){
            whileUsed = true;
        }
    });
    return whileUsed;
    // for (var i = 0; i < body.length; i++) {
    //     // ExpressionStatement为对变量的调用
    //     if (body[i].type == 'WhileStatement') {
    //         return true;
    //     }
    //     // 如果还有子body遍历子body
    //     if (typeof body[i].body != 'undefined') {
    //         var result = deepSearchWhileUsed(body[i].body);
    //         if (result) {
    //             return true;
    //         }
    //     }
    // }
    // return false;
}

function isCPPFunctionUsed() {
    var astArray = thisValue.result.ast.ExternalDeclarations;
    if (typeof astArray != 'undefined' && astArray instanceof Array) {
        var functionArray = [];
        for (var i = 0; i < astArray.length; i++) {
            if (astArray[i].type == 'FunctionDefinition'
                && typeof astArray[i].Declarator != 'undefined'
                && typeof astArray[i].Declarator.left != 'undefined'
                && typeof astArray[i].Declarator.left.Identifier != 'undefined') {
                if (astArray[i].Declarator.left.Identifier!='main'){
                    functionArray.push(astArray[i].Declarator.left.Identifier);
                }
            }
        }
        if (functionArray.length == 0) {
            return false;
        }
        for (var j = 0; j < thisValue.expression_list.length; j++) {
            if (typeof thisValue.expression_list[j].Identifier != 'undefined') {
                var index = functionArray.indexOf(thisValue.expression_list[j].Identifier);
                if (index != -1) {
                    functionArray.splice(index, 1);
                    if (functionArray.length == 0) {
                        return true;
                    }
                }
            }
        }
    }
    return false;

}
function isCPPWhileUsed(originCode) {
    // 正则表达式,筛选出"" '' /* */ 和//
    var reg = /("([^\\\"]*(\\.)?)*")|('([^\\\']*(\\.)?)*')|(\/{2,}.*?(\r|\n))|(\/\*(\n|.)*?\*\/)/g;
    console.log(originCode); // 打印出：原文本
    console.log(originCode.match(reg));// 打印出：匹配子串
    var replaceStr = originCode.replace(reg, "");
    console.log(replaceStr);

    var regWhile =/([^A-Za-z0-9_\.]while\()|([^A-Za-z0-9_\.]while\s)/g; // TODO priority=high; advice=regex expression not contains all possibilities, edit ast.pegjs or prepast.pegjs to fix;
    console.log(replaceStr.match(regWhile));
    if (replaceStr.match(regWhile)){
        return true;
    }else {
        return false;
    }
}


function init_ace_editor_content(init_type) {

    GLOBAL = AHA_VAR["GLOBAL"];
    var level_id;
    if (aha_lv_id) {
        level_id = aha_lv_id.substring(10);
    }
    var cur_guide_right_config = GUIDE_RIGHT_CONFIG["level_lab_depot_" + level_id];


    // var default_codes = toolFunc.getLocalStorage("ahagame_default_codes");
    // if (default_codes) {
    //     default_codes = JSON.parse(default_codes);
    //     if (default_codes[aha_lv_id]) {
    //         cur_guide_right_config = default_codes[aha_lv_id];
    //     }
    // }
    var default_codes;
    hasDefaultCode=false;
    if (language === "python") {
        if(aha_app == 6){
            jQuery.ajax({
                type: 'post',
                url: 'https://www.codeaha.com/api/game/get_submit',
                async: false,
                data: {
                    "uniqueid": aha_lv_uniqueid
                },
                success: function (res, textStatus, request) {
                    default_codes = res.data.code;

                    //#include
                    // if(default_codes.indexOf("#include") == -1){
                    //     if(default_codes){
                    //         GLOBAL["ACE"]["Content"] += default_codes;
                    //     }else{
                    //         GLOBAL["ACE"]["Content"] = "";
                    //     }
                    // }
                    if(default_codes){
                        hasDefaultCode=true;
                        GLOBAL["ACE"]["Content"] += default_codes;
                    }else{
                        // GLOBAL["ACE"]["Content"] = "";
                        default_codes = toolFunc.getLocalStorage("ahagame_default_python_codes") || toolFunc.getLocalStorage("ahagame_default_codes");
                        if (default_codes) {
                            default_codes = JSON.parse(default_codes);
                            // 由于有新添加的关卡，所以要做映射
                            var saveLvKey = get_default_code_levelId();
                            if (default_codes[saveLvKey]) {
                                cur_guide_right_config = default_codes[saveLvKey];
                            }
                        }
                        if (cur_guide_right_config && cur_guide_right_config["code"]) {
                            GLOBAL["ACE"]["Content"] += cur_guide_right_config["code"];
                        } else {
                            GLOBAL["ACE"]["Content"] = "";
                        }
                    }
                }
            });
        }else if(aha_app == 7){
            jQuery.ajax({
                type: 'post',
                url: 'https://www.codeaha.com/api/game/get_submit',
                async: false,
                data: {
                    "uniqueid": aha_lv_uniqueid,
                    "user_id": user_id,
                    "aha_php": aha_app,
                    "level_num": aha_lv_id,
                    "lesson_id": lesson_id,
                    "type": type
                },
                success: function (res, textStatus, request) {
                    default_codes = res.data.code;

                    //#include
                    // if(default_codes.indexOf("#include") == -1){
                    //     if(default_codes){
                    //         GLOBAL["ACE"]["Content"] += default_codes;
                    //     }else{
                    //         GLOBAL["ACE"]["Content"] = "";
                    //     }
                    // }
                    if(default_codes){
                        GLOBAL["ACE"]["Content"] += default_codes;
                    }else{
                        // GLOBAL["ACE"]["Content"] = "";

                        // default_codes = toolFunc.getLocalStorage("ahagame_default_python_codes") || toolFunc.getLocalStorage("ahagame_default_codes");
                        // if (default_codes) {
                        //     default_codes = JSON.parse(default_codes);
                        //     // 由于有新添加的关卡，所以要做映射
                        //     var saveLvKey = get_default_code_levelId();
                        //     if (default_codes[saveLvKey]) {
                        //         cur_guide_right_config = default_codes[saveLvKey];
                        //     }
                        // }

                        if (cur_guide_right_config && cur_guide_right_config["code"]) {
                            GLOBAL["ACE"]["Content"] += cur_guide_right_config["code"];
                        } else {
                            GLOBAL["ACE"]["Content"] = "";
                        }
                    }
                }
            });
        }else{
            default_codes = toolFunc.getLocalStorage("ahagame_default_python_codes") || toolFunc.getLocalStorage("ahagame_default_codes");
            if (default_codes) {
                default_codes = JSON.parse(default_codes);
                // 由于有新添加的关卡，所以要做映射
                var saveLvKey = get_default_code_levelId();
                if (default_codes[saveLvKey]) {
                    cur_guide_right_config = default_codes[saveLvKey];
                }
            }
            if (cur_guide_right_config && cur_guide_right_config["code"]) {
                GLOBAL["ACE"]["Content"] += cur_guide_right_config["code"];
            } else {
                GLOBAL["ACE"]["Content"] = "";
            }
        }    
    } else {
        //添加默认c_cpp 函数
        if(aha_app == 6){
            jQuery.ajax({
                type: 'post',
                url: 'https://www.codeaha.com/api/game/get_submit',
                async: false,
                data: {
                    "uniqueid": aha_lv_uniqueid
                },
                success: function (res, textStatus, request) {
                    default_codes = res.data.code;

                    // if(default_codes.indexOf("#include") != -1){
                    //     if(default_codes){
                    //         GLOBAL["ACE"]["Content"] += default_codes;
                    //     }else{
                    //         GLOBAL["ACE"]["Content"] = "";
                    //     }
                    // }
                    if(default_codes && default_codes.indexOf("#include") != -1){
                        hasDefaultCode=true;
                        GLOBAL["ACE"]["Content"] += default_codes;
                    }else{
                        // GLOBAL["ACE"]["Content"] = "";
                        default_codes = toolFunc.getLocalStorage("ahagame_default_c_cpp_codes");
                        // default_codes = toolFunc.getLocalStorage("ahagame_default_c_cpp_codes");
                        if (default_codes) {
                            default_codes = JSON.parse(default_codes);
                            var saveLvKey = get_default_code_levelId();
                            if (default_codes[saveLvKey]) {
                                cur_guide_right_config = default_codes[saveLvKey];
                                if (cur_guide_right_config && cur_guide_right_config["code"]) {
                                    GLOBAL["ACE"]["Content"] += cur_guide_right_config["code"];
                                } else {
                                    GLOBAL["ACE"]["Content"] = "";
                                }
                            } else {
                                //添加main函数
                                if (cur_guide_right_config && cur_guide_right_config["code"]) {
                                    if (level_id >= 61 && level_id <= 72) {
                                        // 第四章由于函数要定义在main函数外面，需要自己定义所有默认代码
                                        GLOBAL["ACE"]["Content"] += cur_guide_right_config["code"];
                                    } else {
                                        GLOBAL["ACE"]["Content"] = "#include <bits/stdc++.h>\nint main() \n{\n";
                                        GLOBAL["ACE"]["Content"] += cur_guide_right_config["code"];
                                        GLOBAL["ACE"]["Content"] += "\n\treturn 0;\n}\n";
                                    }
                                } else {
                                    //GLOBAL["ACE"]["Content"] = "";
                                    GLOBAL["ACE"]["Content"] = "#include <bits/stdc++.h>\nint main() \n{\n}\n";
                                }
                            }
                        } else {
                            //添加main函数
                            if (cur_guide_right_config && cur_guide_right_config["code"]) {
                                if (level_id >= 61 && level_id <= 72) {
                                    // 第四章由于函数要定义在main函数外面，需要自己定义所有默认代码
                                    GLOBAL["ACE"]["Content"] += cur_guide_right_config["code"];
                                } else {
                                    GLOBAL["ACE"]["Content"] = "#include <bits/stdc++.h>\nint main() \n{\n";
                                    GLOBAL["ACE"]["Content"] += cur_guide_right_config["code"];
                                    GLOBAL["ACE"]["Content"] += "\n\treturn 0;\n}\n";
                                }
                                //console.log(GLOBAL["ACE"]["Content"]+"xxxyyy");
                            } else {
                                //GLOBAL["ACE"]["Content"] = "";
                                GLOBAL["ACE"]["Content"] = "#include <bits/stdc++.h>\nint main() \n{\n}\n";
                            }
                        }
                    }
                }
            });
        }else if(aha_app == 7){
            jQuery.ajax({
                type: 'post',
                url: 'https://www.codeaha.com/api/game/get_submit',
                async: false,
                data: {
                    "uniqueid": aha_lv_uniqueid,
                    "user_id": user_id,
                    "aha_php": aha_app,
                    "level_num": aha_lv_id,
                    "lesson_id": lesson_id,
                    "type": type
                },
                success: function (res, textStatus, request) {
                    default_codes = res.data.code;
                    if(default_codes && default_codes.indexOf("#include") != -1){
                        GLOBAL["ACE"]["Content"] += default_codes;
                    }else{
                        // GLOBAL["ACE"]["Content"] = "";

                        // default_codes = toolFunc.getLocalStorage("ahagame_default_c_cpp_codes");
                        // if (default_codes) {
                        //     default_codes = JSON.parse(default_codes);
                        //     var saveLvKey = get_default_code_levelId();
                        //     if (default_codes[saveLvKey]) {
                        //         cur_guide_right_config = default_codes[saveLvKey];
                        //         if (cur_guide_right_config && cur_guide_right_config["code"]) {
                        //             GLOBAL["ACE"]["Content"] += cur_guide_right_config["code"];
                        //         } else {
                        //             GLOBAL["ACE"]["Content"] = "";
                        //         }
                        //     } else {
                        //         //添加main函数
                        //         if (cur_guide_right_config && cur_guide_right_config["code"]) {
                        //             if (level_id >= 61 && level_id <= 72) {
                        //                 // 第四章由于函数要定义在main函数外面，需要自己定义所有默认代码
                        //                 GLOBAL["ACE"]["Content"] += cur_guide_right_config["code"];
                        //             } else {
                        //                 GLOBAL["ACE"]["Content"] = "#include <codeaha>\nint main() \n{\n";
                        //                 GLOBAL["ACE"]["Content"] += cur_guide_right_config["code"];
                        //                 GLOBAL["ACE"]["Content"] += "\n\treturn 0;\n}\n";
                        //             }
                        //         } else {
                        //             //GLOBAL["ACE"]["Content"] = "";
                        //             GLOBAL["ACE"]["Content"] = "#include <codeaha>\nint main() \n{\n}\n";
                        //         }
                        //     }
                        // } else {

                            //添加main函数
                            if (cur_guide_right_config && cur_guide_right_config["code"]) {
                                if (level_id >= 61 && level_id <= 72) {
                                    // 第四章由于函数要定义在main函数外面，需要自己定义所有默认代码
                                    GLOBAL["ACE"]["Content"] += cur_guide_right_config["code"];
                                } else {
                                    GLOBAL["ACE"]["Content"] = "#include <codeaha>\nint main() \n{\n";
                                    GLOBAL["ACE"]["Content"] += cur_guide_right_config["code"];
                                    GLOBAL["ACE"]["Content"] += "\n\treturn 0;\n}\n";
                                }
                                //console.log(GLOBAL["ACE"]["Content"]+"xxxyyy");
                            } else {
                                //GLOBAL["ACE"]["Content"] = "";
                                GLOBAL["ACE"]["Content"] = "#include <codeaha>\nint main() \n{\n}\n";
                            }
                        // }
                    }
                }
            });
        }else{
            default_codes = toolFunc.getLocalStorage("ahagame_default_c_cpp_codes");
        // default_codes = toolFunc.getLocalStorage("ahagame_default_c_cpp_codes");
            if (default_codes) {
                default_codes = JSON.parse(default_codes);
                var saveLvKey = get_default_code_levelId();
                if (default_codes[saveLvKey]) {
                    cur_guide_right_config = default_codes[saveLvKey];
                    if (cur_guide_right_config && cur_guide_right_config["code"]) {
                        GLOBAL["ACE"]["Content"] += cur_guide_right_config["code"];
                    } else {
                        GLOBAL["ACE"]["Content"] = "";
                    }
                } else {
                    //添加main函数
                    if (cur_guide_right_config && cur_guide_right_config["code"]) {
                        if (level_id >= 61 && level_id <= 72) {
                            // 第四章由于函数要定义在main函数外面，需要自己定义所有默认代码
                            GLOBAL["ACE"]["Content"] += cur_guide_right_config["code"];
                        } else {
                            GLOBAL["ACE"]["Content"] = "#include <bits/stdc++.h>\nint main() \n{\n";
                            GLOBAL["ACE"]["Content"] += cur_guide_right_config["code"];
                            GLOBAL["ACE"]["Content"] += "\n\treturn 0;\n}\n";
                        }
                    } else {
                        //GLOBAL["ACE"]["Content"] = "";
                        GLOBAL["ACE"]["Content"] = "#include <bits/stdc++.h>\nint main() \n{\n}\n";
                    }
                }
            } else {
                //添加main函数
                if (cur_guide_right_config && cur_guide_right_config["code"]) {
                    if (level_id >= 61 && level_id <= 72) {
                        // 第四章由于函数要定义在main函数外面，需要自己定义所有默认代码
                        GLOBAL["ACE"]["Content"] += cur_guide_right_config["code"];
                    } else {
                        GLOBAL["ACE"]["Content"] = "#include <bits/stdc++.h>\nint main() \n{\n";
                        GLOBAL["ACE"]["Content"] += cur_guide_right_config["code"];
                        GLOBAL["ACE"]["Content"] += "\n\treturn 0;\n}\n";
                    }
                    //console.log(GLOBAL["ACE"]["Content"]+"xxxyyy");
                } else {
                    //GLOBAL["ACE"]["Content"] = "";
                    GLOBAL["ACE"]["Content"] = "#include <bits/stdc++.h>\nint main() \n{\n}\n";
                }
            }
        }    

    }

    switch (init_type) {
        case "reload":
            if(aha_app != 8){
                editor.setValue(GLOBAL["ACE"]["Content"]);
                if (cur_guide_right_config && cur_guide_right_config["cursorPos"]) {
                    editor.gotoLine(cur_guide_right_config["cursorPos"][0], cur_guide_right_config["cursorPos"][1]);
                    editor.focus();
                }
            }
            // editor.setValue(GLOBAL["ACE"]["Content"]);
            // if (cur_guide_right_config && cur_guide_right_config["cursorPos"]) {
            //     editor.gotoLine(cur_guide_right_config["cursorPos"][0], cur_guide_right_config["cursorPos"][1]);
            //     editor.focus();
            // }
            break;
        case "failed":
            //do nothing
            break;
        default:
            editor.setValue(GLOBAL["ACE"]["Content"]);
            if (cur_guide_right_config && cur_guide_right_config["cursorPos"]) {
                editor.gotoLine(cur_guide_right_config["cursorPos"][0], cur_guide_right_config["cursorPos"][1]);
                editor.focus();
            }
            break;
    }
}

function pay_check_to_redirect() {
    var aha_code = JSON.parse(localStorage.getItem('aha_token'));
    var type = 'get';
    var url = "/api/game/check_res";
    var data = {
        type: 'pay'
    };
    var auth = aha_code.content;
    // TODO priority=high; advice=must add max attempt count or max wait time; reason=纪律性;
    jQuery.ajax({
        type: type,
        timeout: 10000, // 超时时间 10 秒
        headers: {
            'Authorization': auth
        },
        url: url,
        data: data,
        success: function (res) {
            if (res.status === 1) {
                var num = res.data.to_level;
                window.location.href='lv-' + num + '.html';
            } else {
                // 未成功重复请求
                setTimeout(pay_check_to_redirect, 3000);
            }
        },
        error: function (err) {
            setTimeout(pay_check_to_redirect, 5000);
        },
        complete: function (XMLHttpRequest, status) { //请求完成后最终执行参数　
        }
    })
}

function aha_exec(exec_name, data) {
    switch (exec_name) {
        case "set_cursor_pointer":
            jQuery("body").css({
                "cursor": 'url("public/views/default/images/webapp/cursor_pointer.png"), auto'
            });
            break;
        case "set_cursor_normal":
            jQuery("body").css({
                "cursor": 'url("public/views/default/images/webapp/cursor_normal.png"), auto'
            });
            break;
        case "set_cursor_normal_clicked":
            jQuery("body").css({
                "cursor": 'url("public/views/default/images/webapp/cursor_normal_active.png"), auto'
            });
            break;
        case "set_cursor_pointer_clicked":
            jQuery("body").css({
                "cursor": 'url("public/views/default/images/webapp/cursor_pointer_active.png"), auto'
            });
            break;
        case "game_area_css":
            if (window.innerWidth < window.innerHeight) {
                jQuery("#game-area").css({
                    "width": "100%",
                    "height": "auto"
                });
                jQuery("#level-app-webview").css({
                    "width": "100%"
                })

            }
            break;
        case "load_ace_default":
            var new_element = document.createElement("script");
            new_element.setAttribute("type", "text/javascript");
            new_element.setAttribute("src", " public/views/default/js/play/ace_default_multi_language.js");
            document.body.appendChild(new_element);
            var wrapperHeight = jQuery("#canvas-wrapper").css("height");
            var editorHeight = (parseInt(wrapperHeight.substr(0, wrapperHeight.length - 2)) * 0.6).toString() + "px";
            if (AHA_VAR["sys.isMobile"]) {
                // jQuery("#ace-editor").css("min-height", "150px");
                jQuery("#level-app-webview").css("min-height", wrapperHeight);
            } else {
                jQuery("#ace-editor").css("height", "100%");
            }

            break;
        case "init_ace_editor":
            init_ace_editor_content(data);
            break;
        case "jump_url":
            if (typeof data === "string") {
                var iceLevel = data.match(/(?:^|\/)lv-(\d{1,2})\.html$/);
                if (iceLevel) {
                    data = "lv-" + iceLevel[1] + ".html";
                } else if (data === "/" || data === "/play" || data.indexOf("/play/") === 0) {
                    data = "index.html";
                }
            }
            window.location.href = data;
            break;
        case "open_url":
            window.open(data);
            break;
        case "jump2home":
            window.location.href = "index.html";
            break;
        case "change_url":
            var cur_url_id = ~~(aha_lv_id.substring(10));
            toolFunc.changeLocationUrl("lv-" + cur_url_id + ".html");
            break;
        case "AhaGameInfo_setLocalStorage":
            toolFunc.setLocalStorage(data["key"], data["value"], data["exp"]);
            break;
        case "AhaGameInfo_getLocalStorage":
            return toolFunc.getLocalStorage(data["key"]);
            break;
        case "set_aha_lv_id":
            aha_lv_id = data;
            if (jQuery.fn.ahaToastEvent) {
                jQuery.fn.closeAhaToast();
            }
            break;
        case "AhaGameInfo_http":
            var params = data["params"];
            var callback = data["callback"];
            var aha_token_name = data["aha_token_name"];
            var token = data["token"];
            var baseUrl = AhaHostUrl;
            var setToken = data["self.setToken"];
            var setTokenFunc = data["self.setTokenFunc"];
            if (params["url"] === "/api/game/get_unique_id") {
                if (typeof callback === 'function') callback({status: 0, data: null});
                return;
            }
            jQuery.ajax({
                type: params["type"],
                url: baseUrl + params["url"],
                async: params["async"] || false,
                timeout: 5000,
                data: params["data"],
                headers: {'Authorization': token},
                success: function (res, textStatus, request) {
                    var _token = request.getResponseHeader('authorization');
                    if (_token) {
                        setToken(_token);
                        setTokenFunc(_token);
                        var data2 = {"key": aha_token_name, "value": _token};
                        aha_exec("AhaGameInfo_setLocalStorage", data2);
                    }

                    if (typeof callback === 'function') {
                        callback(res);
                    }

                }
            });
            break;
        case "AhaGameInfo_showLoginTip":
            jQuery(".login-tip").show();

            jQuery("#notLoginBut").click(function () {
                jQuery(".login-tip").hide();
            });
            jQuery("#isLoginBut").click(function () {
                jQuery(".login-tip").hide();
                jQuery(".login-frame-box").show();
                jQuery(".login-frame-box").find("iframe").contents().find("body").css("position", "static");
            });
            break;
        case "AhaGameInfo_showLoginBox":
            jQuery(".login-frame-box").show();
            break;
        case "AhaGameInfo_hideLoginBox":
            jQuery(".login-frame-box").hide();
            if (toolFunc.getLocalStorage("aha_userInfo")) {
                USERINFO = JSON.parse(toolFunc.getLocalStorage("aha_userInfo"));
            }
            break;
        // 弹出购买界面
        case "AhaGameInfo_showPayTip":
            jQuery(".pay_page").show();
            jQuery(".code_page").hide();
            jQuery("input[name='user_id']").val(USERINFO.id);
            jQuery(".purchase-tip").show();
            jQuery("#buyGameNow").on('click', function () {
                pay_check_to_redirect();
            });
            //添加兑换码功能
            jQuery(".duihuan a").on('click', function(){
                jQuery(".pay_page").hide();
                jQuery("#code_passwd").val();
                jQuery(".code_page").show();
            });
            jQuery(".purchase-back").on('click', function(){
                jQuery(".pay_page").show();
                jQuery(".code_page").hide();
            });
            jQuery("#redeemGameNow").on('click', function(){
                // var aha_userInfo = window.localStorage.getItem('aha_userInfo');
                // aha_userInfo = JSON.parse(aha_userInfo);
                // var user_info = JSON.parse(aha_userInfo.content);
                //
                // var user_id = user_info.id;
                var code_passwd = jQuery("#code_passwd").val();

                var aha_code = JSON.parse(localStorage.getItem('aha_token'));
                var type = 'post';
                var url = "/api/game/sub_redeem_code";
                var data = {
                    code_passwd: code_passwd,
                };
                var auth = aha_code.content;

                jQuery.ajax({
                    type: type,
                    timeout: 10000, // 超时时间 10 秒
                    headers: {
                        'Authorization': auth
                    },
                    url: url,
                    data: data,
                    success: function (res) {
                        if (res.status === 1) {
                            var num = res.data.to_level;
                            window.location.href = '/play/lv-' + num + '.html';
                        } else {
                            // 未成功重复请求
                            jQuery(".feedback").show();
                            setTimeout(function () {
                                jQuery('.feedback').hide();
                            }, 2000);
                        }
                    },
                    error: function (err) {
                    },
                    complete: function (XMLHttpRequest, status) { //请求完成后最终执行参数　
                    }
                })
            });
            break;
        case "set_mouse_normal":
            jQuery("#game-area").removeClass("cursor_active");
            break;
        case "set_mouse_normal_active":
            jQuery("#game-area").addClass("cursor_active");
            break;
        case "baidu_tongji":
            _hmt.push(data);
            break;
        case "right_error_tip":
            jQuery.fn.errorToast.show(data);
            break;
        case "set_action_button_func":
            set_action_button_func();
            break;
        case "set_runbtn_status_func":
            set_runbtn_status_func(data);
            break;
        case "set_tipbtn_status_func":
            set_tipbtn_status_func(data);
            break;
        case "is_ie_kernel":
            var userAgent = navigator.userAgent;
            // 判断 IE 内核 以及 Edge 内核
            if (!!window.ActiveXObject || "ActiveXObject" in window || userAgent.indexOf("Edge") > -1) {
                toolFunc.setLocalStorage("is_ie_kernel", 1);
                window.location.href = AhaHostUrl;
            }
            break;
        // 判断是否 xp
        case "is_xp":
            var userAgent = navigator.userAgent;
            if (userAgent.indexOf("Windows NT 5.1") > -1 || userAgent.indexOf("Windows XP") > -1) {
                toolFunc.setLocalStorage("is_xp", 1);
                // window.location.href = AhaHostUrl;
            }
            break;
        case "hideTipWebview":
            jQuery("#canvas-wrapper iframe").hide();
            break;
        case "set_default_code":

            // var default_codes = toolFunc.getLocalStorage("ahagame_default_codes");
            // if (!default_codes) {
            //     default_codes = {};
            // } else {
            //     default_codes = JSON.parse(default_codes);
            // }
            // var x = editor.getSession().getLength() + 1;
            // default_codes[aha_lv_id] = {
            //     "code": editor.getSession().getValue(),
            //     "cursorPos": [x, 0]
            // }
            // toolFunc.setLocalStorage("ahagame_default_codes", JSON.stringify(default_codes));
            // break;
            var default_codes;
            if (language === "python") {
                default_codes = toolFunc.getLocalStorage("ahagame_default_python_codes");
                if (!default_codes) {
                    default_codes = {};
                } else {
                    default_codes = JSON.parse(default_codes);
                }
                var x = editor.getSession().getLength() + 1;
                // 由于有新添加的关卡，所以要做映射
                var saveLvKey = get_default_code_levelId();
                default_codes[saveLvKey] = {
                    "code": editor.getSession().getValue(),
                    "cursorPos": [x, 0]
                }
                toolFunc.setLocalStorage("ahagame_default_python_codes", JSON.stringify(default_codes));
                break;
            } else {
                default_codes = toolFunc.getLocalStorage("ahagame_default_c_cpp_codes");
                if (!default_codes) {
                    default_codes = {};
                } else {
                    default_codes = JSON.parse(default_codes);
                }
                var x = editor.getSession().getLength() + 1;
                // 由于有新添加的关卡，所以要做映射
                var saveLvKey = get_default_code_levelId();
                default_codes[saveLvKey] = {
                    "code": editor.getSession().getValue(),
                    "cursorPos": [x, 0]
                }
                toolFunc.setLocalStorage("ahagame_default_c_cpp_codes", JSON.stringify(default_codes));
                break;
            }
        case "share_game_to_qqzone":
            var p = {
                url: "https://www.codeaha.com/play",
                showcount: '1',
                /*是否显示分享总数,显示：'1'，不显示：'0' */
                desc: '',
                /*默认分享理由(可选)*/
                summary: '',
                /*分享摘要(可选)*/
                title: '',
                /*分享标题(可选)*/
                site: '',
                /*分享来源 如：腾讯网(可选)*/
                searchPic: 1,
                pics: "https://www.codeaha.com/_nuxt/img/qrcode_aha_wx.c7503cf.jpg",
                /*分享图片的路径(可选)*/
                style: '203',
                width: 98,
                height: 22
            };
            var level_id = ~~(aha_lv_id.substring(10));
            var now_map, now_level;
            if (level_id <= 12) {
                now_map = 1;
                now_level = level_id;
            } else if (level_id <= 24) {
                now_map = 2;
                now_level = level_id - 12;
            } else if (level_id <= 36) {
                now_map = 3;
                now_level = level_id - 24;
            } else if (level_id <= 48) {
                now_map = 4;
                now_level = level_id - 36;
            } else if (level_id <= 60) {
                now_map = 5;
                now_level = level_id - 48;
            } else if (level_id <= 72) {
                now_map = 6;
                now_level = level_id - 60;
            } else {
                now_map = 7;
                now_level = level_id - 72;
            }
            p.desc = "我在啊哈编程星球第" + now_map + "章第" + now_level + "关使用" + data + "行代码通关！你能写出更短的代码么？";
            var s = [];
            for (var i in p) {
                s.push(i + '=' + encodeURIComponent(p[i] || ''));
            }
            var url = ['http://sns.qzone.qq.com/cgi-bin/qzshare/cgi_qzshare_onekey?', s.join('&')].join('');
            window.open(url);
            break;
        case "play_share_sequence":
            // 预编译关卡需要提前预设initMap
            var share_event = GLOBAL["CMD"]["ShareSequence"].shift();
            var event;
            if (share_event.eventName == "aha_hero_move_listener_share") {
                event = GLOBAL_FUNCTION["aha_hero_move_listener"](share_event.len);
            } else if (share_event.eventName == "aha_hero_turn_listener_share") {
                event = GLOBAL_FUNCTION["aha_hero_turn_listener"](share_event.direction);
            } else if (share_event.eventName == "aha_hero_toggle_listener_share") {
                event = GLOBAL_FUNCTION["aha_hero_toggle_listener"](share_event.toggle);
            } else if (share_event.eventName == "aha_hero_build_listener_share") {
                event = GLOBAL_FUNCTION["aha_hero_build_listener"]();
            } else if (share_event.eventName == "aha_hero_say_listener_share") {
                event = GLOBAL_FUNCTION["aha_hero_say_listener"](share_event.message);
            } else if (share_event.eventName == "aha_hero_get_listener_share") {
                event = GLOBAL_FUNCTION["aha_hero_get_listener"](share_event.message);
            } else if (share_event.eventName == "aha_hero_push_listener_share") {
                event = GLOBAL_FUNCTION["aha_hero_push_listener"]();
            } else if (share_event.eventName == "aha_hero_pick_up_listener_share") {
                event = GLOBAL_FUNCTION["aha_hero_pick_up_listener"]();
            } else if (share_event.eventName == "aha_hero_fire_listener_share") {
                event = GLOBAL_FUNCTION["aha_hero_fire_listener"]();
            } else if (share_event.eventName == "aha_hero_hit_listener_share") {
                event = GLOBAL_FUNCTION["aha_hero_hit_listener"]();
            }
            GLOBAL_FUNCTION["aha_send_event"](event);
            break;
        case 'updateTongji':
            break;
    }
}
(function () {
    var nativeAjax = jQuery.ajax;
    jQuery.ajax = function (options) {
        if (options && typeof options.url === "string" && /\/api\/game\/update_submit(?:_status)?(?:_userid)?$/.test(options.url)) {
            var deferred = jQuery.Deferred();
            var reply = {status: 1, data: {local: true}};
            setTimeout(function () {
                if (typeof options.success === "function") options.success(reply, "success", {getResponseHeader: function () { return null; }});
                deferred.resolve(reply);
            }, 0);
            return deferred.promise();
        }
        return nativeAjax.apply(this, arguments);
    };
}());
