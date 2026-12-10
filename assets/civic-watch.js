"use strict";

const BUILT_IN_DATA = {"jurisdictions":[{"id":"taipei","name":"臺北市","region":"north","ordinal":1,"government_url":"https://www.taipei.gov.tw/"},{"id":"new-taipei","name":"新北市","region":"north","ordinal":2,"government_url":"https://www.ntpc.gov.tw/"},{"id":"keelung","name":"基隆市","region":"north","ordinal":3,"government_url":"https://www.klcg.gov.tw/"},{"id":"taoyuan","name":"桃園市","region":"north","ordinal":4,"government_url":"https://www.tycg.gov.tw/"},{"id":"hsinchu-city","name":"新竹市","region":"north","ordinal":5,"government_url":"https://www.hccg.gov.tw/"},{"id":"hsinchu-county","name":"新竹縣","region":"north","ordinal":6,"government_url":"https://www.hsinchu.gov.tw/"},{"id":"yilan","name":"宜蘭縣","region":"north","ordinal":7,"government_url":"https://www.e-land.gov.tw/"},{"id":"miaoli","name":"苗栗縣","region":"central","ordinal":8,"government_url":"https://www.miaoli.gov.tw/"},{"id":"taichung","name":"臺中市","region":"central","ordinal":9,"government_url":"https://www.taichung.gov.tw/"},{"id":"changhua","name":"彰化縣","region":"central","ordinal":10,"government_url":"https://www.chcg.gov.tw/"},{"id":"nantou","name":"南投縣","region":"central","ordinal":11,"government_url":"https://www.nantou.gov.tw/"},{"id":"yunlin","name":"雲林縣","region":"central","ordinal":12,"government_url":"https://www.yunlin.gov.tw/"},{"id":"chiayi-city","name":"嘉義市","region":"south","ordinal":13,"government_url":"https://www.chiayi.gov.tw/"},{"id":"chiayi-county","name":"嘉義縣","region":"south","ordinal":14,"government_url":"https://www.cyhg.gov.tw/"},{"id":"tainan","name":"臺南市","region":"south","ordinal":15,"government_url":"https://www.tainan.gov.tw/"},{"id":"kaohsiung","name":"高雄市","region":"south","ordinal":16,"government_url":"https://www.kcg.gov.tw/"},{"id":"pingtung","name":"屏東縣","region":"south","ordinal":17,"government_url":"https://www.pthg.gov.tw/"},{"id":"hualien","name":"花蓮縣","region":"east","ordinal":18,"government_url":"https://www.hl.gov.tw/"},{"id":"taitung","name":"臺東縣","region":"east","ordinal":19,"government_url":"https://www.taitung.gov.tw/"},{"id":"penghu","name":"澎湖縣","region":"islands","ordinal":20,"government_url":"https://www.penghu.gov.tw/"},{"id":"kinmen","name":"金門縣","region":"islands","ordinal":21,"government_url":"https://www.kinmen.gov.tw/"},{"id":"lienchiang","name":"連江縣","region":"islands","ordinal":22,"government_url":"https://www.matsu.gov.tw/"}],"terms":[{"jurisdiction_id":"taipei","election_year":2026,"executive_name":"蔣萬安","office":"市長","term_start":"2026-12-25","term_end":"2030-12-25","result_url":"https://web.cec.gov.tw/api/file/75e342d7-567e-48b9-bf11-bf9bf690df09.pdf#page=1","bulletin_url":"https://bulletin.cec.gov.tw/01%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1/03%E7%9B%B4%E8%BD%84%E5%B8%82%E9%95%B7/115%E5%B9%B4/%E8%87%BA%E5%8C%97%E5%B8%82%E5%B8%82%E9%95%B7.pdf#page=1"},{"jurisdiction_id":"new-taipei","election_year":2026,"executive_name":"李四川","office":"市長","term_start":"2026-12-25","term_end":"2030-12-25","result_url":"https://web.cec.gov.tw/api/file/75e342d7-567e-48b9-bf11-bf9bf690df09.pdf#page=1","bulletin_url":"https://bulletin.cec.gov.tw/01%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1/03%E7%9B%B4%E8%BD%84%E5%B8%82%E9%95%B7/115%E5%B9%B4/%E6%96%B0%E5%8C%97%E5%B8%82%E5%B8%82%E9%95%B7.pdf#page=1"},{"jurisdiction_id":"keelung","election_year":2026,"executive_name":"謝國樑","office":"市長","term_start":"2026-12-25","term_end":"2030-12-25","result_url":"https://web.cec.gov.tw/api/file/75e342d7-567e-48b9-bf11-bf9bf690df09.pdf#page=2","bulletin_url":"https://eebulletin.cec.gov.tw/115/18%E5%9F%BA%E9%9A%86%E5%B8%82/01%E5%B8%82%E9%95%B7/%E5%9F%BA%E9%9A%86%E5%B8%82%E9%95%B7.pdf#page=1"},{"jurisdiction_id":"taoyuan","election_year":2026,"executive_name":"張善政","office":"市長","term_start":"2026-12-25","term_end":"2030-12-25","result_url":"https://web.cec.gov.tw/api/file/75e342d7-567e-48b9-bf11-bf9bf690df09.pdf#page=1","bulletin_url":"https://bulletin.cec.gov.tw/01%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1/03%E7%9B%B4%E8%BD%84%E5%B8%82%E9%95%B7/115%E5%B9%B4/%E6%A1%83%E5%9C%92%E5%B8%82%E5%B8%82%E9%95%B7.pdf#page=1"},{"jurisdiction_id":"hsinchu-city","election_year":2026,"executive_name":"高虹安","office":"市長","term_start":"2026-12-25","term_end":"2030-12-25","result_url":"https://web.cec.gov.tw/api/file/75e342d7-567e-48b9-bf11-bf9bf690df09.pdf#page=2","bulletin_url":"https://eebulletin.cec.gov.tw/115/19%E6%96%B0%E7%AB%B9%E5%B8%82/01%E5%B8%82%E9%95%B7/%E6%96%B0%E7%AB%B9%E5%B8%82%E5%B8%82%E9%95%B7.pdf#page=1"},{"jurisdiction_id":"hsinchu-county","election_year":2026,"executive_name":"鄭朝方","office":"縣長","term_start":"2026-12-25","term_end":"2030-12-25","result_url":"https://web.cec.gov.tw/api/file/75e342d7-567e-48b9-bf11-bf9bf690df09.pdf#page=2","bulletin_url":"https://eebulletin.cec.gov.tw/115/07%E6%96%B0%E7%AB%B9%E7%B8%A3/01%E7%B8%A3%E9%95%B7/%E6%96%B0%E7%AB%B9%E7%B8%A3%E7%B8%A3%E9%95%B7.pdf#page=1"},{"jurisdiction_id":"yilan","election_year":2026,"executive_name":"林國漳","office":"縣長","term_start":"2026-12-25","term_end":"2030-12-25","result_url":"https://web.cec.gov.tw/api/file/75e342d7-567e-48b9-bf11-bf9bf690df09.pdf#page=2","bulletin_url":"https://eebulletin.cec.gov.tw/115/16%E5%AE%9C%E8%98%AD%E7%B8%A3/01%E7%B8%A3%E9%95%B7/%E5%AE%9C%E8%98%AD%E7%B8%A3%E7%B8%A3%E9%95%B7%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1.pdf#page=1"},{"jurisdiction_id":"miaoli","election_year":2026,"executive_name":"鍾東錦","office":"縣長","term_start":"2026-12-25","term_end":"2030-12-25","result_url":"https://web.cec.gov.tw/api/file/75e342d7-567e-48b9-bf11-bf9bf690df09.pdf#page=2","bulletin_url":"https://bulletin.cec.gov.tw/01%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1/04%E7%B8%A3%E5%B8%82%E9%95%B7/115%E5%B9%B4/%E8%8B%97%E6%A0%97%E7%B8%A3%E7%B8%A3%E9%95%B7.pdf#page=1"},{"jurisdiction_id":"taichung","election_year":2026,"executive_name":"何欣純","office":"市長","term_start":"2026-12-25","term_end":"2030-12-25","result_url":"https://web.cec.gov.tw/api/file/75e342d7-567e-48b9-bf11-bf9bf690df09.pdf#page=1","bulletin_url":"https://bulletin.cec.gov.tw/01%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1/03%E7%9B%B4%E8%BD%84%E5%B8%82%E9%95%B7/115%E5%B9%B4/%E8%87%BA%E4%B8%AD%E5%B8%82%E5%B8%82%E9%95%B7.pdf#page=1"},{"jurisdiction_id":"changhua","election_year":2026,"executive_name":"陳素月","office":"縣長","term_start":"2026-12-25","term_end":"2030-12-25","result_url":"https://web.cec.gov.tw/api/file/75e342d7-567e-48b9-bf11-bf9bf690df09.pdf#page=2","bulletin_url":"https://bulletin.cec.gov.tw/01%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1/04%E7%B8%A3%E5%B8%82%E9%95%B7/115%E5%B9%B4/%E5%BD%B0%E5%8C%96%E7%B8%A3%E7%B8%A3%E9%95%B7.pdf#page=1"},{"jurisdiction_id":"nantou","election_year":2026,"executive_name":"許淑華","office":"縣長","term_start":"2026-12-25","term_end":"2030-12-25","result_url":"https://web.cec.gov.tw/api/file/75e342d7-567e-48b9-bf11-bf9bf690df09.pdf#page=2","bulletin_url":"https://bulletin.cec.gov.tw/01%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1/04%E7%B8%A3%E5%B8%82%E9%95%B7/115%E5%B9%B4/%E5%8D%97%E6%8A%95%E7%B8%A3%E7%B8%A3%E9%95%B7.pdf#page=1"},{"jurisdiction_id":"yunlin","election_year":2026,"executive_name":"劉建國","office":"縣長","term_start":"2026-12-25","term_end":"2030-12-25","result_url":"https://web.cec.gov.tw/api/file/75e342d7-567e-48b9-bf11-bf9bf690df09.pdf#page=2","bulletin_url":"https://bulletin.cec.gov.tw/01%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1/04%E7%B8%A3%E5%B8%82%E9%95%B7/115%E5%B9%B4/%E9%9B%B2%E6%9E%97%E7%B8%A3%E7%B8%A3%E9%95%B7.pdf#page=1"},{"jurisdiction_id":"chiayi-city","election_year":2026,"executive_name":"王美惠","office":"市長","term_start":"2026-12-25","term_end":"2030-12-25","result_url":"https://web.cec.gov.tw/api/file/75e342d7-567e-48b9-bf11-bf9bf690df09.pdf#page=2","bulletin_url":"https://bulletin.cec.gov.tw/01%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1/04%E7%B8%A3%E5%B8%82%E9%95%B7/115%E5%B9%B4/%E5%98%89%E7%BE%A9%E5%B8%82%E5%B8%82%E9%95%B7.pdf#page=1"},{"jurisdiction_id":"chiayi-county","election_year":2026,"executive_name":"蔡易餘","office":"縣長","term_start":"2026-12-25","term_end":"2030-12-25","result_url":"https://web.cec.gov.tw/api/file/75e342d7-567e-48b9-bf11-bf9bf690df09.pdf#page=2","bulletin_url":"https://bulletin.cec.gov.tw/01%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1/04%E7%B8%A3%E5%B8%82%E9%95%B7/115%E5%B9%B4/%E5%98%89%E7%BE%A9%E7%B8%A3%E7%B8%A3%E9%95%B7.pdf#page=1"},{"jurisdiction_id":"tainan","election_year":2026,"executive_name":"陳亭妃","office":"市長","term_start":"2026-12-25","term_end":"2030-12-25","result_url":"https://web.cec.gov.tw/api/file/75e342d7-567e-48b9-bf11-bf9bf690df09.pdf#page=1","bulletin_url":"https://bulletin.cec.gov.tw/01%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1/03%E7%9B%B4%E8%BD%84%E5%B8%82%E9%95%B7/115%E5%B9%B4/%E8%87%BA%E5%8D%97%E5%B8%82%E5%B8%82%E9%95%B7.pdf#page=1"},{"jurisdiction_id":"kaohsiung","election_year":2026,"executive_name":"賴瑞隆","office":"市長","term_start":"2026-12-25","term_end":"2030-12-25","result_url":"https://web.cec.gov.tw/api/file/75e342d7-567e-48b9-bf11-bf9bf690df09.pdf#page=1","bulletin_url":"https://bulletin.cec.gov.tw/01%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1/03%E7%9B%B4%E8%BD%84%E5%B8%82%E9%95%B7/115%E5%B9%B4/%E9%AB%98%E9%9B%84%E5%B8%82%E5%B8%82%E9%95%B7.pdf#page=1"},{"jurisdiction_id":"pingtung","election_year":2026,"executive_name":"周春米","office":"縣長","term_start":"2026-12-25","term_end":"2030-12-25","result_url":"https://web.cec.gov.tw/api/file/75e342d7-567e-48b9-bf11-bf9bf690df09.pdf#page=2","bulletin_url":"https://bulletin.cec.gov.tw/01%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1/04%E7%B8%A3%E5%B8%82%E9%95%B7/115%E5%B9%B4/%E5%B1%8F%E6%9D%B1%E7%B8%A3%E7%B8%A3%E9%95%B7.pdf#page=1"},{"jurisdiction_id":"hualien","election_year":2026,"executive_name":"游淑貞","office":"縣長","term_start":"2026-12-25","term_end":"2030-12-25","result_url":"https://web.cec.gov.tw/api/file/75e342d7-567e-48b9-bf11-bf9bf690df09.pdf#page=2","bulletin_url":"https://eebulletin.cec.gov.tw/115/15%E8%8A%B1%E8%93%AE%E7%B8%A3/01%E7%B8%A3%E9%95%B7/%E8%8A%B1%E8%93%AE%E7%B8%A3%E7%B8%A3%E9%95%B7.pdf#page=1"},{"jurisdiction_id":"taitung","election_year":2026,"executive_name":"吳秀華","office":"縣長","term_start":"2026-12-25","term_end":"2030-12-25","result_url":"https://web.cec.gov.tw/api/file/75e342d7-567e-48b9-bf11-bf9bf690df09.pdf#page=2","bulletin_url":"https://bulletin.cec.gov.tw/01%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1/04%E7%B8%A3%E5%B8%82%E9%95%B7/115%E5%B9%B4/%E8%87%BA%E6%9D%B1%E7%B8%A3%E7%B8%A3%E9%95%B7.pdf#page=1"},{"jurisdiction_id":"penghu","election_year":2026,"executive_name":"陳振中","office":"縣長","term_start":"2026-12-25","term_end":"2030-12-25","result_url":"https://web.cec.gov.tw/api/file/75e342d7-567e-48b9-bf11-bf9bf690df09.pdf#page=2","bulletin_url":"https://bulletin.cec.gov.tw/01%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1/04%E7%B8%A3%E5%B8%82%E9%95%B7/115%E5%B9%B4/%E6%BE%8E%E6%B9%96%E7%B8%A3%E7%B8%A3%E9%95%B7.pdf#page=1"},{"jurisdiction_id":"kinmen","election_year":2026,"executive_name":"陳玉珍","office":"縣長","term_start":"2026-12-25","term_end":"2030-12-25","result_url":"https://web.cec.gov.tw/api/file/75e342d7-567e-48b9-bf11-bf9bf690df09.pdf#page=2","bulletin_url":"https://bulletin.cec.gov.tw/01%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1/04%E7%B8%A3%E5%B8%82%E9%95%B7/115%E5%B9%B4/%E9%87%91%E9%96%80%E7%B8%A3%E7%B8%A3%E9%95%B7.pdf#page=1"},{"jurisdiction_id":"lienchiang","election_year":2026,"executive_name":"王忠銘","office":"縣長","term_start":"2026-12-25","term_end":"2030-12-25","result_url":"https://web.cec.gov.tw/api/file/75e342d7-567e-48b9-bf11-bf9bf690df09.pdf#page=2","bulletin_url":"https://bulletin.cec.gov.tw/01%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1/04%E7%B8%A3%E5%B8%82%E9%95%B7/115%E5%B9%B4/%E9%80%A3%E6%B1%9F%E7%B8%A3%E7%B8%A3%E9%95%B7.pdf#page=1"},{"jurisdiction_id":"new-taipei","election_year":2022,"executive_name":"侯友宜","office":"市長","term_start":"2022-12-25","term_end":"2026-12-25","result_url":"https://web.cec.gov.tw/api/file/a3831f58-b730-4a71-81b4-c8681942bb6e.pdf#page=1","bulletin_url":"https://bulletin.cec.gov.tw/01%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1/05%E7%9B%B4%E8%BD%84%E5%B8%82%E8%AD%B0%E5%93%A1/111%E5%B9%B4/02%E6%96%B0%E5%8C%97%E5%B8%82/12-%E6%96%B0%E5%8C%97%E5%B8%82%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1-%E7%AC%AC%E5%8D%81%E4%BA%8C%E3%80%81%E5%8D%81%E4%B8%89%E9%81%B8%E5%8D%80.pdf#page=1"}],"cases":[{"id":"y2026-taipei","jurisdiction_id":"taipei","election_year":2026,"kind":"promise","topic":"housing","title":"提供一萬戶婚育居住資源","summary":"規劃提供一萬戶供婚育家庭使用的居住資源。公報未細分每類資源的戶數。","owner_label":"蔣萬安","scope_label":"臺北市","deadline":null,"evidence_needed":"比對市府公布的婚育居住方案、適用資格與實際可供使用戶數，核對各方案是否有重複計入。"},{"id":"y2026-new-taipei","jurisdiction_id":"new-taipei","election_year":2026,"kind":"promise","topic":"housing","title":"重大開發地區規劃至少 5% 土地供社宅使用","summary":"在淡海新市鎮二、三期、大柑園與麥仔園等重大開發地區，配合捷運與整體開發，規劃至少 5% 土地作為社會住宅用地。","owner_label":"李四川","scope_label":"新北市","deadline":null,"evidence_needed":"查核相關都市計畫或開發計畫的核定版本、計算土地比例的分母，以及實際劃設的社宅面積。"},{"id":"y2026-keelung","jurisdiction_id":"keelung","election_year":2026,"kind":"promise","topic":"transit","title":"老舊公車汰換為電動公車","summary":"在基隆市長選舉公報提出全面以電動公車汰換老舊公車。","owner_label":"謝國樑","scope_label":"基隆市","deadline":null,"evidence_needed":"比對市府公布的待汰換車輛清冊、新車採購驗收及實際上路車輛數。"},{"id":"y2026-taoyuan","jurisdiction_id":"taoyuan","election_year":2026,"kind":"promise","topic":"housing","title":"2030 年達成社會住宅完工一萬戶","summary":"以 2030 年社會住宅累計完工一萬戶為目標。","owner_label":"張善政","scope_label":"桃園市","deadline":"2030 年","evidence_needed":"核對市府公布各社宅案的完工或驗收日期與戶數，按同一統計口徑合計已完工戶數。"},{"id":"y2026-hsinchu-city","jurisdiction_id":"hsinchu-city","election_year":2026,"kind":"promise","topic":"housing","title":"推進 4,000 戶社會住宅","summary":"在選舉公報提出持續推動 4,000 戶社會住宅。公報這一項未列完工期限。","owner_label":"高虹安","scope_label":"新竹市","deadline":null,"evidence_needed":"按基地查核市府與住都機構的規劃、動工、完工與招租數量，分列各階段戶數。"},{"id":"y2026-hsinchu-county","jurisdiction_id":"hsinchu-county","election_year":2026,"kind":"promise","topic":"transit","title":"整合公車、停車場與 YouBike 轉乘","summary":"在 2026 年 11 月 19 日公辦電視政見發表會提出整合公車、停車場與 YouBike 的轉乘系統，並設置智慧候車亭。","owner_label":"鄭朝方","scope_label":"新竹縣","deadline":null,"evidence_needed":"查核縣府公布的轉乘節點、接駁路線與候車亭設置清單，以及啟用公告。"},{"id":"y2026-yilan","jurisdiction_id":"yilan","election_year":2026,"kind":"promise","topic":"transit","title":"TPASS 月票每年最高補助 3,600 元","summary":"提出通勤月票補助方案，在公報列出 TPASS 月票每年最高補助新臺幣 3,600 元。","owner_label":"林國漳","scope_label":"宜蘭縣","deadline":null,"evidence_needed":"查核補助計畫公告、適用票種及資格、核定預算、上路日期與申領統計。"},{"id":"y2026-miaoli","jurisdiction_id":"miaoli","election_year":2026,"kind":"promise","topic":"infrastructure","title":"推動龍鳳漁港漁貨大樓","summary":"在公辦政見會提出新建龍鳳漁港漁貨大樓，配合西濱高架化改善漁港既有設施及使用空間。","owner_label":"鍾東錦","scope_label":"苗栗縣","deadline":null,"evidence_needed":"查核縣府核定計畫、經費與工程招標及驗收資料，確認大樓是否完工並啟用。"},{"id":"y2026-taichung","jurisdiction_id":"taichung","election_year":2026,"kind":"promise","topic":"transit","title":"臺中捷運綠線延伸大坑四年內動工","summary":"在四年內使臺中捷運綠線大坑延伸段進入施工。","owner_label":"何欣純","scope_label":"臺中市","deadline":"四年內（選舉公報用語）","evidence_needed":"追蹤地方與中央的計畫核定、預算、工程招決標與正式開工紀錄，並核對標案確實位於大坑延伸段。"},{"id":"y2026-changhua","jurisdiction_id":"changhua","election_year":2026,"kind":"promise","topic":"transit","title":"推動偏鄉小黃公車","summary":"在公辦政見會提出與計程車業者合作，以公車票價提供偏鄉居民就醫及日常交通服務。","owner_label":"陳素月","scope_label":"彰化縣","deadline":null,"evidence_needed":"追蹤公路主管機關或縣府的路線公告、營運日期、實際票價及偏鄉服務範圍。"},{"id":"y2026-nantou","jurisdiction_id":"nantou","election_year":2026,"kind":"promise","topic":"education","title":"學生午餐補助每餐增加 10 元","summary":"將縣立高中與公立國中小學生的午餐補助，自 115 學年度第 2 學期起每人每餐增加新台幣 10 元。","owner_label":"許淑華","scope_label":"南投縣","deadline":"2027 年 2 月（115 學年度第 2 學期）","evidence_needed":"比對教育處的生效公文、各校適用補助標準及實際撥款，核對補助額與開始時間。"},{"id":"y2026-yunlin","jurisdiction_id":"yunlin","election_year":2026,"kind":"promise","topic":"care","title":"敬老卡點數增至每年 12,000 點","summary":"競選期間提出將敬老卡點數調整為每月 1,000 點，全年合計 12,000 點。","owner_label":"劉建國","scope_label":"雲林縣","deadline":null,"evidence_needed":"核對社會處公告的生效日期、點數發放頻率與適用資格，並比對公開的發放人數及點數總量。"},{"id":"y2026-chiayi-city","jurisdiction_id":"chiayi-city","election_year":2026,"kind":"promise","topic":"culture","title":"設立跨域文化觀光發展推動委員會","summary":"提出成立文化觀光發展推動委員會，協調市府與相關單位串接林業文化、特色街區和周邊觀光資源。","owner_label":"王美惠","scope_label":"嘉義市","deadline":null,"evidence_needed":"查核市府的委員會設置依據、成立公告與可公開的會議或執行紀錄。"},{"id":"y2026-chiayi-county","jurisdiction_id":"chiayi-county","election_year":2026,"kind":"promise","topic":"economy","title":"爭取嘉義科學園區第三期","summary":"提出爭取嘉義科學園區第三期，並將用水、用電等基礎設施納入推動重點。","owner_label":"蔡易餘","scope_label":"嘉義縣","deadline":null,"evidence_needed":"查核縣府向中央提案的紀錄及中央審查進度，分別紀錄正式送案、核定與開工。"},{"id":"y2026-tainan","jurisdiction_id":"tainan","election_year":2026,"kind":"promise","topic":"governance","title":"市府工程招標納入採購廉政平台","summary":"在 2026 年 11 月 17 日公辦政見發表會提出，將市府工程招標納入法務部採購廉政平台，接受中央監督。","owner_label":"陳亭妃","scope_label":"臺南市","deadline":null,"evidence_needed":"確認市府採購指引及法務部平台公開清單，再與市府工程招標資料逐案比對適用範圍。"},{"id":"y2026-kaohsiung","jurisdiction_id":"kaohsiung","election_year":2026,"kind":"promise","topic":"care","title":"將敬老卡額度提高至每年一萬五千點","summary":"在 2026 年 11 月 14 日公辦政見發表會提出，將高雄市敬老卡的年度點數提高至 15,000 點。","owner_label":"賴瑞隆","scope_label":"高雄市","deadline":null,"evidence_needed":"核對市府公告的年度點數、適用對象與開始日期，並確認調整已實際生效。"},{"id":"y2026-pingtung","jurisdiction_id":"pingtung","election_year":2026,"kind":"promise","topic":"infrastructure","title":"推動高鐵特定區與屏東科學園區周邊都市更新","summary":"以高鐵特定區和屏東科學園區作為發展核心，啟動周邊地區的都市更新。","owner_label":"周春米","scope_label":"屏東縣","deadline":null,"evidence_needed":"核對屏東縣政府公布的都市更新範圍、計畫書及核定公告，並追蹤各案公開展覽、審議或施工紀錄。"},{"id":"y2026-hualien","jurisdiction_id":"hualien","election_year":2026,"kind":"promise","topic":"safety","title":"成立縣級防災專業團隊","summary":"提出組建防災專業團隊，讓防災治理涵蓋不同類型的災害。","owner_label":"游淑貞","scope_label":"花蓮縣","deadline":null,"evidence_needed":"查核團隊成立公文、組織分工、年度預算及演練或應變紀錄。"},{"id":"y2026-taitung","jurisdiction_id":"taitung","election_year":2026,"kind":"promise","topic":"care","title":"推動一鄉鎮一公托","summary":"提出在各鄉鎮布建公共托育據點，增加家庭可近的托育服務。","owner_label":"吳秀華","scope_label":"臺東縣","deadline":null,"evidence_needed":"對照各鄉鎮既有及新增據點，查核縣府核准、啟用與實際可收托名額。"},{"id":"y2026-penghu","jurisdiction_id":"penghu","election_year":2026,"kind":"promise","topic":"care","title":"推動醫護每月 5,000 元留任津貼","summary":"對服務滿三年的醫護人員，規劃每人每月發給 5,000 元留任津貼。","owner_label":"陳振中","scope_label":"澎湖縣","deadline":null,"evidence_needed":"核對縣府公布的補助辦法與生效日、預算或決算資料，以及符合服務年限人員的實際核發數。"},{"id":"y2026-kinmen","jurisdiction_id":"kinmen","election_year":2026,"kind":"promise","topic":"care","title":"規劃興建第二座大同之家","summary":"為增加金門的老人安養量能，提出興建第二座大同之家的規劃。","owner_label":"陳玉珍","scope_label":"金門縣","deadline":null,"evidence_needed":"核對縣府公告的設址與興建計畫、工程預算、決標和完工驗收，並確認機構實際啟用及床位數。"},{"id":"y2026-lienchiang","jurisdiction_id":"lienchiang","election_year":2026,"kind":"promise","topic":"transit","title":"規劃建造新新臺馬輪","summary":"提出新船建造規劃，以改善馬祖對外及離島航運。","owner_label":"王忠銘","scope_label":"連江縣","deadline":null,"evidence_needed":"核對連江縣政府或交通主管機關發布的可行性評估、造船需求及核定計畫，後續再追蹤招標、交船和營運公告。"},{"id":"y2022-wanda-phase-one","jurisdiction_id":"new-taipei","election_year":2022,"kind":"policy","topic":"transit","title":"捷運萬大中和線第一期","summary":"新北市府於中和行動治理座談會提出 2027 年完工目標。第一期計畫約 9.5 公里，從臺北市中正紀念堂站往西南延伸，行經永和、中和與土城。","owner_label":"臺北市政府捷運工程局、新北市政府捷運工程局","scope_label":"中和・永和・土城及臺北市","deadline":"2027 年底完工（市府公告目標）","evidence_needed":"追蹤系統驗證、完工與通車許可。各里程碑應分別核對。"},{"id":"y2022-sport-center-two","jurisdiction_id":"new-taipei","election_year":2022,"kind":"policy","topic":"sport","title":"中和第二國民運動中心","summary":"在華洋路與大洋街口增設一座國民運動中心，規劃兒童運動、室內游泳池、羽球場與健身等設施。","owner_label":"新北市政府體育局","scope_label":"中和區・橋和站周邊","deadline":null,"evidence_needed":"追蹤工程期程、驗收文件及正式啟用公告。"},{"id":"y2022-guangfu-line","jurisdiction_id":"new-taipei","election_year":2022,"kind":"policy","topic":"transit","title":"捷運中和光復線可行性研究","summary":"辦理中和光復線新北市段可行性研究，評估藉由秀朗橋站銜接臺北公館的軌道服務。","owner_label":"新北市政府捷運工程局","scope_label":"中和區・新北市段","deadline":null,"evidence_needed":"查閱交通部審查結果、修正報告與後續核定文件。"},{"id":"y2022-zhonghe-sewer-phase-three","jurisdiction_id":"new-taipei","election_year":2022,"kind":"policy","topic":"environment","title":"中和第三期污水下水道工程","summary":"延伸污水下水道及用戶接管範圍。計畫涵蓋中正路、景平路以南與高速公路以北的中和都市計畫區。","owner_label":"新北市政府水利局","scope_label":"中和區・中正路與景平路以南","deadline":null,"evidence_needed":"按各工程標案查閱進度與接管戶數，分辨全中和累計與第三期新增數量。"},{"id":"y2022-anbang-childcare","jurisdiction_id":"new-taipei","election_year":2022,"kind":"policy","topic":"care","title":"中和安邦公共托育中心","summary":"將公共托育服務設於中和安邦青年社會住宅的公益空間，增加在地托育服務據點。","owner_label":"新北市政府社會局","scope_label":"中和區・安邦社宅","deadline":null,"evidence_needed":null},{"id":"y2022-anbang-housing","jurisdiction_id":"new-taipei","election_year":2022,"kind":"policy","topic":"housing","title":"中和安邦青年社會住宅","summary":"以國有土地撥用方式興建青年社會住宅，市府資料列載提供 632 戶。開發案內亦設置公共托育等公益空間。","owner_label":"新北市政府城鄉發展局","scope_label":"中和區・安邦段","deadline":null,"evidence_needed":null},{"id":"y2022-childcare-120","jurisdiction_id":"new-taipei","election_year":2022,"kind":"promise","topic":"care","title":"新北市公托於 2022 年達 120 家","summary":"2022 年新北市長選舉公報列出該年全市公共托育中心達 120 家的目標。家數與達標日期分別追蹤。","owner_label":"侯友宜（選舉公報）／新北市政府社會局","scope_label":"新北市全市・含中和據點","deadline":"2022 年底達 120 家","evidence_needed":"查核第 120 家於 2022 年底前的實際營運或主管機關核准資料，以確認是否如期達標。"},{"id":"y2022-yuanshan-slope","jurisdiction_id":"new-taipei","election_year":2022,"kind":"policy","topic":"space","title":"員山公園滑草坡及地坪修繕","summary":"修繕磨損的人工草皮及特色遊具區受損地坪，改善遊憩設施。","owner_label":"新北市中和區公所","scope_label":"中和區・員山公園","deadline":null,"evidence_needed":"補查區公所的復開公告、驗收資料或現場紀錄，確認本次修繕是否交付。"},{"id":"y2022-sport-center-reopen","jurisdiction_id":"new-taipei","election_year":2022,"kind":"policy","topic":"sport","title":"中和國民運動中心整修與復營運","summary":"既有中和國民運動中心重新招商並閉館整修。以整修後重新對外營運作為本案的交付節點。","owner_label":"新北市政府體育局","scope_label":"中和區・錦和路","deadline":null,"evidence_needed":null}],"events":[{"id":"y2026-taipei-promise","case_id":"y2026-taipei","event_on":"2026-12-08","date_precision":"day","stage":"recorded","headline":"收錄原始政見","note":"規劃提供一萬戶供婚育家庭使用的居住資源。公報未細分每類資源的戶數。","source_kind":"bulletin","source_title":"115 年臺北市長選舉公報","source_url":"https://bulletin.cec.gov.tw/01%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1/03%E7%9B%B4%E8%BD%84%E5%B8%82%E9%95%B7/115%E5%B9%B4/%E8%87%BA%E5%8C%97%E5%B8%82%E5%B8%82%E9%95%B7.pdf#page=1","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2026-new-taipei-promise","case_id":"y2026-new-taipei","event_on":"2026-12-08","date_precision":"day","stage":"recorded","headline":"收錄原始政見","note":"在淡海新市鎮二、三期、大柑園與麥仔園等重大開發地區，配合捷運與整體開發，規劃至少 5% 土地作為社會住宅用地。","source_kind":"media","source_title":"中央社｜2026 年 9 月 11 日李四川公布居住政見","source_url":"https://www.cna.com.tw/news/aloc/202609110114.aspx","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2026-keelung-promise","case_id":"y2026-keelung","event_on":"2026-12-08","date_precision":"day","stage":"recorded","headline":"收錄原始政見","note":"在基隆市長選舉公報提出全面以電動公車汰換老舊公車。","source_kind":"bulletin","source_title":"基隆市第20屆市長選舉公報，謝國樑政見","source_url":"https://eebulletin.cec.gov.tw/115/18%E5%9F%BA%E9%9A%86%E5%B8%82/01%E5%B8%82%E9%95%B7/%E5%9F%BA%E9%9A%86%E5%B8%82%E9%95%B7.pdf#page=1","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2026-taoyuan-promise","case_id":"y2026-taoyuan","event_on":"2026-12-08","date_precision":"day","stage":"recorded","headline":"收錄原始政見","note":"以 2030 年社會住宅累計完工一萬戶為目標。","source_kind":"bulletin","source_title":"115 年桃園市長選舉公報","source_url":"https://bulletin.cec.gov.tw/01%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1/03%E7%9B%B4%E8%BD%84%E5%B8%82%E9%95%B7/115%E5%B9%B4/%E6%A1%83%E5%9C%92%E5%B8%82%E5%B8%82%E9%95%B7.pdf#page=1","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2026-hsinchu-city-promise","case_id":"y2026-hsinchu-city","event_on":"2026-12-08","date_precision":"day","stage":"recorded","headline":"收錄原始政見","note":"在選舉公報提出持續推動 4,000 戶社會住宅。公報這一項未列完工期限。","source_kind":"bulletin","source_title":"新竹市第12屆市長選舉公報，高虹安政見","source_url":"https://eebulletin.cec.gov.tw/115/19%E6%96%B0%E7%AB%B9%E5%B8%82/01%E5%B8%82%E9%95%B7/%E6%96%B0%E7%AB%B9%E5%B8%82%E5%B8%82%E9%95%B7.pdf#page=1","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2026-hsinchu-county-promise","case_id":"y2026-hsinchu-county","event_on":"2026-12-08","date_precision":"day","stage":"recorded","headline":"收錄原始政見","note":"在 2026 年 11 月 19 日公辦電視政見發表會提出整合公車、停車場與 YouBike 的轉乘系統，並設置智慧候車亭。","source_kind":"media","source_title":"中央社，2026 年 11 月 19 日新竹縣長公辦政見會報導","source_url":"https://www.cna.com.tw/news/aloc/202611190137.aspx","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2026-yilan-promise","case_id":"y2026-yilan","event_on":"2026-12-08","date_precision":"day","stage":"recorded","headline":"收錄原始政見","note":"提出通勤月票補助方案，在公報列出 TPASS 月票每年最高補助新臺幣 3,600 元。","source_kind":"bulletin","source_title":"宜蘭縣第20屆縣長選舉公報，林國漳政見","source_url":"https://eebulletin.cec.gov.tw/115/16%E5%AE%9C%E8%98%AD%E7%B8%A3/01%E7%B8%A3%E9%95%B7/%E5%AE%9C%E8%98%AD%E7%B8%A3%E7%B8%A3%E9%95%B7%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1.pdf#page=1","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2026-miaoli-promise","case_id":"y2026-miaoli","event_on":"2026-12-08","date_precision":"day","stage":"recorded","headline":"收錄原始政見","note":"在公辦政見會提出新建龍鳳漁港漁貨大樓，配合西濱高架化改善漁港既有設施及使用空間。","source_kind":"media","source_title":"中央社｜2026 年 11 月 24 日苗栗縣長公辦政見會報導","source_url":"https://www.cna.com.tw/news/aloc/202611240272.aspx","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2026-taichung-promise","case_id":"y2026-taichung","event_on":"2026-12-08","date_precision":"day","stage":"recorded","headline":"收錄原始政見","note":"在四年內使臺中捷運綠線大坑延伸段進入施工。","source_kind":"bulletin","source_title":"115 年臺中市長選舉公報","source_url":"https://bulletin.cec.gov.tw/01%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1/03%E7%9B%B4%E8%BD%84%E5%B8%82%E9%95%B7/115%E5%B9%B4/%E8%87%BA%E4%B8%AD%E5%B8%82%E5%B8%82%E9%95%B7.pdf#page=1","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2026-changhua-promise","case_id":"y2026-changhua","event_on":"2026-12-08","date_precision":"day","stage":"recorded","headline":"收錄原始政見","note":"在公辦政見會提出與計程車業者合作，以公車票價提供偏鄉居民就醫及日常交通服務。","source_kind":"media","source_title":"中央社｜2026 年 11 月 18 日彰化縣長公辦政見會報導","source_url":"https://www.cna.com.tw/news/aloc/202611180103.aspx","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2026-nantou-promise","case_id":"y2026-nantou","event_on":"2026-12-08","date_precision":"day","stage":"recorded","headline":"收錄原始政見","note":"將縣立高中與公立國中小學生的午餐補助，自 115 學年度第 2 學期起每人每餐增加新台幣 10 元。","source_kind":"bulletin","source_title":"115 年南投縣長選舉公報・許淑華欄","source_url":"https://bulletin.cec.gov.tw/01%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1/04%E7%B8%A3%E5%B8%82%E9%95%B7/115%E5%B9%B4/%E5%8D%97%E6%8A%95%E7%B8%A3%E7%B8%A3%E9%95%B7.pdf#page=1","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2026-nantou-county-announcement","case_id":"y2026-nantou","event_on":"2026-08-31","date_precision":"day","stage":"recorded","headline":"縣府公布預計施行日","note":"南投縣政府於新任期開始前宣布預定自 2027 年 2 月調整補助。仍待新任期的生效文件與撥款紀錄。","source_kind":"official","source_title":"南投縣政府｜宣布調高校園午餐補助","source_url":"https://www.nantou.gov.tw/big5/news_content.php?cid=252&dptid=376480000&id=168325","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2026-yunlin-promise","case_id":"y2026-yunlin","event_on":"2026-12-08","date_precision":"day","stage":"recorded","headline":"收錄原始政見","note":"競選期間提出將敬老卡點數調整為每月 1,000 點，全年合計 12,000 點。","source_kind":"bulletin","source_title":"雲林縣第 20 屆縣長選舉公報｜3 號劉建國政見欄","source_url":"https://bulletin.cec.gov.tw/01%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1/04%E7%B8%A3%E5%B8%82%E9%95%B7/115%E5%B9%B4/%E9%9B%B2%E6%9E%97%E7%B8%A3%E7%B8%A3%E9%95%B7.pdf#page=1","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2026-chiayi-city-promise","case_id":"y2026-chiayi-city","event_on":"2026-12-08","date_precision":"day","stage":"recorded","headline":"收錄原始政見","note":"提出成立文化觀光發展推動委員會，協調市府與相關單位串接林業文化、特色街區和周邊觀光資源。","source_kind":"bulletin","source_title":"嘉義市第 12 屆市長選舉公報｜4 號王美惠政見欄","source_url":"https://bulletin.cec.gov.tw/01%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1/04%E7%B8%A3%E5%B8%82%E9%95%B7/115%E5%B9%B4/%E5%98%89%E7%BE%A9%E5%B8%82%E5%B8%82%E9%95%B7.pdf#page=1","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2026-chiayi-county-promise","case_id":"y2026-chiayi-county","event_on":"2026-12-08","date_precision":"day","stage":"recorded","headline":"收錄原始政見","note":"提出爭取嘉義科學園區第三期，並將用水、用電等基礎設施納入推動重點。","source_kind":"bulletin","source_title":"嘉義縣第 20 屆縣長選舉公報｜2 號蔡易餘政見欄","source_url":"https://bulletin.cec.gov.tw/01%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1/04%E7%B8%A3%E5%B8%82%E9%95%B7/115%E5%B9%B4/%E5%98%89%E7%BE%A9%E7%B8%A3%E7%B8%A3%E9%95%B7.pdf#page=1","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2026-tainan-promise","case_id":"y2026-tainan","event_on":"2026-12-08","date_precision":"day","stage":"recorded","headline":"收錄原始政見","note":"在 2026 年 11 月 17 日公辦政見發表會提出，將市府工程招標納入法務部採購廉政平台，接受中央監督。","source_kind":"media","source_title":"公視新聞｜2026 年 11 月 18 日報導臺南市長公辦政見發表會","source_url":"https://news.pts.org.tw/article/836252","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2026-kaohsiung-promise","case_id":"y2026-kaohsiung","event_on":"2026-12-08","date_precision":"day","stage":"recorded","headline":"收錄原始政見","note":"在 2026 年 11 月 14 日公辦政見發表會提出，將高雄市敬老卡的年度點數提高至 15,000 點。","source_kind":"media","source_title":"中央社｜2026 年 11 月 14 日高雄市長公辦政見發表會","source_url":"https://www.cna.com.tw/news/aloc/202611140167.aspx","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2026-pingtung-promise","case_id":"y2026-pingtung","event_on":"2026-12-08","date_precision":"day","stage":"recorded","headline":"收錄原始政見","note":"以高鐵特定區和屏東科學園區作為發展核心，啟動周邊地區的都市更新。","source_kind":"bulletin","source_title":"115 年屏東縣第 20 屆縣長選舉公報，第 1 頁","source_url":"https://bulletin.cec.gov.tw/01%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1/04%E7%B8%A3%E5%B8%82%E9%95%B7/115%E5%B9%B4/%E5%B1%8F%E6%9D%B1%E7%B8%A3%E7%B8%A3%E9%95%B7.pdf#page=1","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2026-hualien-promise","case_id":"y2026-hualien","event_on":"2026-12-08","date_precision":"day","stage":"recorded","headline":"收錄原始政見","note":"提出組建防災專業團隊，讓防災治理涵蓋不同類型的災害。","source_kind":"bulletin","source_title":"花蓮縣第20屆縣長選舉公報，游淑貞政見","source_url":"https://eebulletin.cec.gov.tw/115/15%E8%8A%B1%E8%93%AE%E7%B8%A3/01%E7%B8%A3%E9%95%B7/%E8%8A%B1%E8%93%AE%E7%B8%A3%E7%B8%A3%E9%95%B7.pdf#page=1","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2026-taitung-promise","case_id":"y2026-taitung","event_on":"2026-12-08","date_precision":"day","stage":"recorded","headline":"收錄原始政見","note":"提出在各鄉鎮布建公共托育據點，增加家庭可近的托育服務。","source_kind":"bulletin","source_title":"臺東縣第20屆縣長選舉公報，吳秀華政見","source_url":"https://bulletin.cec.gov.tw/01%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1/04%E7%B8%A3%E5%B8%82%E9%95%B7/115%E5%B9%B4/%E8%87%BA%E6%9D%B1%E7%B8%A3%E7%B8%A3%E9%95%B7.pdf#page=1","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2026-penghu-promise","case_id":"y2026-penghu","event_on":"2026-12-08","date_precision":"day","stage":"recorded","headline":"收錄原始政見","note":"對服務滿三年的醫護人員，規劃每人每月發給 5,000 元留任津貼。","source_kind":"bulletin","source_title":"115 年澎湖縣第 20 屆縣長選舉公報，第 1 頁","source_url":"https://bulletin.cec.gov.tw/01%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1/04%E7%B8%A3%E5%B8%82%E9%95%B7/115%E5%B9%B4/%E6%BE%8E%E6%B9%96%E7%B8%A3%E7%B8%A3%E9%95%B7.pdf#page=1","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2026-kinmen-promise","case_id":"y2026-kinmen","event_on":"2026-12-08","date_precision":"day","stage":"recorded","headline":"收錄原始政見","note":"為增加金門的老人安養量能，提出興建第二座大同之家的規劃。","source_kind":"bulletin","source_title":"115 年金門縣第 9 屆縣長、縣議員選舉公報（第三選區），第 1 頁","source_url":"https://bulletin.cec.gov.tw/01%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1/06%E7%B8%A3%E5%B8%82%E8%AD%B0%E5%93%A1/115%E5%B9%B4/21%E9%87%91%E9%96%80%E7%B8%A3/%E9%87%91%E9%96%80%E7%B8%A3%E7%AC%AC9%E5%B1%86%E7%B8%A3%E9%95%B7%E3%80%81%E7%B8%A3%E8%AD%B0%E5%93%A1%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1%E6%AD%A3%E9%9D%A2-%E7%AC%AC%E4%B8%89%E5%8D%80.pdf#page=1","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2026-lienchiang-promise","case_id":"y2026-lienchiang","event_on":"2026-12-08","date_precision":"day","stage":"recorded","headline":"收錄原始政見","note":"提出新船建造規劃，以改善馬祖對外及離島航運。","source_kind":"bulletin","source_title":"115 年連江縣第 9 屆縣長、縣議員選舉公報（第一選區），第 1 頁","source_url":"https://bulletin.cec.gov.tw/01%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1/04%E7%B8%A3%E5%B8%82%E9%95%B7/115%E5%B9%B4/%E9%80%A3%E6%B1%9F%E7%B8%A3%E7%B8%A3%E9%95%B7.pdf#page=1","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2022-wanda-phase-one-1","case_id":"y2022-wanda-phase-one","event_on":"2026-03-05","date_precision":"day","stage":"ongoing","headline":"市府說明完工目標","note":"市府在中和行動治理座談會說明萬大中和線施工進度，提出 2027 年完工目標。","source_kind":"official","source_title":"新北市民政局・2026 年 3 月中和行動治理","source_url":"https://www.ntpc.gov.tw/ch/home.jsp?dataserno=202603050010&id=28","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2022-wanda-phase-one-2","case_id":"y2022-wanda-phase-one","event_on":"2026-08-03","date_precision":"day","stage":"ongoing","headline":"公布主線動態測試進展","note":"雙北市府視察莒光站至連城錦和站區間。官方表示主線動態測試已於 5 月啟動，進入系統整合驗證階段。","source_kind":"official","source_title":"新北市新聞局・萬大中和線主線動態測試","source_url":"https://www.ntpc.gov.tw/ch/home.jsp?dataserno=14cf07c6385b2c70d914da871f484bc2&id=e8ca970cde5c00e1","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2022-wanda-phase-one-3","case_id":"y2022-wanda-phase-one","event_on":"2026-09-15","date_precision":"day","stage":"ongoing","headline":"總質詢說明道路復舊","note":"市府說明連城路採分段復舊；捷運站周邊工程包含人行道拓寬、植栽與電桿下地。","source_kind":"official","source_title":"新北市新聞局・總質詢與連城路復舊說明","source_url":"https://www.ntpc.gov.tw/ch/home.jsp?dataserno=248aa74a2cf3fe67104af49e071c034e&id=e8ca970cde5c00e1","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2022-wanda-phase-one-4","case_id":"y2022-wanda-phase-one","event_on":"2026-11-01","date_precision":"month","stage":"ongoing","headline":"捷運局公布 11 月工程進度","note":"工程進度專頁列出截至 2026 年 11 月底的施工資料，持續追蹤系統驗證與道路復舊。","source_kind":"project","source_title":"新北捷運局・萬大中和線施工進度","source_url":"https://www.dorts.ntpc.gov.tw/about/routeProgress/8pRG2lkJmb5z","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2022-sport-center-two-1","case_id":"y2022-sport-center-two","event_on":"2026-08-03","date_precision":"day","stage":"planning","headline":"列入中和推動中的建設","note":"中和行動治理座談會提及推動第二座國民運動中心。","source_kind":"official","source_title":"新北市秘書處・2026 年 8 月中和行動治理","source_url":"https://www.sec.ntpc.gov.tw/home.jsp?act=be4f48068b2b0031&dataserno=358525a21c8f423631b4d8dd6e5cdecd&id=6918f79d690935a2","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2022-sport-center-two-2","case_id":"y2022-sport-center-two","event_on":"2026-11-19","date_precision":"day","stage":"ongoing","headline":"體育局公布開工","note":"市府舉行開工祈福典禮，體育局表示工程進入興建階段。館址鄰近環狀線橋和站。","source_kind":"official","source_title":"新北市體育局・中和第二國民運動中心開工","source_url":"https://www.t-sports.ntpc.gov.tw/home.jsp?act=be4f48068b2b0031&dataserno=8688e825788678697763da11ef7b6657&id=d127e0ce0f4f407b&mserno=80f554463f3ffb1cdf8c2eca4d6fe9ec","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2022-guangfu-line-1","case_id":"y2022-guangfu-line","event_on":"2026-03-05","date_precision":"day","stage":"planning","headline":"市府說明啟動評估","note":"市府表示已展開可行性研究，預計在 2026 年內提送中央。","source_kind":"official","source_title":"新北市民政局・2026 年 3 月中和行動治理","source_url":"https://www.ntpc.gov.tw/ch/home.jsp?dataserno=202603050010&id=28","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2022-guangfu-line-2","case_id":"y2022-guangfu-line","event_on":"2026-09-04","date_precision":"day","stage":"planning","headline":"市級協調小組審查通過","note":"新北市捷運局大事紀登載，可行性研究報告通過市級協調小組審查。","source_kind":"project","source_title":"新北捷運局・大事紀","source_url":"https://www.dorts.ntpc.gov.tw/agency/memorabilia?Page=1","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2022-guangfu-line-3","case_id":"y2022-guangfu-line","event_on":"2026-09-29","date_precision":"day","stage":"planning","headline":"可行性研究送交通部","note":"新北市段研究提報交通部。現有紀錄支持進入中央審查階段。","source_kind":"project","source_title":"新北捷運局・大事紀","source_url":"https://www.dorts.ntpc.gov.tw/agency/memorabilia?Page=1","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2022-zhonghe-sewer-phase-three-1","case_id":"y2022-zhonghe-sewer-phase-three","event_on":"2026-03-05","date_precision":"day","stage":"ongoing","headline":"市府說明第三期已動工","note":"水利局在座談會說明中和污水接管情形，並表示第三期工程已開始。","source_kind":"official","source_title":"新北市民政局・2026 年 3 月中和行動治理","source_url":"https://www.ntpc.gov.tw/ch/home.jsp?dataserno=202603050010&id=28","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2022-zhonghe-sewer-phase-three-2","case_id":"y2022-zhonghe-sewer-phase-three","event_on":"2026-05-11","date_precision":"day","stage":"ongoing","headline":"水利局更新第三期實施計畫","note":"修正計畫說明第三期接管範圍及分標工程，可據此追蹤各標進度。","source_kind":"project","source_title":"新北市水利局・中和污水下水道第三期修正計畫","source_url":"https://www.wrs.ntpc.gov.tw/home.jsp?act=be4f48068b2b0031&dataserno=2fa45ad87c9f3c4a9646f3abecd519b2&id=2838c99ae3b46b5f","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2022-anbang-childcare-1","case_id":"y2022-anbang-childcare","event_on":"2025-07-11","date_precision":"day","stage":"done","headline":"安邦公托正式啟用","note":"社會局公告中和安邦公共托育中心啟用，是市府所列的第 127 家公共托育中心。","source_kind":"official","source_title":"新北市社會局・中和安邦公托啟用","source_url":"https://www.ntpc.gov.tw/ch/home.jsp?dataserno=202507110042&id=28","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2022-anbang-housing-1","case_id":"y2022-anbang-housing","event_on":"2024-08-01","date_precision":"month","stage":"ongoing","headline":"辦理社會住宅招租","note":"市府成果資料記錄取得使用執照後辦理招租。","source_kind":"project","source_title":"新北市施政成果網・中和安邦段青年社宅","source_url":"https://wedid.ntpc.gov.tw/governance/detail/1RBlNQ3YLJgY","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2022-anbang-housing-2","case_id":"y2022-anbang-housing","event_on":"2024-12-01","date_precision":"month","stage":"ongoing","headline":"完成驗收及點交","note":"市府成果資料記錄工程已完成驗收與點交。","source_kind":"project","source_title":"新北市施政成果網・中和安邦段青年社宅","source_url":"https://wedid.ntpc.gov.tw/governance/detail/1RBlNQ3YLJgY","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2022-anbang-housing-3","case_id":"y2022-anbang-housing","event_on":"2025-03-01","date_precision":"month","stage":"done","headline":"住戶入住","note":"市府成果資料記錄 2025 年 3 月入住，支持住宅案已交付使用。","source_kind":"project","source_title":"新北市施政成果網・中和安邦段青年社宅","source_url":"https://wedid.ntpc.gov.tw/governance/detail/1RBlNQ3YLJgY","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2022-childcare-120-1","case_id":"y2022-childcare-120","event_on":"2022-11-01","date_precision":"month","stage":"pending","headline":"選舉公報列出家數目標","note":"侯友宜的政見公報在托育項下列出 2022 年全市達 120 家。","source_kind":"bulletin","source_title":"新北市第 4 屆市長選舉公報・侯友宜欄","source_url":"https://bulletin.cec.gov.tw/01%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1/05%E7%9B%B4%E8%BD%84%E5%B8%82%E8%AD%B0%E5%93%A1/111%E5%B9%B4/02%E6%96%B0%E5%8C%97%E5%B8%82/12-%E6%96%B0%E5%8C%97%E5%B8%82%E9%81%B8%E8%88%89%E5%85%AC%E5%A0%B1-%E7%AC%AC%E5%8D%81%E4%BA%8C%E3%80%81%E5%8D%81%E4%B8%89%E9%81%B8%E5%8D%80.pdf#page=1","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2022-childcare-120-2","case_id":"y2022-childcare-120","event_on":"2022-12-21","date_precision":"day","stage":"ongoing","headline":"市政會議記錄最後據點裝修","note":"市政會議紀錄記載第 120 家當時接近完成裝修。","source_kind":"meeting","source_title":"新北市政府・2022 年 12 月 21 日市政會議紀錄","source_url":"https://www.ntpc.gov.tw/ch/home.jsp?dataserno=07a7be0cb76a96f9b58fbfa50112da0d&id=cc26771b712271d6","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2022-childcare-120-3","case_id":"y2022-childcare-120","event_on":"2023-01-16","date_precision":"day","stage":"pending","headline":"聯合開幕確認家數達 120 家","note":"中央社記錄第 114 到 120 家聯合開幕，包含中和數處據點。2022 年底是否已全數營運仍待查證。","source_kind":"media","source_title":"中央社・新北成立第 120 家公托","source_url":"https://www.cna.com.tw/news/aloc/202301160106.aspx","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2022-yuanshan-slope-1","case_id":"y2022-yuanshan-slope","event_on":"2025-09-01","date_precision":"day","stage":"pending","headline":"區公所公告施工及部分暫停使用","note":"公告預定 2025 年 9 月 1 日開工並暫停部分區域使用，完工及復開有待佐證。","source_kind":"official","source_title":"中和區公所・員山公園滑草坡及地坪修繕公告","source_url":"https://www.zhonghe.ntpc.gov.tw/home.jsp?act=be4f48068b2b0031&dataserno=8172512cbfd8aab4a43098f9ddc9608d&id=f57762b740db24e7","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2022-sport-center-reopen-1","case_id":"y2022-sport-center-reopen","event_on":"2023-11-10","date_precision":"day","stage":"ongoing","headline":"重新招商並閉館整修","note":"市府成果頁記錄原中心自 2023 年 11 月重新招商並閉館整修。","source_kind":"project","source_title":"新北市施政成果網・中和國民運動中心","source_url":"https://wedid.ntpc.gov.tw/governance/detail/YAyQv5dolmE4","recorded_at":"2026-12-08T06:00:00+00:00"},{"id":"y2022-sport-center-reopen-2","case_id":"y2022-sport-center-reopen","event_on":"2024-04-20","date_precision":"day","stage":"done","headline":"既有場館恢復營運","note":"市府成果頁記載整修後於 2024 年 4 月 20 日正式營運。","source_kind":"project","source_title":"新北市施政成果網・中和國民運動中心","source_url":"https://wedid.ntpc.gov.tw/governance/detail/YAyQv5dolmE4","recorded_at":"2026-12-08T06:00:00+00:00"}],"checks":[{"check_day":"2026-12-08","checked_at":"2026-12-08 06:42:04.312561+00","result":"checked","jurisdictions_checked":22,"events_added":44,"summary":"初次建檔：核對中選會 12 月 4 日當選公告及各縣市首筆政見來源，並匯入中和原檔的九個歷史案件。"}]};
const BUILD_CONFIG = {"database":{"projectUrl":"https://ryzhinbyqvqtwjyhacyt.supabase.co","publishableKey":"sb_publishable_c_AMl2aFeVnTQpuxyLb9pg_V2i7LydH"},"scheduled":true};
const ICONS = {
  radar: '<circle cx="12" cy="12" r="8.25"/><circle cx="12" cy="12" r="4.25"/><path d="m12 12 5.8-5.8"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/>',
  pin: '<path d="M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" stroke-width="2.4"/>',
  activity: '<path d="M3 12h4l3-7 4 14 3-7h4"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/>',
  time: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pending: '<circle cx="12" cy="12" r="9"/><path d="M12 16.5h.01M9.3 9a2.8 2.8 0 1 1 4.6 2.2c-1.3 1-1.9 1.4-1.9 2.3"/>',
  download: '<path d="M12 3v12m-4-4 4 4 4-4M5 15v5h14v-5"/>',
  search: '<circle cx="10.7" cy="10.7" r="5.7"/><path d="m15 15 4 4"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  sort: '<path d="M4 6h16M4 12h11M4 18h6"/>',
  archive: '<path d="M4 6h16v4H4zM6 10v10h12V10m-9 4h6"/>',
  file: '<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>',
  "file-check": '<path d="M6 3h8l4 4v14H6zM14 3v5h4m-9 6 2 2 4-4"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  edit: '<path d="m13 6 5 5M4 20l4.6-.9L20 7.7a2 2 0 0 0 0-2.8l-.9-.9a2 2 0 0 0-2.8 0L4.9 15.4ZM12 20h8"/>',
  grid: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
  calendar: '<rect x="4" y="6" width="16" height="14" rx="2"/><path d="M8 4v4m8-4v4M4 10h16"/>',
  train: '<rect x="5.5" y="3" width="13" height="14" rx="3"/><path d="M5.5 10h13m-10 7-2 4m9-4 2 4M9 13.5h.01m6 0h.01M12 3v7"/>',
  heart: '<path d="M12 20s-8-4.6-8-10.1C4 5.8 9 4.2 12 8c3-3.8 8-2.2 8 1.9C20 15.4 12 20 12 20Z"/>',
  home: '<path d="m3 10 9-7 9 7M5 9v11h14V9m-9 11v-6h4v6"/>',
  sport: '<path d="m5 9 3-3m8 12 3-3M4 7l4 4m8 2 4 4M6 5l4 4m4 6 4 4M8.5 15.5l7-7M7 17l4-4m2-2 4-4"/>',
  water: '<path d="M12 3c2.4 3.7 6 7.2 6 11a6 6 0 0 1-12 0c0-3.8 3.6-7.3 6-11Z"/><path d="M9 14a3 3 0 0 0 3 3"/>',
  tree: '<path d="M12 21v-5m0-13-6 8h3l-4 5h14l-4-5h3Z"/>',
  link: '<path d="M10 13a3.2 3.2 0 0 0 4.5 0l3.2-3.2a3.2 3.2 0 1 0-4.5-4.5l-1.4 1.4m.2 4.3a3.2 3.2 0 0 0-4.5 0l-3.2 3.2a3.2 3.2 0 1 0 4.5 4.5l1.4-1.4"/>'
};
const REGIONS = { north: "北部", central: "中部", south: "南部", east: "東部", islands: "離島" };
const TOPICS = {
  transit: "交通建設", housing: "居住與社宅", care: "社福與照護",
  economy: "產業經濟", environment: "環境治理", education: "教育",
  infrastructure: "公共建設", governance: "施政與治理", safety: "防災與安全",
  culture: "文化觀光", sport: "運動休閒", space: "公共空間", other: "其他議題"
};
const STAGES = { recorded: "已建檔", planning: "規劃中", ongoing: "執行中", done: "已完成", pending: "待查證", delayed: "已延宕" };
const KINDS = { promise: "政見承諾", policy: "施政紀錄" };
const SOURCES = {
  bulletin: "選舉公報", official: "機關公告", project: "施政資料", meeting: "會議紀錄",
  procurement: "政府採購", media: "媒體報導", other: "其他來源"
};
const STORAGE_KEY = "taiwan-civic-watch-connection";
const YEAR = 2026;
const PAGE_SIZE = 12;
const $ = (selector) => document.querySelector(selector);
const page = document.body.dataset.page;
let filters = new URLSearchParams(window.location.search);
const input = $("#search");
const termSelect = $("#term-filter");
const citySelect = $("#city-filter");
const topicSelect = $("#topic-filter");
const stageSelect = $("#stage-filter");
const regionButtons = $("#region-filters");
const kindButtons = $("#kind-filters");
const caseDialog = $("#case-dialog");
const connectionDialog = $("#connection-dialog");
const connectionForm = $("#connection-form");

