/* 321聖經講義 · 記在心裡（mem321.js，歷代志下）
   把「讀過」變成「記住」：每章一頁記憶練習（一句帶走、三字訣、一幅畫面、闔上回想、對我說話、今天就做、講給一個人），
   再加首頁的「今日複習」——到期的卡片隔 1、3、7、21、60 天各回想一次，答得好間隔拉長，忘了就從頭來。
   資料只存在這支手機（S.mem）。與主程式共用 $、esc、S、save、toast、R、go、render、meta、speak；題目沿用 assess321.js 的 PHP_ASSESS。 */
const MEM_IV = [1, 3, 7, 21, 60];          /* 第幾次答對之後，隔幾天再複習 */
const MEM_MAX = 12;                         /* 一天最多幾張，約三分鐘 */
const MEM_BANK = {
  1: { ask: ["神向所羅門顯現，對他說甚麼？",7,7], cloze: ["神向所羅門顯現","你可以求"],
       keys: [["祭","所羅門在銅壇上獻一千犧牲為燔祭","1:3–6"],["求","神說你可以求，所羅門求智慧聰明","1:7–10"],["賜","神賜智慧聰明，也賜資財、豐富、尊榮","1:11–12"]],
       pic: "夜裡一座帳幕，帳幕外一位年輕的王舉起雙手；他手中的空碗裡，落進一盞燈，旁邊的金銀都自己堆了過來。" },
  2: { ask: ["天和天上的天，怎麼樣？",6,6], cloze: ["天上的天","我是誰"],
       keys: [["意","所羅門定意要為耶和華的名建造殿宇","2:1–5"],["匠","求希蘭差一個巧匠來，一同做工","2:7–16"],["謙","天和天上的天尚且不足，我是誰","2:6"]],
       pic: "一位年輕的王站在一堆木頭與石頭前，抬頭看見無邊的天空；他手裡的小錘子，輕輕放下。" },
  3: { ask: ["所羅門就在哪一座山上，開工建造耶和華的殿？",1,1], cloze: ["摩利亞山","阿珥楠的禾場"],
       keys: [["山","在摩利亞山上、大衛所指定的地方開工","3:1–2"],["金","殿與至聖所貼上精金，雕刻基路伯","3:3–14"],["柱","殿前兩根柱子：雅斤與波阿斯","3:15–17"]],
       pic: "一座小山，山頂有一塊打麥的平地；平地上一座殿，殿前兩根高柱，一根寫著雅斤，一根寫著波阿斯。" },
  4: { ask: ["銅海是為誰沐浴的？",6,6], cloze: ["十個盆","沐浴"],
       keys: [["壇","銅壇長二十肘，寬二十肘，高十肘","4:1"],["海","銅海由十二隻銅牛馱著，是為祭司沐浴的","4:2–6"],["燈","十個金燈臺，與金壇、陳設餅的桌子","4:7–22"]],
       pic: "一個大水盆，由十二隻牛撐著；盆邊站著一位祭司低頭洗手，旁邊的燈臺閃著金光。" },
  5: { ask: ["吹號的、歌唱的怎樣讚美感謝耶和華？",13,13], cloze: ["聲合為一","讚美感謝"],
       keys: [["櫃","約櫃被抬進至聖所，放在基路伯的翅膀底下","5:1–10"],["聲","吹號的、歌唱的一齊發聲，聲合為一","5:11–13"],["光","耶和華的榮光充滿了殿，祭司不能站立供職","5:13–14"]],
       pic: "一個金色的櫃，兩隻翅膀遮著；殿裡一首歌像河一樣流動，雲霧充滿，人們都低下了頭。" },
  6: { ask: ["你僕人和你民以色列向此處祈禱的時候，求你怎樣？",21,21], cloze: ["垂聽","赦免"],
       keys: [["約","神親口應許，親手成就，與大衛立約","6:4–17"],["禱","天和天上的天尚且不足，求神垂聽祈禱","6:18–40"],["赦","求神從天上垂聽而赦免","6:21–39"]],
       pic: "一位王跪在高臺上，雙手舉向天；一道光從天上照下，碰到地上人們低下的頭。" },
  7: { ask: ["這稱為我名下的子民，若是自卑、禱告、尋求，神必怎樣？",14,14], cloze: ["自卑","醫治他們的地"],
       keys: [["火","祈禱已畢，有火從天上降下來，燒盡燔祭","7:1–10"],["光","耶和華的榮光充滿了殿，眾人俯伏稱謝","7:1–3"],["轉","自卑、禱告、尋求我的面、轉離惡行","7:11–22"]],
       pic: "一座殿上，一團火從天落下；殿前人們低下頭，手裡拿著一把小鑰匙，要把鎖著的什麼打開。" },
  8: { ask: ["所羅門建造耶和華的殿，從立根基到成功的日子，怎樣？",16,16], cloze: ["立根基","全然完畢"],
       keys: [["築","所羅門建造耶和華殿和王宮，二十年才完畢","8:1–10"],["祭","一年三節，照摩西的吩咐獻祭","8:12–15"],["成","耶和華的殿全然完畢","8:16"]],
       pic: "一座殿，從地基到屋頂，一層一層地長高；旁邊的牆上，劃了二十道記號。" },
  9: { ask: ["示巴女王說：我先不信那些話，及至我來怎樣，才知道你的大智慧？",6,6], cloze: ["親眼見","不到一半"],
       keys: [["問","示巴女王用難解的話試問所羅門","9:1–2"],["見","親眼見了才知道，人所告訴的不到一半","9:3–12"],["終","所羅門在耶路撒冷作王共四十年","9:13–31"]],
       pic: "一位遠道而來的女王，駱駝上馱著香料；她站在一座大殿的臺階上，張大了眼睛，手按在胸口。" },
  10: { ask: ["老年人對羅波安說：王若怎樣，他們就永遠作王的僕人？",7,7], cloze: ["恩待","好話"],
       keys: [["老","老年人勸王恩待這民，用好話回覆他們","10:1–7"],["少","羅波安不用老年人的主意，用少年人的主意回覆","10:8–15"],["分","以色列眾民說：我們與大衛有什麼分兒呢","10:16–19"]],
       pic: "一位年輕的王坐在高位，左右兩邊各站著一群人，一邊白髮、一邊少年；王的手，指向了少年人那邊。" },
  11: { ask: ["以色列各支派中，凡立定心意尋求耶和華的，都隨從誰，來到耶路撒冷祭祀？",16,16], cloze: ["立定心意","隨從利未人"],
       keys: [["聽","聽從耶和華的話，不去與弟兄爭戰","11:1–4"],["城","羅波安在猶大修築堅固的城邑","11:5–12"],["歸","祭司、利未人與立定心意的人歸向耶路撒冷","11:13–17"]],
       pic: "一支準備出征的軍隊在路口停住，轉身回家；另一條路上，有人帶著行李，朝著一座殿走去。" },
  12: { ask: ["王自卑的時候，耶和華的怒氣怎樣？",12,12], cloze: ["自卑","怒氣就轉消"],
       keys: [["棄","羅波安強盛的時候，離棄耶和華的律法","12:1–4"],["卑","王與眾首領自卑說：耶和華是公義的","12:5–8、12"],["盾","金盾牌被奪去，只能用銅盾牌代替","12:9–11"]],
       pic: "一位王的手裡原來握著一面金盾，後來被換成銅盾；他低下的頭上，有一道光靜靜落下。" },
  13: { ask: ["猶大人得勝，是因倚靠誰？",18,18], cloze: ["猶大人得勝","倚靠"],
       keys: [["約","耶和華立鹽約，將國永遠賜給大衛和他的子孫","13:1–12"],["呼","猶大人前後受敵，就呼求耶和華，祭司吹號","13:13–15"],["靠","猶大人得勝，是因倚靠耶和華","13:16–22"]],
       pic: "一個人站在山上高聲說話，山下兩支軍隊對峙；前後被包圍的一邊，有人仰頭，手中的號角朝著天空。" },
  14: { ask: ["亞撒呼求耶和華，說惟有誰能幫助軟弱的，勝過強盛的？",11,11], cloze: ["惟有你能幫助軟弱的","勝過強盛的"],
       keys: [["善","亞撒行耶和華眼中看為善為正的事","14:1–5"],["尋","我們既尋求他，他就賜我們四境平安","14:6–8"],["呼","亞撒呼求：惟有你能幫助軟弱的，勝過強盛的","14:9–15"]],
       pic: "一個小小的人站在大軍面前，雙手舉起；他的影子被拉得很長，影子後面站著一位看不見的大手。" },
  15: { ask: ["亞撒利雅說：你們若尋求他，就必怎樣？若離棄他，又怎樣？",2,2], cloze: ["尋求他","離棄他"],
       keys: [["靈","神的靈感動亞撒利雅向亞撒說話","15:1–7"],["尋","盡心盡性地尋求耶和華，耶和華就被他們尋見","15:8–15"],["誠","亞撒的心一生誠實","15:16–19"]],
       pic: "一道風從山上吹下來，吹動一位王的衣角；他面前攤開一卷書，書旁邊有一顆跳動的心。" },
  16: { ask: ["耶和華的眼目遍察全地，要顯大能幫助甚麼樣的人？",9,9], cloze: ["眼目遍察全地","心存誠實"],
       keys: [["銀","亞撒拿府庫的金銀送給亞蘭王，求他幫助","16:1–6"],["眼","耶和華的眼目遍察全地，要幫助心存誠實的人","16:7–9"],["醫","病的時候沒有求耶和華，只求醫生","16:10–14"]],
       pic: "一個人手捧著殿裡拿出來的金銀，遞向遠方的王；頭頂上有一雙巨大的眼睛，靜靜看著他。" },
  17: { ask: ["他們帶著甚麼，走遍猶大各城教訓百姓？",9,9], cloze: ["律法書","教訓百姓"],
       keys: [["同","耶和華與約沙法同在，因他行大衛初行的道","17:1–6"],["教","差遣臣子與利未人，帶著律法書教訓百姓","17:7–9"],["懼","四圍的列國甚恐懼，不敢與約沙法爭戰","17:10–19"]],
       pic: "一群人背著一卷卷的書，沿著一條路走進一座座小城；每座城的門口，都有人伸出手來接。" },
  18: { ask: ["米該雅說：我指著永生的耶和華起誓，我的神說什麼，我就怎樣？",13,13], cloze: ["永生的耶和華","我就說什麼"],
       keys: [["問","約沙法說：請你先求問耶和華","18:1–7"],["眾","四百先知一口同音說吉言","18:8–11"],["誠","米該雅說：我的神說什麼，我就說什麼","18:12–27"]],
       pic: "一排穿朝服的人一起舉手；旁邊一個人站得很直，手裡拿著一卷小小的書，嘴邊有一道光。" },
  19: { ask: ["約沙法對審判官說：你們判斷不是為人，乃是為誰？",6,6], cloze: ["為耶和華","他必與你們同在"],
       keys: [["尋","約沙法從國中除掉木偶，立定心意尋求神","19:1–4"],["官","在各堅固城設立審判官","19:5–7"],["謹","辦事應當謹慎，敬畏耶和華，忠心誠實","19:6–11"]],
       pic: "一座城門口，一位審判官坐在一張椅子上，椅子旁邊有一面天平，天平的上方，有一隻看不見的手扶著。" },
  20: { ask: ["約沙法禱告說：我們無力抵擋大軍，也不知道怎樣行，我們的眼目單怎樣？",12,12], cloze: ["無力抵擋","單仰望你"],
       keys: [["懼","約沙法便懼怕，定意尋求耶和華，宣告禁食","20:1–4"],["仰","我們的眼目單仰望你；勝敗不在乎你們，乃在乎神","20:5–19"],["歌","歌唱的人走在軍前讚美，耶和華使他們戰勝","20:20–30"]],
       pic: "一條山谷，谷口一群人站著；走在最前面的不是兵，是一排穿白衣唱歌的人。" },
  21: { ask: ["耶和華卻因自己與大衛所立的約，不肯滅大衛的家，照他所應許的，永遠賜甚麼？",7,7], cloze: ["所立的約","燈光"],
       keys: [["道","約蘭行以色列諸王的道，與亞哈家一樣","21:1–6"],["約","耶和華因與大衛所立的約，不肯滅大衛的家","21:7"],["燈","永遠賜燈光與大衛和他的子孫","21:7"]],
       pic: "一個房間裡，一盞小小的油燈被黑影圍著；影子很大，燈很小，卻一直沒有熄滅。" },
  22: { ask: ["約阿施和她們一同藏在神殿裡幾年？",12,12], cloze: ["神殿裡","六年"],
       keys: [["謀","亞哈謝聽從亞哈家的計謀，行惡","22:1–9"],["藏","約示巴把約阿施偷出來，藏在臥房與神殿裡","22:10–12"],["篡","亞她利雅篡了國位","22:12"]],
       pic: "一個小孩被一雙手輕輕抱起，藏進一間小屋；屋外，一位王座上的人，眼睛四處找著什麼。" },
  23: { ask: ["耶何耶大與眾民和王立約，都要作甚麼？",16,16], cloze: ["立約","耶和華的民"],
       keys: [["立","耶何耶大領王子出來，給他戴上冠冕，立他作王","23:1–11"],["書","把律法書交給王","23:11"],["約","與眾民和王立約，都要作耶和華的民","23:16–21"]],
       pic: "一位年幼的王戴著大大的冠冕，手裡捧著一卷書；一位白髮的祭司站在他旁邊，扶著他的肩。" },
  24: { ask: ["神仍遣先知引導他們歸向耶和華，這先知警戒他們，他們卻怎樣？",19,19], cloze: ["遣先知","不肯聽"],
       keys: [["修","約阿施重修耶和華的殿，眾人歡喜捐獻","24:1–14"],["離","耶何耶大死後，首領們離棄耶和華的殿","24:15–18"],["警","神遣先知警戒他們，他們卻不肯聽","24:19–27"]],
       pic: "一棵樹靠著一根木杆長大；杆子被抽走後，樹被風吹得歪向一邊，旁邊有一隻手還想扶住它。" },
  25: { ask: ["神人回答亞瑪謝：耶和華能把甚麼賜給你？",9,9], cloze: ["一百他連得","更多的賜給你"],
       keys: [["專","亞瑪謝行正事，只是心不專誠","25:1–4"],["銀","花了一百他連得銀子，神人說耶和華能把更多的賜給你","25:5–10"],["像","殺了以東人，卻把西珥的神像帶回來拜","25:11–16"]],
       pic: "一個人手裡握著一袋銀子，另一隻手伸向天上；腳邊的地上，一座小小的神像，被他踩在影子下。" },
  26: { ask: ["烏西雅尋求耶和華，神就怎樣？",5,5], cloze: ["尋求耶和華","亨通"],
       keys: [["尋","烏西雅定意尋求神，神就使他亨通","26:1–5"],["強","得了非常的幫助，甚是強盛，名聲傳到遠方","26:6–15"],["傲","他既強盛，就心高氣傲，進殿要燒香","26:16–23"]],
       pic: "一座塔越蓋越高，頂端站著一個小人，伸手去碰雲；塔的底下，有一雙大手托著。" },
  27: { ask: ["約坦怎樣，以致日漸強盛？",6,6], cloze: ["行正道","日漸強盛"],
       keys: [["正","約坦行耶和華眼中看為正的事","27:1–2"],["建","建立殿的上門，建造城邑與營寨","27:3–4"],["強","在耶和華面前行正道，以致日漸強盛","27:5–9"]],
       pic: "一個人走在一條很直的路上，路兩旁有樹與樓；他的肩上，有一小盞燈一直亮著。" },
  28: { ask: ["這亞哈斯王在急難的時候怎樣？",22,22], cloze: ["急難的時候","越發得罪"],
       keys: [["偶","亞哈斯行以色列諸王的道，鑄造巴力的像","28:1–8"],["釋","先知俄德與以法蓮的族長，使被擄的人得釋放","28:9–15"],["越","亞哈斯在急難的時候，越發得罪耶和華","28:16–27"]],
       pic: "一個人在黑暗裡越走越遠；路旁一群人給赤身的披上衣服，送他們走向另一個方向。" },
  29: { ask: ["希西家元年正月，做了甚麼？",3,3], cloze: ["開了","重新修理"],
       keys: [["開","元年正月，希西家開了耶和華殿的門，重新修理","29:1–3"],["潔","召集祭司和利未人，潔淨自己，潔淨殿","29:4–19"],["歌","獻祭的時候，唱讚美耶和華的歌，用號相和","29:20–36"]],
       pic: "一扇很久沒開的大門，被一雙手推開；灰塵在光裡飛起，門裡一排人在掃地，有人已經開始唱歌。" },
  30: { ask: ["你們若轉向耶和華，他必怎樣？",9,9], cloze: ["恩典","轉向他"],
       keys: [["信","希西家寫信邀請以色列人到耶路撒冷守逾越節","30:1–12"],["轉","你們若轉向耶和華，他必不轉臉不顧你們","30:6–9"],["喜","在耶路撒冷大有喜樂，守節七日又七日","30:13–27"]],
       pic: "一個驛卒背著一個小包，跑過一座座城；有人笑，有人停下腳步，把頭抬起。" },
  31: { ask: ["凡他所行的，無論辦神殿的事、遵律法守誡命、尋求他的神，都怎樣？",21,21], cloze: ["尋求他的神","盡心去行"],
       keys: [["毀","打碎柱像，砍斷木偶，拆毀邱壇祭壇","31:1"],["獻","初熟的五穀、新酒、油、蜜和十分之一，多多送來","31:2–12"],["盡","希西家盡心去行，無不亨通","31:20–21"]],
       pic: "一堆又一堆的穀物、油與蜜，像小山一樣堆在殿旁；一位王低頭看著，手心放在胸口。" },
  32: { ask: ["與他們同在的是甚麼？與我們同在的是誰？",8,8], cloze: ["肉臂","為我們爭戰"],
       keys: [["備","希西家塞住泉源，修築城牆，製造軍器","32:1–6"],["大","與我們同在的，比與他們同在的更大","32:7–23"],["卑","希西家覺得心裡驕傲，就一同自卑","32:24–33"]],
       pic: "一座被圍的城，城牆上有人舉起一面小小的旗；城外的大軍後面，有一位看不見的大手。" },
  33: { ask: ["瑪拿西在急難的時候，怎樣懇求耶和華？",12,12], cloze: ["極其自卑","惟獨耶和華是神"],
       keys: [["惡","瑪拿西行耶和華眼中看為惡的事","33:1–10"],["鏈","被亞述王的將帥用銅鏈鎖住，帶到巴比倫","33:11"],["卑","在急難中極其自卑，耶和華就允准他的祈求","33:12–20"]],
       pic: "一個人被一條鏈子鎖著，低下頭；鏈子的另一端，一扇小小的門開了一條縫，透出光來。" },
  34: { ask: ["神說：聽見我的話，約西亞怎樣，因此我應允了你？",27,27], cloze: ["心裡敬服","自卑"],
       keys: [["尋","約西亞尚且年幼，就尋求他祖大衛的神","34:1–7"],["書","修殿的時候，希勒家得了摩西所傳的律法書","34:8–18"],["哭","王聽見律法的話，就撕裂衣服，向神哭泣","34:19–33"]],
       pic: "一位年輕的王站在殿裡，手裡捧著一卷剛找出的書；他的衣袖，被他自己撕開一道口子，眼裡有光。" },
  35: { ask: ["約西亞對利未人說，現在要事奉誰，服事誰？",3,3], cloze: ["肩扛抬","服事他的民"],
       keys: [["勉","約西亞分派祭司各盡其職，又勉勵他們","35:1–6"],["班","祭司與利未人，按班次各站在自己的位置","35:10–15"],["哀","約西亞去世，耶利米為他作哀歌","35:20–27"]],
       pic: "一排排人，各站在自己的位置上，分工遞著祭物；王的手，輕輕搭著其中一位的肩。" },
  36: { ask: ["凡作他子民的，怎樣？願耶和華－他的神與他怎樣？",23,23], cloze: ["作他子民的","可以上去"],
       keys: [["擄","迦勒底人焚燒神的殿，把餘民擄到巴比倫","36:15–20"],["七","地享受安息，直滿了七十年","36:21"],["上","塞魯士下詔：凡作他子民的，可以上去","36:22–23"]],
       pic: "一座殿的廢墟上，一株綠芽從石縫裡長出來；遠處的路上，一群人拿著行李，轉身向山上走。" }
};
const MEM_TIPS = [
  ['闔上再想', '讀十遍不如闔上課文想一遍。想不起來也沒關係，「用力想」的那一下，正是記憶在生根。'],
  ['隔幾天再想', '剛讀完的一兩天忘得最快。在快忘未忘的時候拉回來一次，就能記得更久，所以複習要隔 1、3、7、21、60 天。'],
  ['少就是多', '一章只帶走一句金句、三個字。抓得住的，才帶得走。'],
  ['配一幅畫面', '文字加上畫面，記憶就多一個把手。想到那個畫面，經文就跟著回來。'],
  ['連到自己', '問一句「這跟我有甚麼關係」。與自己生命有關的，心會自動留下來。'],
  ['講給一個人', '能講給別人聽，才是真的懂了。講的時候，自己記得最牢。'],
  ['睡前三十秒', '睡前把金句在心裡過一遍，睡著的時候，大腦會替你把它存好。']
];

