var winWidth=0;
var winHeight=0;
var all_winWidth=0;
var all_winHeight=0;
var score = 0;
var param_str = window.location.search.substring(1);
var uid = GetQueryString("uid");

//var base_url = "http://static.event.mihoyo.com/halloween/";
var base_url = "./resources/halloween/";

window.onresize = function(){
   check_size();
}

window.onload = function(){
    check_size();
    initDialogue();
    score_real();
    initShare();
    pv("visit");
}

function check_size(){
    document.body.addEventListener('touchmove', function (event) {event.preventDefault();}, false);
    if (window.innerWidth)
    winWidth = window.innerWidth;
    else if ((document.body) && (document.body.clientWidth))
    winWidth = document.body.clientWidth;
    if (window.innerHeight)
    winHeight = window.innerHeight;
    else if ((document.body) && (document.body.clientHeight))
    winHeight = document.body.clientHeight;


    if (document.documentElement && document.documentElement.clientHeight && document.documentElement.clientWidth)
    {
        winHeight = document.documentElement.clientHeight;
        winWidth = document.documentElement.clientWidth;
    }

    if(winWidth<winHeight){
        $(".black").css("display", "none");
        $(".bottom").css("display", "");
    }else{
        $("html").css("font-size",$(window).width()/$(window).height()>(16/9)?($(window).height()/(9/16*$(window).width())*($(window).width()/736*16.1)+"px"):$(window).width()/736*16.1+"px");
        $(".bottom").css("display", "none");
        $(".black").css("display", "");
        if(winWidth/winHeight > 16/9){
            $(".frame").css("height",winHeight+"px");
            $(".frame").css("width",winHeight/9*16+"px");
            $(".black-t").css("width",(winWidth-$(".frame").width())/2+"px");
        }else{
            $(".frame").css("width",winWidth+"px");
            $(".frame").css("height",winWidth/16*9+"px");
        }
        $(".frame").css("left",($(".black").width()-$(".frame").width())/2+"px");
        $(".frame").css("top",($(".black").height()-$(".frame").height())/2+"px");
        
    }
}


function updateShare(content){}

function initShare(){}

var score = 0;
function score_real() {
 var s = document.getElementById("pingStar"),
  n = s.getElementsByTagName("li"),
  input = document.getElementById('startP'); //保存所选值
 clearAll = function () {
  for (var i = 0; i < n.length; i++) {
   n[i].className = '';
  }
 }
 for (var i = 0; i < n.length; i++) {
  n[i].onclick = function () {
   var q = this.getAttribute("rel");
   score=q;  
   clearAll();
   input.value = q;
   for (var i = 0; i < q; i++) {
    n[i].className = 'on';
   }
  }
  n[i].onmouseover = function () {
   var q = this.getAttribute("rel");
   clearAll();
   for (var i = 0; i < q; i++) {
    n[i].className = 'on';
   }
  }
  n[i].onmouseout = function () {
   clearAll();
   for (var i = 0; i < input.value; i++) {
    n[i].className = 'on';
   }
  }
 }
}


var now_note = 1;
var playing = 0;
function note(id){
    if(id == now_note){
        $(".up_note"+id).fadeOut(800);
        $(".down_note"+id+"_1").fadeIn(800);

        if(id !=3){
            play(id);
        }

        now_note++;
        if(now_note==5){
            $(".note_group1").fadeOut(800);
            $(".note_group2").fadeIn(800);
        }else if(now_note==9){
            $(".note_group2").fadeOut(800);
            $(".note_group3").fadeIn(800);
        }else if(now_note==13){
            
        }
    }else{
        $(".up_note"+id).html('<div class="x"></div>');
        $(".x").fadeIn(500,function(){
            setTimeout('$(".x").fadeOut(500,function(){$(".up_note'+id+'").html("");})',1000);
        });
    }
}

function play(id){
    var myVideo = document.getElementById('bgmusic')//获取video元素
    $("#bgmusic").attr("src",base_url+"stage1/music/"+id+".mp3");
    myVideo.play();
    var audioTimer = setInterval ( function () {
        if(myVideo.ended==true){
            clearInterval(audioTimer);
            if(id==12){
                $(".downmusic1").fadeIn(400,function(){$(".downmusic1").fadeOut(400)});
                now_note=1;//解密1结束
                $(".clear").fadeIn();
                setTimeout("play('Flute')",500);
            }else if(id=="Flute"){
                $(".stage1").fadeOut();
                $(".blackbg").fadeOut(800,function(){
                    $(".left").animate({left:"-100%"},3000,'linear');
                    $(".right1").animate({left:"100%"},3000,'linear');
                    setTimeout('$(".center").animate({left:"-100%"},3000,"linear");',800);
                    setTimeout('$(".right2").animate({left:"100%"},3000,"linear",function(){transform(2)});',800);
                });
            }
        }
    },100);
}