function escapeHtml(value) {
  const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(value ?? "").replace(/[&<>"']/g, (part) => entities[part]);
}

function icon(name) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    (ICONS[name] || ICONS.file) + "</svg>";
}

function safeUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password ? url.href : "";
  } catch { return ""; }
}

function sourceLink(url, label) {
  const address = safeUrl(url);
  return address ? '<a class="source-link" href="' + escapeHtml(address) + '" target="_blank" rel="noopener noreferrer">' +
    icon("link") + '<span>' + escapeHtml(label) + "</span></a>" : "";
}

function dateLabel(value, precision = "day") {
  const date = String(value || "").slice(0, precision === "month" ? 7 : 10);
  return /^\d{4}-\d{2}(-\d{2})?$/.test(date) ? date.replaceAll("-", ".") : "";
}

function dateTag(value, precision) {
  const date = dateLabel(value, precision);
  return date ? '<time datetime="' + date.replaceAll(".", "-") + '">' + date + "</time>" : "";
}

function textOptions(items) {
  return items.map(([value, label]) =>
    '<option value="' + escapeHtml(value) + '">' + escapeHtml(label) + "</option>"
  ).join("");
}

function setOptions(control, items, initial) {
  control.innerHTML = textOptions(items);
  control.value = items.some(([key]) => key === initial) ? initial : items[0][0];
}

