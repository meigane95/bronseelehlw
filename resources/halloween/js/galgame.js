

//galgame

var sceneList = [];
var charactorData = []; 
function galgame(name){
    var xmlDoc = loadXmlFile("./resources/halloween/config/"+name+".xml");
    sceneList = xmlDoc.getElementsByTagName("scene");

    var charactorList = xmlDoc.getElementsByTagName("charactor");
    for (var i=0; i < charactorList.length; i++){
        var newCharactor = {};
        newCharactor["name"] = charactorList[i].getAttribute("name");
        newCharactor["color"] = charactorList[i].getAttribute("color");
        charactorData.push(newCharactor);
    }
    $(".charactor-left").html(''); 
    $(".charactor-center").html(''); 
    $(".charactor-right").html(''); 
    $(".galgame").fadeIn();
    action(0,0);
}

function action(gotoScene,gotoAction){
    var thisScene = sceneList[gotoScene];
    if(gotoAction > thisScene.childNodes.length){
        gotoScene = gotoScene + 1;
        gotoAction = 1;
        var thisScene = sceneList[gotoScene];
    }
    //var thisEvent = 0;
    //
    var thisEvent = thisScene.childNodes[gotoAction];

    if(thisScene.getAttribute("background")){
        //
        if(thisScene.getAttribute("background") == "black" || thisScene.getAttribute("background") == "white"){
            $(".background").css("background", thisScene.getAttribute("background"));
        }
        else{
            var size = "100%";
            if(thisScene.getAttribute("size")){
                size = thisScene.getAttribute("size");
            }
            $(".background").css("background", "url("+base_url+"background/" + thisScene.getAttribute("background") + " ) white no-repeat"); 
            $(".background").css("background-size", size+" "+size);
            $(".background").css("background-position", "center ");
        }
    }
    if(thisEvent.nodeName == "#text"){
        action(gotoScene,Number(gotoAction)+1);
    }
    else if(thisEvent.nodeName == "shake"){
        var time = Number(thisEvent.getAttribute("time"));
        var id = thisEvent.getAttribute("id");
        $("."+id).addClass("shake");
        setTimeout('$(".'+id+'").removeClass("shake");',time);
        action(gotoScene,Number(gotoAction)+1);
    }
    else if(thisEvent.tagName == "text"){
        $(".dialog-chara").css("display","none");
        RefreshDialog(text(thisEvent),gotoScene,gotoAction);
        
    }
    else if(thisEvent.tagName == "speak"){
        $(".dialog-chara").css("display","block");
        $(".dialog-chara").html(thisEvent.getAttribute("chara"));
        RefreshDialog(text(thisEvent),gotoScene,gotoAction);
        if(timer_list.length == 1){
            //$(".galgame").attr('onclick','nextAction('+gotoScene+','+gotoAction+')');    
        }
    }
    else if(thisEvent.tagName == "choices"){
            
    }
    else if(thisEvent.tagName == "item"){
            
    }
    else if(thisEvent.tagName == "show"){
        var position = thisEvent.getAttribute("position"); 
        var chara = thisEvent.getAttribute("chara");
        var url = "url("+base_url+"chara/"+chara+".png) 50% 50% /auto 100%  no-repeat";
        var left = [];
        left["left"] = '-25';
        left["center"] = '0';
        left["right"] = '25';
        $(".charactor-"+position).html('<div style="margin-left:'+left[position]+'%;width:100%;height:100%;background: '+url+';"></div>');  
        action(gotoScene,Number(gotoAction)+1);       
           
    }
    else if(thisEvent.tagName == "move"){
        setTimeout(function(){
            var position = thisEvent.getAttribute("position"); 
            var distance = thisEvent.getAttribute("distance");
            var time = thisEvent.getAttribute("time");
            $(".charactor-"+position+" div").css('transition-duration',time+'ms');
            $(".charactor-"+position+" div").css('transform','translateX('+distance/2+'%)');
            action(gotoScene,Number(gotoAction)+1);
        },0.1);
    }
    else if(thisEvent.tagName == "hide"){
        if(thisEvent.getAttribute("time")){
            setTimeout('$(".charactor-'+thisEvent.getAttribute("position")+'").html("")',thisEvent.getAttribute("time"));
        }else{
            $(".charactor-" + thisEvent.getAttribute("position")).html("");
        }
        
        action(gotoScene,Number(gotoAction)+1);
    }
    else if(thisEvent.tagName == "end"){
        $(".galgame").fadeOut();
        setTimeout(thisEvent.getAttribute("type"),0);
        //$("."+thisEvent.getAttribute("type")).fadeIn();
        //initswiper();
        //$(".main").fadeIn();

    }
    else if(thisEvent.tagName == "goto"){
        changeScene();
        setTimeout("action("+thisEvent.getAttribute('goto')+",0);",500);
        
    }
    else if(thisEvent.tagName == "media"){
            
    }else if(thisEvent.tagName == "zoom"){
        var time = thisEvent.getAttribute('time');
        var scale = thisEvent.getAttribute('scale');
        var origin = "center";
        console.log(time+" "+scale+" "+origin);
        if(thisEvent.getAttribute('origin')){
            origin = thisEvent.getAttribute('origin');
        }
        $(".background").css("transform-origin",origin);
        $(".background").css("transition-duration",time+"ms");
        $(".background").css("transform","scale("+scale+","+scale+")");
        action(gotoScene,Number(gotoAction)+1);
            
    }
}