var maptime = 0;
function transform(id){
    if(id==1){
        allbgm(1);
        $(".stage1").fadeIn(800);
    }else if(id==2){
        allbgm(0);
        $(".animation").fadeIn(800);
        $(".dialogue").fadeIn(800);
        setTimeout('animation_n(1,"animation1");',800);
    }else if(id==3){
        $(".dialogue").fadeIn(800);
        setTimeout('dialogue(1,0);',800);

        maptime = setInterval(function() {
           $(".stage").css("background-position",(parseInt($(".stage").css("background-position"))-1)+"px");
        }, 30);
    }else if(id==4){
        initSpot(4);
    }

}

var time = 1000;
var animation_next = 1;

function animation_n(id,next){
    $(".animation"+id+" .line").attr("style","");
    $(".animation"+id).fadeIn(800);
    $(".animation"+id+" .spot").fadeIn(800,function(){});
    setTimeout("draw("+id+",'"+next+"')",800);

}
function draw(id,next){
    var time_m = 15;
    var time_key = 2500;
    switch(id){
        case 1:
            $(".animation1 .line1").animate({height:"4rem"},time,"linear",function(){
                $(".animation1 .line2").animate({width:"4rem"},time,"linear",function(){
                    $(".animation1 .line3").animate({width:"4.5rem"},time,"linear",function(){
                        $(".animation1 .line4").animate({height:"4rem"},time,"linear",function(){
                            $(".animation1 .line5").animate({height:"4rem"},time,"linear",function(){
                                $(".animation1 .line6").animate({height:"4rem"},time,"linear",function(){
                                    if(next == "animation" && animation_next==1){
                                        $(".animation1").fadeOut("800",function(){animation_n(2,"animation")} );
                                    }else if(next == "click"){
                                        $(".animation-1").fadeIn(300,function(){$(".animation-1").fadeOut()});
                                        setTimeout('galgame(3);$(".animation").fadeOut("800");',500);
                                    }else if(next == "animation1"){
                                        dialogue(0,0);
                                    }
                                });
                            });
                        });
                    });
                });
            });
            break;
        case 2:
            $(".animation2 .line1").animate({height:"4rem"},time,"linear",function(){
                $(".animation2 .line2").animate({height:"4rem"},time,"linear",function(){
                    $(".animation2 .line3").animate({height:"3.2rem"},time,"linear",function(){
                        $(".animation2 .line4").animate({width:"5rem"},time,"linear",function(){
                            $(".animation2 .line5").animate({height:"4rem"},time,"linear",function(){
                                if(next == "animation" && animation_next==1){
                                    $(".animation2").fadeOut("800",function(){animation_n(3,"animation")} );
                                }else if(next == "click"){
                                    $(".animation-1").fadeIn(300,function(){$(".animation-1").fadeOut()});
                                    
                                    var key = 0;
                                    var temptime= setInterval(function() {
                                       $(".stage").css("background-position",(parseInt($(".stage").css("background-position"))+1)+"px");
                                       key = key+time_m;
                                       if(key>time_key){
                                           clearInterval(temptime);
                                           initSpot(1);
                                       }
                                    }, time_m);
                                }
                            });
                        });
                    });
                });
            });
            break;
        case 3:
            $(".animation3 .line1").animate({height:"6rem"},time,"linear",function(){
                $(".animation3 .line2").animate({height:"6rem"},time,"linear",function(){
                    $(".animation3 .line3").animate({width:"4rem"},time,"linear",function(){
                        $(".animation3 .line4").animate({height:"2.6rem"},time,"linear",function(){
                            $(".animation3 .line5").animate({height:"2.7rem"},time,"linear",function(){
                                $(".animation3 .line6").animate({width:"4rem"},time,"linear",function(){
                                    if(next == "animation" && animation_next==1){
                                        $(".animation3").fadeOut("800",function(){animation_n(4,"animation")} );
                                    }else if(next == "click"){
                                        $(".animation-1").fadeIn(300,function(){$(".animation-1").fadeOut()});

                                        var key = 0;
                                        var temptime= setInterval(function() {
                                           $(".stage").css("background-position",(parseInt($(".stage").css("background-position"))+1)+"px");
                                           key = key+time_m;
                                           if(key>time_key){
                                               clearInterval(temptime);
                                               initSpot(2);
                                           }
                                        }, time_m);
                                    }
                                });
                            });
                        });
                    });
                });
            });
            break;
        case 4:
            $(".animation4 .line1").animate({width:"3.5rem"},time,"linear",function(){
                $(".animation4 .line2").animate({height:"3rem"},time,"linear",function(){
                    $(".animation4 .line3").animate({width:"2.8rem"},time,"linear",function(){
                        $(".animation4 .line4").animate({height:"11rem"},time*2,"linear",function(){
                            $(".animation4 .line5").animate({height:"5rem"},time,"linear",function(){
                                $(".animation4 .line6").animate({height:"5rem"},time,"linear",function(){
                                    if(next == "animation" && animation_next==1){
                                        $(".animation4").fadeOut("800",function(){animation_n(1,"animation")} );
                                    }else if(next == "click"){
                                        $(".animation-1").fadeIn(300,function(){$(".animation-1").fadeOut()});
                                        //setTimeout('$(".animation4").fadeOut("800");$(".animation3").fadeIn("800");',500);
                                        var key = 0;
                                        var temptime= setInterval(function() {
                                           $(".stage").css("background-position",(parseInt($(".stage").css("background-position"))+1)+"px");
                                           key = key+time_m;
                                           if(key>time_key){
                                               clearInterval(temptime);
                                               initSpot(3);
                                           }
                                        }, time_m);
                                    }
                                });
                            });
                        });
                    });
                });
            });
            break;
        
    }

}