function idPattern(value) {
  return typeof value === "string" && /^[a-z0-9][a-z0-9-]{0,119}$/.test(value);
}

function termKey(cityId, year) {
  return cityId + "/" + year;
}

function byEvidenceDate(a, b) {
  return b.event_on.localeCompare(a.event_on) ||
    b.recorded_at.localeCompare(a.recorded_at) || a.id.localeCompare(b.id);
}

function buildModel(snapshot) {
  const keys = ["jurisdictions", "terms", "cases", "events", "checks"];
  if (!snapshot || !keys.every((key) => Array.isArray(snapshot[key])) || !snapshot.jurisdictions.length) {
    throw new Error("專案還沒有完整的政見觀測站資料。");
  }
  const cities = [...snapshot.jurisdictions].sort((a, b) => a.ordinal - b.ordinal);
  const cityMap = new Map(cities.map((city) => [city.id, city]));
  const termMap = new Map(snapshot.terms.map((term) => [termKey(term.jurisdiction_id, term.election_year), term]));
  const events = new Map();
  for (const event of snapshot.events) {
    if (!idPattern(event.case_id) || !idPattern(event.id) || !dateLabel(event.event_on)) continue;
    const entries = events.get(event.case_id) || [];
    entries.push(event);
    events.set(event.case_id, entries);
  }
  const rows = [];
  for (const record of snapshot.cases) {
    const city = cityMap.get(record.jurisdiction_id);
    const term = termMap.get(termKey(record.jurisdiction_id, record.election_year));
    if (!city || !term || !idPattern(record.id) || !Object.hasOwn(KINDS, record.kind)) continue;
    const timeline = (events.get(record.id) || []).sort(byEvidenceDate);
    const latest = timeline[0];
    const stage = latest && Object.hasOwn(STAGES, latest.stage) ? latest.stage : "pending";
    const topic = Object.hasOwn(TOPICS, record.topic) ? record.topic : "other";
    const keywords = [record.title, record.summary, record.owner_label, record.scope_label, city.name, term.election_year,
      term.executive_name, TOPICS[topic], ...timeline.flatMap((event) => [event.headline, event.source_title])];
    rows.push({ record, city, term, timeline, latest, stage, topic, search: normalize(keywords.join(" ")) });
  }
  rows.sort((a, b) => {
    const byDate = (b.latest?.event_on || "").localeCompare(a.latest?.event_on || "");
    return byDate || a.city.ordinal - b.city.ordinal || a.record.title.localeCompare(b.record.title, "zh-TW");
  });
  return {
    cities, cityMap, termMap, rows, years: [...new Set(snapshot.terms.map((term) => term.election_year))].sort((a, b) => b - a),
    checks: [...snapshot.checks].sort((a, b) => b.check_day.localeCompare(a.check_day)),
    evidenceCount: rows.reduce((total, row) => total + row.timeline.length, 0)
  };
}

