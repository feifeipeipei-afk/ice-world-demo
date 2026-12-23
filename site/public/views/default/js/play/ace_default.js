var GUIDE_RIGHT_CONFIG = AHA_VAR["GUIDE_RIGHT_CONFIG"];// 游戏右侧引导
var GLOBAL = AHA_VAR["GLOBAL"];// 获取cocos的GLOBAL对象
var GLOBAL_FUNCTION = AHA_VAR["GLOBAL_FUNCTION"];// cocos对web开放的方法

// ace editor配置与设置
ace.require("ace/ext/language_tools");
var Range = ace.require("ace/range").Range;
var editor = ace.edit("ace-editor");
editor.setTheme("ace/theme/monokai");// 皮肤设置
//editor.setShowInvisibles(true);
editor.getSession().setMode("ace/mode/" + "python");// 语言设置

init_ace_editor_content();// 初始化ace-editor默认代码显示
// 基本配置
editor.setOptions({
    enableBasicAutocompletion: true,
    enableSnippets: true,
    enableLiveAutocompletion: true
});
// 代码提示配置
var autoCompleteData = [{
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
}];
// 加入代码提示
var tangideCompleter = {
    getCompletions: function (editor, session, pos, prefix, callback) {
        if (prefix.length === 0) {
            return callback(null, []);
        } else {
            return callback(null, autoCompleteData);
        }
    }
}
var langTools = ace.require("ace/ext/language_tools");
langTools.addCompleter(tangideCompleter);

