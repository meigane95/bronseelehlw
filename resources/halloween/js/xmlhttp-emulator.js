xmlData = {
	"./resources/halloween/dialogue.xml":`<data>
	<story id="0">
		<speak chara="left-d" name="希尔">唔！我能感觉到，这片森林里流动着一股很强的魔法波动。</speak>
		<speak chara="right-d" name="布">嗯，看来我们要多加小心了。</speak>
		<speak chara="left-d" name="希尔">布洛妮娅姐姐，快看！这些飞舞的光点。</speak>
		<speak chara="right-d" name="布">这个连起来的形状是……音符？</speak>
		<speak chara="left-d" name="希尔">这是用魔法连成的音符。可是这些不一样的音符到底意味着什么呢……</speak>
	</story>
	<story id="1">
		<speak chara="right-d" name="布">这个声音是？！</speak>
		<speak chara="left-d" name="希尔">是笛子的声音呢。啊，布洛妮娅姐姐，你看前面。</speak>
		<speak chara="right-d" name="布">！</speak>
		<speak chara="left-d" name="希尔">那些难道就是村子里消失的孩子们？</speak>
		<speak chara="right-d" name="布">嗯，除此之外也不会有别的在深夜的森林里徘徊的孩子们了吧。不过，他们的状态看起来不太对劲……</speak>
		<speak chara="left-d" name="希尔">前面那有个看起来有点奇怪的家伙，他在使用魔力控制孩子们呢。</speak>
		<speak chara="right-d" name="布">原来如此。不过竟然能操纵他人……这究竟是什么人呢？我们先跟上观察一下情况吧。</speak>
		<speak chara="left-d" name="希尔">好</speak>
	</story>
	<story id="2">
		<speak chara="right-d" name="布">奇怪。</speak>
		<speak chara="left-d" name="希尔">布洛妮娅姐姐？</speak>
		<speak chara="right-d" name="布">队伍末尾那两个孩子……似乎在哪里见过呢？</speak>
		<chara></chara>
		<speak chara="left-d" name="希尔">是吗？希儿似乎完全不认识他们呢。</speak>
		<speak chara="right-d" name="布">大概是我记错了吧。没关系，我们继续前进吧。</speak>
	</story>
</data>`,
	"./resources/halloween/config/1.xml":`<data>
    <config>
        <ratio>1.7777777</ratio>
    </config>
    <charactors>

    </charactors>
    <story title="meiplus">
	    <scene id="0" background="wasteland.jpg" >
		    <text>离开了糖果的奇妙世界，希儿和布洛妮娅踏上了新的旅途。</text>
		    <show chara="seele" position="left"/>
			<show chara="bronya" position="right"/>
		    <speak chara="希儿">这一段路上都是荒无人烟的呢。原来旅人的生活是这么寂寞的吗？</speak>
			<speak chara="布洛妮娅">我看到前面似乎有一片灯光，大概不远处就是小镇了。</speak>
			<speak chara="希儿">哇！真的呢！走了这么久了，不如今晚先到那里休息一下吧。</speak>
			<hide position="left"/>
			<hide position="right"/>
            <goto goto="1" /> 
        </scene>
		
		<scene id="1" background="town.jpg" >
		    <show chara="bronya" position="left"/>
			<speak chara="布洛妮娅">每家门前似乎都装饰得很有童话的气氛呢，难道今天是什么特殊的日子吗？</speak>
			<show chara="seele" position="right"/>
			<speak chara="希儿">啊，一直在赶路我都差点忘记了。今天是万圣节哦！</speak>
			<move position="right" distance="-20" time="1000"/>
			<speak chara="希儿">不过好奇怪啊……明明是张灯结彩的氛围，人们的表情却都很着急的样子。</speak>
			<speak chara="布洛妮娅">是的，最重要的是……这里，一个孩子都没看见呢。</speak>
			<speak chara="希儿">嗯，的确令人怀疑。诶，那里站着一个老爷爷，我们去问问吧。</speak>
			<hide position="left"/>
			<hide position="right"/>
            <goto goto="2" /> 
        </scene>
		
		<scene id="2" background="1.jpg" >
			<text>从镇长那里，两人得知，原来在万圣节前夜，小镇里的孩子们全都不见了。</text>
            <goto goto="3" /> 
        </scene>
			
		<scene id="3" background="2.jpg" >
			<text>在镇长的请求下，勇者和她的伙伴决定帮助居民们调查真相，救回消失的孩子们。</text>
            <goto goto="4" /> 
        </scene>
		
		<scene id="4" background="forest_road.jpg" >
		    <show chara="bronya" position="center"/>
			<speak chara="布洛妮娅">唔……不过究竟是谁把孩子们带走的呢……不知道这附近能不能查到什么线索呢。</speak>
			<hide position="center"/>
			<show chara="seele" position="center"/>
			<speak chara="希儿">不用担心，布洛妮娅姐姐。虽然气息很微弱，但我还是能感觉到这里有魔法残留的痕迹。</speak>
			<move position="center" distance="25" time="1000"/>
			<show chara="bronya" position="left"/>
			<speak chara="布洛妮娅">魔法……吗。听起果然来像是万圣节会发生的事情呢。</speak>
			<shake time="500" id="charactor-center" />
			<speak chara="希儿">布洛妮娅姐姐，你看这里的树。</speak>
			<speak chara="布洛妮娅">唔……明明小镇外的树丛都很茂密，但镇上的树外表看起来都不怎么精神呢。</speak>
			<speak chara="希儿">没错，这是被睡眠魔法影响的结果。昨晚有人在小镇里对这里的居民们使用了这种魔法，于是大家都陷入了昏睡。</speak>
			<speak chara="布洛妮娅">不愧是希儿呢。接下来沿着这股魔法的气息就能找到失踪的孩子们了吧。</speak>
			<hide position="left"/>
			<shake time="500" id="charactor-center" />
			<speak chara="希儿">嗯！这股气息似乎是向西边延伸了，我们朝那个方向找找看吧。</speak>
			<move position="center" distance="100" time="2000"/>
			<hide position="center"/>
            <goto goto="5" /> 
        </scene>

        <scene id="5" background="forest.jpg" >
			<show chara="bronya" position="left"/>
			<speak chara="布洛妮娅">这里的道路似乎被音乐的魔法封印住了……</speak>
			<show chara="seele" position="right"/>
			<speak chara="希儿">唔……这些飘散的音符应该就是通完森林深处的线索吧？</speak>
			<speak chara="布洛妮娅">我明白了！只要按照下面的这个乐谱里音符的顺序，把空中飘散的音符组合成曲子……</speak>
			<speak chara="希儿">原来如此！音符组成的音乐就是解开魔法的钥匙……那我们快开始吧！</speak>
			<hide position="left"/>
			<hide position="right"/>
            <end id="1" type="transform(1)" />
        </scene>
    </story>
</data>`,
	"./resources/halloween/config/2.xml":`<data>
    <config>
        <ratio>1.7777777</ratio>
    </config>
    <charactors>

    </charactors>
    <story title="meiplus">
	    <scene id="0" background="forest.jpg" >
		    <show chara="bronya" position="center"/>
			<shake time="500" id="charactor-center" />
			<speak chara="布洛妮娅">音符变暗了……难道说？！</speak>
			<hide position="center"/>
			<show chara="flute" position="right"/>
			<show chara="seele" position="left"/>
			<speak chara="吹笛人">……嗯，这是因为我的魔法在流逝，已经不能维持这个森林的通路了……</speak>
			<speak chara="希儿">糟糕，如果不快点离开这里的话！</speak>
			<speak chara="吹笛人">没有时间解释来龙去脉了，如果不快点打开回去的道路，大家就只能永远留在森林里了。</speak>
			<hide position="left"/>
			<speak chara="吹笛人">请你们点亮森林的道路，帮助这些孩子们回到小镇吧。</speak>
			<show chara="bronya" position="left"/>
			<move position="left" distance="10" time="500"/>
			<speak chara="布洛妮娅">你也快跟上我们——</speak>
			<speak chara="吹笛人">呜……</speak>
			<hide position="right"/>
			<show chara="seele" position="right"/>
			<speak chara="希儿">看来是力量耗尽了……总之先带上她一起，离开这个地方！</speak>
			<hide position="center"/>
			<hide position="right"/>
            <goto goto="1" /> 
        </scene>

        <scene id="1" background="forest.jpg" >
		    <show chara="flute" position="left"/>
			<speak chara="吹笛人">我用魔法封锁了每一段路的入口……</speak>
			<show chara="seele" position="right"/>
			<speak chara="希儿">就是我们刚刚一路上看到的音符吗？</speak>
			<speak chara="吹笛人">没……没错……只要把它闪烁的节点一一点亮，就能解开魔法的封印……</speak>
			<speak chara="希儿">嗯！别担心，我们一定可以离开这里的。</speak>
			<speak chara="吹笛人">拜托你们了……</speak>
			<hide position="left"/>
			<hide position="right"/>
            <end id="1" type="transform(4)"/>
        </scene>
    </story>
</data>`,
	"./resources/halloween/config/3.xml":`<data>
    <config>
        <ratio>1.7777777</ratio>
    </config>
    <charactors>

    </charactors>
    <story title="meiplus">
	    <scene id="0" background="forest_road.jpg" >
		    <show chara="bronya" position="left"/>
			<show chara="seele" position="right"/>
			<speak chara="布洛妮娅">好险，终于找到路了。希儿，你没事吧？</speak>
			<speak chara="希儿">嗯，没事。不过……你现在可以告诉我们这到底是怎么回事了吗？</speak>
			<hide position="left"/>
			<hide position="right"/>
			<hide position="center"/>
            <goto goto="1" /> 
        </scene>
		
		<scene id="1" background="town_bw.jpg" >
		    <show chara="flute" position="center"/>
			<speak chara="吹笛人">……我是一个四处游历的旅人。因为我有着神奇的魔力，所以希望能在四处旅行的过程中让这份魔力帮助一些需要的人们。</speak>
			<speak chara="吹笛人">前几天我路过这个小镇，发现这里的人们都在被鼠疫困扰着。出于好心，我使用魔法把老鼠们引走了，希望大家能度过一个快乐的万圣节……</speak>
            <goto goto="2" /> 
        </scene>
		
		<scene id="2" background="forest_road.jpg">
		    <show chara="seele" position="center"/>
			<speak chara="希儿">那你为什么要把孩子们带到森林里去呢？</speak>
	        <hide position="center"/>
			<show chara="flute" position="left"/>
			<show chara="bronya" position="right"/>
			<speak chara="吹笛人">我用魔法帮助居民们解决了困难，他们却反而开始怀疑我，认为也是我使用魔法把鼠疫引到这里的。</speak>
			<speak chara="布洛妮娅">大概是因为镇上的人从未见过魔法，所以想当然地把它想成了可怕的东西吧。</speak>
			<speak chara="吹笛人">也许吧。总之，他们在招待我的宴席中下了毒，希望能抑制住我的魔法，所以我决定教训一下这些恩将仇报的人。</speak>
			<speak chara="布洛妮娅">原来如此，所以你才带走了他们的孩子。</speak>
			<speak chara="吹笛人">但我本意并不想伤害这些孩子，只是想吓唬一下镇上的居民们，给他们一个教训而已。只是我没有意料到毒性对魔力产生了影响……</speak>
			<hide position="right"/>
			<show chara="seele" position="right"/>
			<speak chara="希儿">刚刚森林里你的魔力波动得很厉害，就是因为中了毒的原因吗。</speak>
			<speak chara="吹笛人">没错，我的魔力来源于自己的生命力，因为中毒导致身体虚弱，所以魔力才会随之流失……不过还是要谢谢你们，帮助我和孩子们脱离险境。</speak>
			<hide position="left"/>
			<show chara="bronya" position="left"/>
			<speak chara="布洛妮娅">因为我们也和你一样，希望能为有需要的人们贡献一些自己的力量啊……</speak>
			<speak chara="希儿">总之，我们先把孩子们送回小镇去，帮助大家解开这次的误会吧。</speak>
			<hide position="right"/>
			<show chara="flute" position="right"/>
			<speak chara="吹笛人">……谢谢</speak>
			<speak chara="布洛妮娅">真是令人难忘的万圣之夜呢。</speak>
            <goto goto="3" /> 
        </scene>
        <scene id="3" background="livingroom.jpg" >
        	<hide position="left"/>
			<hide position="right"/>
			<hide position="center"/>
			<show chara="mei" position="center"/>
		    <speak chara="芽衣">琪亚娜，快醒醒。睡在这里是想感冒吗？</speak>	
			<move position="center" distance="-50" time="1000"/>
			<show chara="kiana" position="right"/>
		    <speak chara="琪亚娜">唔……真好听……笛子……可以再吹一曲吗……</speak>
			<shake time="500" id="charactor-right" />
			<speak chara="琪亚娜">咦……？芽衣学姐？奇怪，我明明还在一片森林里……那个吹笛子很好听的人呢？</speak>
			<speak chara="芽衣">呃……你是在做梦吧……</speak>
			<speak chara="琪亚娜">才不是呢，刚刚德丽莎也和我在一起的！对吧？</speak>
			<hide position="right"/>
			<hide position="center"/>
			<show chara="teresa" position="center"/>
			<shake time="500" id="charactor-center" />
			<speak chara="德丽莎">够了！不要把别人扯到你的妄想里去啊！小孩子不要熬夜，快回房间去。</speak>
			<move position="center" distance="50" time="1000"/>
			<show chara="kiana" position="left"/>
			<speak chara="琪亚娜">诶？因为猜拳输掉答应陪我通宵玩的人是谁啊？难道……堂堂学园长也学会耍赖了么。</speak>
			<speak chara="德丽莎">陪你通宵玩不是说要和你玩奇怪的召唤游戏被带到不认识的地方去差点回不来啊！</speak>
			<move position="left" distance="20" time="500"/>
			<speak chara="琪亚娜">好好好……那接下来我们来玩中国的笔仙吧。</speak>
			<shake time="500" id="charactor-center" />
			<speak chara="德丽莎">好好听人说话啊喂！</speak>
            <end id="1" type="getaward()" />
        </scene>
		
    </story>
</data>`
}

function loadXmlFile(xmlFile)//xmlFile 是xml文件的地址
{   
	console.log("xmlhttp-emulator: Loading "+xmlFile);
    let xmlDom = null;
	let parser = new DOMParser();
	xmlDom = parser.parseFromString(xmlData[xmlFile],"text/xml");
	return xmlDom;
}
