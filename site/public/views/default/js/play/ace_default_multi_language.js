language = localStorage.language;
var autoCompleteDataPython = [{
    "meta": "function",
    "caption": "move",
    "value": "move()",
    "score": 100
}, {
    "meta": "function",
    "caption": "turnLeft",
    "value": "turn(\"left\")",
    "score": 101
}, {
    "meta": "function",
    "caption": "turnRight",
    "value": "turn(\"right\")",
    "score": 101
}, {
    "meta": "function",
    "caption": "toggle",
    "value": "toggle()",
    "score": 102
}, {
    "meta": "function",
    "caption": "build",
    "value": "build()",
    "score": 103
}, {
    "meta": "function",
    "caption": "get",
    "value": "get()",
    "score": 104
}, {
    "meta": "function",
    "caption": "say",
    "value": "say()",
    "score": 105
}, {
    "meta": "function",
    "caption": "hasBlocked",
    "value": "hasBlocked()",
    "score": 106
}, {
    "meta": "function",
    "caption": "isLightOn",
    "value": "isLightOn()",
    "score": 107
}, {
    "meta": "function",
    "caption": "push",
    "value": "push()",
    "score": 108
}, {
    "meta": "function",
    "caption": "pickUp",
    "value": "pickUp()",
    "score": 109
}, {
    "meta": "function",
    "caption": "fire",
    "value": "fire()",
    "score": 110
}, {
    "meta": "function",
    "caption": "hit",
    "value": "hit()",
    "score": 111
}, {
    "meta": "function",
    "caption": "isBroken",
    "value": "isBroken()",
    "score": 112
}, {
    "meta": "function",
    "caption": "forward",
    "value": "forward()",
    "score": 113
}, {
    "meta": "function",
    "caption": "left",
    "value": "left()",
    "score": 114
}, {
    "meta": "function",
    "caption": "right",
    "value": "right()",
    "score": 115
}, {
    "meta": "function",
    "caption": "collect",
    "value": "collect()",
    "score": 115
}, {
    "meta": "function",
    "caption": "blocked",
    "value": "blocked(\"\")",
    "score": 115
}, {
    "meta": "function",
    "caption": "broken",
    "value": "broken()",
    "score": 115
}, {
    "meta": "function",
    "caption": "lighted",
    "value": "lighted()",
    "score": 115
}];


var autoCompleteDataCpp = [{
    "meta": "function",
    "caption": "move",
    "value": "move(1);",
    "score": 100
}, {
    "meta": "function",
    "caption": "turnLeft",
    "value": "turn(\"left\");",
    "score": 101
}, {
    "meta": "function",
    "caption": "turnRight",
    "value": "turn(\"right\");",
    "score": 101
}, {
    "meta": "function",
    "caption": "toggle",
    "value": "toggle();",
    "score": 102
}, {
    "meta": "function",
    "caption": "build",
    "value": "build();",
    "score": 103
}, {
    "meta": "function",
    "caption": "get",
    "value": "get();",
    "score": 104
}, {
    "meta": "function",
    "caption": "say",
    "value": "say();",
    "score": 105
}, {
    "meta": "function",
    "caption": "hasBlocked",
    "value": "hasBlocked()",
    "score": 106
}, {
    "meta": "function",
    "caption": "isLightOn",
    "value": "isLightOn()",
    "score": 107
}, {
    "meta": "function",
    "caption": "getchar",
    "value": "getchar();",
    "score": 108
}, {
    "meta": "function",
    "caption": "gets",
    "value": "gets();",
    "score": 109
}, {
    "meta": "function",
    "caption": "puts",
    "value": "puts();",
    "score": 110
}, {
    "meta": "function",
    "caption": "putchar",
    "value": "putchar();",
    "score": 111
}, {
    "meta": "function",
    "caption": "push",
    "value": "push();",
    "score": 112
}, {
    "meta": "function",
    "caption": "pickUp",
    "value": "pickUp();",
    "score": 113
}, {
    "meta": "function",
    "caption": "fire",
    "value": "fire();",
    "score": 114
}, {
    "meta": "function",
    "caption": "hit",
    "value": "hit();",
    "score": 115
}, {
    "meta": "function",
    "caption": "isBroken",
    "value": "isBroken()",
    "score": 116
}, {
    "meta": "function",
    "caption": "forward",
    "value": "forward(1);",
    "score": 117
}, {
    "meta": "function",
    "caption": "left",
    "value": "left();",
    "score": 117
}, {
    "meta": "function",
    "caption": "right",
    "value": "right();",
    "score": 117
}, {
    "meta": "function",
    "caption": "collect",
    "value": "collect();",
    "score": 117
}, {
    "meta": "function",
    "caption": "blocked",
    "value": "blocked(\"\")",
    "score": 117
}, {
    "meta": "function",
    "caption": "broken",
    "value": "broken()",
    "score": 117
}, {
    "meta": "function",
    "caption": "lighted",
    "value": "lighted()",
    "score": 117
}, {
    "meta": "function",
    "caption": "cin",
    "value": "cin >>",
    "score": 118
}, {
    "meta": "function",
    "caption": "cout",
    "value": "cout << ",
    "score": 118
}];

var autoCompleteData;

if (language === "c_cpp") {
    autoCompleteData = autoCompleteDataCpp;
} else {
    autoCompleteData = autoCompleteDataPython;
    var aetherOptions = {
        language: language,
        executionLimit: 50000
    };

    var aether = new Aether(aetherOptions);

}


var GUIDE_RIGHT_CONFIG = AHA_VAR["GUIDE_RIGHT_CONFIG"];// 游戏右侧引导
var GLOBAL = AHA_VAR["GLOBAL"];// 获取cocos的GLOBAL对象
var GLOBAL_FUNCTION = AHA_VAR["GLOBAL_FUNCTION"];// cocos对web开放的方法

// ace editor配置与设置
ace.require("ace/ext/language_tools");
var Range = ace.require("ace/range").Range;
var editor = ace.edit("ace-editor");
editor.setTheme("ace/theme/monokai");// 皮肤设置

if (aha_app == 8) {
    editor.setReadOnly(true);
}

//editor.setShowInvisibles(true);
editor.getSession().setMode("ace/mode/" + language);// 语言设置

init_ace_editor_content();// 初始化ace-editor默认代码显示
// 基本配置
editor.setOptions({
    enableBasicAutocompletion: true,
    enableSnippets: true,
    enableLiveAutocompletion: true
});

// 加入代码提示
var tangideCompleter = {
    getCompletions: function (editor, session, pos, prefix, callback) {
        if (prefix.length === 0) {
            return callback(null, []);
        } else {
            return callback(null, autoCompleteData);
        }
    }
};
var langTools = ace.require("ace/ext/language_tools");
langTools.addCompleter(tangideCompleter);
editor.renderer.setShowGutter(true);


//var aha_cmd = [];
// 高亮
var markerId = null;

function highlightLine() {
    var flow = GLOBAL["CMD"]["Flow"][GLOBAL["CMD"]["FlowIndex"]];
    var prev_flow_index = GLOBAL["CMD"]["FlowIndex"] - 1;
    if (prev_flow_index >= 0) {
        var prev_flow = GLOBAL["CMD"]["Flow"][prev_flow_index];
        editor.getSession().removeMarker(prev_flow.markerId);
    }
    //console.log(flow);
    if (flow) {
        var start = flow.range[0];
        var end = flow.range[1];
        markerId = editor.getSession().addMarker(new Range(start.row - 1, 0, end.row - 1, 1), "ace_step", "fullLine");
        flow.markerId = markerId;
        GLOBAL["CMD"]["FlowIndex"] = GLOBAL["CMD"]["FlowIndex"] + 1;
    }
};

var preCompileBuildLevels = ['lab_depot_032', 'lab_depot_033', 'lab_depot_034'];
var preCompileToggleLevels = ['lab_depot_035', 'lab_depot_036', 'lab_depot_068', 'lab_depot_069', 'lab_depot_070',
    'lab_depot_071', 'lab_depot_072'];


function updateRunData() {

    var data = {"key": "aha_token"};
    var aha_token = aha_exec("AhaGameInfo_getLocalStorage", data);

    var sequence = JSON.stringify(GLOBAL["CMD"]["ShareSequence"]);
    if(aha_app == 7||aha_app == 6){
        var param = {
            "unionid": 0,
            "uniqueid": GLOBAL["uniqueId"],
            "row_count": aha_get_var('aether_get_statement_count')
        };
    }else{
        var param = {
            "unionid": GLOBAL["unionId"],
            "uniqueid": GLOBAL["uniqueId"],
            "row_count": aha_get_var('aether_get_statement_count')
        };
    }

    var _data = {
        "unionid": param.unionid,
        "uniqueid": param.uniqueid,
        "level_num": aha_lv_id,
        "sequence": sequence,
        "code": editor.getSession().getValue(),
        "status": 0,
        "source": 1,
        "row_count": param['row_count']
    };
    var datas = {
        "user_id": user_id,
        "unionid": param.unionid,
        "uniqueid": param.uniqueid,
        "level_num": aha_lv_id,
        "sequence": sequence,
        "code": editor.getSession().getValue(),
        "status": 0,
        "source": 1,
        "row_count": param['row_count']
    };
    if(aha_app == 6){
        datas.source = 4;
        if(param.uniqueid == ""){
            // var hrefARR = window.location.href.split("=");
            // datas["uniqueid"] = hrefARR[(hrefARR.length-1)];
            var hrefArr = window.location.href.split("&");
            for(var i = 0;i<hrefArr.length;i++){
                if(hrefArr[i].split("=")[0] == "uniqueid"){
                    datas["uniqueid"] = hrefArr[i].split("=")[1];
                }
            }
        }
    }else if (aha_app == 7){
        datas.source = 5;
        datas.aha_php = 7;
        // if(param.uniqueid == ""){
            // var hrefARR = window.location.href.split("=");
            // datas["uniqueid"] = hrefARR[(hrefARR.length-1)];

            var hrefArr = window.location.href.split("&");
            var student_user_id = "";
            for(var i = 0;i<hrefArr.length;i++){
                if(hrefArr[i].split("=")[0] == "lesson_id"){
                    datas["lesson_id"] = hrefArr[i].split("=")[1];
                }else if(hrefArr[i].split("=")[0] == "type"){
                    datas["type"] = hrefArr[i].split("=")[1];
                }else if(hrefArr[i].split("=")[0] == "uniqueid"){
                    datas["uniqueid"] = hrefArr[i].split("=")[1];
                }else if(hrefArr[i].split("=")[0] == "userid"){
                    student_user_id = hrefArr[i].split("=")[1];
                }
            }
        // }
    }
    if (preCompileBuildLevels.indexOf(aha_lv_id) >= 0 || preCompileToggleLevels.indexOf(aha_lv_id) >= 0) {
        _data["random_data"] = levelConfig.randomStr;
    } else {
        _data["random_data"] = "";
    }
    if(aha_app == 6 || aha_app == 7){
        //老师查看代码，运行不会重新保存
        if(aha_app == 6 || (aha_app == 7&&!student_user_id)){
            jQuery.ajax({
                type: 'post',
                url: AhaHostUrl+'/api/game/update_submit_userid',
                async: true,
                timeout: 5000,
                data: datas,
                headers: {'Authorization': aha_token},
                success: function (res, textStatus, request) {
                }
            });
        }
    }else{
        jQuery.ajax({
            type: 'post',
            url: AhaHostUrl+'/api/game/update_submit',
            async: true,
            timeout: 5000,
            data: _data,
            headers: {'Authorization': aha_token},
            success: function (res, textStatus, request) {
            }
        });
    }
}

var cleanMarkerIntervalId = null;
var cleanMarker = function () {
    if (GLOBAL["CMD"]["Sequence"].length == 0) {
        var markers = editor.getSession().getMarkers();
        //alert("1");
        for (var key in markers) {
            //for(var i = 0; i < markers.length; i ++) {
            var marker = markers[key];
            if (marker.clazz == "ace_step") {
                set_runbtn_status_func(0);
                set_tipbtn_status_func(0);
                editor.getSession().removeMarker(marker.id);
            }
        }
    }
};

var cleanMarkerIntervalId = window.setInterval(cleanMarker, GLOBAL["CMD"]["CheckInterval"]);