// 设置解析语言
var aetherOptions = {
    language: 'python',
};
editor.renderer.setShowGutter(true);
var aether = new Aether(aetherOptions);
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
    if (flow) {
        var start = flow.range[0];
        var end = flow.range[1];
        markerId = editor.getSession().addMarker(new Range(end.row - 1, 0, end.row - 1, 1), "ace_step", "fullLine");
        flow.markerId = markerId;
        GLOBAL["CMD"]["FlowIndex"] = GLOBAL["CMD"]["FlowIndex"] + 1;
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
            if (typeof GLOBAL.FUNC.initMap != "undefined" && GLOBAL.FUNC.initMap !== null) {
                // 如果需要初始化随机地图，则调用该方法
                var randomData = GLOBAL.FUNC.initMap();
                if (parseInt(randomData)==randomData){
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
            if (typeof GLOBAL.FUNC.initMap != "undefined" && GLOBAL.FUNC.initMap !== null) {
                // 如果需要初始化随机地图，则调用该方法
                var randomArray = GLOBAL.FUNC.initMap();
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
            if (typeof GLOBAL.FUNC.initMap != "undefined" && GLOBAL.FUNC.initMap !== null) {
                // 如果需要初始化随机地图，则调用该方法
                var randomNum = GLOBAL.FUNC.initMap();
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
            if (typeof GLOBAL.FUNC.initMap != "undefined" && GLOBAL.FUNC.initMap !== null) {
                // 如果需要初始化随机地图，则调用该方法
                var randomData = GLOBAL.FUNC.initMap();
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
            [0, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0, 0],
            [0, 0, 1, 0, 0, 1, 1, 0, 1, 0, 0, 0],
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
            [[5,3],[6,3]],
            [[4,4],[5,4]],
            [[5,4],[6,4]],
            [[3,5],[4,5]],
            [[4,5],[5,5]],
            [[5,5],[6,5]],
            [[5,6],[6,6]],
            [[6,6],[7,6]],
            [[7,6],[8,6]],
            [[6,7],[7,7]],
            [[6,8],[6,8]],
            [[1,10],[2,10]],
            [[7,5],[7,6]]
        ],
        initMap: function (MAP_GRID, gridLightStatus) {
            if (typeof GLOBAL.FUNC.initMap != "undefined" && GLOBAL.FUNC.initMap !== null) {
            }
        }
    },


};

var thisValue = {

    MAP: [],
    gridLightStatus: [],
    CURRENT_GRID: [],
    CURRENT_DIRECTION: -1,
    actionArray: [],
    mapInit: false,
    needsPreBuild: false,
    initMap: null,
    conflictPairs: [],

    init: function (lv_id) {
        if (lv_id == 'lab_depot_068' || lv_id == 'lab_depot_069' || lv_id == 'lab_depot_070' || lv_id == 'lab_depot_071' || lv_id == 'lab_depot_072') {
            var key = 'map_' + lv_id;
            this.MAP = this.deepCopy(levelConfig[key]['GRID']);
            this.gridLightStatus = this.deepCopy(levelConfig[key]['gridLightStatus']);
            this.CURRENT_GRID = [].concat(levelConfig[key]['startGrid']);
            this.CURRENT_DIRECTION = levelConfig[key]['startDirection'];
            this.actionArray = [];
            this.mapInit = false;
            this.initMap = levelConfig[key]['initMap'];
            if (typeof levelConfig[key]['conflictPairs'] != 'undefined'){
                this.conflictPairs = this.deepCopy(levelConfig[key]['conflictPairs']);
            } else {
                this.conflictPairs = [];
            }
            this.needsPreBuild = true;
        } else {
            this.needsPreBuild = false;
        }
    },

    deepCopy: function(obj) {
        var out = [],i = 0,len = obj.length;
        for (; i < len; i++) {
            if (obj[i] instanceof Array){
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
                        this.initMap(this.MAP, this.gridLightStatus);
                    }
                    this.mapInit = true;
                }
                if (direction == "left") {
                    this.CURRENT_DIRECTION = (this.CURRENT_DIRECTION - 1 + 4) % 4
                } else if (direction == "right") {
                    this.CURRENT_DIRECTION = (this.CURRENT_DIRECTION + 1) % 4
                }
                this.actionArray.push(direction);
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
        if (this.needsPreBuild) {
            if (!this.mapInit) {
                if (this.initMap != null) {
                    this.initMap(this.MAP, this.gridLightStatus);
                }
                this.mapInit = true;
            }
            switch (this.CURRENT_DIRECTION) {
                case 0:
                    this.CURRENT_GRID[0] = this.CURRENT_GRID[0] - 1;
                    break;
                case 1:
                    this.CURRENT_GRID[1] = this.CURRENT_GRID[1] + 1;
                    break;
                case 2:
                    this.CURRENT_GRID[0] = this.CURRENT_GRID[0] + 1;
                    break;
                case 3:
                    this.CURRENT_GRID[1] = this.CURRENT_GRID[1] - 1;
                    break;
            }
            if (this.CURRENT_GRID[0] > this.MAP.length || this.CURRENT_GRID[0]<0
            || this.CURRENT_GRID[1] > this.MAP[0].length || this.CURRENT_GRID[1]<0) {
                throw new Error('positionOut');
            }
            this.actionArray.push('move' + len);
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


            var event = GLOBAL_FUNCTION["aha_hero_move_listener"](len);
            var eventId = GLOBAL_FUNCTION["aha_get_eventId"](event);
            var data = GLOBAL_FUNCTION["aha_get_data"](event);
            // var event = new cc.EventCustom("aha_hero_move_listener");
            // var eventId = event.__instanceId;
            // var data = '{"eventId": "' + eventId +'", "len": "' + len + '"}';
            // event.setUserData(data);
            GLOBAL["CMD"]["Sequence"].push(JSON.parse(data));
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
            return "aha_move";
        }

    },
    toggle: function (toggle) {
        if (this.needsPreBuild) {
            if (!this.mapInit) {
                if (this.initMap != null) {
                    this.initMap(this.MAP, this.gridLightStatus);
                }
                this.mapInit = true;
            }
            if (this.gridLightStatus[this.CURRENT_GRID[0]][this.CURRENT_GRID[1]] == 1) {
                this.gridLightStatus[this.CURRENT_GRID[0]][this.CURRENT_GRID[1]] = 2;
            } else {
                this.gridLightStatus[this.CURRENT_GRID[0]][this.CURRENT_GRID[1]] = 1;
            }
            this.actionArray.push('toggle');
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

            var event = GLOBAL_FUNCTION["aha_hero_say_listener"](message);
            var eventId = GLOBAL_FUNCTION["aha_get_eventId"](event);
            var data = GLOBAL_FUNCTION["aha_get_data"](event);
            // var event = new cc.EventCustom("aha_hero_say_listener");
            // var eventId = event.__instanceId;
            // var data = '{"eventId": "' + eventId + '", "message": "' + message + '"}';
            // event.setUserData(data);
            GLOBAL["CMD"]["Sequence"].push(JSON.parse(data));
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
            jQuery.fn.errorToast.show("message can not be null");
            GLOBAL_FUNCTION["aha_game_failed"]();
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
            if (!(direction=='forward'|| direction=='right'||direction=='left')){
                // 如果传的参数不为这三项，则通知编译参数错误
                jQuery.fn.errorToast.show("hasBlocked" + "传递参数错误！");
                return;
            }
            if (!this.mapInit) {
                if (this.initMap != null) {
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
                if (this.initMap != null) {
                    this.initMap(this.MAP, this.gridLightStatus);
                }
                this.mapInit = true;
            }
            var position = [].concat(this.CURRENT_GRID);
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


};
//按钮操作
jQuery(function () {
    function is_aha_value(value) {

    }

    jQuery("#run_button").click(function () {

        jQuery(".audio-action-button")[0].play();
        GLOBAL["CMD"]["Sequence"] = [];
        GLOBAL["CMD"]["Flow"] = [];
        GLOBAL["CMD"]["FlowIndex"] = 0;
        if (markerId != null) {
            editor.getSession().removeMarker(markerId);
        }

        var origin_code = "\n" + editor.getSession().getValue();

        var regexcode = /self\.\s*(move|turn|get|say|toggle|build|hasBlocked|isLightOn)\s*\(/g;
        var origin_code2 = origin_code.replace(regexcode, "$1(");
        var regexcode2 = /(move|turn|get|say|toggle|build|hasBlocked|isLightOn)\s*\(/g;
        origin_code = origin_code2.replace(regexcode2, "self.$1(");


        // var regexcode = /(?<!self\.)((move|turn|get|say|toggle|build)[]*\()/g;
//         var regexcode = origin_code.replace(/self\.(move|turn|get|say|toggle|build)\s*\(/g, "self.$1(")
//         origin_code = origin_code.replace(regexcode, "self.$&");
//         console.log(origin_code)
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
        var f = aether.createFunction();
        try {
            var gen = f.apply(thisValue);
        } catch (err) {
            console.log(err);
            if (err.message!='positionOut'){
                var error = err.toString();
                if (error.indexOf("is not defined") >= 0) {
                    jQuery.fn.errorToast.show(error.substring(error.indexOf(":") + 1, error.indexOf("is not defined")) + "变量未定义！");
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
            }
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
                    ) {
                        GLOBAL["CMD"]["Flow"].push(statement);
                    }
                }
            }
        }
        if (GLOBAL["CMD"]["Flow"].length > 0) {
            set_runbtn_status_func(2);
            set_tipbtn_status_func(0);
        }

        if (thisValue.needsPreBuild) {
            var intervalIdArray = [];
            var eventArray = [];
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
                }

            }
        }

    });
    jQuery(".spell-function-move,.spell-function-turn-left,.spell-function-turn-right,.spell-function-toggle,.spell-function-build,.spell-function-say,.spell-function-get,.spell-function-isLightOn").click(function () {
        var value = jQuery(this).find("span").html();
        editor.insert(value);
        editor.focus();
        editor.insert("\r\n");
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
        var value = "hasBlocked('')";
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

});