function nextAction(nowScene,nowAction){
    $(".galgame").attr('onclick','');
    action(nowScene,Number(nowAction)+1);
}
function RefreshDialog(dialog_text,gotoScene,gotoAction){
    $(".dialog-text").html(dialog_text);
    $(".dialog-text").autotype(gotoScene,gotoAction);
}
function changeScene(){
    $('.white').fadeIn(500,function(){$('.white').fadeOut()});
    $(".background").css("transition-duration","0ms");
    $(".background").css("transform","scale(1,1)");
    $(".background").css("transform-origin","center");
    /*
    $('.white').addClass('fadeInOut');
    setTimeout("$('.white').removeClass('fadeInOut');",1000);
    */
}


function loadXmlFile(xmlFile)//xmlFile 是xml文件的地址
{   
    var xmlDom = null;
    if (window.ActiveXObject)//IE浏览器中读取xml文件
    {
        xmlDom = new ActiveXObject("Microsoft.XMLDOM");
        xmlDom.async="false";
        xmlDom.load(xmlFile);
    }
    else if(document.implementation && document.implementation.createDocument)
    {
        //Firefox，Chrome 浏览器中读取xml文件 ,Chrome 需要开服务器才能访问
        var xmlhttp = new window.XMLHttpRequest();
        xmlhttp.open("GET", xmlFile, false);
        xmlhttp.send(null);
        xmlDom = xmlhttp.responseXML;
    }
    else
    {
        xmlDom = null;
    }
    return xmlDom;
}


var  timer_list = new Array();
timer_list[0]="0";
$.fn.autotype = function(gotoScene,gotoAction) {
    var $tt = $(this);
    var str = $tt.html();
    content=str;
    var index = 0;
    $(this).html('');
    timer_list[timer_list.length] = setInterval(function() {
        var current = str.substr(index, 1);
        if (current == '<') 
            index = str.indexOf('>', index) + 1;
        else 
            index++;
        $tt.html(str.substring(0, index));
                
        if (index >= str.length){
            for(i=1;i<timer_list.length;i++){
                clearInterval(timer_list[i]);
            }
            timer_list = new Array();
            timer_list[0]="0";
            $(".galgame").attr('onclick','nextAction('+gotoScene+','+gotoAction+')');
        }
    }, 20);
};

function text(e){ 
    var t=""; 
    e=e.childNodes || e;//如果传入的是元素，则继续遍历其子元素；否则假定它是一个数组 
    for(var i=0;i<e.length;i++){ 
        //如果不是元素，追回其文本值； 
        //否则，递归遍历所有元素的子节点； 
        t += e[i].nodeType != 1 ? e[i].nodeValue : text(e[i].childNodes); 
    } 
    return t; 
} 

function SetCookie(name,value)
{
    var Days = 30;
    var exp = new Date();
    exp.setTime(exp.getTime() + Days*24*60*60*1000);
    document.cookie = name + "="+ escape (value) + ";expires=" + exp.toGMTString();
}

///删除cookie
function DelCookie(name)
{
    var exp = new Date();
    exp.setTime(exp.getTime() - 1);
    var cval=getCookie(name);
    if(cval!=null) document.cookie= name + "="+cval+";expires="+exp.toGMTString();
}

//读取cookie
function GetCookie(name)
{
    var arr = document.cookie.match(new RegExp("(^| )"+name+"=([^;]*)(;|$)"));
    if(arr != null)
    return unescape(arr[2]);
    return null;
}


