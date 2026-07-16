/* 스틸 앤 샷 — 게임 데이터 외부화 (밸런스/콘텐츠)
   ⚠ 이 파일이 데이터의 단일 출처(single source). index.html의 게임 코드는 window.GAMEDATA에서 읽는다.
   추후 정규 프로젝트화 시: 이 파일을 Google Sheets 등에서 생성/갱신(시트→JS 변환)하면 됨.
   현재 이전 완료: 콘텐츠 테이블(MENUS/LOOT/STAGES/ISHAPES) + 밸런스 데이터 객체(balance.*).
   ── 다음 이전 대상(추후, 현재는 index.html에 상수로 남음) ──
     · 스칼라 튜닝: STAM_REGEN, GA_SINGLE/GA_TEN, TICKET_MAX, FLOOR_H, MENU_LVSTEP, MASTERY_PERLV, LV_STEP/STAR_STEP/STAR_MAX, GEM_RESET_COST/RESET_CD/RESET_MAX
     · 공식 계수(함수 내부 리터럴): 레벨업 lvCost(120·1.42), 승급 promoJae(200·2.3), 레시피가 recCost(×1.5), 강화 menuUpCost(2.4·1.15), 업그레이드 계수, 스테이지 보상 공식(다이브/해체/밀수)
     · 로직 결합 데이터: ROSTER/CHAR_STAT, SKILL/SKILL_BAR/CHAR_SKILL, CUSTS, ACH/DAILY(prog 함수 포함), STAT_DEF, ATTR, GRADE/RAR
*/
window.GAMEDATA = {
  // ═══ 콘텐츠 테이블 ═══
  MENUS: [
    {id:'beer',nm:'하이볼',ic:'🥃',price:12,cost:0,shape:'s1',role:'volume'},
    {id:'high',nm:'진 토닉',ic:'🍹',price:26,cost:60,shape:'s2',role:'balance'},
    {id:'cock',nm:'클래식 칵테일',ic:'🍸',price:46,cost:150,shape:'s2v',role:'tip'},
    {id:'wine',nm:'시그니처 칵테일',ic:'🧉',price:72,cost:300,shape:'L3',role:'tip'},
    {id:'champ',nm:'글라스 와인',ic:'🍷',price:110,cost:560,shape:'O',role:'premium'},
    {id:'sake',nm:'럼',ic:'🫗',price:160,cost:900,shape:'s2',role:'volume'},
    {id:'mojito',nm:'보드카',ic:'🍶',price:230,cost:1400,shape:'s2v',role:'balance'},
    {id:'spark',nm:'싱글몰트 위스키',ic:'🥃',price:320,cost:2200,shape:'s1',role:'premium'},
    {id:'mate',nm:'코냑',ic:'🥂',price:440,cost:3400,shape:'s2',role:'luxury'},
    {id:'prem',nm:'샴페인 타워',ic:'🍾',price:600,cost:5200,shape:'O',role:'luxury'}
  ],
  LOOT: [
    {id:'ring',nm:'다이아몬드',ic:'💎',val:60,rar:'n',shape:'s1'},
    {id:'vase',nm:'프로토타입 폰',ic:'📱',val:80,rar:'n',shape:'s2v'},
    {id:'watch',nm:'럭셔리 시계',ic:'⌚',val:100,rar:'n',shape:'s2'},
    {id:'coins',nm:'금괴',ic:'💰',val:130,rar:'r',shape:'O'},
    {id:'relic',nm:'그래픽카드',ic:'🖥️',val:160,rar:'r',shape:'L3'},
    {id:'neck',nm:'다이아 목걸이',ic:'📿',val:200,rar:'e',shape:'s3'},
    {id:'paint',nm:'프로토타입 드론',ic:'🚁',val:260,rar:'e',shape:'plus'},
    {id:'crown',nm:'AI 코어',ic:'🧠',val:360,rar:'l',shape:'big'}
  ],
  STAGES: [
    {key:'main',nm:'대금고 다이브',ic:'🏛️',ds:'와이어로 하강하며 장물 수집 · 보안문 해킹 · 시간 종료 시 상승 탈출',cost:1},
    {key:'gold',nm:'금고 해체실',ic:'🏦',ds:'해체 퍼즐(선잇기·타이밍·키패드)을 연속으로 풀어 골드 획득',cost:1},
    {key:'jae', nm:'밀수 통로 질주',ic:'📦',ds:'3레인을 질주하며 장애물을 피하고 밀수품 수집 · 결승선 돌파',cost:1}
  ],
  ISHAPES: { s1:[[0,0]], s2:[[0,0],[0,1]], s2v:[[0,0],[1,0]], s3:[[0,0],[0,1],[0,2]], O:[[0,0],[0,1],[1,0],[1,1]], L3:[[0,0],[1,0],[1,1]], T:[[0,0],[0,1],[0,2],[1,1]], plus:[[0,1],[1,0],[1,1],[1,2],[2,1]], big:[[0,0],[0,1],[1,0],[1,1],[2,0],[2,1]] },

  // ═══ 밸런스 데이터 ═══
  balance: {
    DEPTH_TIERS: [{m:25,gem:5},{m:50,gem:8},{m:100,gem:12},{m:175,gem:18},{m:275,gem:25},{m:400,gem:35},{m:550,gem:50},{m:750,gem:70},{m:1000,gem:100}],  // 대금고 심도 마일스톤 보석
    PROMO_COST: [2,4,8,16],                       // ★1→2,2→3,3→4,4→5 승급 조각
    SHARD_PRICE: {r:2,e:5,l:12},                  // 기밀문서 상점 조각가(B/A/S)
    DOC_DUPE: {n:1,r:2,e:4,l:8},                  // 조각 만렙 중복 시 기밀문서
    GA_RATE: {n:0.55,r:0.30,e:0.12,l:0.03},       // 가챠 등급 확률(C/B/A/S)
    RBON: {n:1.1,r:1.22,e:1.38,l:1.6},            // 요원 등급별 보상 배율
    STARMUL: {1:1,2:2.5,3:6},                     // 술 성급 가격 배율
    UNLOCK: {high:2,cock:4,wine:6,champ:9,sake:12,mojito:16,spark:20,mate:25,prem:30},  // 레시피 해금 요구 레벨
    UP_REQ: {staff:3,wh:2,mktslot:5,mktlim:7},    // 업그레이드 해금 요구 레벨
    MENU_MILE: {5:1.5,15:2,30:2,50:2}             // 레시피 레벨 마일스톤 배율
  }
};