let model = buildModel(BUILT_IN_DATA);
let activeRegion = "";
let activeKind = "";
let visiblePage = 1;
let openCaseId = "";
let config = loadConfig();
let loading = false;
let sourceMode = "snapshot";

function normalize(value) {
  return value.normalize("NFKC").toLowerCase().replaceAll("台", "臺");
}

function hasPastShortfall({ record, timeline }) {
  return record.kind === "promise" && record.election_year < YEAR &&
    timeline.some((event) => event.stage === "delayed");
}

function caseStatusLabel(row) {
  if (!hasPastShortfall(row)) return STAGES[row.stage];
  return row.stage === "done" ? "逾期達成" : "未達成";
}

function statusTag(status, id = "", label = "") {
  const key = Object.hasOwn(STAGES, status) ? status : "pending";
  return '<span class="status ' + key + '"' + (id ? ' id="' + escapeHtml(id) + '"' : "") + ">" +
    escapeHtml(label || STAGES[key]) + "</span>";
}

function setMetrics() {
  $("#metric-cities").textContent = model.cities.length;
  $("#metric-promises").textContent = model.rows.filter((row) => row.record.kind === "promise").length;
  $("#metric-policies").textContent = model.rows.filter((row) => row.record.kind === "policy").length;
  $("#metric-evidence").textContent = model.evidenceCount;
}

