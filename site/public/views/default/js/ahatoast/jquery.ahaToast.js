jQuery.fn.ahaToast = function (opts, callback) {
    var defaultOptions = {
        drection: "left",
        content: "",
        src: "public/views/default/images/webapp/",
        typeparams: {
            move: {
                "top": "19vh",
                "left": "122vh"
            },
            turnLeft: {
                "top": "29.93vh",
                "left": "122vh"
            },
            turnRight: {
                "top": "40.86vh",
                "left": "122vh"
            },
            for: {
                "top": "51.8vh",
                "left": "122vh"
            },
            toggle: {
                "top": "62.73vh",
                "left": "122vh"
            },
            build: {
                "top": "73.66vh",
                "left": "122vh"
            },
            run: {
                "top": "auto",
                "bottom": "9vh",
                "left": "115vh"
            },
            other: {
                "left": "122vh"
            }
        },
        type: "move",
        setPos: null,
        styleSet: {
            toastBox: {
                "position": "fixed",
                "top": "17%",
                "left": "122vh",
                "min-width": "150px",
                "width": "45vh",
                "overflow": "hidden"
            },
            point: {
                "float": "left",
                "height": "100%",
                "width": "30%",
                "overflow": "hidden"
            },
            pointImg: {
                "max-width": "100%"
            },
            textBox: {
                "box-sizing": "border-box",
                "width": "68%",
                "margin-left": "32%",
                "color": "#fff",
                "border": "4px solid #4ea6ff",
                "border-radius": "5px",
                "box-shadow": "0px 0px 10px #777",
                "padding": "10px",
                "line-height": "20px",
                "background": "rgba(0,21,50, 0.7)",
                "height": "100%",
                "display": "table"
            },
            text: {
                "display": "table-cell",
                "vertical-align": "middle"
            }
        }
    }

    //初始化数据
    defaultOptions.pos = defaultOptions.typeparams[defaultOptions.type];
    //初始化数据
    var options = jQuery.extend(true, defaultOptions, opts);

    var self = this;
    jQuery.fn.ahaToastEvent = self;

    function loadToast(options) {
        if (options.setPos) {
            options.pos = options.setPos;
        } else {
            options.pos = options.typeparams[options.type] || {};
        }
        //清除
        self.html("");
        //创建盒子
        var toastBox = jQuery('<div class="aha-tost"></div>');
        var point = jQuery('<div class="aha-tost-point"></div>');
        var textBox = jQuery('<div class="aha-tost-text-box"></div>');
        var imgSrc = options.src + "point-" + options.drection + ".png";
        point.addClass("active-" + options.drection);
        point.html('<img src="' + imgSrc + '" alt=""/>');
        textBox.html('<div class="aha-tost-text">' + options.content + '</div>');

        //根据指向设置内部位置
        switch (options.drection) {
            case 'bottom':
                toastBox.append(textBox).append(point);
                toastBox.css({
                    "width": "17%"
                })
                toastBox.find(".aha-tost-point").css({
                    "float": "none",
                    "width": "100%",
                    "text-align": "center",
                    "height": "12.5vh"
                });
                toastBox.find(".aha-tost-point img").css({
                    "max-height": "100%"
                });
                textBox.css({
                    "width": "100%",
                    "margin-left": "0px"
                })
                break;
            case 'top':
                toastBox.append(point).append(textBox);
                toastBox.css({
                    "width": "17%"
                })
                toastBox.find(".aha-tost-point").css({
                    "float": "none",
                    "width": "100%",
                    "text-align": "center",
                    "height": "12.5vh"
                });
                toastBox.find(".aha-tost-point img").css({
                    "max-height": "100%"
                });
                textBox.css({
                    "width": "100%",
                    "margin-left": "0px"
                })
                break;
            case 'right':
                break;
            default:
                toastBox.append(point).append(textBox);
                break;
        }

        //根据type设置位置偏移
        switch (options.type) {
            case 'run':
                toastBox.find(".aha-tost-point").css("text-align", "left")
                break;
            default:
                break;
        }
        toastBox.css(options.pos);
        self.append(toastBox);
        self.show();
    }

    loadToast(options);
    if (typeof callback == "function") {
        callback();
    }
    return {
        next: function () {
            //self.find
        },
        setContent: function (content) {
            self.find(".aha-tost-text").html(content)
        },
        hide: function () {
            self.hide();
        },
        show: function () {
            self.show();
        },
        reload: function (params, reCallback) {
            if (params) {
                options.setPos = null;
                options = jQuery.extend(true, defaultOptions, params);
                loadToast(options);
            }
            if (typeof reCallback == "function") {
                reCallback();
            }
        }
    }
}
jQuery.fn.closeAhaToast = function () {
    jQuery.fn.ahaToastEvent.hide();
};
jQuery.fn.ahaTimeOut = null;

jQuery.fn.errorToast = (function () {
    var delay = 6000;
    return {
        show: function (content, time) {
            if (!jQuery.fn.ahaTimeOut) {
                clearTimeout(jQuery.fn.ahaTimeOut);
                jQuery.fn.ahaTimeOut = null;
            }
            jQuery(".error-tip-box span").html(content);
            jQuery(".error-tip-box").show();
            delay = time || delay;
            jQuery.fn.ahaTimeOut = setTimeout(function () {
                jQuery.fn.ahaTimeOut = null;
                jQuery(".error-tip-box").hide();
            }, delay);
        }
    }
})();

jQuery(document).on("click", ".error-tip-box .close", function () {
    jQuery(".error-tip-box").hide();
    clearTimeout(jQuery.fn.ahaTimeOut);
    jQuery.fn.ahaTimeOut = null;
});