var storyList = [];

function initDialogue(){
    var xmlDoc = loadXmlFile(base_url+"dialogue.xml");
    storyList = xmlDoc.getElementsByTagName("story");
}

function dialogue(id,current){
    var thisStory = storyList[id];
    if(current >= thisStory.childNodes.length){
        if(id==0){
            $(".dialogue").fadeOut();
            $(".animation1").fadeOut("800",function(){animation_n(2,"animation")} );
            $(".queue").animate({left:"0"},12000,"linear",function(){
                transform(3);
            });
        }else if(id==1){
            dialogue(2,0);
        }else if(id==2){
            clearInterval(maptime);
            galgame(2);
            $(".dialogue").fadeOut();
            animation_next=0;
            $(".spot").attr("style","");
            $(".line").attr("style","");
            $(".queue").css("display","none");
            $(".queue-1").css("display","block");
        }
        return;
    }

    var thisSpeak = thisStory.childNodes[current];
    if(thisSpeak.nodeName == "#text"){
        dialogue(id,Number(current)+1);
    }
    else if(thisSpeak.nodeName == "chara"){
        $(".black_chara").fadeIn();
        setTimeout('$(".black_chara").fadeOut(800,function(){dialogue('+id+','+(Number(current)+1)+');});',2500);

        //dialogue(id,Number(current)+1);
    }
    else if(thisSpeak.nodeName == "speak"){
        var chara = thisSpeak.getAttribute("chara");
        var content = text(thisSpeak);
        var time = text(thisSpeak).length*170;
        if(time<1000){
            time=1000;
        }
        $("."+chara).html("<p>"+content+"</p>");
        $("."+chara).fadeIn(800);
        setTimeout('$(".'+chara+'").fadeOut(800);dialogue('+id+','+(Number(current)+1)+');',time+800);
//        dialogue(id,Number(current)+1);
    }

}


var spot_config = [0,[1,7],[1,6],[1,6],[1,7]];
var notice = '<div class="notice"></div><div class="notice_half"></div>';
function initSpot(id){
    $(".animation1").fadeOut(800);
    $(".animation2").fadeOut(800);
    $(".animation3").fadeOut(800);
    $(".animation4").fadeOut(800);
    $(".animation"+id).fadeIn(800);
    $(".animation"+id+" .spot").attr("style","");
    $(".animation"+id+" .line").attr("style","");
    $(".animation"+id+" #smallspot1").html(notice);
}
function spot(id,current){
    if(current == spot_config[id][0]){
        $(".animation"+id+" .spot"+current).fadeIn();
        $(".animation"+id+" #smallspot"+current).html("");
        $(".animation"+id+" #smallspot"+(current+1)).html(notice);
        if(current == spot_config[id][1]){
            animation_n(id,"click");
        }
        spot_config[id][0]++;
    }
}


function start(){
    galgame(1);
    allbgm(0);
    $(".index").fadeOut();
    $(".stage").fadeIn();
}

function getaward(){
    $(".getaward").fadeIn();
}

function allbgm(video_id){
    var myVideo = document.getElementById('allbgm')//获取video元素
    if(video_id==0){
        myVideo.play();
    }else if(video_id==1){
        myVideo.pause();
    }
}