function renderCities() {
  const tally = new Map();
  for (const { record, city } of model.rows) {
    if (record.election_year === YEAR && record.kind === "promise") {
      tally.set(city.id, (tally.get(city.id) || 0) + 1);
    }
  }
  const cities = model.cities.filter((city) => !activeRegion || city.region === activeRegion);
  $("#city-grid").innerHTML = cities.map((city) => {
    const term = model.termMap.get(termKey(city.id, YEAR));
    const count = tally.get(city.id) || 0;
    return '<a class="city-card" href="/cases/?city=' + encodeURIComponent(city.id) + '">' +
      '<span class="city-area"><span class="area-dot ' + escapeHtml(city.region) + '" aria-hidden="true"></span>' +
      escapeHtml(REGIONS[city.region]) + "</span><h3>" + escapeHtml(city.name) + "</h3><p>" +
      escapeHtml(term?.executive_name || "待查證") + '</p><span class="city-card-count">' +
      (count ? count + " 項政見" : "待建檔") + "</span></a>";
  }).join("");
  for (const button of regionButtons.children) {
    button.setAttribute("aria-pressed", String(button.dataset.region === activeRegion));
  }
}

function renderCityProfile() {
  const element = $("#city-profile");
  const city = model.cityMap.get(citySelect.value);
  element.hidden = !city;
  if (!city) return;
  const defaultYear = activeKind === "unmet" ?
    model.years.find((year) => year < YEAR && model.termMap.has(termKey(city.id, year))) : YEAR;
  const year = Number(termSelect.value) || defaultYear;
  const term = model.termMap.get(termKey(city.id, year));
  const identity = term ? term.executive_name + " · " + term.election_year + " 年選舉當選" : "該屆資料尚未收錄";
  element.innerHTML = "<div><h3>" + escapeHtml(city.name) + "</h3><p>" + escapeHtml(identity) +
    (term ? " · 任期自 " + dateLabel(term.term_start) + " 起" : "") + '</p></div><div class="city-profile-links">' +
    sourceLink(term?.bulletin_url, "選舉公報") + sourceLink(term?.result_url, "當選公告") +
    sourceLink(city.government_url, "縣市政府") + "</div>";
}