var levelConfig = {
    randomStr: "",
    map_lab_depot_032: {
        GRID: [
            [0, 6, 0, 0, 0, 0, 0],
            [0, 5, 0, 0, 0, 0, 0],
            [0, 1, 0, 0, 0, 0, 0],
            [0, 1, 0, 0, 0, 0, 0],
            [0, 8, 0, 1, 1, 9, 0],
            [0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0],
            [0, 10, 0, 0, 0, 0, 0],
            [0, 10, 0, 0, 0, 0, 0],
            [0, 1, 0, 0, 0, 0, 0],
            [0, 1, 0, 0, 0, 0, 0],
            [0, 8, 0, 1, 1, 2, 7],
            [0, 0, 0, 0, 0, 0, 0]
        ],
        //1表示可以build并且没有build完成，2表示已经build完成
        gridBuildStatus: [
            [0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0],
            [0, 8, 1, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0],
            [0, 8, 1, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0]
        ],
        startGrid: [1, 1],
        startDirection: 2,
        initMap: function (MAP_GRID, gridBuildStatus) {
            if (typeof GLOBAL_FUNCTION["initMap"] != "undefined" && GLOBAL_FUNCTION["initMap"] !== null) {
                // 如果需要初始化随机地图，则调用该方法
                var randomData = GLOBAL_FUNCTION["initMap"]();
                levelConfig.randomStr = JSON.stringify(randomData);
                if (parseInt(randomData) == randomData) {
                    switch (randomData) {
                        case 1:
                        default:
                            MAP_GRID[4][2] = 0;
                            MAP_GRID[11][2] = 0;
                            gridBuildStatus[4][2] = 1;
                            gridBuildStatus[11][2] = 1;
                            break;
                        case 2:
                            MAP_GRID[4][2] = 0;
                            MAP_GRID[11][2] = 1;
                            gridBuildStatus[4][2] = 1;
                            gridBuildStatus[11][2] = 2;
                            break;
                        case 3:
                            MAP_GRID[4][2] = 1;
                            MAP_GRID[11][2] = 0;
                            gridBuildStatus[4][2] = 2;
                            gridBuildStatus[11][2] = 1;
                            break;
                    }
                }
            }
        }
    },
    map_lab_depot_033: {
        GRID: [
            [0, 0, 0, 0, 0, 0, 0, 0],
            [0, 6, 5, 0, 1, 1, 1, 0],
            [0, 0, 1, 0, 0, 0, 1, 0],
            [0, 0, 8, 0, 8, 0, 1, 0],
            [0, 0, 0, 0, 0, 0, 1, 0],
            [0, 0, 0, 0, 8, 1, 1, 0],
            [0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 8, 0, 1, 0],
            [0, 0, 0, 0, 0, 0, 1, 0],
            [7, 7, 2, 1, 1, 1, 1, 0],
            [0, 0, 0, 0, 0, 0, 0, 0]
        ],
        //1表示可以build并且没有build完成，2表示已经build完成
        gridBuildStatus: [
            [0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 1, 0, 0, 0],
            [0, 0, 8, 1, 8, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 8, 0, 0, 0],
            [0, 0, 0, 0, 1, 0, 0, 0],
            [0, 0, 0, 0, 8, 1, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0]
        ],
        startGrid: [1, 2],
        startDirection: 1,
        initMap: function (MAP_GRID, gridBuildStatus) {
            if (typeof GLOBAL_FUNCTION["initMap"] != "undefined" && GLOBAL_FUNCTION["initMap"] !== null) {
                // 如果需要初始化随机地图，则调用该方法
                var randomArray = GLOBAL_FUNCTION["initMap"]();
                levelConfig.randomStr = JSON.stringify(randomArray);
                if (randomArray[0] == 0) {
                    MAP_GRID[3][3] = 0;
                    gridBuildStatus[3][3] = 1;
                } else {
                    gridBuildStatus[3][3] = 2;
                }
                if (randomArray[1] == 0) {
                    gridBuildStatus[2][4] = 1;
                } else {
                    gridBuildStatus[2][4] = 2;
                }
                if (randomArray[2] == 0) {
                    gridBuildStatus[6][4] = 1;
                } else {
                    gridBuildStatus[6][4] = 2;
                }
                if (randomArray[3] == 0) {
                    gridBuildStatus[7][5] = 1;
                } else {
                    gridBuildStatus[7][5] = 2;
                }
            }
        }
    },
    map_lab_depot_034: {
        GRID: [
            [0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 8, 0, 8, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 1, 0, 8, 1, 5, 6],
            [0, 0, 0, 1, 0, 0, 0, 0, 0],
            [0, 0, 0, 1, 0, 0, 0, 0, 0],
            [0, 0, 0, 1, 0, 0, 0, 0, 0],
            [0, 8, 0, 8, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 8, 0, 1, 1, 2, 7, 7, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0]
        ],
        //1表示可以build并且没有build完成，2表示已经build完成
        gridBuildStatus: [
            [0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 8, 1, 8, 0, 0, 0],
            [0, 0, 0, 1, 0, 1, 0, 0, 0],
            [0, 0, 0, 0, 0, 8, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 8, 1, 8, 0, 0, 0, 0, 0],
            [0, 1, 0, 0, 0, 0, 0, 0, 0],
            [0, 8, 1, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0]

        ],
        startGrid: [3, 7],
        startDirection: 3,
        initMap: function (MAP_GRID, gridBuildStatus) {
            if (typeof GLOBAL_FUNCTION["initMap"] != "undefined" && GLOBAL_FUNCTION["initMap"] !== null) {
                // 如果需要初始化随机地图，则调用该方法
                var randomArray = GLOBAL_FUNCTION["initMap"]();
                levelConfig.randomStr = JSON.stringify(randomArray);
                if (randomArray[0] == 0) {
                    gridBuildStatus[2][5] = 1;
                } else {
                    gridBuildStatus[2][5] = 2;
                }
                if (randomArray[1] == 0) {
                    gridBuildStatus[1][4] = 1;
                } else {
                    gridBuildStatus[1][4] = 2;
                }
                if (randomArray[2] == 0) {
                    gridBuildStatus[2][3] = 1;
                } else {
                    gridBuildStatus[2][3] = 2;
                }
                if (randomArray[3] == 0) {
                    gridBuildStatus[7][2] = 1;
                } else {
                    gridBuildStatus[7][2] = 2;
                }
                if (randomArray[4] == 0) {
                    gridBuildStatus[8][1] = 1;
                } else {
                    gridBuildStatus[8][1] = 2;
                }
                if (randomArray[5] == 0) {
                    gridBuildStatus[9][2] = 1;
                } else {
                    gridBuildStatus[9][2] = 2;
                }
            }
        }
    },
    map_lab_depot_035: {
        GRID: [
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 3, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
            [0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0],
            [0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
            [6, 5, 1, 1, 0, 2, 0, 1, 1, 3, 0],
            [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
            [0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0],
            [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 3, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        ],
        // 开关是否打开，1表示关闭，2表示打开
        gridLightStatus: [
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        ],
        startGrid: [5, 1],
        startDirection: 1,
        initMap: function (MAP_GRID, gridLightStatus) {
            if (typeof GLOBAL_FUNCTION["initMap"] != "undefined" && GLOBAL_FUNCTION["initMap"] !== null) {
                // 如果需要初始化随机地图，则调用该方法
                var randomArray = GLOBAL_FUNCTION["initMap"]();
                levelConfig.randomStr = JSON.stringify(randomArray);
                var togglePos = [[1, 5], [5, 9], [9, 5]];
                for (var i = 0; i < randomArray.length; i++) {
                    if (randomArray[i] == 0) {
                        gridLightStatus[togglePos[i][0]][togglePos[i][1]] = 1;
                    } else {
                        gridLightStatus[togglePos[i][0]][togglePos[i][1]] = 2;
                    }
                }
            }
        }
    },
    map_lab_depot_036: {
        GRID: [
            [0, 0, 0, 0, 0, 0, 0],
            [0, 3, 3, 3, 3, 3, 0],
            [0, 3, 0, 3, 0, 3, 0],
            [0, 3, 3, 3, 3, 3, 0],
            [0, 3, 0, 3, 0, 3, 0],
            [0, 3, 3, 3, 3, 3, 0],
            [0, 0, 0, 0, 0, 0, 0]
        ],
        // 开关是否打开，1表示关闭，2表示打开
        gridLightStatus: [
            [0, 0, 0, 0, 0, 0, 0],
            [0, 1, 1, 1, 1, 1, 0],
            [0, 1, 0, 1, 0, 1, 0],
            [0, 1, 1, 1, 1, 1, 0],
            [0, 1, 0, 1, 0, 1, 0],
            [0, 1, 1, 1, 1, 1, 0],
            [0, 0, 0, 0, 0, 0, 0]
        ],
        startGrid: [3, 3],
        startDirection: 0,
        initMap: function (MAP_GRID, gridLightStatus) {
            if (typeof GLOBAL_FUNCTION["initMap"] != "undefined" && GLOBAL_FUNCTION["initMap"] !== null) {
                // 如果需要初始化随机地图，则调用该方法
                var randomArray = GLOBAL_FUNCTION["initMap"]();
                levelConfig.randomStr = JSON.stringify(randomArray);
                for (var i = 1; i <= 5; i++) {
                    for (var j = 1; j <= 5; j++) {
                        if (!((i == 2 && j == 2) || (i == 2 && j == 4) || (i == 4 && j == 2) || (i == 4 && j == 4))) {
                            //2,4为柱子
                            gridLightStatus[i][j] = randomArray[i - 1][j - 1];
                        }
                    }
                }
            }
        }
    },
    map_lab_depot_068: {
        GRID: [
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 3, 3, 3, 3, 3, 3, 3, 3, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        ],
        // 开关是否打开，1表示关闭，2表示打开
        gridLightStatus: [
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 1, 1, 1, 1, 1, 1, 1, 1, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        ],
        startGrid: [1, 1],
        startDirection: 1,
        initMap: function (MAP_GRID, gridLightStatus) {
            if (typeof GLOBAL_FUNCTION["initMap"] != "undefined" && GLOBAL_FUNCTION["initMap"] !== null) {
                // 如果需要初始化随机地图，则调用该方法
                var randomData = GLOBAL_FUNCTION["initMap"]();
                levelConfig.randomStr = JSON.stringify(randomData);
                if (parseInt(randomData) == randomData) {
                    gridLightStatus[1][randomData] = 2;
                }
            }
        }
    },
    map_lab_depot_069: {
        GRID: [
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 3, 3, 3, 3, 3, 3, 3, 3, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        ],
        // 开关是否打开，1表示关闭，2表示打开
        gridLightStatus: [
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 1, 1, 1, 1, 1, 1, 1, 1, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        ],
        startGrid: [1, 5],
        startDirection: 1,
        initMap: function (MAP_GRID, gridLightStatus) {
            if (typeof GLOBAL_FUNCTION["initMap"] != "undefined" && GLOBAL_FUNCTION["initMap"] !== null) {
                // 如果需要初始化随机地图，则调用该方法
                var randomArray = GLOBAL_FUNCTION["initMap"]();
                levelConfig.randomStr = JSON.stringify(randomArray);
                for (var i = 0; i < randomArray.length; i++) {
                    gridLightStatus[1][randomArray[i]] = 2;
                }
            }
        }
    },
    map_lab_depot_070: {
        GRID: [
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 1, 1, 1, 1, 1, 1, 0],
            [0, 0, 0, 1, 0, 0, 0, 0, 1, 0],
            [0, 0, 0, 1, 0, 3, 0, 0, 1, 0],
            [0, 0, 0, 1, 0, 1, 0, 0, 1, 0],
            [0, 0, 0, 3, 1, 3, 0, 0, 1, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
            [6, 5, 1, 1, 1, 1, 1, 1, 1, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        ],
        // 开关是否打开，1表示关闭，2表示打开
        gridLightStatus: [
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 2, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 2, 0, 2, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        ],
        startGrid: [8, 1],
        startDirection: 1,
        initMap: function (MAP_GRID, gridLightStatus) {
            if (typeof GLOBAL_FUNCTION["initMap"] != "undefined" && GLOBAL_FUNCTION["initMap"] !== null) {
                // 如果需要初始化随机地图，则调用该方法
                var randomNum = GLOBAL_FUNCTION["initMap"]();
                levelConfig.randomStr = JSON.stringify(randomNum);
                gridLightStatus[5][3] = 1;
                gridLightStatus[5][5] = 1;
                gridLightStatus[3][5] = 1;
                switch (randomNum) {
                    case 1:
                        MAP_GRID[5][4] = 0;
                        gridLightStatus[5][3] = 2;
                        break;
                    case 2:
                        MAP_GRID[5][3] = 1;
                        MAP_GRID[4][5] = 0;
                        gridLightStatus[5][5] = 2;
                        break;
                    case 3:
                        MAP_GRID[5][3] = 1;
                        MAP_GRID[5][5] = 1;
                        gridLightStatus[3][5] = 2;
                        break;
                }
            }
        }

    },
    map_lab_depot_071: {
        GRID: [
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
            [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
            [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
            [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
            [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
            [0, 5, 0, 1, 0, 1, 0, 1, 0, 3, 0],
            [0, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        ],
        // 开关是否打开，1表示关闭，2表示打开
        gridLightStatus: [
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        ],
        startGrid: [7, 1],
        startDirection: 0,
        initMap: function (MAP_GRID, gridLightStatus) {
            if (typeof GLOBAL_FUNCTION["initMap"] != "undefined" && GLOBAL_FUNCTION["initMap"] !== null) {
                // 如果需要初始化随机地图，则调用该方法
                var randomData = GLOBAL_FUNCTION["initMap"]();
                levelConfig.randomStr = JSON.stringify(randomData);
                switch (randomData) {
                    case 1:
                        MAP_GRID[2][1] = 0;
                        MAP_GRID[3][2] = 1;
                        MAP_GRID[2][3] = 0;
                        MAP_GRID[4][4] = 1;
                        MAP_GRID[3][5] = 0;
                        MAP_GRID[4][6] = 1;
                        MAP_GRID[2][7] = 0;
                        MAP_GRID[3][8] = 1;
                        MAP_GRID[2][9] = 0;
                        break;
                    case 2:
                        MAP_GRID[3][1] = 0;
                        MAP_GRID[4][2] = 1;
                        MAP_GRID[3][3] = 0;
                        MAP_GRID[4][4] = 1;
                        MAP_GRID[3][5] = 0;
                        MAP_GRID[4][6] = 1;
                        MAP_GRID[1][7] = 0;
                        MAP_GRID[2][8] = 1;
                        MAP_GRID[1][9] = 0;
                        break;
                    case 3:
                        MAP_GRID[3][1] = 0;
                        MAP_GRID[4][2] = 1;
                        MAP_GRID[2][3] = 0;
                        MAP_GRID[3][4] = 1;
                        MAP_GRID[1][5] = 0;
                        MAP_GRID[2][6] = 1;
                        MAP_GRID[1][7] = 0;
                        MAP_GRID[4][8] = 1;
                        MAP_GRID[3][9] = 0;
                        break;
                }
            }
        }
    },
    map_lab_depot_072: {
        GRID: [
            [0, 0, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 5, 0, 0, 1, 1, 1, 1, 1, 1, 0],
            [0, 0, 1, 1, 0, 0, 1, 0, 1, 0, 1, 0],
            [0, 0, 1, 0, 0, 1, 1, 0, 1, 1, 1, 0],
            [0, 0, 1, 1, 1, 1, 1, 0, 1, 0, 0, 0],
            [0, 0, 0, 1, 1, 1, 1, 0, 1, 0, 0, 0],
            [0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
            [0, 1, 0, 0, 0, 1, 1, 1, 1, 3, 0, 0],
            [0, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        ],
        // 开关是否打开，1表示关闭，2表示打开
        gridLightStatus: [
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        ],
        startGrid: [1, 2],
        startDirection: 2,
        conflictPairs: [
            [[5, 3], [6, 3]],
            [[4, 4], [5, 4]],
            [[5, 4], [6, 4]],
            [[3, 5], [4, 5]],
            [[4, 5], [5, 5]],
            [[5, 5], [6, 5]],
            [[5, 6], [6, 6]],
            [[6, 6], [7, 6]],
            [[7, 6], [8, 6]],
            [[6, 7], [7, 7]],
            [[6, 8], [7, 8]],
            [[1, 10], [2, 10]],
            [[7, 5], [7, 6]]
        ],
        initMap: function (MAP_GRID, gridLightStatus) {
            if (typeof GLOBAL_FUNCTION["initMap"] != "undefined" && GLOBAL_FUNCTION["initMap"] !== null) {
                levelConfig.randomStr = "";
            }
        }
    },


};

var thatValue = {
    count: 0,
    randomArray: [],

    deepCopy: function (obj) {
        var out = [], i = 0, len = obj.length;
        for (; i < len; i++) {
            if (obj[i] instanceof Array) {
                out[i] = this.deepCopy(obj[i]);
            }
            else out[i] = obj[i];
        }
        return out;
    },
    turn: function (direction) {
        if (this.count++ >= 9999) {
            throw new Error("Statement execution limit reached");
        }
        return "aha_turn";
    },
    turnLeft: function () {
        if (this.count++ >= 9999) {
            throw new Error("Statement execution limit reached");
        }
        this.turn("left")
    },
    turnRight: function () {
        if (this.count++ >= 9999) {
            throw new Error("Statement execution limit reached");
        }
        this.turn("right")
    },
    move: function (len) {
        if (this.count++ >= 9999) {
            throw new Error("Statement execution limit reached");
        }
        return "aha_move";
    },
    toggle: function (toggle) {
        if (this.count++ >= 9999) {
            throw new Error("Statement execution limit reached");
        }
        return "aha_toggle";
    },
    build: function () {
        if (this.count++ >= 9999) {
            throw new Error("Statement execution limit reached");
        }
        return "aha_build";
    },
    say: function (message) {
        if (this.count++ >= 9999) {
            throw new Error("Statement execution limit reached");
        }
        return "aha_say";
    },
    get: function () {
        if (this.count++ >= 9999) {
            throw new Error("Statement execution limit reached");
        } else {
            //调用钩子函数
            var message;
            if (GLOBAL["GetRandom"]["Type"] == 'Custom') {
                if (this.randomArray.length == 0) {
                    this.randomArray = this.deepCopy(GLOBAL["GetRandom"]["ArrayData"]);
                }
                message = this.randomArray[0];
                this.randomArray.shift();
            } else {
                message = aha_random(10, 100);
            }
            return message;
        }

    },

    hasBlocked: function (direction) {
        if (this.count++ >= 9999) {
            throw new Error("Statement execution limit reached");
        } else {
            return false;
        }
    },

    isLightOn: function () {
        if (this.count++ >= 9999) {
            throw new Error("Statement execution limit reached");
        } else {
            return true;
        }
    },
    push: function () {
        if (this.count++ >= 9999) {
            throw new Error("Statement execution limit reached");
        } else {
            return true;
        }
    },
    pickUp: function () {
        if (this.count++ >= 9999) {
            throw new Error("Statement execution limit reached");
        } else {
            return true;
        }
    },
    fire: function () {
        if (this.count++ >= 9999) {
            throw new Error("Statement execution limit reached");
        } else {
            return true;
        }
    },
    hit: function () {
        if (this.count++ >= 9999) {
            throw new Error("Statement execution limit reached");
        } else {
            return true;
        }
    },
    isBroken: function () {
        if (this.count++ >= 9999) {
            throw new Error("Statement execution limit reached");
        } else {
            return true;
        }
    },
    forward: function (len) {
        if (this.count++ >= 9999) {
            throw new Error("Statement execution limit reached");
        } else {
            return true;
        }
    },
    left: function () {
        if (this.count++ >= 9999) {
            throw new Error("Statement execution limit reached");
        } else {
            return true;
        }
    },
    right: function () {
        if (this.count++ >= 9999) {
            throw new Error("Statement execution limit reached");
        } else {
            return true;
        }
    },
    collect: function () {
        if (this.count++ >= 9999) {
            throw new Error("Statement execution limit reached");
        } else {
            return true;
        }
    },
    blocked: function (direction) {
        if (this.count++ >= 9999) {
            throw new Error("Statement execution limit reached");
        } else {
            return true;
        }
    },
    broken: function () {
        if (this.count++ >= 9999) {
            throw new Error("Statement execution limit reached");
        } else {
            return true;
        }
    },
    lighted: function () {
        if (this.count++ >= 9999) {
            throw new Error("Statement execution limit reached");
        } else {
            return true;
        }
    },
};

var thisValue = {
    MAP: [],
    gridLightStatus: [],
    gridBuildStatus: [],
    isBuildLevel: false,
    CURRENT_GRID: [],
    CURRENT_DIRECTION: -1,
    actionArray: [],
    mapInit: false,
    needsPreBuild: false,
    initMap: null,
    conflictPairs: [],
    count: 0, //调用计数，在aether.js 790行计数时调用++
    preBuildCount: 0, //c++版本 需要预编译的关卡用此参数储存执行次数，超过限制停止执行

    init: function (lv_id) {
        this.count = 0;
        levelConfig.randomStr = "";
        if (preCompileBuildLevels.indexOf(lv_id) >= 0 || preCompileToggleLevels.indexOf(lv_id) >= 0) {
            var key = 'map_' + lv_id;
            this.MAP = this.deepCopy(levelConfig[key]['GRID']);
            if (preCompileBuildLevels.indexOf(lv_id) >= 0) {
                this.isBuildLevel = true;
                this.gridBuildStatus = this.deepCopy(levelConfig[key]['gridBuildStatus']);
            } else {
                this.isBuildLevel = false;
                this.gridLightStatus = this.deepCopy(levelConfig[key]['gridLightStatus']);
            }
            this.CURRENT_GRID = [].concat(levelConfig[key]['startGrid']);
            this.CURRENT_DIRECTION = levelConfig[key]['startDirection'];
            this.actionArray = [];
            this.mapInit = false;
            this.initMap = levelConfig[key]['initMap'];
            if (typeof levelConfig[key]['conflictPairs'] != 'undefined') {
                this.conflictPairs = this.deepCopy(levelConfig[key]['conflictPairs']);
            } else {
                this.conflictPairs = [];
            }
            this.needsPreBuild = true;
            this.preBuildCount = 0;
        } else {
            this.needsPreBuild = false;
        }
    },

    deepCopy: function (obj) {
        var out = [], i = 0, len = obj.length;
        for (; i < len; i++) {
            if (obj[i] instanceof Array) {
                out[i] = this.deepCopy(obj[i]);
            }
            else out[i] = obj[i];
        }
        return out;
    },


    turn: function (direction) {
        if (typeof direction != "undefined" && (direction == "left" || direction == "right")) {
            if (this.needsPreBuild) {
                if (!this.mapInit) {
                    if (this.initMap != null) {
                        if (this.isBuildLevel) {
                            this.initMap(this.MAP, this.gridBuildStatus);
                        } else {
                            this.initMap(this.MAP, this.gridLightStatus);
                        }
                    }
                    this.mapInit = true;
                }
                if (direction == "left") {
                    this.CURRENT_DIRECTION = (this.CURRENT_DIRECTION - 1 + 4) % 4
                } else if (direction == "right") {
                    this.CURRENT_DIRECTION = (this.CURRENT_DIRECTION + 1) % 4
                }
                if (this.preBuildCount++ >= 9999) {
                    throw new Error("Statement execution limit reached");
                }
                this.actionArray.push(direction);
                var event_share = GLOBAL_FUNCTION["aha_hero_turn_listener_share"](direction);
                var data_share = GLOBAL_FUNCTION["aha_get_data"](event_share);
                GLOBAL["CMD"]["ShareSequence"].push(JSON.parse(data_share));
            } else {
                if (GLOBAL["HERORunStatus"] == 0) {
                    console.log("行动开始, 停止所有格子发光");

                    var event = GLOBAL_FUNCTION["aha_grid_stop_light_listener"]();
                    GLOBAL_FUNCTION["aha_send_event"](event);
                    // var event = new cc.EventCustom("aha_grid_stop_light_listener");
                    // var eventId = event.__instanceId;
                    // var data = '{"eventId": "' + eventId +'"}';
                    // event.setUserData(data);
                    //cc.eventManager.dispatchEvent(event);

                    GLOBAL["HERORunStatus"] = 1;
                }

                var event = GLOBAL_FUNCTION["aha_hero_turn_listener"](direction);
                var eventId = GLOBAL_FUNCTION["aha_get_eventId"](event);
                var data = GLOBAL_FUNCTION["aha_get_data"](event);
                // var event = new cc.EventCustom("aha_hero_turn_listener");
                // var eventId = event.__instanceId;
                // var data = '{"eventId": "' + eventId +'", "direction": "'+ direction +'"}';
                // event.setUserData(data);
                GLOBAL["CMD"]["Sequence"].push(JSON.parse(data));

                var event_share = GLOBAL_FUNCTION["aha_hero_turn_listener_share"](direction);
                var data_share = GLOBAL_FUNCTION["aha_get_data"](event_share);
                GLOBAL["CMD"]["ShareSequence"].push(JSON.parse(data_share));


                var intervalId = null;
                var execute_func = function () {
                    if (GLOBAL["CMD"]["Sequence"].length == 0) {
                        window.clearInterval(intervalId);
                    } else if (GLOBAL["CMD"]["Sequence"][0]["eventId"] == eventId) {
                        highlightLine();
                        GLOBAL_FUNCTION["aha_send_event"](event);
                        //cc.eventManager.dispatchEvent(event);
                        window.clearInterval(intervalId);
                    }
                };

                intervalId = window.setInterval(execute_func, GLOBAL["CMD"]["CheckInterval"]);
            }
        } else {
            jQuery.fn.errorToast.show("direction must be left or right");
        }
        return "aha_turn";
    },
    turnLeft: function () {
        this.turn("left")
    },
    turnRight: function () {
        this.turn("right")
    },
    move: function (len) {
        if (typeof len == "undefined") {
            len = "1";
        }
        var r = /^[0-9]*[1-9][0-9]*$/;　　//正整数
        if (!r.test(len)) {
            jQuery.fn.errorToast.show("move函数参数不正确");
            throw new Error("move函数参数不正确");
            return;
        }
        if (this.needsPreBuild) {
            if (!this.mapInit) {
                if (this.initMap != null) {
                    if (this.isBuildLevel) {
                        this.initMap(this.MAP, this.gridBuildStatus);
                    } else {
                        this.initMap(this.MAP, this.gridLightStatus);
                    }
                }
                this.mapInit = true;
            }
            for (var i = 1; i <= len; i++) {
                switch (this.CURRENT_DIRECTION) {
                    case 0:
                        this.CURRENT_GRID[0] = this.CURRENT_GRID[0] - parseInt(1);
                        break;
                    case 1:
                        this.CURRENT_GRID[1] = this.CURRENT_GRID[1] + parseInt(1);
                        break;
                    case 2:
                        this.CURRENT_GRID[0] = this.CURRENT_GRID[0] + parseInt(1);
                        break;
                    case 3:
                        this.CURRENT_GRID[1] = this.CURRENT_GRID[1] - parseInt(1);
                        break;
                }
                if (aha_lv_id == 'lab_depot_032') {
                    // 第23关有playtransmit要经过房间，CURRENT_GRID会发生跳跃
                    if (this.CURRENT_GRID[0] == 4 && this.CURRENT_GRID[1] == 5) {
                        this.CURRENT_GRID[0] = 8;
                        this.CURRENT_GRID[1] = 1;
                        this.CURRENT_DIRECTION = 2;
                    }
                }
                this.actionArray.push('move1');
                var event_share = GLOBAL_FUNCTION["aha_hero_move_listener_share"](1);
                var data_share = GLOBAL_FUNCTION["aha_get_data"](event_share);
                GLOBAL["CMD"]["ShareSequence"].push(JSON.parse(data_share));
            }
            // switch (this.CURRENT_DIRECTION) {
            //     case 0:
            //         this.CURRENT_GRID[0] = this.CURRENT_GRID[0] - parseInt(len);
            //         break;
            //     case 1:
            //         this.CURRENT_GRID[1] = this.CURRENT_GRID[1] + parseInt(len);
            //         break;
            //     case 2:
            //         this.CURRENT_GRID[0] = this.CURRENT_GRID[0] + parseInt(len);
            //         break;
            //     case 3:
            //         this.CURRENT_GRID[1] = this.CURRENT_GRID[1] - parseInt(len);
            //         break;
            // }

            // if (this.CURRENT_GRID[0] > this.MAP.length || this.CURRENT_GRID[0] < 0
            //     || this.CURRENT_GRID[1] > this.MAP[0].length || this.CURRENT_GRID[1] < 0) {
            //     throw new Error('positionOut');
            // }
            if (this.preBuildCount++ >= 9999) {
                throw new Error("Statement execution limit reached");
            }
        } else {
            if (GLOBAL["HERORunStatus"] == 0) {
                console.log("行动开始, 停止所有格子发光");

                var event = GLOBAL_FUNCTION["aha_grid_stop_light_listener"]();
                GLOBAL_FUNCTION["aha_send_event"](event);
                // var event = new cc.EventCustom("aha_grid_stop_light_listener");
                // var eventId = event.__instanceId;
                // var data = '{"eventId": "' + eventId +'"}';
                // event.setUserData(data);
                //cc.eventManager.dispatchEvent(event);
                GLOBAL["HERORunStatus"] = 1;
            }

            var intervalIdArray = [];
            var eventArray = [];

            if (language === "c_cpp" && len !=1) {
                for (var i = 2; i <= len; i++) {
                    GLOBAL["CMD"]["Flow"].push(GLOBAL["CMD"]["Flow"][GLOBAL["CMD"]["Flow"].length - 1])
                }
            }

            for (var i = 1; i <= len; i++) {
                var event = GLOBAL_FUNCTION["aha_hero_move_listener"](1);
                eventArray.push(event);
                var eventId = GLOBAL_FUNCTION["aha_get_eventId"](event);
                var data = GLOBAL_FUNCTION["aha_get_data"](event);
                GLOBAL["CMD"]["Sequence"].push(JSON.parse(data));


                var event_share = GLOBAL_FUNCTION["aha_hero_move_listener_share"](1);
                var data_share = GLOBAL_FUNCTION["aha_get_data"](event_share);
                GLOBAL["CMD"]["ShareSequence"].push(JSON.parse(data_share));

                // var eventName = GLOBAL_FUNCTION["aha_get_eventName"](event);
                // var share_data = {"eventName": "" + eventName + "", "len": "" + data.len + ""};
                // GLOBAL["CMD"]["Sequence"].push(JSON.parse(data));

                var intervalId = null;

                function exec_func(eventId, index) {
                    return (function () {
                        if (GLOBAL["CMD"]["Sequence"].length == 0) {
                            window.clearInterval(intervalIdArray[index - 1]);
                        } else if (GLOBAL["CMD"]["Sequence"][0]["eventId"] == eventId) {
                            highlightLine();
                            GLOBAL_FUNCTION["aha_send_event"](eventArray[index - 1]);
                            window.clearInterval(intervalIdArray[index - 1]);
                        }
                    });
                }

                var execute_func = exec_func(eventId, i);
                intervalId = window.setInterval(execute_func, GLOBAL["CMD"]["CheckInterval"]);
                intervalIdArray.push(intervalId);
            }


            // var event = GLOBAL_FUNCTION["aha_hero_move_listener"](len);
            // var eventId = GLOBAL_FUNCTION["aha_get_eventId"](event);
            // var data = GLOBAL_FUNCTION["aha_get_data"](event);
            // // var event = new cc.EventCustom("aha_hero_move_listener");
            // // var eventId = event.__instanceId;
            // // var data = '{"eventId": "' + eventId +'", "len": "' + len + '"}';
            // // event.setUserData(data);
            // GLOBAL["CMD"]["Sequence"].push(JSON.parse(data));
            // var intervalId = null;
            // var execute_func = function () {
            //     if (GLOBAL["CMD"]["Sequence"].length == 0) {
            //         window.clearInterval(intervalId);
            //     } else if (GLOBAL["CMD"]["Sequence"][0]["eventId"] == eventId) {
            //         highlightLine();
            //         GLOBAL_FUNCTION["aha_send_event"](event);
            //         //cc.eventManager.dispatchEvent(event);
            //         window.clearInterval(intervalId);
            //     }
            // };
            // intervalId = window.setInterval(execute_func, GLOBAL["CMD"]["CheckInterval"]);
            return "aha_move";
        }

    },
    toggle: function (toggle) {
        if (typeof toggle == "undefined") {
            toggle = "on";
        }
        if (this.needsPreBuild) {
            if (!this.mapInit) {
                if (this.isBuildLevel) {
                    this.initMap(this.MAP, this.gridBuildStatus);
                } else {
                    this.initMap(this.MAP, this.gridLightStatus);
                }
                this.mapInit = true;
            }
            if (this.gridLightStatus[this.CURRENT_GRID[0]][this.CURRENT_GRID[1]] == 1) {
                this.gridLightStatus[this.CURRENT_GRID[0]][this.CURRENT_GRID[1]] = 2;
            } else {
                this.gridLightStatus[this.CURRENT_GRID[0]][this.CURRENT_GRID[1]] = 1;
            }
            if (this.preBuildCount++ >= 9999) {
                throw new Error("Statement execution limit reached");
            }
            this.actionArray.push('toggle');
            var event_share = GLOBAL_FUNCTION["aha_hero_toggle_listener_share"](toggle);
            var data_share = GLOBAL_FUNCTION["aha_get_data"](event_share);
            GLOBAL["CMD"]["ShareSequence"].push(JSON.parse(data_share));
        } else {
            if (GLOBAL["HERORunStatus"] == 0) {
                console.log("行动开始, 停止所有格子发光");

                var event = GLOBAL_FUNCTION["aha_grid_stop_light_listener"]();
                GLOBAL_FUNCTION["aha_send_event"](event);
                // var event = new cc.EventCustom("aha_grid_stop_light_listener");
                // var eventId = event.__instanceId;
                // var data = '{"eventId": "' + eventId +'"}';
                // event.setUserData(data);
                // cc.eventManager.dispatchEvent(event);
                GLOBAL["HERORunStatus"] = 1;
            }
            if (!toggle || typeof toggle == "undefined") {
                toggle = "on"
            }

            var event = GLOBAL_FUNCTION["aha_hero_toggle_listener"](toggle);
            var eventId = GLOBAL_FUNCTION["aha_get_eventId"](event);
            var data = GLOBAL_FUNCTION["aha_get_data"](event);
            // var event = new cc.EventCustom("aha_hero_toggle_listener");
            // var eventId = event.__instanceId;
            // var data = '{"eventId": "' + eventId +'", "toggle": "' + toggle + '"}';
            // event.setUserData(data);
            GLOBAL["CMD"]["Sequence"].push(JSON.parse(data));

            var event_share = GLOBAL_FUNCTION["aha_hero_toggle_listener_share"](toggle);
            var data_share = GLOBAL_FUNCTION["aha_get_data"](event_share);
            GLOBAL["CMD"]["ShareSequence"].push(JSON.parse(data_share));


            var intervalId = null;
            //console.log(eventId);
            var execute_func = function () {
                //console.log(GLOBAL["CMD"]["Sequence"]);
                if (GLOBAL["CMD"]["Sequence"].length == 0) {
                    window.clearInterval(intervalId);
                } else if (GLOBAL["CMD"]["Sequence"][0]["eventId"] == eventId) {
                    highlightLine();
                    GLOBAL_FUNCTION["aha_send_event"](event);
                    //cc.eventManager.dispatchEvent(event);
                    window.clearInterval(intervalId);
                }
            };

            intervalId = window.setInterval(execute_func, GLOBAL["CMD"]["CheckInterval"]);
            return "aha_toggle";
        }

    },
    build: function () {

        if (this.needsPreBuild) {
            if (!this.mapInit) {
                if (this.isBuildLevel) {
                    this.initMap(this.MAP, this.gridBuildStatus);
                } else {
                    this.initMap(this.MAP, this.gridLightStatus);
                }
                this.mapInit = true;
            }
            var currentDirection = this.CURRENT_DIRECTION;
            var buildPosition = [].concat(this.CURRENT_GRID);
            if (currentDirection == 0) {
                // 左
                buildPosition[0] = buildPosition[0] - 1;
            } else if (currentDirection == 1) {
                // 上
                buildPosition[1] = buildPosition[1] + 1;
            } else if (currentDirection == 2) {
                // 右
                buildPosition[0] = buildPosition[0] + 1;
            } else if (currentDirection == 3) {
                // 下
                buildPosition[1] = buildPosition[1] - 1;
            }
            if (this.gridBuildStatus[buildPosition[0]][buildPosition[1]] == 1) {
                this.gridBuildStatus[buildPosition[0]][buildPosition[1]] = 2;
                this.MAP[buildPosition[0]][buildPosition[1]] = 1;
            }
            if (this.preBuildCount++ >= 9999) {
                throw new Error("Statement execution limit reached");
            }
            this.actionArray.push('build');
            var event_share = GLOBAL_FUNCTION["aha_hero_build_listener_share"]();
            var data_share = GLOBAL_FUNCTION["aha_get_data"](event_share);
            GLOBAL["CMD"]["ShareSequence"].push(JSON.parse(data_share));
        } else {

            if (GLOBAL["HERORunStatus"] == 0) {
                console.log("行动开始, 停止所有格子发光");

                var event = GLOBAL_FUNCTION["aha_grid_stop_light_listener"]();
                GLOBAL_FUNCTION["aha_send_event"](event);
                // var event = new cc.EventCustom("aha_grid_stop_light_listener");
                // var eventId = event.__instanceId;
                // var data = '{"eventId": "' + eventId +'"}';
                // event.setUserData(data);
                // cc.eventManager.dispatchEvent(event);
                GLOBAL["HERORunStatus"] = 1;
            }

            var event = GLOBAL_FUNCTION["aha_hero_build_listener"]();
            var eventId = GLOBAL_FUNCTION["aha_get_eventId"](event);
            var data = GLOBAL_FUNCTION["aha_get_data"](event);
            // var event = new cc.EventCustom("aha_hero_build_listener");
            // var eventId = event.__instanceId;
            // var data = '{"eventId": "' + eventId +'"}';
            // event.setUserData(data);
            GLOBAL["CMD"]["Sequence"].push(JSON.parse(data));

            var event_share = GLOBAL_FUNCTION["aha_hero_build_listener_share"]();
            var data_share = GLOBAL_FUNCTION["aha_get_data"](event_share);
            GLOBAL["CMD"]["ShareSequence"].push(JSON.parse(data_share));

            var intervalId = null;
            //console.log(eventId);
            var execute_func = function () {
                //console.log(GLOBAL["CMD"]["Sequence"]);
                if (GLOBAL["CMD"]["Sequence"].length == 0) {
                    window.clearInterval(intervalId);
                } else if (GLOBAL["CMD"]["Sequence"][0]["eventId"] == eventId) {
                    highlightLine();
                    GLOBAL_FUNCTION["aha_send_event"](event);
                    //cc.eventManager.dispatchEvent(event);
                    window.clearInterval(intervalId);
                }
            };

            intervalId = window.setInterval(execute_func, GLOBAL["CMD"]["CheckInterval"]);
            return "aha_build";
        }
    },
    say: function (message) {
        if (typeof message != "undefined") {

            if (GLOBAL["HERORunStatus"] == 0) {
                console.log("行动开始, 停止所有格子发光");

                var event = GLOBAL_FUNCTION["aha_grid_stop_light_listener"]();
                GLOBAL_FUNCTION["aha_send_event"](event);
                // var event = new cc.EventCustom("aha_grid_stop_light_listener");
                // var eventId = event.__instanceId;
                // var data = '{"eventId": "' + eventId + '"}';
                // event.setUserData(data);
                // cc.eventManager.dispatchEvent(event);
                GLOBAL["HERORunStatus"] = 1;
            }

            //TODOs发送事件
            var event = GLOBAL_FUNCTION["aha_hero_say_listener"](message);
            var eventId = GLOBAL_FUNCTION["aha_get_eventId"](event);
            var data = GLOBAL_FUNCTION["aha_get_data"](event);
            // var event = new cc.EventCustom("aha_hero_say_listener");
            // var eventId = event.__instanceId;
            // var data = '{"eventId": "' + eventId + '", "message": "' + message + '"}';
            // event.setUserData(data);
            GLOBAL["CMD"]["Sequence"].push(JSON.parse(data));

            var event_share = GLOBAL_FUNCTION["aha_hero_say_listener_share"](message);
            var data_share = GLOBAL_FUNCTION["aha_get_data"](event_share);
            GLOBAL["CMD"]["ShareSequence"].push(JSON.parse(data_share));

            var intervalId = null;
            //console.log(eventId);
            var execute_func = function () {
                //console.log(GLOBAL["CMD"]["Sequence"]);
                if (GLOBAL["CMD"]["Sequence"].length == 0) {
                    window.clearInterval(intervalId);
                } else if (GLOBAL["CMD"]["Sequence"][0]["eventId"] == eventId) {
                    highlightLine();
                    GLOBAL_FUNCTION["aha_send_event"](event);
                    //cc.eventManager.dispatchEvent(event);
                    window.clearInterval(intervalId);
                }
            };

            intervalId = window.setInterval(execute_func, GLOBAL["CMD"]["CheckInterval"]);

        } else {
            // jQuery.fn.errorToast.show("message can not be null");
            // GLOBAL_FUNCTION["aha_game_failed"]();
            throw new Error("请传入say参数");
        }
        return "aha_say";
    },
    get: function () {

        if (GLOBAL["HERORunStatus"] == 0) {
            console.log("行动开始, 停止所有格子发光");

            var event = GLOBAL_FUNCTION["aha_grid_stop_light_listener"]();
            GLOBAL_FUNCTION["aha_send_event"](event);
            // var event = new cc.EventCustom("aha_grid_stop_light_listener");
            // var eventId = event.__instanceId;
            // var data = '{"eventId": "' + eventId +'"}';
            // event.setUserData(data);
            // cc.eventManager.dispatchEvent(event);
            GLOBAL["HERORunStatus"] = 1;
        }
        //调用钩子函数
        if (GLOBAL["GetRandom"]["Type"] == 'Custom') {
            var random_arr = GLOBAL["GetRandom"]["ArrayData"];
            var message = random_arr[0];
            random_arr.shift();
        } else {
            var message = aha_random(10, 100);
        }
        var event = GLOBAL_FUNCTION["aha_hero_get_listener"](message);
        var eventId = GLOBAL_FUNCTION["aha_get_eventId"](event);
        var data = GLOBAL_FUNCTION["aha_get_data"](event);
        // alert(message);
        // var event = new cc.EventCustom("aha_hero_get_listener");
        // var eventId = event.__instanceId;
        // var data = '{"eventId": "' + eventId + '", "message": "' + message + '"}';
        // event.setUserData(data);
        GLOBAL["CMD"]["Sequence"].push(JSON.parse(data));

        var event_share = GLOBAL_FUNCTION["aha_hero_get_listener_share"](message);
        var data_share = GLOBAL_FUNCTION["aha_get_data"](event_share);
        GLOBAL["CMD"]["ShareSequence"].push(JSON.parse(data_share));

        var intervalId = null;
        //console.log(eventId);
        var execute_func = function () {
            //console.log(GLOBAL["CMD"]["Sequence"]);
            if (GLOBAL["CMD"]["Sequence"].length == 0) {
                window.clearInterval(intervalId);
            } else if (GLOBAL["CMD"]["Sequence"][0].eventId == eventId) {
                highlightLine();
                GLOBAL_FUNCTION["aha_send_event"](event);
                //cc.eventManager.dispatchEvent(event);
                window.clearInterval(intervalId);
            }
        };

        intervalId = window.setInterval(execute_func, GLOBAL["CMD"]["CheckInterval"]);
        return message;
    },

    hasBlocked: function (direction) {

        if (this.needsPreBuild) {
            if (!(direction == 'forward' || direction == 'right' || direction == 'left')) {
                // 如果传的参数不为这三项，则通知编译参数错误
                jQuery.fn.errorToast.show("hasBlocked" + "传递参数错误！");
                return;
            }
            if (!this.mapInit) {
                if (this.isBuildLevel) {
                    this.initMap(this.MAP, this.gridBuildStatus);
                } else {
                    this.initMap(this.MAP, this.gridLightStatus);
                }
                this.mapInit = true;
            }
            var position = [].concat(this.CURRENT_GRID);
            var currentDirection = this.CURRENT_DIRECTION;
            if (currentDirection == 0) {
                // 左
                switch (direction) {
                    case 'forward':
                        position[0] = position[0] - 1;
                        break;
                    case 'right':
                        position[1] = position[1] + 1;
                        break;
                    case 'left':
                        position[1] = position[1] - 1;
                        break;
                }
            } else if (currentDirection == 1) {
                // 上
                switch (direction) {
                    case 'forward':
                        position[1] = position[1] + 1;
                        break;
                    case 'right':
                        position[0] = position[0] + 1;
                        break;
                    case 'left':
                        position[0] = position[0] - 1;
                        break;
                }
            } else if (currentDirection == 2) {
                // 右
                switch (direction) {
                    case 'forward':
                        position[0] = position[0] + 1;
                        break;
                    case 'right':
                        position[1] = position[1] - 1;
                        break;
                    case 'left':
                        position[1] = position[1] + 1;
                        break;
                }
            } else if (currentDirection == 3) {
                // 下
                switch (direction) {
                    case 'forward':
                        position[1] = position[1] - 1;
                        break;
                    case 'right':
                        position[0] = position[0] - 1;
                        break;
                    case 'left':
                        position[0] = position[0] + 1;
                        break;
                }
            }
            if (this.preBuildCount++ >= 9999) {
                throw new Error("Statement execution limit reached");
            }
            if (this.MAP[position[0]][position[1]] == 0) {
                return true;
            } else {
                if (this.conflictPairs.length !== 0) {
                    for (var i = 0; i < this.conflictPairs.length; i++) {
                        if ((this.CURRENT_GRID[0] == this.conflictPairs[i][0][0] && this.CURRENT_GRID[1] == this.conflictPairs[i][0][1]
                            && position[0] == this.conflictPairs[i][1][0] && position[1] == this.conflictPairs[i][1][1])
                            || (this.CURRENT_GRID[0] == this.conflictPairs[i][1][0] && this.CURRENT_GRID[1] == this.conflictPairs[i][1][1]
                            && position[0] == this.conflictPairs[i][0][0] && position[1] == this.conflictPairs[i][0][1])) {
                            return true;
                        }
                    }
                }
                return false;
            }
        } else {
            if (GLOBAL["HERORunStatus"] == 0) {
                console.log("行动开始, 停止所有格子发光");

                var event = GLOBAL_FUNCTION["aha_grid_stop_light_listener"]();
                GLOBAL_FUNCTION["aha_send_event"](event);
                // var event = new cc.EventCustom("aha_grid_stop_light_listener");
                // var eventId = event.__instanceId;
                // var data = '{"eventId": "' + eventId +'"}';
                // event.setUserData(data);
                // cc.eventManager.dispatchEvent(event);
                GLOBAL["HERORunStatus"] = 1;
            }
            jQuery.fn.errorToast.show("hasBlocked" + "变量未定义！");
            return false;
        }
    },

    isLightOn: function () {
        if (this.needsPreBuild) {
            if (!this.mapInit) {
                if (this.isBuildLevel) {
                    this.initMap(this.MAP, this.gridBuildStatus);
                } else {
                    this.initMap(this.MAP, this.gridLightStatus);
                }
                this.mapInit = true;
            }
            var position = [].concat(this.CURRENT_GRID);
            if (this.preBuildCount++ >= 9999) {
                throw new Error("Statement execution limit reached");
            }

            if (this.MAP[position[0]][position[1]] == 3
                && this.gridLightStatus[position[0]][position[1]] == 2) {
                return true;
            } else {
                return false;
            }
        } else {
            if (GLOBAL["HERORunStatus"] == 0) {
                console.log("行动开始, 停止所有格子发光");

                var event = GLOBAL_FUNCTION["aha_grid_stop_light_listener"]();
                GLOBAL_FUNCTION["aha_send_event"](event);
                // var event = new cc.EventCustom("aha_grid_stop_light_listener");
                // var eventId = event.__instanceId;
                // var data = '{"eventId": "' + eventId +'"}';
                // event.setUserData(data);
                // cc.eventManager.dispatchEvent(event);
                GLOBAL["HERORunStatus"] = 1;
            }
            jQuery.fn.errorToast.show("isLightOn" + "变量未定义！");
            return false;
        }

    },

    push: function () {
        if (arguments.length === 0) {
            if (GLOBAL["HERORunStatus"] == 0) {
                console.log("行动开始, 停止所有格子发光");

                var event = GLOBAL_FUNCTION["aha_grid_stop_light_listener"]();
                GLOBAL_FUNCTION["aha_send_event"](event);
                // var event = new cc.EventCustom("aha_grid_stop_light_listener");
                // var eventId = event.__instanceId;
                // var data = '{"eventId": "' + eventId + '"}';
                // event.setUserData(data);
                // cc.eventManager.dispatchEvent(event);
                GLOBAL["HERORunStatus"] = 1;
            }

            //TODOs发送事件
            var event = GLOBAL_FUNCTION["aha_hero_push_listener"]();
            var eventId = GLOBAL_FUNCTION["aha_get_eventId"](event);
            var data = GLOBAL_FUNCTION["aha_get_data"](event);
            // var event = new cc.EventCustom("aha_hero_say_listener");
            // var eventId = event.__instanceId;
            // var data = '{"eventId": "' + eventId + '", "message": "' + message + '"}';
            // event.setUserData(data);
            GLOBAL["CMD"]["Sequence"].push(JSON.parse(data));

            var event_share = GLOBAL_FUNCTION["aha_hero_push_listener_share"]();
            var data_share = GLOBAL_FUNCTION["aha_get_data"](event_share);
            GLOBAL["CMD"]["ShareSequence"].push(JSON.parse(data_share));

            var intervalId = null;
            //console.log(eventId);
            var execute_func = function () {
                //console.log(GLOBAL["CMD"]["Sequence"]);
                if (GLOBAL["CMD"]["Sequence"].length == 0) {
                    window.clearInterval(intervalId);
                } else if (GLOBAL["CMD"]["Sequence"][0]["eventId"] == eventId) {
                    highlightLine();
                    GLOBAL_FUNCTION["aha_send_event"](event);
                    //cc.eventManager.dispatchEvent(event);
                    window.clearInterval(intervalId);
                }
            };

            intervalId = window.setInterval(execute_func, GLOBAL["CMD"]["CheckInterval"]);

        } else {
            // jQuery.fn.errorToast.show("message can not be null");
            // GLOBAL_FUNCTION["aha_game_failed"]();

            throw new Error("push函数不能传入参数");
        }
        return "aha_push";
    },
    pickUp: function () {
        if (arguments.length === 0) {
            if (GLOBAL["HERORunStatus"] == 0) {
                console.log("行动开始, 停止所有格子发光");

                var event = GLOBAL_FUNCTION["aha_grid_stop_light_listener"]();
                GLOBAL_FUNCTION["aha_send_event"](event);
                // var event = new cc.EventCustom("aha_grid_stop_light_listener");
                // var eventId = event.__instanceId;
                // var data = '{"eventId": "' + eventId + '"}';
                // event.setUserData(data);
                // cc.eventManager.dispatchEvent(event);
                GLOBAL["HERORunStatus"] = 1;
            }

            //TODOs发送事件
            var event = GLOBAL_FUNCTION["aha_hero_pick_up_listener"]();
            var eventId = GLOBAL_FUNCTION["aha_get_eventId"](event);
            var data = GLOBAL_FUNCTION["aha_get_data"](event);
            // var event = new cc.EventCustom("aha_hero_say_listener");
            // var eventId = event.__instanceId;
            // var data = '{"eventId": "' + eventId + '", "message": "' + message + '"}';
            // event.setUserData(data);
            GLOBAL["CMD"]["Sequence"].push(JSON.parse(data));

            var event_share = GLOBAL_FUNCTION["aha_hero_pick_up_listener_share"]();
            var data_share = GLOBAL_FUNCTION["aha_get_data"](event_share);
            GLOBAL["CMD"]["ShareSequence"].push(JSON.parse(data_share));

            var intervalId = null;
            //console.log(eventId);
            var execute_func = function () {
                //console.log(GLOBAL["CMD"]["Sequence"]);
                if (GLOBAL["CMD"]["Sequence"].length == 0) {
                    window.clearInterval(intervalId);
                } else if (GLOBAL["CMD"]["Sequence"][0]["eventId"] == eventId) {
                    highlightLine();
                    GLOBAL_FUNCTION["aha_send_event"](event);
                    //cc.eventManager.dispatchEvent(event);
                    window.clearInterval(intervalId);
                }
            };

            intervalId = window.setInterval(execute_func, GLOBAL["CMD"]["CheckInterval"]);

        } else {
            // jQuery.fn.errorToast.show("message can not be null");
            // GLOBAL_FUNCTION["aha_game_failed"]();
            throw new Error("pickUp函数不能传入参数");
        }
        return "aha_pick_up";
    },
    fire: function () {
        if (arguments.length === 0) {
            if (GLOBAL["HERORunStatus"] == 0) {
                console.log("行动开始, 停止所有格子发光");

                var event = GLOBAL_FUNCTION["aha_grid_stop_light_listener"]();
                GLOBAL_FUNCTION["aha_send_event"](event);
                // var event = new cc.EventCustom("aha_grid_stop_light_listener");
                // var eventId = event.__instanceId;
                // var data = '{"eventId": "' + eventId + '"}';
                // event.setUserData(data);
                // cc.eventManager.dispatchEvent(event);
                GLOBAL["HERORunStatus"] = 1;
            }

            //TODOs发送事件
            var event = GLOBAL_FUNCTION["aha_hero_fire_listener"]();
            var eventId = GLOBAL_FUNCTION["aha_get_eventId"](event);
            var data = GLOBAL_FUNCTION["aha_get_data"](event);
            // var event = new cc.EventCustom("aha_hero_say_listener");
            // var eventId = event.__instanceId;
            // var data = '{"eventId": "' + eventId + '", "message": "' + message + '"}';
            // event.setUserData(data);
            GLOBAL["CMD"]["Sequence"].push(JSON.parse(data));

            var event_share = GLOBAL_FUNCTION["aha_hero_fire_listener_share"]();
            var data_share = GLOBAL_FUNCTION["aha_get_data"](event_share);
            GLOBAL["CMD"]["ShareSequence"].push(JSON.parse(data_share));

            var intervalId = null;
            //console.log(eventId);
            var execute_func = function () {
                //console.log(GLOBAL["CMD"]["Sequence"]);
                if (GLOBAL["CMD"]["Sequence"].length == 0) {
                    window.clearInterval(intervalId);
                } else if (GLOBAL["CMD"]["Sequence"][0]["eventId"] == eventId) {
                    highlightLine();
                    GLOBAL_FUNCTION["aha_send_event"](event);
                    //cc.eventManager.dispatchEvent(event);
                    window.clearInterval(intervalId);
                }
            };

            intervalId = window.setInterval(execute_func, GLOBAL["CMD"]["CheckInterval"]);

        } else {
            // jQuery.fn.errorToast.show("message can not be null");
            // GLOBAL_FUNCTION["aha_game_failed"]();
            throw new Error("fire函数不能传入参数");
        }
        return "aha_fire";
    },
    hit: function () {
        if (arguments.length === 0) {
            if (GLOBAL["HERORunStatus"] == 0) {
                console.log("行动开始, 停止所有格子发光");

                var event = GLOBAL_FUNCTION["aha_grid_stop_light_listener"]();
                GLOBAL_FUNCTION["aha_send_event"](event);
                // var event = new cc.EventCustom("aha_grid_stop_light_listener");
                // var eventId = event.__instanceId;
                // var data = '{"eventId": "' + eventId + '"}';
                // event.setUserData(data);
                // cc.eventManager.dispatchEvent(event);
                GLOBAL["HERORunStatus"] = 1;
            }

            //TODOs发送事件
            var event = GLOBAL_FUNCTION["aha_hero_hit_listener"]();
            var eventId = GLOBAL_FUNCTION["aha_get_eventId"](event);
            var data = GLOBAL_FUNCTION["aha_get_data"](event);
            // var event = new cc.EventCustom("aha_hero_say_listener");
            // var eventId = event.__instanceId;
            // var data = '{"eventId": "' + eventId + '", "message": "' + message + '"}';
            // event.setUserData(data);
            GLOBAL["CMD"]["Sequence"].push(JSON.parse(data));

            var event_share = GLOBAL_FUNCTION["aha_hero_hit_listener_share"](1);
            var data_share = GLOBAL_FUNCTION["aha_get_data"](event_share);
            GLOBAL["CMD"]["ShareSequence"].push(JSON.parse(data_share));

            var intervalId = null;
            //console.log(eventId);
            var execute_func = function () {
                //console.log(GLOBAL["CMD"]["Sequence"]);
                if (GLOBAL["CMD"]["Sequence"].length == 0) {
                    window.clearInterval(intervalId);
                } else if (GLOBAL["CMD"]["Sequence"][0]["eventId"] == eventId) {
                    highlightLine();
                    GLOBAL_FUNCTION["aha_send_event"](event);
                    //cc.eventManager.dispatchEvent(event);
                    window.clearInterval(intervalId);
                }
            };

            intervalId = window.setInterval(execute_func, GLOBAL["CMD"]["CheckInterval"]);

        } else {
            // jQuery.fn.errorToast.show("message can not be null");
            // GLOBAL_FUNCTION["aha_game_failed"]();
            throw new Error("hit函数不能传入参数");
        }
        return "aha_hit";
    },
    isBroken: function () {
        if (this.needsPreBuild) {
            if (!this.mapInit) {
                if (this.isBuildLevel) {
                    this.initMap(this.MAP, this.gridBuildStatus);
                } else {
                    this.initMap(this.MAP, this.gridLightStatus);
                }
                this.mapInit = true;
            }
            if (this.preBuildCount++ >= 9999) {
                throw new Error("Statement execution limit reached");
            }
            if (typeof this.gridBuildStatus != 'undefined') {
                var currentDirection = this.CURRENT_DIRECTION;
                var buildPosition = [].concat(this.CURRENT_GRID);
                if (currentDirection == 0) {
                    // 左
                    buildPosition[0] = buildPosition[0] - 1;
                } else if (currentDirection == 1) {
                    // 上
                    buildPosition[1] = buildPosition[1] + 1;
                } else if (currentDirection == 2) {
                    // 右
                    buildPosition[0] = buildPosition[0] + 1;
                } else if (currentDirection == 3) {
                    // 下
                    buildPosition[1] = buildPosition[1] - 1;
                }
                if (buildPosition[0] > 0 && buildPosition[0] < this.gridBuildStatus.length
                    && buildPosition[1] > 0 && buildPosition[1] < this.gridBuildStatus[0].length) {
                    if (this.gridBuildStatus[buildPosition[0]][buildPosition[1]] == 1) {
                        return true;
                    } else {
                        return false;
                    }
                } else {
                    return false;
                }
            } else {
                return false;
            }

        } else {
            if (GLOBAL["HERORunStatus"] == 0) {
                console.log("行动开始, 停止所有格子发光");

                var event = GLOBAL_FUNCTION["aha_grid_stop_light_listener"]();
                GLOBAL_FUNCTION["aha_send_event"](event);
                // var event = new cc.EventCustom("aha_grid_stop_light_listener");
                // var eventId = event.__instanceId;
                // var data = '{"eventId": "' + eventId +'"}';
                // event.setUserData(data);
                // cc.eventManager.dispatchEvent(event);
                GLOBAL["HERORunStatus"] = 1;
            }
            jQuery.fn.errorToast.show("isBroken" + "变量未定义！");
            return false;
        }

    },

    forward: function (len) {
        return this.move(len);
    },
    left: function () {
        return this.turnLeft();
    },
    right: function () {
        return this.turnRight();
    },


    collect: function () {
        return this.pickUp();
    },
    blocked: function (direction) {
        return this.hasBlocked(direction);
    },
    broken: function () {
        return this.isBroken();
    },
    lighted: function () {
        return this.isLightOn();
    },


};
//按钮操作
jQuery(function () {
    function is_aha_value(value) {

    }

    function sleep(delay) {
        var start = (new Date()).getTime();
        while ((new Date()).getTime() - start < delay) {
            continue;
        }
    }
    //判断是否老师在看学生代码
    var isOff = false;
    var hrefArr = window.location.href.split("&");
    for(var i = 0;i<hrefArr.length;i++){
        if(hrefArr[i].split("=")[0] == "lesson_id"){
            var lesson_id = hrefArr[i].split("=")[1];
        }else if(hrefArr[i].split("=")[0] == "type"){
            var type = hrefArr[i].split("=")[1];
        }else if(hrefArr[i].split("=")[0] == "userid"){
            isOff = true;
        }
    }
    if (aha_app == 7 && !isOff) {
        window.setInterval(function(){
            var data = {"key": "aha_token"};
            var param = {
                "unionid": 0,
                "uniqueid": GLOBAL["uniqueId"],
                "row_count": 0
            };
            var _datas = {
                "user_id": user_id,
                "unionid": param.unionid,
                "uniqueid": param.uniqueid,
                "level_num": aha_lv_id,
                "sequence": JSON.stringify(GLOBAL["CMD"]["ShareSequence"]),
                "code": editor.getSession().getValue(),
                "status": 0,
                "source": 1,
                "row_count": param['row_count'],
                "source": 5,
                "aha_php": 7,
                "lesson_id": lesson_id,
                "type": type
            };
            if(param.uniqueid == ""){
                var hrefARR = window.location.href.split("=");
                _datas["uniqueid"] = hrefARR[(hrefARR.length-1)];
            }
            jQuery.ajax({
                type: 'post',
                url: AhaHostUrl+'/api/game/update_submit_userid',
                async: true,
                data: _datas,
                headers: {'Authorization': aha_exec("AhaGameInfo_getLocalStorage", data)},
                success: function (res, textStatus, request) {
                }
            });
        },10000);
    }

    jQuery("#run_button").click(function () {

            if (aha_app == 8) {
                // for (var i = 0; i < 1000; i++) {
                //
                //     // var share_event = GLOBAL["CMD"]["ShareSequence"][i];
                //     // var event;
                //     // var eventId;
                //     if (GLOBAL["CMD"]["ShareSequence"].length == 0) {
                //         break;
                //     }
                //
                //
                //     if (GLOBAL["HEROActionStatus"] == 0) {
                //         var share_event = GLOBAL["CMD"]["ShareSequence"].shift();
                //         if (share_event.eventName = "aha_hero_move_listener_share") {
                //             event = GLOBAL_FUNCTION["aha_hero_move_listener"](share_event.len);
                //         }
                //         GLOBAL_FUNCTION["aha_send_event"](event);
                //         GLOBAL["HEROActionStatus"] = 1;
                //     }
                // }

                // var intervalId = 0;
                //
                // var execute_func = function () {
                //     if (GLOBAL["CMD"]["ShareSequence"].length == 0) {
                //         window.clearTimeout(intervalId);
                //     }else if(GLOBAL["HEROActionStatus"] == 0){
                //         var share_event = GLOBAL["CMD"]["ShareSequence"].shift();
                //         if (share_event.eventName = "aha_hero_move_listener_share") {
                //             var event = GLOBAL_FUNCTION["aha_hero_move_listener"](share_event.len);
                //             GLOBAL_FUNCTION["aha_send_event"](event);
                //             GLOBAL["HEROActionStatus"] = 1;
                //             window.setTimeout(arguments.callee,GLOBAL["CMD"]["CheckInterval"])
                //         }
                //     }
                // };
                //
                // intervalId = window.setTimeout(execute_func, GLOBAL["CMD"]["CheckInterval"]);

                window.setTimeout(function () {
                    if (GLOBAL["CMD"]["ShareSequence"].length == 0) {
                    } else if (GLOBAL["HEROActionStatus"] == 0) {
                        var share_event = GLOBAL["CMD"]["ShareSequence"].shift();
                        if (share_event.eventName = "aha_hero_move_listener_share") {
                            var event = GLOBAL_FUNCTION["aha_hero_move_listener"](share_event.len);
                            GLOBAL_FUNCTION["aha_send_event"](event);
                            GLOBAL["HEROActionStatus"] = 1;
                            window.setTimeout(arguments.callee, GLOBAL["CMD"]["CheckInterval"]);
                        }
                    } else {
                        window.setTimeout(arguments.callee, GLOBAL["CMD"]["CheckInterval"]);
                    }
                }, GLOBAL["CMD"]["CheckInterval"]);
            }


            // for (var i = 0; i < GLOBAL["CMD"]["ShareSequence"].length; i++) {
            //     var share_event = GLOBAL["CMD"]["ShareSequence"][0];
            //     if (share_event.eventName = "aha_hero_move_listener_share") {
            //         var event = GLOBAL_FUNCTION["aha_hero_move_listener"](share_event.len);
            //         GLOBAL_FUNCTION["aha_send_event"](event);
            //     }
            //
            //
            //     // var execute_func = function () {
            //     //     //console.log(GLOBAL["CMD"]["Sequence"]);
            //     //     if (share_event.length == 0) {
            //     //         window.clearInterval(intervalId);
            //     //     } else  {
            //     //
            //     //         window.clearInterval(intervalId);
            //     //     }
            //     // };
            //     // intervalId = window.setInterval(execute_func, GLOBAL["CMD"]["CheckInterval"]);
            // }


            else {
                jQuery(".audio-action-button")[0].play();
                GLOBAL["CMD"]["Sequence"] = [];
                GLOBAL["CMD"]["Flow"] = [];
                GLOBAL["CMD"]["FlowIndex"] = 0;
                if (markerId != null) {
                    editor.getSession().removeMarker(markerId);
                }

                var origin_code = "\n" + editor.getSession().getValue();


                if (language !== "c_cpp") {


                    var regexcode = /self\.\s*(move|turn|get|say|toggle|build|isLightOn|hasBlocked|push|pickUp|fire|hit|isBroken|forward|left|right|collect|blocked|broken|lighted)\s*\(/g;
                    var origin_code2 = origin_code.replace(regexcode, "$1(");
                    var regexcode2 = /(move|turn|get|say|toggle|build|isLightOn|hasBlocked|push|pickUp|fire|hit|isBroken|forward|left|right|collect|blocked|broken|lighted)\s*\(/g;
                    origin_code = origin_code2.replace(regexcode2, "self.$1(");


                    //?如果循环次数是定义的变量传进来的会有问题
                    if (origin_code.indexOf("range(") >= 0) {
                        var origin_code_arrs = origin_code.split("range(");
                        var origin_code_flag = true;
                        for (var n = 1; n < origin_code_arrs.length; n++) {
                            var start_range_index = 0;
                            var range_data = origin_code_arrs[n].substring(start_range_index).trim();
                            var end_range_index = range_data.indexOf(")");
                            var range_num = range_data.substring(0, end_range_index);
                            if (!range_num || range_num == "" || range_num == " ") {
                                origin_code_flag = false;
                                break;
                            }
                        }
                        if (!origin_code_flag) {
                            jQuery.fn.errorToast.show("请输入循环次数");
                            return;
                        }

                    }
                    aether.transpile(origin_code);

                    var reg = /^(([ ]+)|([\n]+)|([\n][ ]+)|([ ]+[\n]))jQuery/;
                    if (origin_code == "" || reg.test(origin_code)) {
                        jQuery.fn.errorToast.show("代码输入为空");
                        return false;
                    }

                    // 初始化thisValue
                    thisValue.init(aha_lv_id);
                    var f = {};
                    try {
                        f = aether.createFunction();
                        var gen = f.apply(thisValue);
                    } catch (err) {
                        // if (err.message != 'positionOut') {
                        var error = err.toString();
                        if (error.indexOf("is not defined") >= 0) {
                            jQuery.fn.errorToast.show(error.substring(error.indexOf(":") + 1, error.indexOf("is not defined")) + "变量未定义！");
                        } else if (err.message == "Statement execution limit reached") {
                            jQuery.fn.errorToast.show("执行次数超出限制！请优化你的代码");
                        } else {
                            jQuery.fn.errorToast.show("请检测代码错误！");
                        }
                        // 出错时 暂停 运行按钮
                        set_runbtn_status_func(0);

                        GLOBAL["CMD"]["Sequence"] = [];
                        GLOBAL["CMD"]["Flow"] = [];
                        GLOBAL["CMD"]["FlowIndex"] = 0;
                        GLOBAL_FUNCTION["aha_failed_reload"]();
                        return;
                        // }
                    }
                    //console.log(aether);
                    //错误提示
                    if (aether.problems && aether.problems.errors && aether.problems.errors.length > 0) {
                        if (aether.problems.errors[0].isUserCodeProblem) {
                            if (aether.problems.errors[0].message.indexOf("Empty ?for_stmt?") >= 0) {
                                jQuery.fn.errorToast.show("for循环里面啥也没有呢");
                            } else if (aether.problems.errors[0].message.indexOf("Indentation error") >= 0 || aether.problems.errors[0].message.indexOf("Indentation Error") >= 0) {
                                jQuery.fn.errorToast.show("缩进不正确：1.不能混合使用空格和Tab；2.for循环、if()内部代码需要缩进。");
                            } else if (aether.problems.errors[0].message.indexOf("Need a `:`") >= 0) {
                                jQuery.fn.errorToast.show("第" + aether.problems.errors[0].range[0].row + "行句尾缺少冒号");
                            } else if (aether.problems.errors[0].message.indexOf("Empty if statement") >= 0) {
                                jQuery.fn.errorToast.show("if语句里面啥也没有呢");
                            } else if (aether.problems.errors[0].message.indexOf("Too much indentation at the beginning") >= 0) {
                                jQuery.fn.errorToast.show("第" + aether.problems.errors[0].range[0].row + "行句首空格太多了");
                            } else {
                                jQuery.fn.errorToast.show("第" + aether.problems.errors[0].range[0].row + "行有语法错误");
                            }
                        }
                        return;
                    }

                    var states = aether.flow.states;

                    for (var i = 0; i < states.length; i++) {
                        var state = states[i];
                        var statements = state.statements;
                        if (statements.length === 0) {
                            continue;
                        } else {
                            for (var j = 0; j < statements.length; j++) {
                                var statement = statements[j];
                                var aha_value = statement.aha_value;
                                if (aha_value === "self.move(...)"
                                    || aha_value === "self.turn(...)"
                                    || aha_value === "self.toggle(...)"
                                    || aha_value === "self.build(...)"
                                    || aha_value === "self.say(...)"
                                    || aha_value === "self.get(...)"
                                    || aha_value === "self.push(...)"
                                    || aha_value === "self.pickUp(...)"
                                    || aha_value === "self.fire(...)"
                                    || aha_value === "self.hit(...)"
                                    || aha_value === "self.forward(...)"
                                    || aha_value === "self.left(...)"
                                    || aha_value === "self.right(...)"
                                    || aha_value === "self.collect(...)"
                                // || aha_value === "self.isLightOn(...)"
                                // || aha_value === "self.hasBlocked(...)"
                                ) {
                                    if ((aha_value === "self.move(...)" || aha_value === "self.forward(...)") && /^\d+$/.test(statement.variables.arguments)) {
                                        // 由于move多行要拆成一步一步执行，所以多个move push多个flow
                                        for (var k = 1; k <= statement.variables.arguments; k++) {
                                            GLOBAL["CMD"]["Flow"].push(statement);
                                        }
                                    } else {
                                        GLOBAL["CMD"]["Flow"].push(statement);
                                    }
                                }
                            }
                        }
                    }
                    console.log(GLOBAL["CMD"]["Flow"])
                    if (GLOBAL["CMD"]["Flow"].length > 0) {
                        set_runbtn_status_func(2);
                        set_tipbtn_status_func(0);
                    }

                    while (true) {
                        if (typeof gen != "undefined") {
                            var next = gen.next();
                            var is_done = next.done;
                        } else {
                            break;
                        }
                        if (is_done) {
                            break;
                        }
                    }

                } else {

                    window.aha_cpp_comment_linecount = 0; //注释行数
                    //将初始代码的#include <bits/stdc++.h>替换为#include <codeaha>和#include <iostream>

                    origin_code = origin_code.replace(/#include <bits\/stdc\+\+\.h>/,"#include <codeaha>#include <iostream>");
                    console.log(origin_code);
                    var js_beautify_opts = {};
                    js_beautify_opts.indent_size = "4";
                    js_beautify_opts.indent_char = '\t';
                    js_beautify_opts.max_preserve_newlines = "5";
                    js_beautify_opts.preserve_newlines = js_beautify_opts.max_preserve_newlines !== "-1";
                    js_beautify_opts.keep_array_indentation = false;
                    js_beautify_opts.break_chained_methods = false;
                    js_beautify_opts.indent_scripts = "normal";
                    js_beautify_opts.brace_style = "expand";
                    js_beautify_opts.space_before_conditional = true;
                    js_beautify_opts.unescape_strings = false;
                    js_beautify_opts.jslint_happy = false;
                    js_beautify_opts.end_with_newline = false;
                    js_beautify_opts.wrap_line_length = "9999";
                    js_beautify_opts.indent_inner_html = false;
                    js_beautify_opts.comma_first = false;
                    js_beautify_opts.e4x = false;
                    var formatted_code = js_beautify(origin_code, js_beautify_opts);
                    //console.log(res_code);
                    var arry_formatted_code = formatted_code.split('\n');
                    window.formatted_code = formatted_code;
                    // 正确格式代码总行数+1
                    window.cpp_line_num = arry_formatted_code.length - 1;
                    // 获取空白行数
                    var blank_line = 0;
                    for (var i = 0; i < (window.cpp_line_num + 1); i++) {
                        if (arry_formatted_code[i].trim() == "") {
                            blank_line++;
                        }
                    }
                    var startIndex = origin_code.indexOf('#include');
                    var startBlankCode = origin_code.substring(0,startIndex);
                    var startBlankLine = startBlankCode.split('\n').length-2;

                    //alert(window.aha_cpp_comment_linecount);
                    var limitReachMessage = "";
                    var runtime = {
                        step_into: function (expression) {
                            // 如果是IdentifierExpression，证明是表达式，添加到高亮序列中
                            if (expression.type === "IdentifierExpression") {
                                //expression
                                expression.range[0].row+=startBlankLine;
                                expression.range[1].row+=startBlankLine;
                                GLOBAL["CMD"]["Flow"].push(expression);
                            }
                            // else if (expression.type === "DecimalConstant") {
                            //     //否则是参数，判断是否为move的参数，如果是且参数值大于1，expression拆分为多个添加到序列中
                            //     var topFlowExpression = GLOBAL["CMD"]["Flow"][GLOBAL["CMD"]["Flow"].length - 1];
                            //     if (topFlowExpression && topFlowExpression.Identifier === "move" && topFlowExpression.sLine == expression.sLine &&
                            //         topFlowExpression.eLine == expression.eLine && topFlowExpression.eColumn + 1 == expression.sColumn) {
                            //         // 如果在同一行且DecimalConstant的开始列数为IdentifierExpression结尾列数+1，说明为move参数
                            //         if (expression.value != 1 && /^\d+$/.test(expression.value)) {
                            //             // 将多的move加入flow序列
                            //             for (var k = 2; k <= expression.value; k++) {
                            //                 GLOBAL["CMD"]["Flow"].push(topFlowExpression);
                            //             }
                            //         }
                            //     }
                            // }

                        },
                        display_errors: function (error_message) {
                            jQuery.fn.errorToast.show(error_message);
                            limitReachMessage = error_message;
                        }
                    };

                    //cpp语义解析器
                    var cinData='';
                    // if (GLOBAL["GetRandom"]["Type"] == 'Custom') {
                    //     var random_arr = GLOBAL["GetRandom"]["ArrayData"];
                    //     while (random_arr.length > 0) {
                    //         cinData+=random_arr[0]+' ';
                    //         random_arr.shift();
                    //     }
                    // } else if (GLOBAL["GetRandom"]["Type"]==='Count') {
                    //     for (var i = 1; i <= GLOBAL["GetRandom"]["RandomCount"]; i++) {
                    //         cinData += aha_random(10, 100)+' ';
                    //     }
                    // }
                    var input = cinData;
                    var output = "";
                    var config = {
                        stdio: {
                            // drain: function(){
                            //
                            // },
                            write: function (s) {
                                if (!(aha_lv_id == 'lab_depot_068' || aha_lv_id == 'lab_depot_069' || aha_lv_id == 'lab_depot_070'
                                    || aha_lv_id == 'lab_depot_071' || aha_lv_id == 'lab_depot_072')) {
                                    // 预跑不执行cout输出
                                    //output += s;
                                    thisValue.say(s);
                                }
                            }
                        }
                    };

                    // thatValue预跑，如果代码行数超出限制报错
                    if (!(aha_lv_id == 'lab_depot_068' || aha_lv_id == 'lab_depot_069' || aha_lv_id == 'lab_depot_070'
                        || aha_lv_id == 'lab_depot_071' || aha_lv_id == 'lab_depot_072')) {
                        thatValue.expression_list = [];
                        thatValue.result = {};
                        thatValue.randomArray = [];
                        thatValue.count = 0;
                        try {
                            JSCPP.setCodeahaFunc(thatValue);
                            JSCPP.setCodeahaRuntime(runtime);
                            var exitCode = JSCPP.run(origin_code, input, config);
                            if (limitReachMessage == "执行次数超出限制！请优化你的代码") {
                                return;
                            }
                        } catch (err) {
                            console.log(err);
                            if (err.message == "Statement execution limit reached") {
                                jQuery.fn.errorToast.show("执行次数超出限制！请优化你的代码");
                            } else {
                                jQuery.fn.errorToast.show(err);
                            }
                            return;
                        }
                    }

                    thisValue.init(aha_lv_id);
                    thisValue.expression_list = [];
                    thisValue.result = {};
                    GLOBAL["CMD"]["Sequence"] = [];
                    GLOBAL["CMD"]["Flow"] = [];
                    GLOBAL["CMD"]["FlowIndex"] = 0;
                    window.whileUsed = false;
                    window.aha_cpp_comment_linecount = 0; //注释行数置零
                    JSCPP.setCodeahaFunc(thisValue);
                    JSCPP.setCodeahaRuntime(runtime);
                    //console.log(JSCPP.getCodeahaFunc());

                    // 初始化thisValue
                    try {
                        var exitCode = JSCPP.run(origin_code, input, config);
                        if (limitReachMessage == "执行次数超出限制！请优化你的代码") {
                            GLOBAL["CMD"]["Sequence"] = [];
                            GLOBAL["CMD"]["Flow"] = [];
                            GLOBAL["CMD"]["FlowIndex"] = 0;
                            GLOBAL_FUNCTION["aha_failed_reload"]();
                            return;
                        }
                    } catch (err) {
                        // if (err.message != 'positionOut') {
                        jQuery.fn.errorToast.show(err);

                        // 出错时 暂停 运行按钮
                        set_runbtn_status_func(0);

                        GLOBAL["CMD"]["Sequence"] = [];
                        GLOBAL["CMD"]["Flow"] = [];
                        GLOBAL["CMD"]["FlowIndex"] = 0;
                        GLOBAL_FUNCTION["aha_failed_reload"]();

                        return;
                        // }
                    }
                    //alert(output + "\nprogram exited with code " + exitCode);
                    var expressionList = [], n = {}; //isRepeated是否重复，expressionList为存储数组
                    for (var i = 0; i < thisValue.expression_list.length; i++) {
                        if (typeof thisValue.expression_list[i] != 'undefined'
                            && typeof thisValue.expression_list[i].sOffset != 'undefined'
                            && typeof thisValue.expression_list[i].eOffset != 'undefined') {
                            var key = thisValue.expression_list[i].sOffset + '_' + thisValue.expression_list[i].eOffset;
                            if (!n[key]) {
                                n[key] = true;
                                expressionList.push(thisValue.expression_list[i]);
                            }
                        }
                    }
                    thisValue.expression_list = expressionList;


                    //alert(window.aha_cpp_comment_linecount);


                    window.cpp_line_num = window.cpp_line_num - blank_line - window.aha_cpp_comment_linecount;
                    if (GLOBAL["CMD"]["Flow"].length > 0) {
                        set_runbtn_status_func(2);
                        set_tipbtn_status_func(0);
                    }
                }


                updateRunData();

                if (thisValue.needsPreBuild) {
                    var intervalIdArray = [];
                    var eventArray = [];
                    if (thisValue.actionArray.length == 0) {
                        GLOBAL["CMD"]["Sequence"] = [];
                        GLOBAL["CMD"]["Flow"] = [];
                        GLOBAL["CMD"]["FlowIndex"] = 0;
                    }
                    for (var i = 0; i < thisValue.actionArray.length; i++) {
                        if (thisValue.actionArray[i].indexOf('move') == 0) {
                            var len = thisValue.actionArray[i].charAt(thisValue.actionArray[i].length - 1);
                            if (GLOBAL["HERORunStatus"] == 0) {
                                console.log("行动开始, 停止所有格子发光");

                                var event = GLOBAL_FUNCTION["aha_grid_stop_light_listener"]();
                                GLOBAL_FUNCTION["aha_send_event"](event);
                                GLOBAL["HERORunStatus"] = 1;
                            }

                            if (typeof len == "undefined") {
                                len = "1";
                            }

                            var event = GLOBAL_FUNCTION["aha_hero_move_listener"](len);
                            eventArray.push(event);
                            var eventId = GLOBAL_FUNCTION["aha_get_eventId"](event);
                            var data = GLOBAL_FUNCTION["aha_get_data"](event);
                            GLOBAL["CMD"]["Sequence"].push(JSON.parse(data));
                            var intervalId = null;

                            function exec_func(eventId, index) {
                                return (function () {
                                    if (GLOBAL["CMD"]["Sequence"].length == 0) {
                                        window.clearInterval(intervalIdArray[index]);
                                    } else if (GLOBAL["CMD"]["Sequence"][0]["eventId"] == eventId) {
                                        highlightLine();
                                        GLOBAL_FUNCTION["aha_send_event"](eventArray[index]);
                                        window.clearInterval(intervalIdArray[index]);
                                    }
                                })
                            }

                            var execute_func = exec_func(eventId, i);
                            intervalId = window.setInterval(execute_func, GLOBAL["CMD"]["CheckInterval"]);
                            intervalIdArray.push(intervalId);

                        } else if (thisValue.actionArray[i] == 'left' || thisValue.actionArray[i] == 'right') {
                            if (GLOBAL["HERORunStatus"] == 0) {
                                console.log("行动开始, 停止所有格子发光");

                                var event = GLOBAL_FUNCTION["aha_grid_stop_light_listener"]();
                                GLOBAL_FUNCTION["aha_send_event"](event);

                                GLOBAL["HERORunStatus"] = 1;
                            }

                            var event = GLOBAL_FUNCTION["aha_hero_turn_listener"](thisValue.actionArray[i]);
                            eventArray.push(event);
                            var eventId = GLOBAL_FUNCTION["aha_get_eventId"](event);
                            var data = GLOBAL_FUNCTION["aha_get_data"](event);
                            GLOBAL["CMD"]["Sequence"].push(JSON.parse(data));


                            var intervalId = null;

                            function exec_func(eventId, index) {
                                return (function () {
                                    if (GLOBAL["CMD"]["Sequence"].length == 0) {
                                        window.clearInterval(intervalIdArray[index]);
                                    } else if (GLOBAL["CMD"]["Sequence"][0]["eventId"] == eventId) {
                                        highlightLine();
                                        GLOBAL_FUNCTION["aha_send_event"](eventArray[index]);
                                        window.clearInterval(intervalIdArray[index]);
                                    }
                                })
                            }

                            var execute_func = exec_func(eventId, i);
                            intervalId = window.setInterval(execute_func, GLOBAL["CMD"]["CheckInterval"]);
                            intervalIdArray.push(intervalId);
                        } else if (thisValue.actionArray[i] == 'toggle') {
                            var toggle;
                            if (GLOBAL["HERORunStatus"] == 0) {
                                console.log("行动开始, 停止所有格子发光");

                                var event = GLOBAL_FUNCTION["aha_grid_stop_light_listener"]();
                                GLOBAL_FUNCTION["aha_send_event"](event);
                                GLOBAL["HERORunStatus"] = 1;
                            }
                            if (!toggle || typeof toggle == "undefined") {
                                toggle = "on"
                            }

                            var event = GLOBAL_FUNCTION["aha_hero_toggle_listener"](toggle);
                            eventArray.push(event);
                            var eventId = GLOBAL_FUNCTION["aha_get_eventId"](event);
                            var data = GLOBAL_FUNCTION["aha_get_data"](event);
                            GLOBAL["CMD"]["Sequence"].push(JSON.parse(data));
                            var intervalId = null;

                            function exec_func(eventId, index) {
                                return (function () {
                                    if (GLOBAL["CMD"]["Sequence"].length == 0) {
                                        window.clearInterval(intervalIdArray[index]);
                                    } else if (GLOBAL["CMD"]["Sequence"][0]["eventId"] == eventId) {
                                        highlightLine();
                                        GLOBAL_FUNCTION["aha_send_event"](eventArray[index]);
                                        window.clearInterval(intervalIdArray[index]);
                                    }
                                })
                            }

                            var execute_func = exec_func(eventId, i);
                            intervalId = window.setInterval(execute_func, GLOBAL["CMD"]["CheckInterval"]);
                            intervalIdArray.push(intervalId);
                        } else if (thisValue.actionArray[i] == 'build') {
                            if (GLOBAL["HERORunStatus"] == 0) {
                                console.log("行动开始, 停止所有格子发光");
                                var event = GLOBAL_FUNCTION["aha_grid_stop_light_listener"]();
                                GLOBAL_FUNCTION["aha_send_event"](event);
                                GLOBAL["HERORunStatus"] = 1;
                            }

                            var event = GLOBAL_FUNCTION["aha_hero_build_listener"]();
                            eventArray.push(event);
                            var eventId = GLOBAL_FUNCTION["aha_get_eventId"](event);
                            var data = GLOBAL_FUNCTION["aha_get_data"](event);
                            GLOBAL["CMD"]["Sequence"].push(JSON.parse(data));
                            var intervalId = null;

                            function exec_func(eventId, index) {
                                return (function () {
                                    if (GLOBAL["CMD"]["Sequence"].length == 0) {
                                        window.clearInterval(intervalIdArray[index]);
                                    } else if (GLOBAL["CMD"]["Sequence"][0]["eventId"] == eventId) {
                                        highlightLine();
                                        GLOBAL_FUNCTION["aha_send_event"](eventArray[index]);
                                        window.clearInterval(intervalIdArray[index]);
                                    }
                                })
                            }

                            var execute_func = exec_func(eventId, i);
                            intervalId = window.setInterval(execute_func, GLOBAL["CMD"]["CheckInterval"]);
                            intervalIdArray.push(intervalId);
                        }

                    }
                }
            }
        }
    );


    if (language !== "c_cpp") {
        jQuery(".spell-function-move,.spell-function-turn-left,.spell-function-turn-right,.spell-function-toggle,.spell-function-build,.spell-function-say,.spell-function-get,.spell-function-isLightOn,.spell-function-push,.spell-function-pickUp,.spell-function-fire,.spell-function-hit,.spell-function-isBroken").click(function () {
            var value = jQuery(this).find("span").html();
            editor.insert(value);
            editor.focus();
            if (value !== 'lighted()' && value !== 'broken()') {
                editor.insert("\r\n");
            }
            jQuery(document).off('mouseup', "#ace-editor");
            jQuery(".audio-action-button")[0].play();
        });
        jQuery(".spell-loop-for").click(function () {
            var value = "for i in range():";
            var cursor_pos = editor.selection.getCursor();
            editor.insert(value);
            editor.insert("\r\n");
            editor.insert("#your code here");
            editor.insert("\r\n");
            jQuery(document).off('mouseup', "#ace-editor");
            jQuery(".audio-action-button")[0].play();
            editor.gotoLine(cursor_pos.row + 1, cursor_pos.column + 15);
            editor.focus();
        });
        jQuery(".spell-loop-while").click(function () {
            var value = "while True:\n\t#your code here\n\t\n\tbreak\n\t";
            editor.insert(value);
        });
        jQuery(".spell-function-if").click(function () {
            var value = "if ():";
            var cursor_pos = editor.selection.getCursor();
            editor.insert(value);
            editor.insert("\r\n");
            editor.insert("#条件为真时执行的代码");
            editor.insert("\r\n");
            editor.gotoLine(cursor_pos.row + 1, cursor_pos.column + 4);
            editor.focus();
        });
        jQuery(".spell-function-hasBlocked").click(function () {
            var value = "blocked(\"\")";
            editor.insert(value);
            var cursor_pos = editor.selection.getCursor();
            editor.gotoLine(cursor_pos.row + 1, cursor_pos.column - 2);
            editor.focus();
        });
        jQuery(".spell-function-if-else").click(function () {
            var value = "if condition_xxx:\n\t#code to run when this condition satisfied\n\t\nelse:\n\t#code to run when this condition not satisfied\n\t\n";
            editor.insert(value);
        });
        jQuery(".spell-function-if-elseif-else").click(function () {
            var value = "if condition_aaa:\n\t#code to run when condition aaa satisfied\n\t\nelif condition_bbb:\n\t#code to run when condition bbb satisfied\n\t\nelse:\n\t#code to run when neither of condition aaa and bbb satisfied\n\t\n";
            editor.insert(value);
        });
        jQuery(".spell-define-function").click(function () {
            var value = "def xxx():";
            editor.insert(value);
            editor.insert("\r\n");
            editor.insert("#your code here");
            editor.insert("\r\n");
        });
        //显示关卡提示
        jQuery(".level-controls-top-btn").click(function () {
            aha_exec("baidu_tongji", ["_trackEvent", "game", "click_tips"]);
            GLOBAL_FUNCTION["aha_cur_level_tip"]();
        });

        //拖拽
        if (AHA_VAR["GLOBAL_FUNCTION"].isNative() || AHA_VAR["GLOBAL_FUNCTION"].isMobile()) {
            //移动端
            jQuery(document).on('touchend', '.spell-palette-entry-view', function (ele) {
                var _touch = ele.originalEvent.changedTouches[0];
                var _x = _touch.pageX;
                var _y = _touch.pageY;
                var x = jQuery("#ace-editor").offset().left;
                var y = jQuery("#ace-editor").offset().top;
                if (_x > x && _y > y && _x < (x + jQuery("#ace-editor").width()) && _y < (y + jQuery("#ace-editor").height())) {
                    var value = "";
                    if (jQuery(ele.target).hasClass("spell-loop-for")) {
                        value = "for i in range(length):\n\t#your code here\n\t";
                    } else if (jQuery(ele.target).hasClass("spell-loop-while")) {
                        value = "while True:\n\t#your code here\n\t\n\tbreak\n\t";
                    } else if (jQuery(ele.target).hasClass("spell-loop-if")) {
                        value = "if condition_xxx:\n\t#code to run when this condition satisfied\n\t";
                    } else if (jQuery(ele.target).hasClass("spell-loop-if-else")) {
                        value = "if condition_xxx:\n\t#code to run when this condition satisfied\n\t\nelse:\n\t#code to run when this condition not satisfied\n\t\n";
                    } else if (jQuery(ele.target).hasClass("spell-loop-if-elseif-else")) {
                        value = "if condition_aaa:\n\t#code to run when condition aaa satisfied\n\t\nelif condition_bbb:\n\t#code to run when condition bbb satisfied\n\t\nelse:\n\t#code to run when neither of condition aaa and bbb satisfied\n\t\n";
                    } else if (jQuery(ele.target).hasClass("spell-define-function")) {
                        value = "def xxx():\n\t#your code here\n\t\n";
                    } else if (jQuery(ele.target).hasClass("spell-palette-entry-view")) {
                        value = jQuery(this).find("span").html() + "\n\t";
                    }

                    editor.insert(value);
                }
            })
        }
    } else {
        jQuery(".spell-function-move,.spell-function-turn-left,.spell-function-turn-right,.spell-function-toggle,.spell-function-build,.spell-function-say,.spell-function-get,.spell-function-isLightOn,.spell-function-push,.spell-function-pickUp,.spell-function-fire,.spell-function-hit,.spell-function-isBroken").click(function () {
            var value = jQuery(this).find("span").html();
            //判断是否只是加个分号;
            if (value == "forward()") {
                editor.insert("forward(1);");
                editor.focus();
                editor.insert("\r\n");
            } else if (value == "lighted()" || value == "broken()") {
                editor.insert(value);
            } else if (value == 'say()') {
                editor.insert("cout << ;");
                var cursor_pos = editor.selection.getCursor();
                editor.gotoLine(cursor_pos.row + 1, cursor_pos.column - 1);
                //editor.focus();
                //editor.insert("\r\n");
            } else if (value=="get()"){
                editor.insert("cin >> ;");
                var cursor_pos = editor.selection.getCursor();
                editor.gotoLine(cursor_pos.row + 1, cursor_pos.column - 1);
            } else {
                editor.insert(value + ";");
                editor.focus();
                editor.insert("\r\n");
            }
            jQuery(document).off('mouseup', "#ace-editor");
            jQuery(".audio-action-button")[0].play();
        });
        jQuery(".spell-loop-for").click(function () {
            var value = "for(int i=1; i<=1; i++) \n    {\n" +
                "        \n" +
                "    }";
            var cursor_pos = editor.selection.getCursor();
            editor.insert(value);
            //jQuery(document).off('mouseup', "#ace-editor");
            //jQuery(".audio-action-button")[0].play();
            //editor.gotoLine(cursor_pos.row + 1, cursor_pos.column + 15);
            editor.focus();
        });
        jQuery(".spell-loop-while").click(function () {
            var value = "while(true) \n    {\n" +
                "        \n" +
                "    }";
            editor.insert(value);
        });
        jQuery(".spell-function-if").click(function () {
            var value = "if(true) \n    {\n" +
                "        \n" +
                "    }";
            editor.insert(value);
        });
        jQuery(".spell-function-hasBlocked").click(function () {
            var value = "blocked(\"\")";
            editor.insert(value);
            var cursor_pos = editor.selection.getCursor();
            editor.gotoLine(cursor_pos.row + 1, cursor_pos.column - 2);
            editor.focus();
        });
        jQuery(".spell-function-if-else").click(function () {
            var value = "if(true) \n{\n" +
                "        \n" +
                "    } \nelse \n{\n" +
                "        \n" +
                "    }";
            editor.insert(value);
        });
        jQuery(".spell-function-if-elseif-else").click(function () {
            var value = "if(true) \n{\n" +
                "        \n" +
                "    } \nelse if(true) \n{\n" +
                "        \n" +
                "    } \nelse \n{\n" +
                "        \n" +
                "    }";
            editor.insert(value);
        });
        jQuery(".spell-define-function").click(function () {
            var value = "void foo() \n{\n" +
                "        \n" +
                "}\n";
            editor.insert(value);
        });
        //显示关卡提示
        jQuery(".level-controls-top").click(function () {
            aha_exec("baidu_tongji", ["_trackEvent", "game", "click_tips"]);
            GLOBAL_FUNCTION["aha_cur_level_tip"]();
        });

        //拖拽
        if (AHA_VAR["GLOBAL_FUNCTION"].isNative() || AHA_VAR["GLOBAL_FUNCTION"].isMobile()) {
            //移动端
            jQuery(document).on('touchend', '.spell-palette-entry-view', function (ele) {
                var _touch = ele.originalEvent.changedTouches[0];
                var _x = _touch.pageX;
                var _y = _touch.pageY;
                var x = jQuery("#ace-editor").offset().left;
                var y = jQuery("#ace-editor").offset().top;
                if (_x > x && _y > y && _x < (x + jQuery("#ace-editor").width()) && _y < (y + jQuery("#ace-editor").height())) {
                    var value = "";
                    if (jQuery(ele.target).hasClass("spell-loop-for")) {
                        value = "for i in range(length):\n\t#your code here\n\t";
                    } else if (jQuery(ele.target).hasClass("spell-loop-while")) {
                        value = "while True:\n\t#your code here\n\t\n\tbreak\n\t";
                    } else if (jQuery(ele.target).hasClass("spell-loop-if")) {
                        value = "if condition_xxx:\n\t#code to run when this condition satisfied\n\t";
                    } else if (jQuery(ele.target).hasClass("spell-loop-if-else")) {
                        value = "if condition_xxx:\n\t#code to run when this condition satisfied\n\t\nelse:\n\t#code to run when this condition not satisfied\n\t\n";
                    } else if (jQuery(ele.target).hasClass("spell-loop-if-elseif-else")) {
                        value = "if condition_aaa:\n\t#code to run when condition aaa satisfied\n\t\nelif condition_bbb:\n\t#code to run when condition bbb satisfied\n\t\nelse:\n\t#code to run when neither of condition aaa and bbb satisfied\n\t\n";
                    } else if (jQuery(ele.target).hasClass("spell-define-function")) {
                        value = "def xxx():\n\t#your code here\n\t\n";
                    } else if (jQuery(ele.target).hasClass("spell-palette-entry-view")) {
                        value = jQuery(this).find("span").html() + "\n\t";
                    }

                    editor.insert(value);
                }
            })
        }
    }

});


