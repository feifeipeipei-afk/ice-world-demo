function aha_random(min, max) {
    var random_num = parseInt(Math.random()*(max-min+1)+min,10);
    if(random_num == 0){
        random_num = parseInt(Math.random()*(100)+1,10);
    }
    return random_num;
}

var toolFunc = {
    setLocalStorage: function(key,value,exp){
        var curTime = new Date().getTime();
        var expTime = exp || 7*24*60*60*1000;
        localStorage.setItem(key,JSON.stringify({content:value,time:curTime,exp:expTime}));
    },
    getLocalStorage: function(key) {
        if(!key) return;
        var data2 = localStorage.getItem(key);
        if(data2){
            var dataObj = JSON.parse(data2);
            if (new Date().getTime() - dataObj.time>dataObj.exp) {
                localStorage.removeItem(key);
                console.log('信息已过期');
            }else{
                return dataObj.content;
            }
        }
    },
    changeLocationUrl: function(url){
        history.pushState({}, "", url);
    }
}

function getParam() {
    var res = {};
    location.search.substr(1).split('&').forEach(function(i){
        var j = i.split('=');
        res[j[0]]=j[1];
    });
    return res;
}