function filteredRows() {
  const words = normalize(input.value).trim().split(/\s+/).filter(Boolean);
  return model.rows.filter((row) =>
    (!termSelect.value || String(row.record.election_year) === termSelect.value) &&
    (!citySelect.value || row.city.id === citySelect.value) &&
    (!activeKind || (activeKind === "unmet" ? hasPastShortfall(row) : row.record.kind === activeKind)) &&
    (!topicSelect.value || row.topic === topicSelect.value) &&
    (!stageSelect.value || row.stage === stageSelect.value) &&
    words.every((word) => row.search.includes(word))
  );
}

function nationwideOrder(rows) {
  const cityLeads = new Map();
  for (const row of rows) {
    if (!cityLeads.has(row.city.id)) cityLeads.set(row.city.id, row);
  }
  const regionGroups = new Map(Object.keys(REGIONS).map((region) => [region, []]));
  for (const row of cityLeads.values()) {
    if (!regionGroups.has(row.city.region)) regionGroups.set(row.city.region, []);
    regionGroups.get(row.city.region).push(row);
  }
  const leads = [];
  for (let index = 0; leads.length < cityLeads.size; index += 1) {
    for (const group of regionGroups.values()) {
      if (group[index]) leads.push(group[index]);
    }
  }
  const leadIds = new Set(leads.map(({ record }) => record.id));
  return [...leads, ...rows.filter(({ record }) => !leadIds.has(record.id))];
}