function memRoot(){ S.mem = S.mem || {}; S.mem.cards = S.mem.cards || {}; S.mem.ch = S.mem.ch || {}; S.mem.streak = S.mem.streak || { d:'', n:0 }; return S.mem; }
function memCh(n){ const r = memRoot(); return r.ch[n] = r.ch[n] || { rec:'', when:'', act:'', on:false }; }
function memDay(off){ const d = new Date(); d.setDate(d.getDate() + (off || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function memDiff(a, b){ const p = s => { const x = s.split('-'); return Date.UTC(+x[0], +x[1] - 1, +x[2]); }; return Math.round((p(a) - p(b)) / 86400000); }
function memRef(n){ return String(meta(n).mv.r).replace(/(\d+)--(\d+)/g,function(m,a,b){return a===b?a:a+'\u2013'+b;}).replace(/^代下/, '歷代志下 '); }
function memAskRef(n){ const k = MEM_BANK[n].ask; return '歷代志下 ' + n + ':' + k[1] + (k[2] > k[1] ? '–' + k[2] : ''); }
function memAskTxt(n){ const k = MEM_BANK[n].ask, t = D.txt[n] || []; return t.slice(k[1] - 1, k[2]).join(''); }   /* 答案直接取經文（和合本），不另外改寫 */
function memAskHtml(n){ return `<p style="margin:0">「${esc(memAskTxt(n))}」</p><p class="muted sm" style="margin:6px 0 0">${esc(memAskRef(n))}</p>`; }
function memQuiz(n){ try { return (PHP_ASSESS[n] && PHP_ASSESS[n].quiz) || []; } catch(e){ return []; } }
function memBlank(n){ let t = meta(n).mv.t; MEM_BANK[n].cloze.forEach(w => { t = t.replace(w, '\u0001' + w + '\u0002'); }); return t; }
function memClozeHtml(n, open){
  const ref = memRef(n), i = ref.lastIndexOf(' '), bk = ref.slice(0, i), cv = ref.slice(i + 1);   /* 章節也要記：出處一起挖空 */
  return esc(memBlank(n)).replace(/\u0001([^\u0002]*)\u0002/g, (m, w) => open ? `<b class="mem-hit">${w}</b>` : `<span class="mem-gap">${'＿'.repeat(Math.max(2, w.length))}</span>`)
    + `<span class="mem-ref">${esc(bk)} ${open ? `<b class="mem-hit">${esc(cv)}</b>` : '<span class="mem-gap">＿:＿</span>'}</span>`;
}
function memVerseHtml(n){ return `${esc(meta(n).mv.t)}<span class="mem-ref">${esc(memRef(n))}</span>`; }

/* ---------- 卡片 ---------- */
function memIds(n){ const a = ['v', 'r', 'k', 'w']; memQuiz(n).forEach((q, i) => a.push('q' + i)); return a.map(x => n + '.' + x); }
function memCard(id){
  const p = id.split('.'), n = +p[0], k = p[1], b = MEM_BANK[n], m = meta(n);
  if (k === 'v') return { n, kind:'self', tag:'金句', q:`第 ${n} 章的金句怎麼說？連章節一起背出來。`, hint:memClozeHtml(n, false), a:`<p class="mem-verse">${esc(m.mv.t)}</p><p class="muted sm">${esc(memRef(n))}</p>` };
  if (k === 'r') return { n, kind:'self', tag:'章節', q:`「${m.mv.t}」這句話在聖經哪一卷、第幾章第幾節？`, a:`<p class="mem-verse">${esc(memRef(n))}</p>` };
  if (k === 'k') return { n, kind:'self', tag:'三字訣', q:`第 ${n} 章的三個字是哪三個？各代表甚麼？`, a:b.keys.map(x => `<p style="margin:8px 0"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></p>`).join('') };
  if (k === 'w') return { n, kind:'self', tag:'經文回想', q:b.ask[0] + '（第 ' + n + ' 章）', a:memAskHtml(n) };
  const q = memQuiz(n)[+k.slice(1)]; if (!q) return null;
  return { n, kind:'mc', tag:'回想題', q:q.q, o:q.o, ans:q.a, a:`<p>${esc(q.e)}</p>` };
}
function memSync(){ const r = memRoot(); let ch = 0; Object.keys(r.ch).forEach(n => { if (r.ch[n].on && MEM_BANK[n]) memIds(+n).forEach(id => { if (!r.cards[id]){ r.cards[id] = { lv:0, due:memDay(1), n:0 }; ch = 1; } }); }); if (ch) save(); }
function memDue(){ const t = memDay(), c = memRoot().cards; return Object.keys(c).filter(id => c[id].due <= t && memCard(id)); }
function memNext(){ const c = memRoot().cards; let d = ''; Object.keys(c).forEach(id => { if (!d || c[id].due < d) d = c[id].due; }); return d; }
function memDoneToday(){ return memRoot().streak.d === memDay(); }
function memOn(n){
  const r = memRoot(), st = memCh(n); if (st.on) return;
  st.on = true; st.onDate = memDay();
  memIds(n).forEach(id => { if (!r.cards[id]) r.cards[id] = { lv:0, due:memDay(1), n:0 }; });
  save(); toast('已加入複習，明天開始'); render();
}
function memRate(id, g){   /* g：2 記得　1 模糊　0 忘了 */
  const c = memRoot().cards[id]; if (!c) return;
  c.n = (c.n || 0) + 1; c.last = memDay();
  if (g === 2){ c.due = memDay(MEM_IV[Math.min(c.lv, MEM_IV.length - 1)]); c.lv = Math.min(c.lv + 1, MEM_IV.length); }
  else if (g === 1){ c.due = memDay(1); }
  else { c.lv = 0; c.due = memDay(1); }
  save();
}

/* ---------- 每章的「記憶」分頁 ---------- */
let MEM_TMR = 0;
function memFlush(){
  const root = $('#mem'); if (!root) return; const st = memCh(+root.getAttribute('data-n'));
  ['rec', 'when', 'act'].forEach(k => { const e = root.querySelector('[data-mf="' + k + '"]'); if (e) st[k] = e.value; });
}
function memInput(){ clearTimeout(MEM_TMR); MEM_TMR = setTimeout(() => { memFlush(); save(); }, 350); }
function memShow(btn){ const box = btn.parentNode.querySelector('.mem-ans'); if (box){ box.style.display = 'block'; btn.style.display = 'none'; } }
function memCloze(n){   /* 遮幾個字 →（看答案）整句顯示 →（再全部遮起來）整句遮住 →（看答案）整句顯示 … */
  const el = $('#mem-cz'); if (!el) return; const open = el.getAttribute('data-open') === '1';
  if (open){ el.setAttribute('data-open', '2'); el.classList.add('hid'); $('#mem-czb').textContent = '看答案'; }
  else { el.setAttribute('data-open', '1'); el.classList.remove('hid'); el.innerHTML = memClozeHtml(n, true); $('#mem-czb').textContent = '再全部遮起來'; }
}
function memHide(el){ el.classList.toggle('hid'); }   /* 點金句：整句遮住／恢復 */
function memSay(n){ const m = meta(n); try { speak(m.mv.t + '。' + memRef(n), '本章金句'); } catch(e){} }
function memShareText(n){
  const m = meta(n), b = MEM_BANK[n], st = memCh(n);
  let t = `【歷代志下 第 ${n} 章　${m.t}】\n「${m.mv.t}」（${memRef(n)}）\n三個字：${b.keys.map(x => x[0] + '—' + x[1]).join('；')}\n`;
  if (st.rec.trim()) t += `我的領受：${st.rec.trim()}\n`;
  if (st.when.trim() || st.act.trim()) t += `今天就做：${st.when.trim() || '＿＿'}的時候，我要${st.act.trim() || '＿＿'}。\n`;
  t += '—— 321歷代志下講義';
  try { if (S.set.sc && typeof toSC === 'function') t = toSC(t); } catch(e){}
  return t;
}
async function memShare(n){
  memFlush(); save(); const text = memShareText(n);
  if (navigator.share){ try { await navigator.share({ text:text }); return; } catch(e){ if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('已複製，貼給你想分享的那一位'); return; } catch(e){}
  prompt('請複製下面的內容', text);
}
function cMem(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n), st = memCh(n), ask = (q, a) => `<div class="mem-q"><p><b>${q}</b></p><button class="btn" onclick="memShow(this)">想好了，看答案</button><div class="mem-ans mem-tap" onclick="memHide(this)">${a}</div></div>`;
  let h = `<div id="mem" data-n="${n}">`;
  h += `<div class="card mem-c"><p class="eyebrow">一　一句帶走</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p>
    <p class="muted sm" style="margin:4px 0 12px">點一下，金句和章節就一起遮住，試著連章節背出來；再點一下恢復。</p>
    <p class="muted" style="margin:0 0 6px">遮住幾個字和章節，先在心裡補上，再看答案：</p>
    <p class="mem-verse mem-tap" id="mem-cz" data-open="0" onclick="memCloze(${n})">${memClozeHtml(n, false)}</p>
    <div class="row"><button class="btn" id="mem-czb" onclick="memCloze(${n})">看答案</button><button class="btn" onclick="memSay(${n})">🔊 聽金句</button></div></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">二　三字訣</p><p class="mem-keys">${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('<span class="muted">、</span>')}</p>
    <p class="muted" style="margin:0 0 4px">先想每個字代表甚麼，再點開。點答案可以再遮住。</p>
    ${b.keys.map(x => `<div class="mem-q" style="margin-top:8px"><button class="btn" onclick="memShow(this)"><b>${x[0]}</b>　是甚麼？</button><div class="mem-ans mem-tap" onclick="memHide(this)"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></div></div>`).join('')}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">三　一幅畫面</p><p style="margin:0">${esc(b.pic)}</p><p class="muted sm" style="margin:10px 0 0">閉上眼睛，把這幅畫面在心裡看一遍。</p></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">四　闔上回想</p><p class="muted" style="margin:0 0 4px">不翻課文，先說出來（說出聲音更好），再看答案。想不起來也沒關係。</p>
    <p class="muted sm" style="margin:0 0 4px">看過答案後，點一下答案就遮住，默想、說出來；再點一下，對照自己說的對不對。</p>
    ${ask('1　' + esc(b.ask[0]), memAskHtml(n))}
    ${ask('2　用自己的話說：這一章最重要的一件事是甚麼？', esc(m.truth).replace(/\n/g, '<br><br>'))}
    ${ask('3　這一章要我這一週做甚麼？', esc(m.prac.main))}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">五　對我說話</p><p class="muted" style="margin:0 0 8px">這一章，神對我說了甚麼？寫一句就好。</p>
    <textarea class="mem-in" rows="3" data-mf="rec" oninput="memInput()" placeholder="這一章，我最大的領受是……">${esc(st.rec)}</textarea></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">六　今天就做</p><p class="muted" style="margin:0 0 8px">講好時間和地方，就容易做到。</p>
    <p style="margin:0 0 6px">今天</p><input class="mem-in" data-mf="when" oninput="memInput()" placeholder="例如：晚飯後、開會前" value="${esc(st.when)}">
    <p style="margin:10px 0 6px">的時候，我要</p><input class="mem-in" data-mf="act" oninput="memInput()" placeholder="例如：向太太說一句感謝" value="${esc(st.act)}"></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">七　講給一個人</p><p class="muted" style="margin:0 0 10px">把金句、三個字和你的領受，傳給你的「2」或小家。講過一次，自己記得最牢。</p>
    <button class="btn" onclick="memShare(${n})">分享這一章</button></div>`;
  h += `<div class="card mem-c mem-go"><p class="eyebrow">八　隔幾天再想一次</p>`
    + (st.on ? `<p style="margin:0 0 10px">✓ 這一章已加入複習。到期的卡片會出現在首頁「今日複習」。</p><button class="btn" onclick="go('today')">回首頁</button>`
             : `<p style="margin:0 0 10px">把這一章加入「今日複習」：明天、第 3 天、第 7 天、第 21 天、兩個月後，各回想一次，每次約三分鐘。</p><button class="btn pri" onclick="memOn(${n})">加入每日複習</button>`)
    + `<p class="muted sm" style="margin:12px 0 0">睡前三十秒：今晚睡前，把金句在心裡過一遍。</p></div>`;
  h += `<details class="card mem-c"><summary><b>為甚麼這樣記得住？七個要訣</b></summary>${MEM_TIPS.map((t, i) => `<p style="margin:10px 0 0"><b>${i + 1}　${t[0]}</b><br><span class="muted">${t[1]}</span></p>`).join('')}
    <p class="muted sm" style="margin:12px 0 0">方法只是鬆土澆水，叫真理生根結果的是聖靈。「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p></details>`;
  return h + '</div>';
}
/* 講義分頁最後的提要卡 */
function memTeaser(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n);
  return `<div class="card mem-c" style="margin-top:18px"><p class="eyebrow">記在心裡</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p><p class="muted sm" style="margin:4px 0 10px">點金句可連章節一起遮住／恢復</p>
    <p style="margin:0 0 12px">三個字：${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('、')}</p>
    <button class="btn pri" onclick="go('course',${n},'mem')">做這一課的記憶練習</button>
    <p class="muted sm" style="margin:10px 0 0">讀完先別走：闔上課文想一遍，比再讀一遍記得更久。</p></div>`;
}
/* 首頁的「今日複習」 */
function memHome(){
  memSync(); const r = memRoot(), total = Object.keys(r.cards).length;
  if (!total) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">讀過容易忘。讀完一章，到那一章的「記憶」分頁做一次練習，再加入複習，真理就一步步存在心裡。</p><button class="btn" onclick="go('course',${S.last || 1},'mem')">看第 ${S.last || 1} 章的記憶練習</button></div>`;
  const due = memDue().length, sk = r.streak.n && memDiff(memDay(), r.streak.d) <= 1 ? r.streak.n : 0;
  if (due) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">今天有 <b class="mem-key">${Math.min(due, MEM_MAX)}</b> 張卡片到期，約三分鐘。${sk ? `已連續 ${sk} 天。` : ''}</p><button class="btn pri" onclick="memOpen()">開始複習</button></div>`;
  const nx = memNext(), dd = nx ? memDiff(nx, memDay()) : 0;
  return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0">${memDoneToday() ? '✓ 今天的複習做完了。' : '今天沒有到期的卡片。'}${sk ? `已連續 ${sk} 天。` : ''}${nx ? `下一次：${dd <= 1 ? '明天' : dd + ' 天後'}。` : ''}</p></div>`;
}

/* ---------- 複習畫面（蓋在最上層） ---------- */
let MEM_Q = [], MEM_I = 0, MEM_ST = { ok:0, all:0 }, MEM_AGAIN = {};
function memOpen(){
  let q = memDue(); if (!q.length){ toast('今天沒有到期的卡片'); return; }
  for (let i = q.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = q[i]; q[i] = q[j]; q[j] = t; }   /* 不同章混著複習 */
  MEM_Q = q.slice(0, MEM_MAX); MEM_I = 0; MEM_ST = { ok:0, all:0 }; MEM_AGAIN = {};
  let ov = $('#mem-ov'); if (!ov){ ov = document.createElement('div'); ov.id = 'mem-ov'; document.body.appendChild(ov); }
  document.documentElement.style.overflow = 'hidden'; memDraw();
}
function memClose(){ const ov = $('#mem-ov'); if (ov) ov.remove(); document.documentElement.style.overflow = ''; render(); }
function memDraw(){
  const ov = $('#mem-ov'); if (!ov) return;
  if (MEM_I >= MEM_Q.length) return memFinish();
  const id = MEM_Q[MEM_I], c = memCard(id);
  let h = `<div class="mem-top"><span>今日複習　${MEM_I + 1} / ${MEM_Q.length}</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body"><p class="eyebrow">第 ${c.n} 章 · ${c.tag}</p><p class="mem-ques">${esc(c.q)}</p>`;
  if (c.kind === 'mc'){
    const od = c.o.map((o, j) => j); for (let i = od.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = od[i]; od[i] = od[j]; od[j] = t; }   /* 選項每次換位置，免得只記住「第幾個」 */
    h += od.map(j => `<button class="mem-opt" data-j="${j}" onclick="memPick(${j})">${esc(c.o[j])}</button>`).join('') + `<div class="mem-ans" id="mem-a"></div>`;
  } else {
    h += (c.hint ? `<p class="mem-verse" style="opacity:.75">${c.hint}</p>` : '')
      + `<p class="muted">先在心裡（或開口）回答，再看答案。</p><button class="btn pri mem-wide" id="mem-sb" onclick="memReveal()">看答案</button>
      <div class="mem-ans" id="mem-a">${c.a}<p style="margin:16px 0 8px"><b>你記得多少？</b></p>
      <div class="mem-gr"><button class="btn" onclick="memAns(0)">忘了</button><button class="btn" onclick="memAns(1)">模糊</button><button class="btn pri" onclick="memAns(2)">記得</button></div></div>`;
  }
  ov.innerHTML = h + '</div>'; ov.scrollTop = 0;
}
function memReveal(){ $('#mem-a').style.display = 'block'; $('#mem-sb').style.display = 'none'; }
function memPick(j){
  const c = memCard(MEM_Q[MEM_I]), ok = j === c.ans, box = $('#mem-a'); if (box.getAttribute('data-done')) return; box.setAttribute('data-done', '1');
  document.querySelectorAll('#mem-ov .mem-opt').forEach(b => { const k = +b.getAttribute('data-j'); b.disabled = true; if (k === c.ans) b.classList.add('ok'); else if (k === j) b.classList.add('no'); });
  box.innerHTML = `<p><b>${ok ? '答對了。' : '再記一次：'}</b></p>${c.a}<button class="btn pri mem-wide" onclick="memAns(${ok ? 2 : 0})">下一張</button>`; box.style.display = 'block';
}
function memAns(g){
  const id = MEM_Q[MEM_I];
  if (!MEM_AGAIN[id]){ memRate(id, g); MEM_ST.all++; if (g === 2) MEM_ST.ok++; if (g === 0){ MEM_AGAIN[id] = 1; MEM_Q.push(id); } }   /* 忘了的，這一輪最後再看一次（不重複計分） */
  MEM_I++; memDraw();
}
function memFinish(){
  const r = memRoot(), t = memDay();
  if (r.streak.d !== t){ r.streak.n = (r.streak.d && memDiff(t, r.streak.d) === 1) ? r.streak.n + 1 : 1; r.streak.d = t; save(); }
  const nx = memNext(), dd = nx ? memDiff(nx, t) : 0, left = memDue().length;
  $('#mem-ov').innerHTML = `<div class="mem-top"><span>今日複習</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body" style="text-align:center"><p style="font-size:44px;margin:26px 0 6px">✓</p><p class="mem-ques">今天的複習做完了</p>
    <p>${MEM_ST.all} 張裡記得 ${MEM_ST.ok} 張。${r.streak.n > 1 ? `已連續 ${r.streak.n} 天。` : ''}</p>
    <p class="muted">${left ? `還有 ${left} 張到期，可以明天再做。` : (nx ? `下一次複習：${dd <= 1 ? '明天' : dd + ' 天後'}。` : '')}</p>
    <p class="muted" style="margin:22px 0">「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p>
    <button class="btn pri mem-wide" onclick="memClose()">完成</button></div>`;
}

(function(){
  const st = document.createElement('style'); st.id = 'mem321-css';
  st.textContent = `.mem-c{margin-top:14px;font-size:18px;line-height:1.75}.mem-c .eyebrow{margin:0 0 8px}
.mem-verse{font-size:21px;line-height:1.7;font-weight:700;margin:0}.mem-tap{cursor:pointer;border-radius:8px;-webkit-tap-highlight-color:transparent}.mem-tap.hid{color:transparent;background:repeating-linear-gradient(135deg,var(--line) 0 8px,var(--paper) 8px 16px);user-select:none;-webkit-user-select:none}
.mem-ref{display:block;font-size:.78em;font-weight:400;color:var(--dusk);margin-top:2px}.mem-tap.hid *{color:transparent!important;text-decoration-color:transparent!important}
.mem-gap{letter-spacing:1px;color:var(--brass)}.mem-hit{color:var(--pine);text-decoration:underline}
.mem-keys{font-size:30px;margin:0 0 6px}.mem-key{color:var(--pine);font-size:1.12em}
.mem-q{margin-top:12px}.mem-q p{margin:0 0 8px}.mem-ans{display:none;margin-top:10px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--paper)}
.mem-in{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink)}
.mem-c .btn,.mem-top .btn,#mem-ov .btn{font-size:17px;padding:11px 16px}.mem-home{border-left:5px solid var(--brass)}.mem-go{border-left:5px solid var(--pine)}
details.mem-c summary{cursor:pointer}
#mem-ov{position:fixed;inset:0;z-index:9000;background:var(--paper);color:var(--ink);overflow:auto;-webkit-overflow-scrolling:touch;font-size:19px;line-height:1.75}
.mem-top{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;background:var(--paper);border-bottom:1px solid var(--line);font-weight:700}
.mem-body{max-width:640px;margin:0 auto;padding:18px 16px calc(40px + env(safe-area-inset-bottom))}.mem-ques{font-size:22px;font-weight:700;line-height:1.6;margin:6px 0 16px}
.mem-opt{display:block;width:100%;box-sizing:border-box;text-align:left;font:inherit;font-size:19px;line-height:1.6;padding:13px 14px;margin:10px 0;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}
.mem-opt.ok{border-color:var(--pine);background:color-mix(in srgb,var(--pine) 16%,var(--card))}.mem-opt.no{border-color:var(--clay);background:color-mix(in srgb,var(--clay) 16%,var(--card))}
.mem-wide{display:block;width:100%;margin-top:16px}.mem-gr{display:flex;gap:10px}.mem-gr .btn{flex:1 1 0;padding:14px 6px}`;
  document.head.appendChild(st);
  /* 本檔比主程式晚載入：首頁已經畫過一次，補畫一次讓「今日複習」出現 */
  try { if (typeof render === 'function' && typeof R !== 'undefined' && R && R.tab === 'today' && S.set.role) render(); } catch(e){}
})();

/* 生態系（due1231）：把各張卡的到期日統計放到共用的地方（eco321.due），空中團契首頁「接著上次」才知道這一卷今天有幾張要複習 */
function memEcoPub(){ try { const id = window.ECO321_ME || location.pathname.split('/').filter(Boolean)[0] || ''; if (!id) return; const c = memRoot().cards, by = {}; let n = 0; Object.keys(c).forEach(k => { if (c[k] && c[k].due){ by[c[k].due] = (by[c[k].due] || 0) + 1; n++; } }); const o = JSON.parse(localStorage.getItem('eco321.due') || '{}'); if (n) o[id] = by; else delete o[id]; localStorage.setItem('eco321.due', JSON.stringify(o)); } catch(e){} }
try { setTimeout(memEcoPub, 1500); document.addEventListener('visibilitychange', memEcoPub); window.addEventListener('pagehide', memEcoPub); } catch(e){}