function recordCard(row) {
  const { record, city, term, topic, stage } = row;
  const titleId = "title-" + record.id;
  const metaId = "meta-" + record.id;
  const stageId = "stage-" + record.id;
  const detail = term.election_year + " 年 · " + TOPICS[topic];
  return '<article><a class="record-card" href="#case/' + record.id + '" aria-labelledby="' + titleId +
    ' ' + metaId + ' ' + stageId + '"><div class="card-top"><p class="card-meta" id="' + metaId + '">' +
    escapeHtml(city.name) + " · " + detail + "</p>" + statusTag(stage, stageId, caseStatusLabel(row)) +
    '</div><div class="card-heading"><h2 id="' + titleId + '">' + escapeHtml(record.title) +
    '</h2><span class="card-arrow">' + icon("chevron") + '</span></div><p class="card-summary">' +
    escapeHtml(record.summary) + "</p></a></article>";
}

function renderCases() {
  const rows = filteredRows();
  const ordered = citySelect.value ? rows : nationwideOrder(rows);
  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const requestedPage = Number(filters.get("page"));
  visiblePage = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? Math.min(requestedPage, pages) : 1;
  const start = (visiblePage - 1) * PAGE_SIZE;
  const shown = ordered.slice(start, start + PAGE_SIZE);
  $("#record-grid").innerHTML = shown.map(recordCard).join("");
  $("#empty-state").hidden = rows.length > 0 || sourceMode === "loading";
  $("#csv-export").disabled = !rows.length;
  $("#case-pagination").hidden = pages === 1;
  $("#page-number").textContent = "第 " + visiblePage + " / " + pages + " 頁";
  $("#previous-page").disabled = visiblePage === 1;
  $("#next-page").disabled = visiblePage === pages;
  const termLabel = termSelect.selectedOptions[0]?.textContent || "";
  const rangeLabel = pages > 1 ? (start + 1) + "–" + (start + shown.length) + " ／ " : "";
  $("#results-count").textContent = termLabel + " · " + rangeLabel + "共 " + rows.length + " 筆";
  $("#unmet-description").hidden = activeKind !== "unmet";
  const advancedCount = [termSelect.value, topicSelect.value, stageSelect.value].filter(Boolean).length;
  const badge = $("#advanced-count");
  badge.textContent = advancedCount;
  badge.hidden = !advancedCount;
  kindButtons.querySelectorAll("[data-kind]").forEach((element) => {
    element.setAttribute("aria-pressed", String(element.dataset.kind === activeKind));
  });
  renderCityProfile();
}

function renderActivity() {
  $("#daily-description").textContent = BUILD_CONFIG.scheduled ?
    "每日約上午 8 時（台灣時間）查詢公開資料。" : "呈現近期查證的縣市與來源紀錄。";
  $("#daily-list").innerHTML = model.checks.length ? model.checks.map((check) =>
    '<li class="check-entry"><div class="check-entry-head">' + dateTag(check.check_day) +
    '<span class="check-stage ' + (check.result === "partial" ? "partial" : "") + '">' +
    (check.result === "partial" ? "部分查證" : "已核對") + '</span></div><strong>' +
    Number(check.jurisdictions_checked) + " 縣市 · 新增 " + Number(check.events_added) + " 筆紀錄" +
    '</strong><p class="check-summary">' + escapeHtml(check.summary) + "</p></li>"
  ).join("") : '<li class="daily-empty">目前快照尚無每日查證紀錄。</li>';
  const originals = new Set(["bulletin", "official", "project", "meeting", "procurement"]);
  const highlights = new Map();
  for (const row of model.rows) {
    if (row.record.election_year !== YEAR || highlights.has(row.city.region)) continue;
    const evidence = row.timeline.find((event) => originals.has(event.source_kind));
    if (evidence) highlights.set(row.city.region, { ...row, evidence });
  }
  const focusRows = Object.keys(REGIONS).map((region) => highlights.get(region)).filter(Boolean);
  $("#recent-list").innerHTML = focusRows.length ? focusRows.map(({ record, city, evidence }) =>
    '<li><a href="/cases/#case/' + record.id + '"><small>' + escapeHtml(REGIONS[city.region]) + " · " +
    escapeHtml(city.name) + '</small><strong>' + escapeHtml(record.title) + '</strong><small>' +
    escapeHtml(SOURCES[evidence.source_kind]) + " · " + dateLabel(evidence.event_on, evidence.date_precision) +
    "</small></a></li>"
  ).join("") : '<li class="daily-empty">目前快照尚無可顯示的原始來源。</li>';
}

function renderSourceMode() {
  const labels = {
    live: "Supabase 已連線。案件與每日查證紀錄來自資料庫。",
    snapshot: "目前顯示 2026.12.08 建檔快照。連線後會讀取最新紀錄。",
    loading: "正在從 Supabase 讀取資料。",
    offline: "暫時無法讀取 Supabase，顯示最近一次可用資料。"
  };
  const status = $("#source-mode");
  if (status) status.textContent = labels[sourceMode];
  const caseStatus = $("#case-data-status");
  if (caseStatus) {
    caseStatus.hidden = sourceMode === "live";
    caseStatus.textContent = sourceMode === "loading" ? "載入最新資料中…" : "顯示建檔快照";
    if (sourceMode === "loading") $("#empty-state").hidden = true;
  }
  const live = sourceMode === "live";
  $("#sync-provider").hidden = !live;
  $("#sync-label").textContent = live ? "已連線" : "資料連線";
  for (const id of ["#sync-button", "#sync-aside"]) $(id)?.setAttribute("aria-busy", String(loading));
}

function setTermOptions(selected = filters.get("term")) {
  const years = model.years.filter((year) => activeKind !== "unmet" || year < YEAR);
  setOptions(termSelect, [["", "全部任期"], ...years.map((year) => [String(year), year + "–" + (year + 4)])], selected);
}

function renderPage() {
  if (page === "home") {
    setMetrics();
    const lastCheck = model.checks[0];
    $("#hero-scan").innerHTML = "每日查證<small>" +
      (lastCheck ? "最近核對 " + dateLabel(lastCheck.check_day) : "查證與更新紀錄") + "</small>";
  } else if (page === "cities") {
    renderCities();
  } else if (page === "cases") {
    setTermOptions();
    setOptions(citySelect, [["", "全部縣市"], ...model.cities.map((city) => [city.id, city.name])], filters.get("city") || "");
    renderCases();
  } else if (page === "daily") {
    renderActivity();
  }
  renderSourceMode();
}

function caseListUrl() {
  const query = filters.toString();
  return window.location.pathname + (query ? "?" + query : "");
}

function updateCaseFilters() {
  for (const [name, value] of [
    ["city", citySelect.value], ["term", termSelect.value],
    ["kind", activeKind], ["topic", topicSelect.value], ["stage", stageSelect.value], ["q", input.value.trim()]
  ]) {
    if (value) filters.set(name, value);
    else filters.delete(name);
  }
  filters.delete("page");
  const address = caseListUrl();
  if (address !== window.location.pathname + window.location.search) window.history.replaceState(null, "", address);
  renderCases();
}

function goToPage(number) {
  if (number === 1) filters.delete("page");
  else filters.set("page", String(number));
  window.history.pushState(null, "", caseListUrl());
  renderCases();
  const results = $("#results-count");
  results.focus({ preventScroll: true });
  results.scrollIntoView({ block: "start" });
}

function detailBlock(title, body, classy = "") {
  return '<section class="detail-section ' + classy + '"><h3>' + title + "</h3>" + body + "</section>";
}

function renderCase(id, focus = true) {
  openCaseId = id;
  const row = model.rows.find((item) => item.record.id === id);
  if (!row) {
    const title = sourceMode === "loading" ? "載入案件中…" : "找不到這筆案件";
    $("#case-detail").innerHTML = '<h2 class="detail-title" id="detail-title" tabindex="-1">' + title + "</h2>";
  } else {
    const { record, city, term, timeline, topic, stage } = row;
    const statusLabel = caseStatusLabel(row);
    const facts = [
      ["任期", dateLabel(term.term_start) + "–" + dateLabel(term.term_end)],
      ["承諾人／主責機關", record.owner_label],
      ["適用範圍", record.scope_label],
      ["原訂時程", record.deadline || "來源未載明"]
    ];
    const events = timeline.map((event) =>
      '<li><div class="event-top">' + dateTag(event.event_on, event.date_precision) +
      statusTag(event.stage, "", event.stage === stage && stage === "delayed" ? statusLabel : "") +
      "</div><h4>" + escapeHtml(event.headline) + "</h4><p>" + escapeHtml(event.note) + "</p>" +
      sourceLink(event.source_url, event.source_title + " · " + (SOURCES[event.source_kind] || "來源")) + "</li>"
    ).join("");
    $("#case-detail").innerHTML = '<div class="detail-badges">' + statusTag(stage, "", statusLabel) +
      '<span class="card-meta">' + escapeHtml(city.name) + " · " + KINDS[record.kind] + " · " + TOPICS[topic] +
      '</span></div><h2 class="detail-title" id="detail-title" tabindex="-1">' + escapeHtml(record.title) +
      '</h2><dl class="detail-facts">' + facts.map(([label, value]) => "<div><dt>" + label +
        "</dt><dd>" + escapeHtml(value) + "</dd></div>").join("") + "</dl>" +
      detailBlock(record.kind === "promise" ? "承諾內容" : "政策範圍", "<p>" + escapeHtml(record.summary) + "</p>") +
      detailBlock("查證時間軸", events ? '<ol class="timeline">' + events + "</ol>" : "<p>待補原始來源。</p>") +
      (record.evidence_needed ? detailBlock("下一步查證", "<p>" + escapeHtml(record.evidence_needed) + "</p>", "follow-up") : "") +
      detailBlock("選舉與機關來源", '<div class="city-profile-links">' + sourceLink(term.bulletin_url, "該屆選舉公報") +
        sourceLink(term.result_url, "當選公告") + "</div>");
  }
  if (!caseDialog.open) caseDialog.showModal();
  if (focus) {
    caseDialog.scrollTop = 0;
    $("#detail-title").focus({ preventScroll: true });
  }
}

function redirectLegacyLink() {
  if (page !== "home") return false;
  const hash = window.location.hash;
  const legacyPages = { "#cities": "/cities/", "#cases": "/cases/", "#daily": "/daily/", "#method": "/method/" };
  const caseId = hash.slice(6);
  const view = hash.startsWith("#case/") && idPattern(caseId) ? "/cases/" + hash : legacyPages[hash];
  if (!view) return false;
  const destination = new URL(view, window.location.origin);
  destination.search = window.location.search;
  window.location.replace(destination);
  return true;
}

function routeCase() {
  const hash = window.location.hash;
  const id = hash.slice(6);
  if (hash.startsWith("#case/") && idPattern(id)) renderCase(id);
  else if (caseDialog.open) caseDialog.close();
}

function parseConfig(candidate) {
  let url;
  try { url = new URL(candidate.projectUrl); }
  catch { throw new Error("請使用專案的 https://…supabase.co 網址。"); }
  const key = String(candidate.publishableKey || "").trim();
  if (url.protocol !== "https:" || !/^[a-z0-9-]+\.supabase\.co$/.test(url.hostname) ||
    url.username || url.password || url.port || url.pathname !== "/" || url.search || url.hash) {
    throw new Error("請使用專案的 https://…supabase.co 網址。");
  }
  if (!/^sb_publishable_[A-Za-z0-9_-]+$/.test(key)) throw new Error("請填入 sb_publishable_ 開頭的 Publishable key。");
  return { projectUrl: url.origin, publishableKey: key };
}

function loadConfig() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved) return parseConfig(saved);
  } catch { /* Inspect the preconfigured project if local settings are unavailable. */ }
  try { return BUILD_CONFIG.database ? parseConfig(BUILD_CONFIG.database) : null; }
  catch { return null; }
}

async function readSnapshot(candidate) {
  const { projectUrl, publishableKey } = parseConfig(candidate);
  const response = await fetch(projectUrl + "/rest/v1/rpc/civic_watch_snapshot", {
    headers: { apikey: publishableKey, Accept: "application/json" },
    cache: "no-store",
    signal: AbortSignal.timeout(12000)
  });
  if (!response.ok) {
    if (response.status === 401 || response.status === 403) throw new Error("專案未允許這把讀取金鑰。");
    if (response.status === 404) throw new Error("專案未找到觀測站資料介面。");
    throw new Error("資料庫讀取失敗。請稍後重試。");
  }
  return buildModel(await response.json());
}

async function refresh(candidate, save = false) {
  if (loading) return false;
  loading = true;
  const previousMode = sourceMode;
  sourceMode = "loading";
  renderSourceMode();
  try {
    const updated = await readSnapshot(candidate);
    model = updated;
    config = parseConfig(candidate);
    sourceMode = "live";
    if (save) {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(config)); }
      catch { /* This page can still use the connected project. */ }
    }
    renderPage();
    return true;
  } catch (error) {
    sourceMode = save ? previousMode : "offline";
    if (save) {
      const element = $("#connection-error");
      element.textContent = error.name === "TimeoutError" ? "連線逾時。請重新確認專案狀態。" : error.message;
      element.hidden = false;
    }
    return false;
  } finally {
    loading = false;
    renderSourceMode();
    if (caseDialog) {
      $("#empty-state").hidden = Boolean($("#record-grid").childElementCount);
      if (caseDialog.open && openCaseId) {
        const restoreHeadingFocus = document.activeElement === $("#detail-title");
        renderCase(openCaseId, false);
        if (restoreHeadingFocus) $("#detail-title").focus({ preventScroll: true });
      }
    }
  }
}

function openConnection() {
  if (loading || connectionDialog.open) return;
  $("#connection-error").hidden = true;
  connectionForm.elements.namedItem("projectUrl").value = config?.projectUrl || "";
  connectionForm.elements.namedItem("publishableKey").value = config?.publishableKey || "";
  connectionDialog.showModal();
}

function exportCSV() {
  const csvRows = [["縣市", "當選人", "選舉年", "類型", "議題", "案件", "狀態", "承諾人／主責機關",
    "原訂時程", "最近紀錄日期", "最近來源"]];
  for (const row of filteredRows()) {
    const { record, city, term, topic, latest } = row;
    csvRows.push([city.name, term.executive_name, record.election_year, KINDS[record.kind], TOPICS[topic],
      record.title, caseStatusLabel(row), record.owner_label, record.deadline || "", latest?.event_on || "", latest?.source_url || ""]);
  }
  const csv = "\uFEFF" + csvRows.map((row) => row.map((value) => {
    const text = String(value);
    const literal = /^[\s\uFEFF]*[=+\-@]|^[\t\r\n]/.test(text) ? "'" + text : text;
    return '"' + literal.replaceAll('"', '""') + '"';
  }).join(",")).join("\r\n");
  const address = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = Object.assign(document.createElement("a"), { href: address, download: "Taiwan-Civic-Watch.csv" });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(address), 1200);
}

function readCaseFilters() {
  const kind = filters.get("kind");
  activeKind = kind === "unmet" || Object.hasOwn(KINDS, kind) ? kind : "";
  setOptions(topicSelect, [["", "全部議題"], ...Object.entries(TOPICS)], filters.get("topic"));
  setOptions(stageSelect, [["", "全部狀態"], ...Object.entries(STAGES)], filters.get("stage"));
  input.value = filters.get("q") || "";
}

function initializeCases() {
  readCaseFilters();
  const filterToggle = $("#toggle-filters");
  const advancedFilters = $("#advanced-filters");
  filterToggle.addEventListener("click", () => {
    advancedFilters.hidden = !advancedFilters.hidden;
    filterToggle.setAttribute("aria-expanded", String(!advancedFilters.hidden));
  });
  kindButtons.addEventListener("click", (event) => {
    const button = event.target.closest("[data-kind]");
    if (!button) return;
    activeKind = button.dataset.kind;
    setTermOptions(termSelect.value);
    if (activeKind === "unmet") stageSelect.value = "";
    updateCaseFilters();
  });
  input.addEventListener("input", (event) => { if (!event.isComposing) updateCaseFilters(); });
  input.addEventListener("compositionend", updateCaseFilters);
  for (const select of [termSelect, citySelect, topicSelect, stageSelect]) {
    select.addEventListener("change", updateCaseFilters);
  }
  $("#reset-filters").addEventListener("click", () => {
    citySelect.value = "";
    topicSelect.value = "";
    stageSelect.value = "";
    input.value = "";
    activeKind = "";
    setTermOptions("");
    updateCaseFilters();
  });
  $("#previous-page").addEventListener("click", () => goToPage(visiblePage - 1));
  $("#next-page").addEventListener("click", () => goToPage(visiblePage + 1));
  $("#csv-export").addEventListener("click", exportCSV);
  $("#record-grid").addEventListener("click", (event) => {
    const card = event.target.closest(".record-card");
    if (!card || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    window.history.pushState({ openedFromList: true }, "", card.hash);
    routeCase();
  });
  caseDialog.addEventListener("close", () => {
    const card = openCaseId && $('.record-card[href="#case/' + openCaseId + '"]');
    openCaseId = "";
    if (window.location.hash.startsWith("#case/")) {
      if (window.history.state?.openedFromList) window.history.back();
      else window.history.replaceState(null, "", caseListUrl());
    }
    (card || $("#results-count")).focus({ preventScroll: true });
  });
  window.addEventListener("popstate", () => {
    const current = new URLSearchParams(window.location.search);
    if (current.toString() === filters.toString()) return;
    filters = current;
    readCaseFilters();
    renderPage();
  });
  window.addEventListener("hashchange", routeCase);
}

function initialize() {
  document.querySelectorAll("[data-icon]").forEach((element) => { element.innerHTML = icon(element.dataset.icon); });
  if (page === "cities") {
    regionButtons.innerHTML = [["", "全台"], ...Object.entries(REGIONS)].map(([key, name]) =>
      '<button type="button" data-region="' + key + '" aria-pressed="' + String(!key) + '">' + name + "</button>"
    ).join("");
    regionButtons.addEventListener("click", (event) => {
      const selected = event.target.closest("[data-region]");
      if (!selected) return;
      activeRegion = selected.dataset.region;
      renderCities();
    });
  }
  if (page === "cases") initializeCases();
  $("#sync-button").addEventListener("click", openConnection);
  $("#sync-aside")?.addEventListener("click", () => { if (config) void refresh(config); else openConnection(); });
  connectionForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    $("#connection-error").hidden = true;
    const candidate = Object.fromEntries(new FormData(connectionForm));
    const submit = $("#connection-submit");
    submit.disabled = true;
    try { if (await refresh(candidate, true)) connectionDialog.close(); }
    finally { submit.disabled = false; }
  });
  document.querySelectorAll("dialog [data-close]").forEach((button) => {
    button.addEventListener("click", () => button.closest("dialog").close());
  });
  renderPage();
  if (config) void refresh(config);
  if (page === "cases") routeCase();
}

if (!redirectLegacyLink()) initialize();
