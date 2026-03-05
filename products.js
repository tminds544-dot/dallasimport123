const allProducts = [
    {
        "path":  "images/Adidas%20x%20Oasis%20Tour/01.jpg",
        "name":  "01",
        "team":  "Adidas x Oasis Tour",
        "league":  "Adidas x Oasis Tour"
    },
    {
        "path":  "images/Adidas%20x%20Oasis%20Tour/02.jpg",
        "name":  "02",
        "team":  "Adidas x Oasis Tour",
        "league":  "Adidas x Oasis Tour"
    },
    {
        "path":  "images/Adidas%20x%20Oasis%20Tour/03.jpg",
        "name":  "03",
        "team":  "Adidas x Oasis Tour",
        "league":  "Adidas x Oasis Tour"
    },
    {
        "path":  "images/Adidas%20x%20Oasis%20Tour/04.jpg",
        "name":  "04",
        "team":  "Adidas x Oasis Tour",
        "league":  "Adidas x Oasis Tour"
    },
    {
        "path":  "images/Adidas%20x%20Oasis%20Tour/6bb2533f.jpg",
        "name":  "6bb2533f",
        "team":  "Adidas x Oasis Tour",
        "league":  "Adidas x Oasis Tour"
    },
    {
        "path":  "images/Adidas%20x%20Oasis%20Tour/7622937c.jpg",
        "name":  "7622937c",
        "team":  "Adidas x Oasis Tour",
        "league":  "Adidas x Oasis Tour"
    },
    {
        "path":  "images/Adidas%20x%20Oasis%20Tour/8f7a8d3f.jpg",
        "name":  "8f7a8d3f",
        "team":  "Adidas x Oasis Tour",
        "league":  "Adidas x Oasis Tour"
    },
    {
        "path":  "images/Adidas%20x%20Oasis%20Tour/e94bc4ee.jpg",
        "name":  "e94bc4ee",
        "team":  "Adidas x Oasis Tour",
        "league":  "Adidas x Oasis Tour"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Am%c3%a9rica%20RJ%20%f0%9f%87%b5%f0%9f%87%b1/22-23%20Am%c3%a9rica%20RJ%20home.jpg",
        "name":  "22-23 América RJ home",
        "team":  "América RJ 🇵🇱",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Am%c3%a9rica-MG%20%f0%9f%90%87/2025.jpg",
        "name":  "2025",
        "team":  "América-MG 🐇",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Athletico-PR%20%f0%9f%8c%aa/01-%202024_25%20Athl%c3%a9tico%20Paranaense%20Home%20All%20Sponsor.png",
        "name":  "01- 2024_25 Athlético Paranaense Home All Sponsor",
        "team":  "Athletico-PR 🌪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Athletico-PR%20%f0%9f%8c%aa/02-%2024_25%20Paranaese%20Away.jpg",
        "name":  "02- 24_25 Paranaese Away",
        "team":  "Athletico-PR 🌪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Athletico-PR%20%f0%9f%8c%aa/0590d330.jpg",
        "name":  "0590d330",
        "team":  "Athletico-PR 🌪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Athletico-PR%20%f0%9f%8c%aa/91f7f338.jpg",
        "name":  "91f7f338",
        "team":  "Athletico-PR 🌪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Athletico-PR%20%f0%9f%8c%aa/ce06f178.jpg",
        "name":  "ce06f178",
        "team":  "Athletico-PR 🌪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Athletico-PR%20%f0%9f%8c%aa/f34cf2b6.jpg",
        "name":  "f34cf2b6",
        "team":  "Athletico-PR 🌪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Atl%c3%a9tico-MG%20%f0%9f%90%93/092b4d2b.jpg",
        "name":  "092b4d2b",
        "team":  "Atlético-MG 🐓",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Atl%c3%a9tico-MG%20%f0%9f%90%93/2eb6f687.jpg",
        "name":  "2eb6f687",
        "team":  "Atlético-MG 🐓",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Atl%c3%a9tico-MG%20%f0%9f%90%93/362d5c56.jpg",
        "name":  "362d5c56",
        "team":  "Atlético-MG 🐓",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Atl%c3%a9tico-MG%20%f0%9f%90%93/45ee8a6b.jpg",
        "name":  "45ee8a6b",
        "team":  "Atlético-MG 🐓",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Atl%c3%a9tico-MG%20%f0%9f%90%93/590f8010.png",
        "name":  "590f8010",
        "team":  "Atlético-MG 🐓",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Atl%c3%a9tico-MG%20%f0%9f%90%93/5b047031.jpg",
        "name":  "5b047031",
        "team":  "Atlético-MG 🐓",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Atl%c3%a9tico-MG%20%f0%9f%90%93/74a64806.jpg",
        "name":  "74a64806",
        "team":  "Atlético-MG 🐓",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Atl%c3%a9tico-MG%20%f0%9f%90%93/960b82f4.png",
        "name":  "960b82f4",
        "team":  "Atlético-MG 🐓",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Atl%c3%a9tico-MG%20%f0%9f%90%93/99d251f1.png",
        "name":  "99d251f1",
        "team":  "Atlético-MG 🐓",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Atl%c3%a9tico-MG%20%f0%9f%90%93/9af13876.png",
        "name":  "9af13876",
        "team":  "Atlético-MG 🐓",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Atl%c3%a9tico-MG%20%f0%9f%90%93/a01201d0.png",
        "name":  "a01201d0",
        "team":  "Atlético-MG 🐓",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Atl%c3%a9tico-MG%20%f0%9f%90%93/aaf8db12.jpg",
        "name":  "aaf8db12",
        "team":  "Atlético-MG 🐓",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Atl%c3%a9tico-MG%20%f0%9f%90%93/b36113e9.png",
        "name":  "b36113e9",
        "team":  "Atlético-MG 🐓",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Atl%c3%a9tico-MG%20%f0%9f%90%93/b777f486.png",
        "name":  "b777f486",
        "team":  "Atlético-MG 🐓",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Atl%c3%a9tico-MG%20%f0%9f%90%93/bb340504.png",
        "name":  "bb340504",
        "team":  "Atlético-MG 🐓",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Atl%c3%a9tico-MG%20%f0%9f%90%93/bcde0850.jpg",
        "name":  "bcde0850",
        "team":  "Atlético-MG 🐓",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Atl%c3%a9tico-MG%20%f0%9f%90%93/c3aaefc5.jpg",
        "name":  "c3aaefc5",
        "team":  "Atlético-MG 🐓",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Atl%c3%a9tico-MG%20%f0%9f%90%93/c93793b8.jpg",
        "name":  "c93793b8",
        "team":  "Atlético-MG 🐓",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Atl%c3%a9tico-MG%20%f0%9f%90%93/f75d0557.jpg",
        "name":  "f75d0557",
        "team":  "Atlético-MG 🐓",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Atl%c3%a9tico-MG%20%f0%9f%90%93/f771f272.jpg",
        "name":  "f771f272",
        "team":  "Atlético-MG 🐓",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Atl%c3%a9tico-MG%20%f0%9f%90%93/fab7ed2a.jpg",
        "name":  "fab7ed2a",
        "team":  "Atlético-MG 🐓",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Atl%c3%a9tico-MG%20%f0%9f%90%93/fd08abe6.jpg",
        "name":  "fd08abe6",
        "team":  "Atlético-MG 🐓",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Ava%c3%ad/d5b28e3f.jpg",
        "name":  "d5b28e3f",
        "team":  "Avaí",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Bahia%20%f0%9f%94%b4%f0%9f%94%b5/017c97f6.jpg",
        "name":  "017c97f6",
        "team":  "Bahia 🔴🔵",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Bahia%20%f0%9f%94%b4%f0%9f%94%b5/0d29b923.jpg",
        "name":  "0d29b923",
        "team":  "Bahia 🔴🔵",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Bahia%20%f0%9f%94%b4%f0%9f%94%b5/0eaba971.jpg",
        "name":  "0eaba971",
        "team":  "Bahia 🔴🔵",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Bahia%20%f0%9f%94%b4%f0%9f%94%b5/2da5246a.png",
        "name":  "2da5246a",
        "team":  "Bahia 🔴🔵",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Bahia%20%f0%9f%94%b4%f0%9f%94%b5/2da5b08b.jpg",
        "name":  "2da5b08b",
        "team":  "Bahia 🔴🔵",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Bahia%20%f0%9f%94%b4%f0%9f%94%b5/31b87ea0.jpg",
        "name":  "31b87ea0",
        "team":  "Bahia 🔴🔵",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Bahia%20%f0%9f%94%b4%f0%9f%94%b5/3ee3c247.jpg",
        "name":  "3ee3c247",
        "team":  "Bahia 🔴🔵",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Bahia%20%f0%9f%94%b4%f0%9f%94%b5/6d8a1b45.jpg",
        "name":  "6d8a1b45",
        "team":  "Bahia 🔴🔵",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Bahia%20%f0%9f%94%b4%f0%9f%94%b5/773e780d.png",
        "name":  "773e780d",
        "team":  "Bahia 🔴🔵",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Bahia%20%f0%9f%94%b4%f0%9f%94%b5/78a4b2d2.jpg",
        "name":  "78a4b2d2",
        "team":  "Bahia 🔴🔵",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Bahia%20%f0%9f%94%b4%f0%9f%94%b5/8a78d76c.jpg",
        "name":  "8a78d76c",
        "team":  "Bahia 🔴🔵",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Bahia%20%f0%9f%94%b4%f0%9f%94%b5/8b647dac.png",
        "name":  "8b647dac",
        "team":  "Bahia 🔴🔵",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Bahia%20%f0%9f%94%b4%f0%9f%94%b5/8f24793d.png",
        "name":  "8f24793d",
        "team":  "Bahia 🔴🔵",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Bahia%20%f0%9f%94%b4%f0%9f%94%b5/94694cf4.jpg",
        "name":  "94694cf4",
        "team":  "Bahia 🔴🔵",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Bahia%20%f0%9f%94%b4%f0%9f%94%b5/b9204b03.png",
        "name":  "b9204b03",
        "team":  "Bahia 🔴🔵",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Bahia%20%f0%9f%94%b4%f0%9f%94%b5/Bahia%201998%20Commemorative%20Edition%20Red%20and%20Blue.jpg",
        "name":  "Bahia 1998 Commemorative Edition Red and Blue",
        "team":  "Bahia 🔴🔵",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Bahia%20%f0%9f%94%b4%f0%9f%94%b5/ca515d6f.jpg",
        "name":  "ca515d6f",
        "team":  "Bahia 🔴🔵",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Bahia%20%f0%9f%94%b4%f0%9f%94%b5/d02f418d.jpg",
        "name":  "d02f418d",
        "team":  "Bahia 🔴🔵",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Bahia%20%f0%9f%94%b4%f0%9f%94%b5/d8c53653.jpg",
        "name":  "d8c53653",
        "team":  "Bahia 🔴🔵",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Bahia%20%f0%9f%94%b4%f0%9f%94%b5/d9845ceb.png",
        "name":  "d9845ceb",
        "team":  "Bahia 🔴🔵",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Bahia%20%f0%9f%94%b4%f0%9f%94%b5/e0742525.jpg",
        "name":  "e0742525",
        "team":  "Bahia 🔴🔵",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20-%20PB/564431e8.jpg",
        "name":  "564431e8",
        "team":  "Botafogo - PB",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20-%20PB/c8c5f404.jpg",
        "name":  "c8c5f404",
        "team":  "Botafogo - PB",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20SP/23-24%20Botafogo%20Home.jpg",
        "name":  "23-24 Botafogo Home",
        "team":  "Botafogo SP",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20%f0%9f%94%a5/01%20-%202024_25%20Botafogo%20Home.jpg",
        "name":  "01 - 2024_25 Botafogo Home",
        "team":  "Botafogo 🔥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20%f0%9f%94%a5/01-%202024_25%20Botafogo%20Home%20All%20Sponsor_.png",
        "name":  "01- 2024_25 Botafogo Home All Sponsor_",
        "team":  "Botafogo 🔥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20%f0%9f%94%a5/04c04b62.png",
        "name":  "04c04b62",
        "team":  "Botafogo 🔥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20%f0%9f%94%a5/05370344.png",
        "name":  "05370344",
        "team":  "Botafogo 🔥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20%f0%9f%94%a5/05c881f1.png",
        "name":  "05c881f1",
        "team":  "Botafogo 🔥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20%f0%9f%94%a5/0e9afc00.jpg",
        "name":  "0e9afc00",
        "team":  "Botafogo 🔥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20%f0%9f%94%a5/2025_26%20Pre-match%20training%20Purple.jpg",
        "name":  "2025_26 Pre-match training Purple",
        "team":  "Botafogo 🔥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20%f0%9f%94%a5/2025_26%20Pre-match%20training_.jpg",
        "name":  "2025_26 Pre-match training_",
        "team":  "Botafogo 🔥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20%f0%9f%94%a5/3a7d6add.jpg",
        "name":  "3a7d6add",
        "team":  "Botafogo 🔥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20%f0%9f%94%a5/3a81644c.png",
        "name":  "3a81644c",
        "team":  "Botafogo 🔥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20%f0%9f%94%a5/3ac543da.jpg",
        "name":  "3ac543da",
        "team":  "Botafogo 🔥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20%f0%9f%94%a5/4573e885.jpg",
        "name":  "4573e885",
        "team":  "Botafogo 🔥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20%f0%9f%94%a5/65dbd4b1.jpg",
        "name":  "65dbd4b1",
        "team":  "Botafogo 🔥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20%f0%9f%94%a5/679c7e3f.jpg",
        "name":  "679c7e3f",
        "team":  "Botafogo 🔥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20%f0%9f%94%a5/6ee3d679.jpg",
        "name":  "6ee3d679",
        "team":  "Botafogo 🔥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20%f0%9f%94%a5/6fec7544.jpg",
        "name":  "6fec7544",
        "team":  "Botafogo 🔥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20%f0%9f%94%a5/716332a7.png",
        "name":  "716332a7",
        "team":  "Botafogo 🔥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20%f0%9f%94%a5/742efdc3.png",
        "name":  "742efdc3",
        "team":  "Botafogo 🔥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20%f0%9f%94%a5/7cd124db.jpg",
        "name":  "7cd124db",
        "team":  "Botafogo 🔥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20%f0%9f%94%a5/8d63d0eb.jpg",
        "name":  "8d63d0eb",
        "team":  "Botafogo 🔥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20%f0%9f%94%a5/919755df.jpg",
        "name":  "919755df",
        "team":  "Botafogo 🔥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20%f0%9f%94%a5/9d479228.jpg",
        "name":  "9d479228",
        "team":  "Botafogo 🔥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20%f0%9f%94%a5/9ea4d8df.png",
        "name":  "9ea4d8df",
        "team":  "Botafogo 🔥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20%f0%9f%94%a5/abaf6d4d.png",
        "name":  "abaf6d4d",
        "team":  "Botafogo 🔥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20%f0%9f%94%a5/afb3d9f7.jpg",
        "name":  "afb3d9f7",
        "team":  "Botafogo 🔥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20%f0%9f%94%a5/c3d800b1.jpg",
        "name":  "c3d800b1",
        "team":  "Botafogo 🔥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20%f0%9f%94%a5/c71f157c.jpg",
        "name":  "c71f157c",
        "team":  "Botafogo 🔥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20%f0%9f%94%a5/d88d4682.jpg",
        "name":  "d88d4682",
        "team":  "Botafogo 🔥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20%f0%9f%94%a5/dd538644.jpg",
        "name":  "dd538644",
        "team":  "Botafogo 🔥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20%f0%9f%94%a5/e1416a6b.jpg",
        "name":  "e1416a6b",
        "team":  "Botafogo 🔥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20%f0%9f%94%a5/e4f040ea.jpg",
        "name":  "e4f040ea",
        "team":  "Botafogo 🔥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20%f0%9f%94%a5/e53f6dab.jpg",
        "name":  "e53f6dab",
        "team":  "Botafogo 🔥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20%f0%9f%94%a5/efbb7893.jpg",
        "name":  "efbb7893",
        "team":  "Botafogo 🔥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Botafogo%20%f0%9f%94%a5/f731e2a9.jpg",
        "name":  "f731e2a9",
        "team":  "Botafogo 🔥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cear%c3%a1%20%f0%9f%91%b4/1ec42f21.png",
        "name":  "1ec42f21",
        "team":  "Ceará 👴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cear%c3%a1%20%f0%9f%91%b4/23-24%20CEARA%20Black%20Special%20Edition.jpg",
        "name":  "23-24 CEARA Black Special Edition",
        "team":  "Ceará 👴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cear%c3%a1%20%f0%9f%91%b4/23-24%20CEARA%20Edi%c3%a7%c3%a3o%20Comemorativa_.jpg",
        "name":  "23-24 CEARA Edição Comemorativa_",
        "team":  "Ceará 👴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cear%c3%a1%20%f0%9f%91%b4/23-24%20CEARA%20white.jpg",
        "name":  "23-24 CEARA white",
        "team":  "Ceará 👴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cear%c3%a1%20%f0%9f%91%b4/23-24%20CEARA.jpg",
        "name":  "23-24 CEARA",
        "team":  "Ceará 👴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cear%c3%a1%20%f0%9f%91%b4/e9f7036e.jpg",
        "name":  "e9f7036e",
        "team":  "Ceará 👴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Chapecoense%20%f0%9f%92%9a/23-24%20Chapecoense%2050th%20Anniversary%20Edition%20Black.jpg",
        "name":  "23-24 Chapecoense 50th Anniversary Edition Black",
        "team":  "Chapecoense 💚",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Confian%c3%a7a/33f903df.jpg",
        "name":  "33f903df",
        "team":  "Confiança",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/01%202024.png",
        "name":  "01 2024",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/01-%202023_24%20Corinthians%20Goalkeeper%20Yellow%20all%20sponsors.jpg",
        "name":  "01- 2023_24 Corinthians Goalkeeper Yellow all sponsors",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/02%20-%202025.jpg",
        "name":  "02 - 2025",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/02%20away%202025.jpg",
        "name":  "02 away 2025",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/03-%2023-24%20Corinthians%20home.jpg",
        "name":  "03- 23-24 Corinthians home",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/04-%2023-24%20Corinthians%20away.jpg",
        "name":  "04- 23-24 Corinthians away",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/08cf95e8.png",
        "name":  "08cf95e8",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/19a2c3e1.jpg",
        "name":  "19a2c3e1",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/2005565b.jpg",
        "name":  "2005565b",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/2024.jpg",
        "name":  "2024",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/22_23%20Corinthians%203rd%20away.jpg",
        "name":  "22_23 Corinthians 3rd away",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/23-24%20Corinthians%202%20Away+All%20Sponsors.jpg",
        "name":  "23-24 Corinthians 2 Away+All Sponsors",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/23_24%20Corinthians%20Special%20Edition.jpg",
        "name":  "23_24 Corinthians Special Edition",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/24_25%20Corinthian%20pre-match%20training_.jpg",
        "name":  "24_25 Corinthian pre-match training_",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/24_25-Corinthian-Training(1).jpg",
        "name":  "24_25-Corinthian-Training(1)",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/24_25-Corinthian-Training.jpg",
        "name":  "24_25-Corinthian-Training",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/28d3cd21.jpg",
        "name":  "28d3cd21",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/38924e50.jpg",
        "name":  "38924e50",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/4d27d2b9.jpg",
        "name":  "4d27d2b9",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/4e2e2e43.png",
        "name":  "4e2e2e43",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/5be80b14.jpg",
        "name":  "5be80b14",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/5e733141.jpg",
        "name":  "5e733141",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/714f48df.jpg",
        "name":  "714f48df",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/7bc66d4e.png",
        "name":  "7bc66d4e",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/80d2b98a.png",
        "name":  "80d2b98a",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/81ca544f.jpg",
        "name":  "81ca544f",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/82dda2a4.png",
        "name":  "82dda2a4",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/8e19d5b3.png",
        "name":  "8e19d5b3",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/9f18d493.png",
        "name":  "9f18d493",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/a2b42ad3.png",
        "name":  "a2b42ad3",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/a41a66c1.jpg",
        "name":  "a41a66c1",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/af02f815.jpg",
        "name":  "af02f815",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/b3b289c3.jpg",
        "name":  "b3b289c3",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/d03d0ee1.jpg",
        "name":  "d03d0ee1",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/d1bc90ec.jpg",
        "name":  "d1bc90ec",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/e8358cb.jpg",
        "name":  "e8358cb",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/ee90e90e.jpg",
        "name":  "ee90e90e",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Corinthians%20%f0%9f%a6%85/f067542f.jpg",
        "name":  "f067542f",
        "team":  "Corinthians 🦅",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Coritiba%20%f0%9f%87%b3%f0%9f%87%ac/5bc7614e.jpg",
        "name":  "5bc7614e",
        "team":  "Coritiba 🇳🇬",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Coritiba%20%f0%9f%87%b3%f0%9f%87%ac/5FB672A36312B0AF7DDF4A9838B907FD.jpg",
        "name":  "5FB672A36312B0AF7DDF4A9838B907FD",
        "team":  "Coritiba 🇳🇬",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Coritiba%20%f0%9f%87%b3%f0%9f%87%ac/ADB8B664856279D9E0E6A41AFD3D9354.jpg",
        "name":  "ADB8B664856279D9E0E6A41AFD3D9354",
        "team":  "Coritiba 🇳🇬",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Coritiba%20%f0%9f%87%b3%f0%9f%87%ac/c62bd5ed.jpg",
        "name":  "c62bd5ed",
        "team":  "Coritiba 🇳🇬",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Crici%c3%bama/2025_26%20Crici%c3%bama%20Home.jpg",
        "name":  "2025_26 Criciúma Home",
        "team":  "Criciúma",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Crici%c3%bama/25d6b530.jpg",
        "name":  "25d6b530",
        "team":  "Criciúma",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cruzeiro%20%f0%9f%a6%8a/01-%2024_25%20Cruzeiro%20Home.jpg",
        "name":  "01- 24_25 Cruzeiro Home",
        "team":  "Cruzeiro 🦊",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cruzeiro%20%f0%9f%a6%8a/01-%20Cruzeiro%20Home%20All%20Sponsors.png",
        "name":  "01- Cruzeiro Home All Sponsors",
        "team":  "Cruzeiro 🦊",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cruzeiro%20%f0%9f%a6%8a/02-%2024_25%20Cruzeiro%20away_.jpg",
        "name":  "02- 24_25 Cruzeiro away_",
        "team":  "Cruzeiro 🦊",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cruzeiro%20%f0%9f%a6%8a/03%20-%2023.24%20Cruzeiro.jpg",
        "name":  "03 - 23.24 Cruzeiro",
        "team":  "Cruzeiro 🦊",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cruzeiro%20%f0%9f%a6%8a/173659c9.jpg",
        "name":  "173659c9",
        "team":  "Cruzeiro 🦊",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cruzeiro%20%f0%9f%a6%8a/1c1e2814.jpg",
        "name":  "1c1e2814",
        "team":  "Cruzeiro 🦊",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cruzeiro%20%f0%9f%a6%8a/27b4a4f9.jpg",
        "name":  "27b4a4f9",
        "team":  "Cruzeiro 🦊",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cruzeiro%20%f0%9f%a6%8a/2e276035.png",
        "name":  "2e276035",
        "team":  "Cruzeiro 🦊",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cruzeiro%20%f0%9f%a6%8a/33d1afdc.jpg",
        "name":  "33d1afdc",
        "team":  "Cruzeiro 🦊",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cruzeiro%20%f0%9f%a6%8a/4d91a11f.png",
        "name":  "4d91a11f",
        "team":  "Cruzeiro 🦊",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cruzeiro%20%f0%9f%a6%8a/531f3822.png",
        "name":  "531f3822",
        "team":  "Cruzeiro 🦊",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cruzeiro%20%f0%9f%a6%8a/6765b9de.png",
        "name":  "6765b9de",
        "team":  "Cruzeiro 🦊",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cruzeiro%20%f0%9f%a6%8a/69768677.jpg",
        "name":  "69768677",
        "team":  "Cruzeiro 🦊",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cruzeiro%20%f0%9f%a6%8a/6f9a5aac.jpg",
        "name":  "6f9a5aac",
        "team":  "Cruzeiro 🦊",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cruzeiro%20%f0%9f%a6%8a/72f303dc.jpg",
        "name":  "72f303dc",
        "team":  "Cruzeiro 🦊",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cruzeiro%20%f0%9f%a6%8a/79f05321.jpg",
        "name":  "79f05321",
        "team":  "Cruzeiro 🦊",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cruzeiro%20%f0%9f%a6%8a/7c5fedcf.jpg",
        "name":  "7c5fedcf",
        "team":  "Cruzeiro 🦊",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cruzeiro%20%f0%9f%a6%8a/7e06ab6b.png",
        "name":  "7e06ab6b",
        "team":  "Cruzeiro 🦊",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cruzeiro%20%f0%9f%a6%8a/83c44f45.jpg",
        "name":  "83c44f45",
        "team":  "Cruzeiro 🦊",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cruzeiro%20%f0%9f%a6%8a/8496a70c.jpg",
        "name":  "8496a70c",
        "team":  "Cruzeiro 🦊",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cruzeiro%20%f0%9f%a6%8a/9a6831bc.jpg",
        "name":  "9a6831bc",
        "team":  "Cruzeiro 🦊",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cruzeiro%20%f0%9f%a6%8a/9bd77467.jpg",
        "name":  "9bd77467",
        "team":  "Cruzeiro 🦊",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cruzeiro%20%f0%9f%a6%8a/a00e4f77.jpg",
        "name":  "a00e4f77",
        "team":  "Cruzeiro 🦊",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cruzeiro%20%f0%9f%a6%8a/a7989b61.jpg",
        "name":  "a7989b61",
        "team":  "Cruzeiro 🦊",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cruzeiro%20%f0%9f%a6%8a/a906b3bc.jpg",
        "name":  "a906b3bc",
        "team":  "Cruzeiro 🦊",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cruzeiro%20%f0%9f%a6%8a/c31f3682.png",
        "name":  "c31f3682",
        "team":  "Cruzeiro 🦊",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cruzeiro%20%f0%9f%a6%8a/c5423506.jpg",
        "name":  "c5423506",
        "team":  "Cruzeiro 🦊",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cruzeiro%20%f0%9f%a6%8a/Consci%c3%aancia%20Negra%2023-24.jpg",
        "name":  "Consciência Negra 23-24",
        "team":  "Cruzeiro 🦊",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cruzeiro%20%f0%9f%a6%8a/d1cf8c0a.jpg",
        "name":  "d1cf8c0a",
        "team":  "Cruzeiro 🦊",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cruzeiro%20%f0%9f%a6%8a/da0427b5.jpg",
        "name":  "da0427b5",
        "team":  "Cruzeiro 🦊",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cruzeiro%20%f0%9f%a6%8a/ed361188.jpg",
        "name":  "ed361188",
        "team":  "Cruzeiro 🦊",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cruzeiro%20%f0%9f%a6%8a/edf49952.jpg",
        "name":  "edf49952",
        "team":  "Cruzeiro 🦊",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cruzeiro%20%f0%9f%a6%8a/f12e608f.jpg",
        "name":  "f12e608f",
        "team":  "Cruzeiro 🦊",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/CSA/23-24%20CSA%20home.jpg",
        "name":  "23-24 CSA home",
        "team":  "CSA",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/CSA/23-24%20CSA_.jpg",
        "name":  "23-24 CSA_",
        "team":  "CSA",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cuiab%c3%a1/01-%2024_25%20Cuiab%c3%a1%20away.jpg",
        "name":  "01- 24_25 Cuiabá away",
        "team":  "Cuiabá",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Cuiab%c3%a1/02-%2024_25%20Cuiab%c3%a1%20home.jpg",
        "name":  "02- 24_25 Cuiabá home",
        "team":  "Cuiabá",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Figueirense/2025_26%20Figueirense%20home.jpg",
        "name":  "2025_26 Figueirense home",
        "team":  "Figueirense",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/001de7f1.jpg",
        "name":  "001de7f1",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/01-%202025.jpg",
        "name":  "01- 2025",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/02%20-%202025.jpg",
        "name":  "02 - 2025",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/02d03969.jpg",
        "name":  "02d03969",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/04ad4b45.jpg",
        "name":  "04ad4b45",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/055e895b.jpg",
        "name":  "055e895b",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/0a379d5e.png",
        "name":  "0a379d5e",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/0aa5f6b5.jpg",
        "name":  "0aa5f6b5",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/2024_25%20Flamengo%20Away_.jpg",
        "name":  "2024_25 Flamengo Away_",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/2024_25%20Flamengo%20home+All%20sponsors.png",
        "name":  "2024_25 Flamengo home+All sponsors",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/2024_25%20Flamengo%20home.jpg",
        "name":  "2024_25 Flamengo home",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/2024_25%20Flamengo%20Training%20Jersey%20Grey_.jpg",
        "name":  "2024_25 Flamengo Training Jersey Grey_",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/24_25%20Flamengo%20home%20all%20sponsors.png",
        "name":  "24_25 Flamengo home all sponsors",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/28f864a6.png",
        "name":  "28f864a6",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/297922fd.jpg",
        "name":  "297922fd",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/30937d64.png",
        "name":  "30937d64",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/3137655a.png",
        "name":  "3137655a",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/313fc1c3.png",
        "name":  "313fc1c3",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/37717a08.png",
        "name":  "37717a08",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/414077bd.jpg",
        "name":  "414077bd",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/4503acd5.jpg",
        "name":  "4503acd5",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/59f893ce.jpg",
        "name":  "59f893ce",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/5de2b6ed.jpg",
        "name":  "5de2b6ed",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/5eb133a7.jpg",
        "name":  "5eb133a7",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/60427593.jpg",
        "name":  "60427593",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/60a6c100.png",
        "name":  "60a6c100",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/626a25e3.jpg",
        "name":  "626a25e3",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/6778479a.jpg",
        "name":  "6778479a",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/67eea9e1.jpg",
        "name":  "67eea9e1",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/6f5d0f5c.png",
        "name":  "6f5d0f5c",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/74abeda0.png",
        "name":  "74abeda0",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/763d1c24.jpg",
        "name":  "763d1c24",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/7879d999.png",
        "name":  "7879d999",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/88fb3e83.jpg",
        "name":  "88fb3e83",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/8bac4436.jpg",
        "name":  "8bac4436",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/8c879489.jpg",
        "name":  "8c879489",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/917c19c5.jpg",
        "name":  "917c19c5",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/a9481bf2.jpg",
        "name":  "a9481bf2",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/adece44e.jpg",
        "name":  "adece44e",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/b1ff76f1.jpg",
        "name":  "b1ff76f1",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/b35e2844.jpg",
        "name":  "b35e2844",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/b47e3d33.png",
        "name":  "b47e3d33",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/b6756504.jpg",
        "name":  "b6756504",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/b83da117.jpg",
        "name":  "b83da117",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/c38a4749.jpg",
        "name":  "c38a4749",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/c7d44ce5.jpg",
        "name":  "c7d44ce5",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/c9530773.jpg",
        "name":  "c9530773",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/cc672b97.jpg",
        "name":  "cc672b97",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/d0f67056.jpg",
        "name":  "d0f67056",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/d8c0f344.jpg",
        "name":  "d8c0f344",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/d9de2542.jpg",
        "name":  "d9de2542",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/dbb26a97.png",
        "name":  "dbb26a97",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/decc7d3c.png",
        "name":  "decc7d3c",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/e55eeb0d.png",
        "name":  "e55eeb0d",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/e701149c.jpg",
        "name":  "e701149c",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/eb420e1c.jpg",
        "name":  "eb420e1c",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/eee0a027.jpg",
        "name":  "eee0a027",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/fe700a84.jpg",
        "name":  "fe700a84",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Flamengo%20%e2%9a%ab%f0%9f%94%b4/Training%20Jersey%20Yellow%20Jersey.jpg",
        "name":  "Training Jersey Yellow Jersey",
        "team":  "Flamengo ⚫🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fluminense%20%f0%9f%87%ad%f0%9f%87%ba/01%20-%202024_24%20Fluminense%20Away%20SUPERBET%20New%20Sponsor_.png",
        "name":  "01 - 2024_24 Fluminense Away SUPERBET New Sponsor_",
        "team":  "Fluminense 🇭🇺",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fluminense%20%f0%9f%87%ad%f0%9f%87%ba/01-%202024.jpg",
        "name":  "01- 2024",
        "team":  "Fluminense 🇭🇺",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fluminense%20%f0%9f%87%ad%f0%9f%87%ba/01-%202024_25%20Fluminense%20Away%20Shirt.jpg",
        "name":  "01- 2024_25 Fluminense Away Shirt",
        "team":  "Fluminense 🇭🇺",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fluminense%20%f0%9f%87%ad%f0%9f%87%ba/0407ce39.jpg",
        "name":  "0407ce39",
        "team":  "Fluminense 🇭🇺",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fluminense%20%f0%9f%87%ad%f0%9f%87%ba/24_25%20Fluminense%20Green.jpg",
        "name":  "24_25 Fluminense Green",
        "team":  "Fluminense 🇭🇺",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fluminense%20%f0%9f%87%ad%f0%9f%87%ba/2ecbe796.jpg",
        "name":  "2ecbe796",
        "team":  "Fluminense 🇭🇺",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fluminense%20%f0%9f%87%ad%f0%9f%87%ba/2ee82998.jpg",
        "name":  "2ee82998",
        "team":  "Fluminense 🇭🇺",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fluminense%20%f0%9f%87%ad%f0%9f%87%ba/709a760d.jpg",
        "name":  "709a760d",
        "team":  "Fluminense 🇭🇺",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fluminense%20%f0%9f%87%ad%f0%9f%87%ba/73c26369.jpg",
        "name":  "73c26369",
        "team":  "Fluminense 🇭🇺",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fluminense%20%f0%9f%87%ad%f0%9f%87%ba/757c92a0.png",
        "name":  "757c92a0",
        "team":  "Fluminense 🇭🇺",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fluminense%20%f0%9f%87%ad%f0%9f%87%ba/7cf7f8fa.jpg",
        "name":  "7cf7f8fa",
        "team":  "Fluminense 🇭🇺",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fluminense%20%f0%9f%87%ad%f0%9f%87%ba/82db2a8c.jpg",
        "name":  "82db2a8c",
        "team":  "Fluminense 🇭🇺",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fluminense%20%f0%9f%87%ad%f0%9f%87%ba/87379747.jpg",
        "name":  "87379747",
        "team":  "Fluminense 🇭🇺",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fluminense%20%f0%9f%87%ad%f0%9f%87%ba/9e3575c9.jpg",
        "name":  "9e3575c9",
        "team":  "Fluminense 🇭🇺",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fluminense%20%f0%9f%87%ad%f0%9f%87%ba/b16b8d71.jpg",
        "name":  "b16b8d71",
        "team":  "Fluminense 🇭🇺",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fluminense%20%f0%9f%87%ad%f0%9f%87%ba/b50b648e.jpg",
        "name":  "b50b648e",
        "team":  "Fluminense 🇭🇺",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fluminense%20%f0%9f%87%ad%f0%9f%87%ba/ba7137cb.jpg",
        "name":  "ba7137cb",
        "team":  "Fluminense 🇭🇺",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fluminense%20%f0%9f%87%ad%f0%9f%87%ba/ccbc79c7.jpg",
        "name":  "ccbc79c7",
        "team":  "Fluminense 🇭🇺",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fluminense%20%f0%9f%87%ad%f0%9f%87%ba/d4123beb.jpg",
        "name":  "d4123beb",
        "team":  "Fluminense 🇭🇺",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fortaleza%20%f0%9f%a6%81/01-%202024_25%20Fortaleza%20away%20all%20sponsors.png",
        "name":  "01- 2024_25 Fortaleza away all sponsors",
        "team":  "Fortaleza 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fortaleza%20%f0%9f%a6%81/01-%20Fortaleza%202024_25.jpg",
        "name":  "01- Fortaleza 2024_25",
        "team":  "Fortaleza 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fortaleza%20%f0%9f%a6%81/0ff92092.jpg",
        "name":  "0ff92092",
        "team":  "Fortaleza 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fortaleza%20%f0%9f%a6%81/23-24%20Fortaleza%20away.jpg",
        "name":  "23-24 Fortaleza away",
        "team":  "Fortaleza 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fortaleza%20%f0%9f%a6%81/23-24%20Fortaleza%20Red.jpg",
        "name":  "23-24 Fortaleza Red",
        "team":  "Fortaleza 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fortaleza%20%f0%9f%a6%81/23-24%20Fortaleza%20Special%20Edition%20II.jpg",
        "name":  "23-24 Fortaleza Special Edition II",
        "team":  "Fortaleza 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fortaleza%20%f0%9f%a6%81/23-24%20Fortaleza%20Special%20Edition.jpg",
        "name":  "23-24 Fortaleza Special Edition",
        "team":  "Fortaleza 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fortaleza%20%f0%9f%a6%81/23-24%20Fortaleza.jpg",
        "name":  "23-24 Fortaleza",
        "team":  "Fortaleza 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fortaleza%20%f0%9f%a6%81/5340440a.png",
        "name":  "5340440a",
        "team":  "Fortaleza 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fortaleza%20%f0%9f%a6%81/608ddc3f.jpg",
        "name":  "608ddc3f",
        "team":  "Fortaleza 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fortaleza%20%f0%9f%a6%81/679A1C4C87F3C904FE55FC757AFA4437.jpg",
        "name":  "679A1C4C87F3C904FE55FC757AFA4437",
        "team":  "Fortaleza 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fortaleza%20%f0%9f%a6%81/6de396a9.jpg",
        "name":  "6de396a9",
        "team":  "Fortaleza 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fortaleza%20%f0%9f%a6%81/74bf0f6f.jpg",
        "name":  "74bf0f6f",
        "team":  "Fortaleza 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fortaleza%20%f0%9f%a6%81/82499b65.jpg",
        "name":  "82499b65",
        "team":  "Fortaleza 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fortaleza%20%f0%9f%a6%81/a36a95de.jpg",
        "name":  "a36a95de",
        "team":  "Fortaleza 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fortaleza%20%f0%9f%a6%81/b3e32cac.jpg",
        "name":  "b3e32cac",
        "team":  "Fortaleza 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fortaleza%20%f0%9f%a6%81/b776672a.jpg",
        "name":  "b776672a",
        "team":  "Fortaleza 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fortaleza%20%f0%9f%a6%81/b9165898.jpg",
        "name":  "b9165898",
        "team":  "Fortaleza 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fortaleza%20%f0%9f%a6%81/e252da3d.jpg",
        "name":  "e252da3d",
        "team":  "Fortaleza 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fortaleza%20%f0%9f%a6%81/ecaec353.jpg",
        "name":  "ecaec353",
        "team":  "Fortaleza 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Fortaleza%20%f0%9f%a6%81/f995b4b8.jpg",
        "name":  "f995b4b8",
        "team":  "Fortaleza 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Goi%c3%a1s/23-24%20Goias%20Green.jpg",
        "name":  "23-24 Goias Green",
        "team":  "Goiás",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Gr%c3%aamio%20%f0%9f%87%aa%f0%9f%87%aa/01%20-%202025.jpg",
        "name":  "01 - 2025",
        "team":  "Grêmio 🇪🇪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Gr%c3%aamio%20%f0%9f%87%aa%f0%9f%87%aa/1019ab76.jpg",
        "name":  "1019ab76",
        "team":  "Grêmio 🇪🇪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Gr%c3%aamio%20%f0%9f%87%aa%f0%9f%87%aa/3a2557be.jpg",
        "name":  "3a2557be",
        "team":  "Grêmio 🇪🇪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Gr%c3%aamio%20%f0%9f%87%aa%f0%9f%87%aa/468e836d.jpg",
        "name":  "468e836d",
        "team":  "Grêmio 🇪🇪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Gr%c3%aamio%20%f0%9f%87%aa%f0%9f%87%aa/e07a5b37.jpg",
        "name":  "e07a5b37",
        "team":  "Grêmio 🇪🇪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Guarani%20%f0%9f%9f%a9%e2%ac%9c/23-24%20Guarani%20Away.jpg",
        "name":  "23-24 Guarani Away",
        "team":  "Guarani 🟩⬜",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Guarani%20%f0%9f%9f%a9%e2%ac%9c/23-24%20Guarani%20Home.jpg",
        "name":  "23-24 Guarani Home",
        "team":  "Guarani 🟩⬜",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Internacional%20%e2%9a%aa%f0%9f%94%b4/01%20-%202025.png",
        "name":  "01 - 2025",
        "team":  "Internacional ⚪🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Internacional%20%e2%9a%aa%f0%9f%94%b4/0e4f6edd.jpg",
        "name":  "0e4f6edd",
        "team":  "Internacional ⚪🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Internacional%20%e2%9a%aa%f0%9f%94%b4/1e4b4e22.jpg",
        "name":  "1e4b4e22",
        "team":  "Internacional ⚪🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Internacional%20%e2%9a%aa%f0%9f%94%b4/2024.jpg",
        "name":  "2024",
        "team":  "Internacional ⚪🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Internacional%20%e2%9a%aa%f0%9f%94%b4/30ecab41.jpg",
        "name":  "30ecab41",
        "team":  "Internacional ⚪🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Internacional%20%e2%9a%aa%f0%9f%94%b4/52fb32f5.jpg",
        "name":  "52fb32f5",
        "team":  "Internacional ⚪🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Internacional%20%e2%9a%aa%f0%9f%94%b4/865c3dad.jpg",
        "name":  "865c3dad",
        "team":  "Internacional ⚪🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Internacional%20%e2%9a%aa%f0%9f%94%b4/a0c190f6.jpg",
        "name":  "a0c190f6",
        "team":  "Internacional ⚪🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Internacional%20%e2%9a%aa%f0%9f%94%b4/aafccc6f.jpg",
        "name":  "aafccc6f",
        "team":  "Internacional ⚪🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Internacional%20%e2%9a%aa%f0%9f%94%b4/e4b9315f.jpg",
        "name":  "e4b9315f",
        "team":  "Internacional ⚪🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Internacional%20%e2%9a%aa%f0%9f%94%b4/fa408cd9.jpg",
        "name":  "fa408cd9",
        "team":  "Internacional ⚪🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Juventude/11f2e56c.jpg",
        "name":  "11f2e56c",
        "team":  "Juventude",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Juventude/1f1bc4eb.jpg",
        "name":  "1f1bc4eb",
        "team":  "Juventude",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Juventude/d4dfcd3e.jpg",
        "name":  "d4dfcd3e",
        "team":  "Juventude",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Juventus%20SP/6cf71305.jpg",
        "name":  "6cf71305",
        "team":  "Juventus SP",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/N%c3%a1utico%20%e2%9a%aa%f0%9f%94%b4/23-24%20Nautico.jpg",
        "name":  "23-24 Nautico",
        "team":  "Náutico ⚪🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/N%c3%a1utico%20%e2%9a%aa%f0%9f%94%b4/23-24%20N%c3%a1utico%20Home.jpg",
        "name":  "23-24 Náutico Home",
        "team":  "Náutico ⚪🔴",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Palmeiras%20%f0%9f%90%b7/01%20-%202025%202.png",
        "name":  "01 - 2025 2",
        "team":  "Palmeiras 🐷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Palmeiras%20%f0%9f%90%b7/01%20-%202025.png",
        "name":  "01 - 2025",
        "team":  "Palmeiras 🐷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Palmeiras%20%f0%9f%90%b7/01-%202024_25%20Palmeiras%20Goalkeeper%20Green.png",
        "name":  "01- 2024_25 Palmeiras Goalkeeper Green",
        "team":  "Palmeiras 🐷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Palmeiras%20%f0%9f%90%b7/01-%202024_25%20Palmeiras%20Goalkeeper%20Orange_.jpg",
        "name":  "01- 2024_25 Palmeiras Goalkeeper Orange_",
        "team":  "Palmeiras 🐷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Palmeiras%20%f0%9f%90%b7/02%20-%202025.png",
        "name":  "02 - 2025",
        "team":  "Palmeiras 🐷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Palmeiras%20%f0%9f%90%b7/02-%202024_25%20Palmeiras%20away.png",
        "name":  "02- 2024_25 Palmeiras away",
        "team":  "Palmeiras 🐷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Palmeiras%20%f0%9f%90%b7/0ead3095.jpg",
        "name":  "0ead3095",
        "team":  "Palmeiras 🐷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Palmeiras%20%f0%9f%90%b7/0ed388b8.png",
        "name":  "0ed388b8",
        "team":  "Palmeiras 🐷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Palmeiras%20%f0%9f%90%b7/1a9b59e9.jpg",
        "name":  "1a9b59e9",
        "team":  "Palmeiras 🐷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Palmeiras%20%f0%9f%90%b7/1aaf9469.png",
        "name":  "1aaf9469",
        "team":  "Palmeiras 🐷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Palmeiras%20%f0%9f%90%b7/1db62376.jpg",
        "name":  "1db62376",
        "team":  "Palmeiras 🐷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Palmeiras%20%f0%9f%90%b7/1e4055ae.jpg",
        "name":  "1e4055ae",
        "team":  "Palmeiras 🐷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Palmeiras%20%f0%9f%90%b7/2024.jpg",
        "name":  "2024",
        "team":  "Palmeiras 🐷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Palmeiras%20%f0%9f%90%b7/2024_25%20Palmeiras%20home+All%20sponsors.png",
        "name":  "2024_25 Palmeiras home+All sponsors",
        "team":  "Palmeiras 🐷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Palmeiras%20%f0%9f%90%b7/2024_25%20Palmeiras%20White.jpg",
        "name":  "2024_25 Palmeiras White",
        "team":  "Palmeiras 🐷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Palmeiras%20%f0%9f%90%b7/20cb3227.jpg",
        "name":  "20cb3227",
        "team":  "Palmeiras 🐷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Palmeiras%20%f0%9f%90%b7/2163e071.jpg",
        "name":  "2163e071",
        "team":  "Palmeiras 🐷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Palmeiras%20%f0%9f%90%b7/21bcac5c.jpg",
        "name":  "21bcac5c",
        "team":  "Palmeiras 🐷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Palmeiras%20%f0%9f%90%b7/24_25.jpg",
        "name":  "24_25",
        "team":  "Palmeiras 🐷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Palmeiras%20%f0%9f%90%b7/2d5073cf.jpg",
        "name":  "2d5073cf",
        "team":  "Palmeiras 🐷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Palmeiras%20%f0%9f%90%b7/39c0822b.jpg",
        "name":  "39c0822b",
        "team":  "Palmeiras 🐷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Palmeiras%20%f0%9f%90%b7/58f4e9b6.jpg",
        "name":  "58f4e9b6",
        "team":  "Palmeiras 🐷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Palmeiras%20%f0%9f%90%b7/5a78879c.jpg",
        "name":  "5a78879c",
        "team":  "Palmeiras 🐷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Palmeiras%20%f0%9f%90%b7/7bf14f03.jpg",
        "name":  "7bf14f03",
        "team":  "Palmeiras 🐷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Palmeiras%20%f0%9f%90%b7/84ae2346.jpg",
        "name":  "84ae2346",
        "team":  "Palmeiras 🐷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Palmeiras%20%f0%9f%90%b7/8ffa7be7.jpg",
        "name":  "8ffa7be7",
        "team":  "Palmeiras 🐷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Palmeiras%20%f0%9f%90%b7/95a446a9.jpg",
        "name":  "95a446a9",
        "team":  "Palmeiras 🐷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Palmeiras%20%f0%9f%90%b7/a455a180.jpg",
        "name":  "a455a180",
        "team":  "Palmeiras 🐷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Palmeiras%20%f0%9f%90%b7/a4f5ce37.jpg",
        "name":  "a4f5ce37",
        "team":  "Palmeiras 🐷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Palmeiras%20%f0%9f%90%b7/a6e9d4dd.jpg",
        "name":  "a6e9d4dd",
        "team":  "Palmeiras 🐷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Palmeiras%20%f0%9f%90%b7/e050a401.jpg",
        "name":  "e050a401",
        "team":  "Palmeiras 🐷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Palmeiras%20%f0%9f%90%b7/e4f7ffa8.jpg",
        "name":  "e4f7ffa8",
        "team":  "Palmeiras 🐷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Palmeiras%20%f0%9f%90%b7/f0e0e314.png",
        "name":  "f0e0e314",
        "team":  "Palmeiras 🐷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Palmeiras%20%f0%9f%90%b7/f8ea22d3.png",
        "name":  "f8ea22d3",
        "team":  "Palmeiras 🐷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Paysandu%20%e2%ac%9c%f0%9f%9f%a6/1bb0ed86.jpg",
        "name":  "1bb0ed86",
        "team":  "Paysandu ⬜🟦",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Paysandu%20%e2%ac%9c%f0%9f%9f%a6/2024_25%20Paysandu%20home.jpg",
        "name":  "2024_25 Paysandu home",
        "team":  "Paysandu ⬜🟦",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Paysandu%20%e2%ac%9c%f0%9f%9f%a6/21782c89.jpg",
        "name":  "21782c89",
        "team":  "Paysandu ⬜🟦",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Paysandu%20%e2%ac%9c%f0%9f%9f%a6/23-24%20PAYSANDU%202%20Away.jpg",
        "name":  "23-24 PAYSANDU 2 Away",
        "team":  "Paysandu ⬜🟦",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Paysandu%20%e2%ac%9c%f0%9f%9f%a6/23-24%20PAYSANDU%20away.jpg",
        "name":  "23-24 PAYSANDU away",
        "team":  "Paysandu ⬜🟦",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Paysandu%20%e2%ac%9c%f0%9f%9f%a6/24_25%20Paysandu%20Away.jpg",
        "name":  "24_25 Paysandu Away",
        "team":  "Paysandu ⬜🟦",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Paysandu%20%e2%ac%9c%f0%9f%9f%a6/47c52706.jpg",
        "name":  "47c52706",
        "team":  "Paysandu ⬜🟦",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Paysandu%20%e2%ac%9c%f0%9f%9f%a6/ae0a5f8d.jpg",
        "name":  "ae0a5f8d",
        "team":  "Paysandu ⬜🟦",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Paysandu%20%e2%ac%9c%f0%9f%9f%a6/b3284ea0.jpg",
        "name":  "b3284ea0",
        "team":  "Paysandu ⬜🟦",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Paysandu%20%e2%ac%9c%f0%9f%9f%a6/c7834ab1.jpg",
        "name":  "c7834ab1",
        "team":  "Paysandu ⬜🟦",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Paysandu%20%e2%ac%9c%f0%9f%9f%a6/f03a540a.jpg",
        "name":  "f03a540a",
        "team":  "Paysandu ⬜🟦",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Paysandu%20%e2%ac%9c%f0%9f%9f%a6/IMG-20241024-WA0201.jpg",
        "name":  "IMG-20241024-WA0201",
        "team":  "Paysandu ⬜🟦",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Paysandu%20%e2%ac%9c%f0%9f%9f%a6/IMG-20241024-WA0208.jpg",
        "name":  "IMG-20241024-WA0208",
        "team":  "Paysandu ⬜🟦",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Portuguesa/4e6ff331.jpg",
        "name":  "4e6ff331",
        "team":  "Portuguesa",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Red%20Bull%20Bragantino%20%e2%9a%ab%e2%9a%a1/23-24%20Bragandino%20Red%20Bull%20Home_.jpg",
        "name":  "23-24 Bragandino Red Bull Home_",
        "team":  "Red Bull Bragantino ⚫⚡",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Red%20Bull%20Bragantino%20%e2%9a%ab%e2%9a%a1/23-24%20Bragantino%20Black_.jpg",
        "name":  "23-24 Bragantino Black_",
        "team":  "Red Bull Bragantino ⚫⚡",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Red%20Bull%20Bragantino%20%e2%9a%ab%e2%9a%a1/6acfb170.jpg",
        "name":  "6acfb170",
        "team":  "Red Bull Bragantino ⚫⚡",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Red%20Bull%20Bragantino%20%e2%9a%ab%e2%9a%a1/e2036422.jpg",
        "name":  "e2036422",
        "team":  "Red Bull Bragantino ⚫⚡",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Red%20Bull%20Bragantino%20%e2%9a%ab%e2%9a%a1/f6249ac6.jpg",
        "name":  "f6249ac6",
        "team":  "Red Bull Bragantino ⚫⚡",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Remo%20%f0%9f%94%b7/01-%202024_25%20Remo%20Home%20All%20Sponsor.png",
        "name":  "01- 2024_25 Remo Home All Sponsor",
        "team":  "Remo 🔷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Remo%20%f0%9f%94%b7/01-%2023_24%20Remo%20Home.jpg",
        "name":  "01- 23_24 Remo Home",
        "team":  "Remo 🔷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Remo%20%f0%9f%94%b7/23-24%20REMO%20I.jpg",
        "name":  "23-24 REMO I",
        "team":  "Remo 🔷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Remo%20%f0%9f%94%b7/23-24%20REMO(1).jpg",
        "name":  "23-24 REMO(1)",
        "team":  "Remo 🔷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Remo%20%f0%9f%94%b7/23-24%20REMO.jpg",
        "name":  "23-24 REMO",
        "team":  "Remo 🔷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Remo%20%f0%9f%94%b7/547369d2.jpg",
        "name":  "547369d2",
        "team":  "Remo 🔷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Remo%20%f0%9f%94%b7/87bf7aab.jpg",
        "name":  "87bf7aab",
        "team":  "Remo 🔷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Remo%20%f0%9f%94%b7/e0b0a413.jpg",
        "name":  "e0b0a413",
        "team":  "Remo 🔷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Remo%20%f0%9f%94%b7/IMG-20241024-WA0196.jpg",
        "name":  "IMG-20241024-WA0196",
        "team":  "Remo 🔷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Remo%20%f0%9f%94%b7/IMG-20241024-WA0198.jpg",
        "name":  "IMG-20241024-WA0198",
        "team":  "Remo 🔷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Remo%20%f0%9f%94%b7/IMG-20241024-WA0199.jpg",
        "name":  "IMG-20241024-WA0199",
        "team":  "Remo 🔷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Remo%20%f0%9f%94%b7/IMG-20241024-WA0202.jpg",
        "name":  "IMG-20241024-WA0202",
        "team":  "Remo 🔷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Remo%20%f0%9f%94%b7/IMG-20241024-WA0203.jpg",
        "name":  "IMG-20241024-WA0203",
        "team":  "Remo 🔷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Remo%20%f0%9f%94%b7/IMG-20241024-WA0213.jpg",
        "name":  "IMG-20241024-WA0213",
        "team":  "Remo 🔷",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santa%20Cruz%20%e2%ac%9b%e2%ac%9c%f0%9f%9f%a5/01%20-%202025.jpg",
        "name":  "01 - 2025",
        "team":  "Santa Cruz ⬛⬜🟥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santa%20Cruz%20%e2%ac%9b%e2%ac%9c%f0%9f%9f%a5/01-%20Santa%20Cruz%2024_25%20Home.jpg",
        "name":  "01- Santa Cruz 24_25 Home",
        "team":  "Santa Cruz ⬛⬜🟥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santa%20Cruz%20%e2%ac%9b%e2%ac%9c%f0%9f%9f%a5/02-%20Santa%20Cruz%2024_25%20Away.jpg",
        "name":  "02- Santa Cruz 24_25 Away",
        "team":  "Santa Cruz ⬛⬜🟥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santa%20Cruz%20%e2%ac%9b%e2%ac%9c%f0%9f%9f%a5/16eaadd4.png",
        "name":  "16eaadd4",
        "team":  "Santa Cruz ⬛⬜🟥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santa%20Cruz%20%e2%ac%9b%e2%ac%9c%f0%9f%9f%a5/17d185ba.jpg",
        "name":  "17d185ba",
        "team":  "Santa Cruz ⬛⬜🟥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santa%20Cruz%20%e2%ac%9b%e2%ac%9c%f0%9f%9f%a5/2024_25%20Santa%20Cruz%20Blue_.jpg",
        "name":  "2024_25 Santa Cruz Blue_",
        "team":  "Santa Cruz ⬛⬜🟥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santa%20Cruz%20%e2%ac%9b%e2%ac%9c%f0%9f%9f%a5/23-24%20Santa%20Cruz%20Away.jpg",
        "name":  "23-24 Santa Cruz Away",
        "team":  "Santa Cruz ⬛⬜🟥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santa%20Cruz%20%e2%ac%9b%e2%ac%9c%f0%9f%9f%a5/23-24%20Santa%20Cruz%20Home.jpg",
        "name":  "23-24 Santa Cruz Home",
        "team":  "Santa Cruz ⬛⬜🟥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santa%20Cruz%20%e2%ac%9b%e2%ac%9c%f0%9f%9f%a5/3247f2c9.jpg",
        "name":  "3247f2c9",
        "team":  "Santa Cruz ⬛⬜🟥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santa%20Cruz%20%e2%ac%9b%e2%ac%9c%f0%9f%9f%a5/60bb15a0.jpg",
        "name":  "60bb15a0",
        "team":  "Santa Cruz ⬛⬜🟥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santa%20Cruz%20%e2%ac%9b%e2%ac%9c%f0%9f%9f%a5/a1478a9d.jpg",
        "name":  "a1478a9d",
        "team":  "Santa Cruz ⬛⬜🟥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santa%20Cruz%20%e2%ac%9b%e2%ac%9c%f0%9f%9f%a5/cdabcdbd.jpg",
        "name":  "cdabcdbd",
        "team":  "Santa Cruz ⬛⬜🟥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santa%20Cruz%20%e2%ac%9b%e2%ac%9c%f0%9f%9f%a5/f5a4d57d.png",
        "name":  "f5a4d57d",
        "team":  "Santa Cruz ⬛⬜🟥",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santos%20%f0%9f%90%8b/01-%202024_25%20Santos%20away_.jpg",
        "name":  "01- 2024_25 Santos away_",
        "team":  "Santos 🐋",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santos%20%f0%9f%90%8b/01-%202024_25%20Santos%20home.jpg",
        "name":  "01- 2024_25 Santos home",
        "team":  "Santos 🐋",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santos%20%f0%9f%90%8b/0d9e1fe4.jpg",
        "name":  "0d9e1fe4",
        "team":  "Santos 🐋",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santos%20%f0%9f%90%8b/1dc294ab.jpg",
        "name":  "1dc294ab",
        "team":  "Santos 🐋",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santos%20%f0%9f%90%8b/1df0df8c.jpg",
        "name":  "1df0df8c",
        "team":  "Santos 🐋",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santos%20%f0%9f%90%8b/298523c5.jpg",
        "name":  "298523c5",
        "team":  "Santos 🐋",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santos%20%f0%9f%90%8b/2eaddf4c.jpg",
        "name":  "2eaddf4c",
        "team":  "Santos 🐋",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santos%20%f0%9f%90%8b/2ef0d5de.jpg",
        "name":  "2ef0d5de",
        "team":  "Santos 🐋",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santos%20%f0%9f%90%8b/4bdd5511.png",
        "name":  "4bdd5511",
        "team":  "Santos 🐋",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santos%20%f0%9f%90%8b/4f9912b0.jpg",
        "name":  "4f9912b0",
        "team":  "Santos 🐋",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santos%20%f0%9f%90%8b/58fa7f32.jpg",
        "name":  "58fa7f32",
        "team":  "Santos 🐋",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santos%20%f0%9f%90%8b/5d958d7b.png",
        "name":  "5d958d7b",
        "team":  "Santos 🐋",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santos%20%f0%9f%90%8b/7fe52545.png",
        "name":  "7fe52545",
        "team":  "Santos 🐋",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santos%20%f0%9f%90%8b/82301489.jpg",
        "name":  "82301489",
        "team":  "Santos 🐋",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santos%20%f0%9f%90%8b/841b187f.jpg",
        "name":  "841b187f",
        "team":  "Santos 🐋",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santos%20%f0%9f%90%8b/86ffcd83.png",
        "name":  "86ffcd83",
        "team":  "Santos 🐋",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santos%20%f0%9f%90%8b/958828e1.jpg",
        "name":  "958828e1",
        "team":  "Santos 🐋",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santos%20%f0%9f%90%8b/a7c23709.jpg",
        "name":  "a7c23709",
        "team":  "Santos 🐋",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santos%20%f0%9f%90%8b/b6ce0d34.jpg",
        "name":  "b6ce0d34",
        "team":  "Santos 🐋",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santos%20%f0%9f%90%8b/c6c0107d.jpg",
        "name":  "c6c0107d",
        "team":  "Santos 🐋",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santos%20%f0%9f%90%8b/d4aca4be.jpg",
        "name":  "d4aca4be",
        "team":  "Santos 🐋",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Santos%20%f0%9f%90%8b/f8c8f1de.jpg",
        "name":  "f8c8f1de",
        "team":  "Santos 🐋",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Sport%20Recife%20%f0%9f%a6%81/01-%202024_25%20Sport%20Recife%20away_.png",
        "name":  "01- 2024_25 Sport Recife away_",
        "team":  "Sport Recife 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Sport%20Recife%20%f0%9f%a6%81/01-%202024_25%20Sport%20Recife%20Home%20all%20sponsors.png",
        "name":  "01- 2024_25 Sport Recife Home all sponsors",
        "team":  "Sport Recife 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Sport%20Recife%20%f0%9f%a6%81/01-%202024_25%20Sport%20Recife%20Home.jpg",
        "name":  "01- 2024_25 Sport Recife Home",
        "team":  "Sport Recife 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Sport%20Recife%20%f0%9f%a6%81/02-%2023_24%20Sport.jpg",
        "name":  "02- 23_24 Sport",
        "team":  "Sport Recife 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Sport%20Recife%20%f0%9f%a6%81/08c28069.jpg",
        "name":  "08c28069",
        "team":  "Sport Recife 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Sport%20Recife%20%f0%9f%a6%81/0ec12532.jpg",
        "name":  "0ec12532",
        "team":  "Sport Recife 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Sport%20Recife%20%f0%9f%a6%81/1d4e71d1.jpg",
        "name":  "1d4e71d1",
        "team":  "Sport Recife 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Sport%20Recife%20%f0%9f%a6%81/23-24%20Recife%20training%20suit.jpg",
        "name":  "23-24 Recife training suit",
        "team":  "Sport Recife 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Sport%20Recife%20%f0%9f%a6%81/23-24%20Recipe%20Fluorescent%20Green%20Training.jpg",
        "name":  "23-24 Recipe Fluorescent Green Training",
        "team":  "Sport Recife 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Sport%20Recife%20%f0%9f%a6%81/23-24%20Sport%20Recife%20Away.jpg",
        "name":  "23-24 Sport Recife Away",
        "team":  "Sport Recife 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Sport%20Recife%20%f0%9f%a6%81/23-24%20Sport%20Recife%20Home.jpg",
        "name":  "23-24 Sport Recife Home",
        "team":  "Sport Recife 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Sport%20Recife%20%f0%9f%a6%81/53baf03d.png",
        "name":  "53baf03d",
        "team":  "Sport Recife 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Sport%20Recife%20%f0%9f%a6%81/6bd795ce.jpg",
        "name":  "6bd795ce",
        "team":  "Sport Recife 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Sport%20Recife%20%f0%9f%a6%81/7e79079c.jpg",
        "name":  "7e79079c",
        "team":  "Sport Recife 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Sport%20Recife%20%f0%9f%a6%81/833019cd.jpg",
        "name":  "833019cd",
        "team":  "Sport Recife 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Sport%20Recife%20%f0%9f%a6%81/ab2f4ec0.png",
        "name":  "ab2f4ec0",
        "team":  "Sport Recife 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Sport%20Recife%20%f0%9f%a6%81/bce25233.jpg",
        "name":  "bce25233",
        "team":  "Sport Recife 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Sport%20Recife%20%f0%9f%a6%81/C3432427EC4AF8DC401BD1F6A860345F.jpg",
        "name":  "C3432427EC4AF8DC401BD1F6A860345F",
        "team":  "Sport Recife 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Sport%20Recife%20%f0%9f%a6%81/cd9f8656.png",
        "name":  "cd9f8656",
        "team":  "Sport Recife 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Sport%20Recife%20%f0%9f%a6%81/cedccb7e.jpg",
        "name":  "cedccb7e",
        "team":  "Sport Recife 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Sport%20Recife%20%f0%9f%a6%81/F4C8E6CA44554C30A476C5D54109B044.jpg",
        "name":  "F4C8E6CA44554C30A476C5D54109B044",
        "team":  "Sport Recife 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/S%c3%a3o%20Paulo%20%f0%9f%94%b4%e2%9a%aa%e2%9a%ab/01%20-%202025.png",
        "name":  "01 - 2025",
        "team":  "São Paulo 🔴⚪⚫",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/S%c3%a3o%20Paulo%20%f0%9f%94%b4%e2%9a%aa%e2%9a%ab/1c97e5ac.jpg",
        "name":  "1c97e5ac",
        "team":  "São Paulo 🔴⚪⚫",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/S%c3%a3o%20Paulo%20%f0%9f%94%b4%e2%9a%aa%e2%9a%ab/43440079.png",
        "name":  "43440079",
        "team":  "São Paulo 🔴⚪⚫",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/S%c3%a3o%20Paulo%20%f0%9f%94%b4%e2%9a%aa%e2%9a%ab/45288ef5.jpg",
        "name":  "45288ef5",
        "team":  "São Paulo 🔴⚪⚫",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/S%c3%a3o%20Paulo%20%f0%9f%94%b4%e2%9a%aa%e2%9a%ab/5e7dcb94.png",
        "name":  "5e7dcb94",
        "team":  "São Paulo 🔴⚪⚫",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/S%c3%a3o%20Paulo%20%f0%9f%94%b4%e2%9a%aa%e2%9a%ab/5ef5d572.jpg",
        "name":  "5ef5d572",
        "team":  "São Paulo 🔴⚪⚫",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/S%c3%a3o%20Paulo%20%f0%9f%94%b4%e2%9a%aa%e2%9a%ab/5f8e7e72.jpg",
        "name":  "5f8e7e72",
        "team":  "São Paulo 🔴⚪⚫",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/S%c3%a3o%20Paulo%20%f0%9f%94%b4%e2%9a%aa%e2%9a%ab/70e14eba.png",
        "name":  "70e14eba",
        "team":  "São Paulo 🔴⚪⚫",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/S%c3%a3o%20Paulo%20%f0%9f%94%b4%e2%9a%aa%e2%9a%ab/7c1f18b9.jpg",
        "name":  "7c1f18b9",
        "team":  "São Paulo 🔴⚪⚫",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/S%c3%a3o%20Paulo%20%f0%9f%94%b4%e2%9a%aa%e2%9a%ab/81496da3.png",
        "name":  "81496da3",
        "team":  "São Paulo 🔴⚪⚫",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/S%c3%a3o%20Paulo%20%f0%9f%94%b4%e2%9a%aa%e2%9a%ab/882fe5dc.jpg",
        "name":  "882fe5dc",
        "team":  "São Paulo 🔴⚪⚫",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/S%c3%a3o%20Paulo%20%f0%9f%94%b4%e2%9a%aa%e2%9a%ab/95ae8304.jpg",
        "name":  "95ae8304",
        "team":  "São Paulo 🔴⚪⚫",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/S%c3%a3o%20Paulo%20%f0%9f%94%b4%e2%9a%aa%e2%9a%ab/9632f911.png",
        "name":  "9632f911",
        "team":  "São Paulo 🔴⚪⚫",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/S%c3%a3o%20Paulo%20%f0%9f%94%b4%e2%9a%aa%e2%9a%ab/a425449f.png",
        "name":  "a425449f",
        "team":  "São Paulo 🔴⚪⚫",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/S%c3%a3o%20Paulo%20%f0%9f%94%b4%e2%9a%aa%e2%9a%ab/b78b3df7.jpg",
        "name":  "b78b3df7",
        "team":  "São Paulo 🔴⚪⚫",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/S%c3%a3o%20Paulo%20%f0%9f%94%b4%e2%9a%aa%e2%9a%ab/c1dcbe2e.jpg",
        "name":  "c1dcbe2e",
        "team":  "São Paulo 🔴⚪⚫",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/S%c3%a3o%20Paulo%20%f0%9f%94%b4%e2%9a%aa%e2%9a%ab/c20c0bde.jpg",
        "name":  "c20c0bde",
        "team":  "São Paulo 🔴⚪⚫",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/S%c3%a3o%20Paulo%20%f0%9f%94%b4%e2%9a%aa%e2%9a%ab/f693adb4.jpg",
        "name":  "f693adb4",
        "team":  "São Paulo 🔴⚪⚫",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/S%c3%a3o%20Paulo%20%f0%9f%94%b4%e2%9a%aa%e2%9a%ab/fe6f14a7.png",
        "name":  "fe6f14a7",
        "team":  "São Paulo 🔴⚪⚫",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/01%20-%202025.jpg",
        "name":  "01 - 2025",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/01-%202023_24%20Vasco%20da%20Gama%20_Camisas%20Negras_%20All%20Sponsor_.png",
        "name":  "01- 2023_24 Vasco da Gama _Camisas Negras_ All Sponsor_",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/01-%202024_25%20Vasco%20da%20Gama%20away%20All%20Sponsor.png",
        "name":  "01- 2024_25 Vasco da Gama away All Sponsor",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/01-%202024_25%20Vasco%20da%20Gama%20Goalkeeper%20green%20All%20Sponsors.png",
        "name":  "01- 2024_25 Vasco da Gama Goalkeeper green All Sponsors",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/01-%202024_25%20Vasco%20da%20Gama%20home%20All%20Sponsor.png",
        "name":  "01- 2024_25 Vasco da Gama home All Sponsor",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/01-%2024_25%20Vasco%20da%20Gama%20Goalkeeper_(1).jpg",
        "name":  "01- 24_25 Vasco da Gama Goalkeeper_(1)",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/01-%2024_25%20Vasco%20da%20Gama%20Goalkeeper_.jpg",
        "name":  "01- 24_25 Vasco da Gama Goalkeeper_",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/090d8005.jpg",
        "name":  "090d8005",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/0a0ce54c.jpg",
        "name":  "0a0ce54c",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/0a675feb.jpg",
        "name":  "0a675feb",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/2025%20gk%202.jpg",
        "name":  "2025 gk 2",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/2dae7d90.jpg",
        "name":  "2dae7d90",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/30b8f6d3.jpg",
        "name":  "30b8f6d3",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/3df69121.jpg",
        "name":  "3df69121",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/49d3b0cd.jpg",
        "name":  "49d3b0cd",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/4c46d030.jpg",
        "name":  "4c46d030",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/59c20164.jpg",
        "name":  "59c20164",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/6665f5cd.jpg",
        "name":  "6665f5cd",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/6c6f8b0c.jpg",
        "name":  "6c6f8b0c",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/6e305204.jpg",
        "name":  "6e305204",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/6e53749b.jpg",
        "name":  "6e53749b",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/75c5f854.png",
        "name":  "75c5f854",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/7b9a88fb.jpg",
        "name":  "7b9a88fb",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/8612b5bd.jpg",
        "name":  "8612b5bd",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/9218de7e.jpg",
        "name":  "9218de7e",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/9f42d911.png",
        "name":  "9f42d911",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/a329216c.jpg",
        "name":  "a329216c",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/a4bd4392.jpg",
        "name":  "a4bd4392",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/a8718310.jpg",
        "name":  "a8718310",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/ba71dd51.jpg",
        "name":  "ba71dd51",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/bdec1d7c.jpg",
        "name":  "bdec1d7c",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/c8027258.jpg",
        "name":  "c8027258",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/d553aa93.jpg",
        "name":  "d553aa93",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/e306896e.jpg",
        "name":  "e306896e",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/efc5a38d.jpg",
        "name":  "efc5a38d",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/f5bbbeff.jpg",
        "name":  "f5bbbeff",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/f62877cb.png",
        "name":  "f62877cb",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/fd2626f2.png",
        "name":  "fd2626f2",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vasco%20da%20Gama%20%e2%9a%ab%e2%9a%aa/Long%20Sleeve%202024_25%20Vasco%20da%20Gama%20Home%20All%20Sponsor.png",
        "name":  "Long Sleeve 2024_25 Vasco da Gama Home All Sponsor",
        "team":  "Vasco da Gama ⚫⚪",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vit%c3%b3ria%20%f0%9f%a6%81/07a483c6.jpg",
        "name":  "07a483c6",
        "team":  "Vitória 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vit%c3%b3ria%20%f0%9f%a6%81/134ad410.jpg",
        "name":  "134ad410",
        "team":  "Vitória 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vit%c3%b3ria%20%f0%9f%a6%81/1b4495b4.jpg",
        "name":  "1b4495b4",
        "team":  "Vitória 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vit%c3%b3ria%20%f0%9f%a6%81/1cbada69.jpg",
        "name":  "1cbada69",
        "team":  "Vitória 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vit%c3%b3ria%20%f0%9f%a6%81/2024_25%20Victoria%20Special%20Edition%20Black_.jpg",
        "name":  "2024_25 Victoria Special Edition Black_",
        "team":  "Vitória 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vit%c3%b3ria%20%f0%9f%a6%81/3287855b.jpg",
        "name":  "3287855b",
        "team":  "Vitória 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vit%c3%b3ria%20%f0%9f%a6%81/498bbcd1.jpg",
        "name":  "498bbcd1",
        "team":  "Vitória 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vit%c3%b3ria%20%f0%9f%a6%81/4d20b327.jpg",
        "name":  "4d20b327",
        "team":  "Vitória 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vit%c3%b3ria%20%f0%9f%a6%81/9c135bbb.jpg",
        "name":  "9c135bbb",
        "team":  "Vitória 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vit%c3%b3ria%20%f0%9f%a6%81/a72c8b05.jpg",
        "name":  "a72c8b05",
        "team":  "Vitória 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vit%c3%b3ria%20%f0%9f%a6%81/bbcf18a0.jpg",
        "name":  "bbcf18a0",
        "team":  "Vitória 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vit%c3%b3ria%20%f0%9f%a6%81/d134d693.jpg",
        "name":  "d134d693",
        "team":  "Vitória 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vit%c3%b3ria%20%f0%9f%a6%81/e47c7c7a.jpg",
        "name":  "e47c7c7a",
        "team":  "Vitória 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vit%c3%b3ria%20%f0%9f%a6%81/e50c8d8c.jpg",
        "name":  "e50c8d8c",
        "team":  "Vitória 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vit%c3%b3ria%20%f0%9f%a6%81/f36dce2b.jpg",
        "name":  "f36dce2b",
        "team":  "Vitória 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vit%c3%b3ria%20%f0%9f%a6%81/f55a6b46.jpg",
        "name":  "f55a6b46",
        "team":  "Vitória 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BRASILEIR%c3%83O%20%f0%9f%87%a7%f0%9f%87%b7/Vit%c3%b3ria%20%f0%9f%a6%81/f7ecb967.jpg",
        "name":  "f7ecb967",
        "team":  "Vitória 🦁",
        "league":  "BRASILEIRÃO 🇧🇷"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Bayern%20de%20Munique/03d693f8.jpg",
        "name":  "03d693f8",
        "team":  "Bayern de Munique",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Bayern%20de%20Munique/218ad6d9.jpg",
        "name":  "218ad6d9",
        "team":  "Bayern de Munique",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Bayern%20de%20Munique/24_25%20Bayern%20Munich%20Home.jpg",
        "name":  "24_25 Bayern Munich Home",
        "team":  "Bayern de Munique",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Bayern%20de%20Munique/2c6831a1.jpg",
        "name":  "2c6831a1",
        "team":  "Bayern de Munique",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Bayern%20de%20Munique/42ff5f6d.jpg",
        "name":  "42ff5f6d",
        "team":  "Bayern de Munique",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Bayern%20de%20Munique/7d4593a8.jpg",
        "name":  "7d4593a8",
        "team":  "Bayern de Munique",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Bayern%20de%20Munique/7fdb9e61.jpg",
        "name":  "7fdb9e61",
        "team":  "Bayern de Munique",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Bayern%20de%20Munique/85a5af44.jpg",
        "name":  "85a5af44",
        "team":  "Bayern de Munique",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Bayern%20de%20Munique/91c2c794.jpg",
        "name":  "91c2c794",
        "team":  "Bayern de Munique",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Bayern%20de%20Munique/98b65b14.jpg",
        "name":  "98b65b14",
        "team":  "Bayern de Munique",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Bayern%20de%20Munique/9e7ad317.jpg",
        "name":  "9e7ad317",
        "team":  "Bayern de Munique",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Bayern%20de%20Munique/ac9b916f.jpg",
        "name":  "ac9b916f",
        "team":  "Bayern de Munique",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Bayern%20de%20Munique/c2a1989b.jpg",
        "name":  "c2a1989b",
        "team":  "Bayern de Munique",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Bayern%20de%20Munique/fdfb0cd0.jpg",
        "name":  "fdfb0cd0",
        "team":  "Bayern de Munique",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Bayern%20de%20Munique/fe3a9af4.jpg",
        "name":  "fe3a9af4",
        "team":  "Bayern de Munique",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Bayern%20Lervekusen/01-%202024_25%20Leverkusen_.jpg",
        "name":  "01- 2024_25 Leverkusen_",
        "team":  "Bayern Lervekusen",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Bayern%20Lervekusen/23_24%20Leverkusen%20home.jpg",
        "name":  "23_24 Leverkusen home",
        "team":  "Bayern Lervekusen",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Bayern%20Lervekusen/28e839f9.jpg",
        "name":  "28e839f9",
        "team":  "Bayern Lervekusen",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Bayern%20Lervekusen/4e5401a2.jpg",
        "name":  "4e5401a2",
        "team":  "Bayern Lervekusen",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Bayern%20Lervekusen/563b4209.jpg",
        "name":  "563b4209",
        "team":  "Bayern Lervekusen",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Bayern%20Lervekusen/6993e299.jpg",
        "name":  "6993e299",
        "team":  "Bayern Lervekusen",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Borussia%20Dortmund/01-%202024_25%20Dortmund.jpg",
        "name":  "01- 2024_25 Dortmund",
        "team":  "Borussia Dortmund",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Borussia%20Dortmund/106cb993.jpg",
        "name":  "106cb993",
        "team":  "Borussia Dortmund",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Borussia%20Dortmund/23-24%20Dortmund%20Black%20Special%20Edition.jpg",
        "name":  "23-24 Dortmund Black Special Edition",
        "team":  "Borussia Dortmund",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Borussia%20Dortmund/23-24%20Dortmund%20home.jpg",
        "name":  "23-24 Dortmund home",
        "team":  "Borussia Dortmund",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Borussia%20Dortmund/23-24%20Dortmund.jpg",
        "name":  "23-24 Dortmund",
        "team":  "Borussia Dortmund",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Borussia%20Dortmund/23_24%20Dortmund%20third%20away_.jpg",
        "name":  "23_24 Dortmund third away_",
        "team":  "Borussia Dortmund",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Borussia%20Dortmund/2e29bb4c.jpg",
        "name":  "2e29bb4c",
        "team":  "Borussia Dortmund",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Borussia%20Dortmund/324f7d26.jpg",
        "name":  "324f7d26",
        "team":  "Borussia Dortmund",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Borussia%20Dortmund/3bb5c356.jpg",
        "name":  "3bb5c356",
        "team":  "Borussia Dortmund",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Borussia%20Dortmund/584bcdb1.jpg",
        "name":  "584bcdb1",
        "team":  "Borussia Dortmund",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Borussia%20Dortmund/7d086cc0.jpg",
        "name":  "7d086cc0",
        "team":  "Borussia Dortmund",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Borussia%20Dortmund/Dortmund%2023-24(1).jpg",
        "name":  "Dortmund 23-24(1)",
        "team":  "Borussia Dortmund",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Borussia%20Dortmund/Dortmund%2023-24.jpg",
        "name":  "Dortmund 23-24",
        "team":  "Borussia Dortmund",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Borussia%20Monchegladbch/23-24%20Borussia%20M%c3%b6nchengladbac%20Home.jpg",
        "name":  "23-24 Borussia Mönchengladbac Home",
        "team":  "Borussia Monchegladbch",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Borussia%20Monchegladbch/23-24%20borussia%20m%c3%b6nchengladbach.jpg",
        "name":  "23-24 borussia mönchengladbach",
        "team":  "Borussia Monchegladbch",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/FC%20Union%20Berlin/23-24%20Berlin%20Union%20Special%20Edition.jpeg",
        "name":  "23-24 Berlin Union Special Edition",
        "team":  "FC Union Berlin",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Frankfurt/701aaa64.jpg",
        "name":  "701aaa64",
        "team":  "Frankfurt",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Frankfurt/8c6ad2fc.jpg",
        "name":  "8c6ad2fc",
        "team":  "Frankfurt",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Red%20Bull%20Leipzig/1ca57934.jpg",
        "name":  "1ca57934",
        "team":  "Red Bull Leipzig",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Red%20Bull%20Leipzig/1d9d2e87.jpg",
        "name":  "1d9d2e87",
        "team":  "Red Bull Leipzig",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Red%20Bull%20Leipzig/23-24%20Leipzig%20Concept%20Edition.jpg",
        "name":  "23-24 Leipzig Concept Edition",
        "team":  "Red Bull Leipzig",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Red%20Bull%20Leipzig/23-24%20RB%20Leipzig%20away.jpg",
        "name":  "23-24 RB Leipzig away",
        "team":  "Red Bull Leipzig",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Red%20Bull%20Leipzig/f3db116e.jpg",
        "name":  "f3db116e",
        "team":  "Red Bull Leipzig",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Red%20Bull%20Leipzig/f7e5e330.jpg",
        "name":  "f7e5e330",
        "team":  "Red Bull Leipzig",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Schalke%2004/2023_24%20Schalke%2004%20Home.jpg",
        "name":  "2023_24 Schalke 04 Home",
        "team":  "Schalke 04",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Schalke%2004/23-24%20Schalke%2004%20Training%20Suit.jpg",
        "name":  "23-24 Schalke 04 Training Suit",
        "team":  "Schalke 04",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Schalke%2004/23-24%20Schalke%2004.jpg",
        "name":  "23-24 Schalke 04",
        "team":  "Schalke 04",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Schalke%2004/b5775ea3.jpg",
        "name":  "b5775ea3",
        "team":  "Schalke 04",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Schalke%2004/e714a5f5.jpg",
        "name":  "e714a5f5",
        "team":  "Schalke 04",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/BUNDESLIGA%20%f0%9f%87%a9%f0%9f%87%aa/Wender%20Bremer/24_25%20Werder%20Bremen%20Special%20Edition_.jpg",
        "name":  "24_25 Werder Bremen Special Edition_",
        "team":  "Wender Bremer",
        "league":  "BUNDESLIGA 🇩🇪"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Almeria/Almeria%20I.jpeg",
        "name":  "Almeria I",
        "team":  "Almeria",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Atlhetic%20Bilb%c3%a3o/02b79f8a.jpg",
        "name":  "02b79f8a",
        "team":  "Atlhetic Bilbão",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Atlhetic%20Bilb%c3%a3o/0566e15c.jpg",
        "name":  "0566e15c",
        "team":  "Atlhetic Bilbão",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Atlhetic%20Bilb%c3%a3o/23-24%20Bilbao%20away.jpg",
        "name":  "23-24 Bilbao away",
        "team":  "Atlhetic Bilbão",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Atlhetic%20Bilb%c3%a3o/5b39c5cf.jpg",
        "name":  "5b39c5cf",
        "team":  "Atlhetic Bilbão",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Atlhetic%20Bilb%c3%a3o/aac52c9f.jpg",
        "name":  "aac52c9f",
        "team":  "Atlhetic Bilbão",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Atlhetic%20Bilb%c3%a3o/b21b8540.jpg",
        "name":  "b21b8540",
        "team":  "Atlhetic Bilbão",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Atl%c3%a9tico%20de%20Madrid/0be45a9a.jpg",
        "name":  "0be45a9a",
        "team":  "Atlético de Madrid",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Atl%c3%a9tico%20de%20Madrid/170348f0.jpg",
        "name":  "170348f0",
        "team":  "Atlético de Madrid",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Atl%c3%a9tico%20de%20Madrid/9a0d9eeb.jpg",
        "name":  "9a0d9eeb",
        "team":  "Atlético de Madrid",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Atl%c3%a9tico%20de%20Madrid/9b65b472.jpg",
        "name":  "9b65b472",
        "team":  "Atlético de Madrid",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Atl%c3%a9tico%20de%20Madrid/d7e06c06.jpg",
        "name":  "d7e06c06",
        "team":  "Atlético de Madrid",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Atl%c3%a9tico%20de%20Madrid/ddf7fe34.jpg",
        "name":  "ddf7fe34",
        "team":  "Atlético de Madrid",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Barcelona/1b3b95e3.png",
        "name":  "1b3b95e3",
        "team":  "Barcelona",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Barcelona/29992c52.jpg",
        "name":  "29992c52",
        "team":  "Barcelona",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Barcelona/2cccc876.jpg",
        "name":  "2cccc876",
        "team":  "Barcelona",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Barcelona/b6d21bb8.jpg",
        "name":  "b6d21bb8",
        "team":  "Barcelona",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Barcelona/bcc6ba26.jpg",
        "name":  "bcc6ba26",
        "team":  "Barcelona",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Barcelona/c434854f.jpg",
        "name":  "c434854f",
        "team":  "Barcelona",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Barcelona/c9c7289c.jpg",
        "name":  "c9c7289c",
        "team":  "Barcelona",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Barcelona/ca61c55f.jpg",
        "name":  "ca61c55f",
        "team":  "Barcelona",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Barcelona/e45d9fe8.jpg",
        "name":  "e45d9fe8",
        "team":  "Barcelona",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Barcelona/e70b66a9.jpg",
        "name":  "e70b66a9",
        "team":  "Barcelona",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Barcelona/f2e4712c.jpg",
        "name":  "f2e4712c",
        "team":  "Barcelona",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Burgos/23-24%20Blue%20Burgos.jpg",
        "name":  "23-24 Blue Burgos",
        "team":  "Burgos",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Celta%20de%20Vigo/1d5e96e5.jpg",
        "name":  "1d5e96e5",
        "team":  "Celta de Vigo",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Celta%20de%20Vigo/5666ba21.jpg",
        "name":  "5666ba21",
        "team":  "Celta de Vigo",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Celta%20de%20Vigo/592e33f7.jpg",
        "name":  "592e33f7",
        "team":  "Celta de Vigo",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Celta%20de%20Vigo/63d44411.jpg",
        "name":  "63d44411",
        "team":  "Celta de Vigo",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/C%c3%a1diz/23-24%20Cadiz%20Special%20Edition.jpg",
        "name":  "23-24 Cadiz Special Edition",
        "team":  "Cádiz",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Deportivo%20La%20Coruna/6a8d2461.jpg",
        "name":  "6a8d2461",
        "team":  "Deportivo La Coruna",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Elche/Elche%20I.jpeg",
        "name":  "Elche I",
        "team":  "Elche",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Girona/143817d5.jpg",
        "name":  "143817d5",
        "team":  "Girona",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Girona/d7f25526.jpg",
        "name":  "d7f25526",
        "team":  "Girona",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Las%20Palmas/1452c328.jpg",
        "name":  "1452c328",
        "team":  "Las Palmas",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/M%c3%a1laga/28da24d0.jpg",
        "name":  "28da24d0",
        "team":  "Málaga",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/M%c3%a1laga/b74efd1f.jpg",
        "name":  "b74efd1f",
        "team":  "Málaga",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Osasuna/2023_24%20Osasuna%20Copa%20del%20Rey%20Special%20Edition%20Jersey_.jpg",
        "name":  "2023_24 Osasuna Copa del Rey Special Edition Jersey_",
        "team":  "Osasuna",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Osasuna/35e0a708.jpg",
        "name":  "35e0a708",
        "team":  "Osasuna",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Real%20Betis/24_25%20Real%20Betis%20Special%20Edition.jpg",
        "name":  "24_25 Real Betis Special Edition",
        "team":  "Real Betis",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Real%20Betis/31a66813.jpg",
        "name":  "31a66813",
        "team":  "Real Betis",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Real%20Betis/396e7913.jpg",
        "name":  "396e7913",
        "team":  "Real Betis",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Real%20Betis/5fe64670.jpg",
        "name":  "5fe64670",
        "team":  "Real Betis",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Real%20Betis/6553617a.jpg",
        "name":  "6553617a",
        "team":  "Real Betis",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Real%20Betis/6b7bd528.jpg",
        "name":  "6b7bd528",
        "team":  "Real Betis",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Real%20Betis/716cb42e.jpg",
        "name":  "716cb42e",
        "team":  "Real Betis",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Real%20Betis/79f4cca0.jpg",
        "name":  "79f4cca0",
        "team":  "Real Betis",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Real%20Betis/a003d971.jpg",
        "name":  "a003d971",
        "team":  "Real Betis",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Real%20Betis/b26dd1b3.jpg",
        "name":  "b26dd1b3",
        "team":  "Real Betis",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Real%20Betis/cf27d537.jpg",
        "name":  "cf27d537",
        "team":  "Real Betis",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Real%20Betis/fa2742e4.jpg",
        "name":  "fa2742e4",
        "team":  "Real Betis",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Real%20Madrid/01%20-%202025_26%20Real%20Madrid%20home%20jersey.jpg",
        "name":  "01 - 2025_26 Real Madrid home jersey",
        "team":  "Real Madrid",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Real%20Madrid/01-%2024_25%20Real%20Madrid%20home.png",
        "name":  "01- 24_25 Real Madrid home",
        "team":  "Real Madrid",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Real%20Madrid/0f3b34a2.jpg",
        "name":  "0f3b34a2",
        "team":  "Real Madrid",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Real%20Madrid/22874e20.jpg",
        "name":  "22874e20",
        "team":  "Real Madrid",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Real%20Madrid/9d018c83.jpg",
        "name":  "9d018c83",
        "team":  "Real Madrid",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Real%20Madrid/a6144aab.jpg",
        "name":  "a6144aab",
        "team":  "Real Madrid",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Real%20Madrid/acbfbc6a.jpg",
        "name":  "acbfbc6a",
        "team":  "Real Madrid",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Real%20Madrid/b792f843.jpg",
        "name":  "b792f843",
        "team":  "Real Madrid",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Real%20Madrid/b8f3a7e2.jpg",
        "name":  "b8f3a7e2",
        "team":  "Real Madrid",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Real%20Madrid/bf1345f7.jpg",
        "name":  "bf1345f7",
        "team":  "Real Madrid",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Real%20Madrid/cc0fa16d.jpg",
        "name":  "cc0fa16d",
        "team":  "Real Madrid",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Real%20Madrid/e581bfe0.jpg",
        "name":  "e581bfe0",
        "team":  "Real Madrid",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Real%20Madrid/f0c0675c.jpg",
        "name":  "f0c0675c",
        "team":  "Real Madrid",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Real%20Madrid/fe2382ad.jpg",
        "name":  "fe2382ad",
        "team":  "Real Madrid",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Real%20Madrid/fed5c2a4.jpg",
        "name":  "fed5c2a4",
        "team":  "Real Madrid",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Real%20Sociead/23-24%20Real%20Sociedad%20Home.jpg",
        "name":  "23-24 Real Sociedad Home",
        "team":  "Real Sociead",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Real%20Sociead/37E4EB12B1BDEE83A80A32837C750D99.jpg",
        "name":  "37E4EB12B1BDEE83A80A32837C750D99",
        "team":  "Real Sociead",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Real%20Sociead/4F618C2ACE71D57EA39B967F24286643.jpg",
        "name":  "4F618C2ACE71D57EA39B967F24286643",
        "team":  "Real Sociead",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Real%20Zaragoza/14dc1d47.jpg",
        "name":  "14dc1d47",
        "team":  "Real Zaragoza",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Real%20Zaragoza/23_24%20Zaragoza%20Away.jpg",
        "name":  "23_24 Zaragoza Away",
        "team":  "Real Zaragoza",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Real%20Zaragoza/23_24%20Zaragoza%20Home.jpg",
        "name":  "23_24 Zaragoza Home",
        "team":  "Real Zaragoza",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Real%20Zaragoza/23_24%20Zaragoza%20third%20away.jpg",
        "name":  "23_24 Zaragoza third away",
        "team":  "Real Zaragoza",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Sevilla/125e2bb5.jpg",
        "name":  "125e2bb5",
        "team":  "Sevilla",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Sevilla/1db5ace7.jpg",
        "name":  "1db5ace7",
        "team":  "Sevilla",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Sevilla/23-24%20Sevilla%20Home.jpg",
        "name":  "23-24 Sevilla Home",
        "team":  "Sevilla",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Sevilla/23_24%20Sevilla%20away.jpg",
        "name":  "23_24 Sevilla away",
        "team":  "Sevilla",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Sevilla/966bd214.jpg",
        "name":  "966bd214",
        "team":  "Sevilla",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Sevilla/e603f031.jpg",
        "name":  "e603f031",
        "team":  "Sevilla",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Sporting%20Gijon/23_24%20Sporting%20Gijon%20third%20away.jpg",
        "name":  "23_24 Sporting Gijon third away",
        "team":  "Sporting Gijon",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Sporting%20Gijon/Sporting%20Gijon%20I.jpeg",
        "name":  "Sporting Gijon I",
        "team":  "Sporting Gijon",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Valladollid/23_24%20Valladolid%20third%20away.jpg",
        "name":  "23_24 Valladolid third away",
        "team":  "Valladollid",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Val%c3%aancia/36eb85ad.jpg",
        "name":  "36eb85ad",
        "team":  "Valência",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Val%c3%aancia/503208d1.jpg",
        "name":  "503208d1",
        "team":  "Valência",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Val%c3%aancia/7818693e.jpg",
        "name":  "7818693e",
        "team":  "Valência",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Val%c3%aancia/af910822.jpg",
        "name":  "af910822",
        "team":  "Valência",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Val%c3%aancia/b66fd0f3.jpg",
        "name":  "b66fd0f3",
        "team":  "Valência",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Villarreal/2025.jpg",
        "name":  "2025",
        "team":  "Villarreal",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LA%20LIGA%20%f0%9f%87%aa%f0%9f%87%b8/Villarreal/23-24%20Villarreal%20100th%20Anniversary%20Edition.jpg",
        "name":  "23-24 Villarreal 100th Anniversary Edition",
        "team":  "Villarreal",
        "league":  "LA LIGA 🇪🇸"
    },
    {
        "path":  "images/LIGUE%201%20%f0%9f%87%ab%f0%9f%87%b7/Lille/23-24%20Lille%20three.jpg",
        "name":  "23-24 Lille three",
        "team":  "Lille",
        "league":  "LIGUE 1 🇫🇷"
    },
    {
        "path":  "images/LIGUE%201%20%f0%9f%87%ab%f0%9f%87%b7/Lille/da43b6ec.jpg",
        "name":  "da43b6ec",
        "team":  "Lille",
        "league":  "LIGUE 1 🇫🇷"
    },
    {
        "path":  "images/LIGUE%201%20%f0%9f%87%ab%f0%9f%87%b7/Lyon/23-24%20Lyon%20Home(1).jpg",
        "name":  "23-24 Lyon Home(1)",
        "team":  "Lyon",
        "league":  "LIGUE 1 🇫🇷"
    },
    {
        "path":  "images/LIGUE%201%20%f0%9f%87%ab%f0%9f%87%b7/Lyon/23-24%20Lyon%20Home.jpg",
        "name":  "23-24 Lyon Home",
        "team":  "Lyon",
        "league":  "LIGUE 1 🇫🇷"
    },
    {
        "path":  "images/LIGUE%201%20%f0%9f%87%ab%f0%9f%87%b7/Lyon/23-24%20Lyon%20Training%20Suit.jpg",
        "name":  "23-24 Lyon Training Suit",
        "team":  "Lyon",
        "league":  "LIGUE 1 🇫🇷"
    },
    {
        "path":  "images/LIGUE%201%20%f0%9f%87%ab%f0%9f%87%b7/Lyon/aea4ee4a.jpg",
        "name":  "aea4ee4a",
        "team":  "Lyon",
        "league":  "LIGUE 1 🇫🇷"
    },
    {
        "path":  "images/LIGUE%201%20%f0%9f%87%ab%f0%9f%87%b7/Lyon/d4f53106.jpg",
        "name":  "d4f53106",
        "team":  "Lyon",
        "league":  "LIGUE 1 🇫🇷"
    },
    {
        "path":  "images/LIGUE%201%20%f0%9f%87%ab%f0%9f%87%b7/M%c3%b4naco/430ae9f6.jpg",
        "name":  "430ae9f6",
        "team":  "Mônaco",
        "league":  "LIGUE 1 🇫🇷"
    },
    {
        "path":  "images/LIGUE%201%20%f0%9f%87%ab%f0%9f%87%b7/M%c3%b4naco/4f316c6a.jpg",
        "name":  "4f316c6a",
        "team":  "Mônaco",
        "league":  "LIGUE 1 🇫🇷"
    },
    {
        "path":  "images/LIGUE%201%20%f0%9f%87%ab%f0%9f%87%b7/M%c3%b4naco/72031b5e.jpg",
        "name":  "72031b5e",
        "team":  "Mônaco",
        "league":  "LIGUE 1 🇫🇷"
    },
    {
        "path":  "images/LIGUE%201%20%f0%9f%87%ab%f0%9f%87%b7/M%c3%b4naco/ef0eb579.jpg",
        "name":  "ef0eb579",
        "team":  "Mônaco",
        "league":  "LIGUE 1 🇫🇷"
    },
    {
        "path":  "images/LIGUE%201%20%f0%9f%87%ab%f0%9f%87%b7/Olympique%20de%20Marselle/0282b7ee.jpg",
        "name":  "0282b7ee",
        "team":  "Olympique de Marselle",
        "league":  "LIGUE 1 🇫🇷"
    },
    {
        "path":  "images/LIGUE%201%20%f0%9f%87%ab%f0%9f%87%b7/Olympique%20de%20Marselle/b5d966eb.jpg",
        "name":  "b5d966eb",
        "team":  "Olympique de Marselle",
        "league":  "LIGUE 1 🇫🇷"
    },
    {
        "path":  "images/LIGUE%201%20%f0%9f%87%ab%f0%9f%87%b7/PSG/01-%2024_25%20PSG%20Away.jpg",
        "name":  "01- 24_25 PSG Away",
        "team":  "PSG",
        "league":  "LIGUE 1 🇫🇷"
    },
    {
        "path":  "images/LIGUE%201%20%f0%9f%87%ab%f0%9f%87%b7/PSG/01-%2024_25%20PSG%20home.jpg",
        "name":  "01- 24_25 PSG home",
        "team":  "PSG",
        "league":  "LIGUE 1 🇫🇷"
    },
    {
        "path":  "images/LIGUE%201%20%f0%9f%87%ab%f0%9f%87%b7/PSG/01-%2025_26.jpg",
        "name":  "01- 25_26",
        "team":  "PSG",
        "league":  "LIGUE 1 🇫🇷"
    },
    {
        "path":  "images/LIGUE%201%20%f0%9f%87%ab%f0%9f%87%b7/PSG/40c8d4af.jpg",
        "name":  "40c8d4af",
        "team":  "PSG",
        "league":  "LIGUE 1 🇫🇷"
    },
    {
        "path":  "images/LIGUE%201%20%f0%9f%87%ab%f0%9f%87%b7/PSG/4b79f99d.jpg",
        "name":  "4b79f99d",
        "team":  "PSG",
        "league":  "LIGUE 1 🇫🇷"
    },
    {
        "path":  "images/LIGUE%201%20%f0%9f%87%ab%f0%9f%87%b7/PSG/6273427b.jpg",
        "name":  "6273427b",
        "team":  "PSG",
        "league":  "LIGUE 1 🇫🇷"
    },
    {
        "path":  "images/LIGUE%201%20%f0%9f%87%ab%f0%9f%87%b7/PSG/79c43e1e.jpg",
        "name":  "79c43e1e",
        "team":  "PSG",
        "league":  "LIGUE 1 🇫🇷"
    },
    {
        "path":  "images/LIGUE%201%20%f0%9f%87%ab%f0%9f%87%b7/PSG/8bb4ebf3.jpg",
        "name":  "8bb4ebf3",
        "team":  "PSG",
        "league":  "LIGUE 1 🇫🇷"
    },
    {
        "path":  "images/LIGUE%201%20%f0%9f%87%ab%f0%9f%87%b7/PSG/908f1715.jpg",
        "name":  "908f1715",
        "team":  "PSG",
        "league":  "LIGUE 1 🇫🇷"
    },
    {
        "path":  "images/LIGUE%201%20%f0%9f%87%ab%f0%9f%87%b7/PSG/a0b65b6a.jpg",
        "name":  "a0b65b6a",
        "team":  "PSG",
        "league":  "LIGUE 1 🇫🇷"
    },
    {
        "path":  "images/LIGUE%201%20%f0%9f%87%ab%f0%9f%87%b7/PSG/a8451688.jpg",
        "name":  "a8451688",
        "team":  "PSG",
        "league":  "LIGUE 1 🇫🇷"
    },
    {
        "path":  "images/LIGUE%201%20%f0%9f%87%ab%f0%9f%87%b7/PSG/d0739c42.jpg",
        "name":  "d0739c42",
        "team":  "PSG",
        "league":  "LIGUE 1 🇫🇷"
    },
    {
        "path":  "images/LIGUE%201%20%f0%9f%87%ab%f0%9f%87%b7/PSG/d0aaa2a1.jpg",
        "name":  "d0aaa2a1",
        "team":  "PSG",
        "league":  "LIGUE 1 🇫🇷"
    },
    {
        "path":  "images/Nike%20Total%2090/19cc98e5.jpg",
        "name":  "19cc98e5",
        "team":  "Nike Total 90",
        "league":  "Nike Total 90"
    },
    {
        "path":  "images/Nike%20Total%2090/6e9cf107.jpg",
        "name":  "6e9cf107",
        "team":  "Nike Total 90",
        "league":  "Nike Total 90"
    },
    {
        "path":  "images/Nike%20Total%2090/c307442e.jpg",
        "name":  "c307442e",
        "team":  "Nike Total 90",
        "league":  "Nike Total 90"
    },
    {
        "path":  "images/Nike%20Total%2090/edc224e3.jpg",
        "name":  "edc224e3",
        "team":  "Nike Total 90",
        "league":  "Nike Total 90"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ARGENTINA/Argentinos%20Juniors/9dd7519d.jpg",
        "name":  "9dd7519d",
        "team":  "ARGENTINA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ARGENTINA/Atl%c3%a9tico%20Tucuman/6a9a483f.jpg",
        "name":  "6a9a483f",
        "team":  "ARGENTINA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ARGENTINA/Atl%c3%a9tico%20Tucuman/897df183.jpg",
        "name":  "897df183",
        "team":  "ARGENTINA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ARGENTINA/Belgrano/47b601e5.jpg",
        "name":  "47b601e5",
        "team":  "ARGENTINA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ARGENTINA/Boca%20Juniors/2025_26%20120th%20Anniversary%20Edition.jpg",
        "name":  "2025_26 120th Anniversary Edition",
        "team":  "ARGENTINA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ARGENTINA/Boca%20Juniors/6014fc75.jpg",
        "name":  "6014fc75",
        "team":  "ARGENTINA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ARGENTINA/Boca%20Juniors/861c3c28.jpg",
        "name":  "861c3c28",
        "team":  "ARGENTINA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ARGENTINA/Boca%20Juniors/c2ea289b.jpg",
        "name":  "c2ea289b",
        "team":  "ARGENTINA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ARGENTINA/Boca%20Juniors/dab72805.jpg",
        "name":  "dab72805",
        "team":  "ARGENTINA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ARGENTINA/Boca%20Juniors/eff4465e.jpg",
        "name":  "eff4465e",
        "team":  "ARGENTINA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ARGENTINA/Boca%20Juniors/fb905c85.jpg",
        "name":  "fb905c85",
        "team":  "ARGENTINA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ARGENTINA/Huracan/100c8755.jpg",
        "name":  "100c8755",
        "team":  "ARGENTINA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ARGENTINA/Independente/a583f130.jpg",
        "name":  "a583f130",
        "team":  "ARGENTINA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ARGENTINA/Independente/aa69d07f.jpg",
        "name":  "aa69d07f",
        "team":  "ARGENTINA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ARGENTINA/Newell_s%20Old%20Boys/b6feb0c5.jpg",
        "name":  "b6feb0c5",
        "team":  "ARGENTINA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ARGENTINA/Racing/35f4eabe.jpg",
        "name":  "35f4eabe",
        "team":  "ARGENTINA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ARGENTINA/Racing/50e452a9.jpg",
        "name":  "50e452a9",
        "team":  "ARGENTINA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ARGENTINA/Racing/6aa1f47f.jpg",
        "name":  "6aa1f47f",
        "team":  "ARGENTINA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ARGENTINA/Racing/837f4ec7.jpg",
        "name":  "837f4ec7",
        "team":  "ARGENTINA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ARGENTINA/Racing/c36451d3.jpg",
        "name":  "c36451d3",
        "team":  "ARGENTINA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ARGENTINA/River%20Plate/0899a65a.jpg",
        "name":  "0899a65a",
        "team":  "ARGENTINA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ARGENTINA/River%20Plate/1afce10d.jpg",
        "name":  "1afce10d",
        "team":  "ARGENTINA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ARGENTINA/River%20Plate/2013_14%2070th%20Anniversary%20Edition%20Retro.jpg",
        "name":  "2013_14 70th Anniversary Edition Retro",
        "team":  "ARGENTINA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ARGENTINA/River%20Plate/2023_24%20River%20Plate%20Home.jpg",
        "name":  "2023_24 River Plate Home",
        "team":  "ARGENTINA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ARGENTINA/River%20Plate/2d43447e.jpg",
        "name":  "2d43447e",
        "team":  "ARGENTINA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ARGENTINA/River%20Plate/6fea80c2.jpg",
        "name":  "6fea80c2",
        "team":  "ARGENTINA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ARGENTINA/River%20Plate/7254243a.jpg",
        "name":  "7254243a",
        "team":  "ARGENTINA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ARGENTINA/River%20Plate/7487aa0a.jpg",
        "name":  "7487aa0a",
        "team":  "ARGENTINA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ARGENTINA/River%20Plate/8c6a54a1.jpg",
        "name":  "8c6a54a1",
        "team":  "ARGENTINA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/AR%c3%81BIA%20SAUDITA/Al%20Hilal/78626a51.jpg",
        "name":  "78626a51",
        "team":  "ARÁBIA SAUDITA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/AR%c3%81BIA%20SAUDITA/Al%20Hilal/8eb1dee1.jpg",
        "name":  "8eb1dee1",
        "team":  "ARÁBIA SAUDITA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/AR%c3%81BIA%20SAUDITA/Al%20Hilal/9a048223.jpg",
        "name":  "9a048223",
        "team":  "ARÁBIA SAUDITA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/AR%c3%81BIA%20SAUDITA/Al%20Hilal/f0960c69.jpg",
        "name":  "f0960c69",
        "team":  "ARÁBIA SAUDITA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/AR%c3%81BIA%20SAUDITA/Al%20Nassr/01-%202025.jpg",
        "name":  "01- 2025",
        "team":  "ARÁBIA SAUDITA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/AR%c3%81BIA%20SAUDITA/Al%20Nassr/2024(1).jpg",
        "name":  "2024(1)",
        "team":  "ARÁBIA SAUDITA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/AR%c3%81BIA%20SAUDITA/Al%20Nassr/2024.jpg",
        "name":  "2024",
        "team":  "ARÁBIA SAUDITA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/AR%c3%81BIA%20SAUDITA/Al%20Nassr/d34d5ce5.jpg",
        "name":  "d34d5ce5",
        "team":  "ARÁBIA SAUDITA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/AR%c3%81BIA%20SAUDITA/Al%20Nassr/fc27a613.jpg",
        "name":  "fc27a613",
        "team":  "ARÁBIA SAUDITA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/AR%c3%81BIA%20SAUDITA/Al-Ittihad/01-%2023-24%20Jeddah%20Joint%20Home_.jpg",
        "name":  "01- 23-24 Jeddah Joint Home_",
        "team":  "ARÁBIA SAUDITA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/AR%c3%81BIA%20SAUDITA/Al-Ittihad/23-24%20Al-Ittihad%20II.jpg",
        "name":  "23-24 Al-Ittihad II",
        "team":  "ARÁBIA SAUDITA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/AR%c3%81BIA%20SAUDITA/Al-Ittihad/23-24%20Al-Ittihad.jpeg",
        "name":  "23-24 Al-Ittihad",
        "team":  "ARÁBIA SAUDITA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/CHILE/Colo-Colo/23-24%20Colo%20Colo%20third%20away.jpg",
        "name":  "23-24 Colo Colo third away",
        "team":  "CHILE",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/CHILE/Colo-Colo/23-24%20COLOCOLO%20AWAY.jpg",
        "name":  "23-24 COLOCOLO AWAY",
        "team":  "CHILE",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/CHILE/Colo-Colo/24_25%20Colo%20Colo%20Home.jpg",
        "name":  "24_25 Colo Colo Home",
        "team":  "CHILE",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/CHILE/Colo-Colo/24_25%20Colo%20Colo%20Training%20Wear%20Black.jpg",
        "name":  "24_25 Colo Colo Training Wear Black",
        "team":  "CHILE",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/CHILE/Universidad%20Cat%c3%b3lica/23-24%20Catholic%20home.jpg",
        "name":  "23-24 Catholic home",
        "team":  "CHILE",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/CHILE/Universidad%20Cat%c3%b3lica/24_25%20Deportivo%20Universidad%20Cat%c3%b3lica%20away.jpg",
        "name":  "24_25 Deportivo Universidad Católica away",
        "team":  "CHILE",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/CHILE/Universidad%20Cat%c3%b3lica/24_25%20Deportivo%20Universidad%20Cat%c3%b3lica%20Home.jpg",
        "name":  "24_25 Deportivo Universidad Católica Home",
        "team":  "CHILE",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/CHILE/Universidad%20Cat%c3%b3lica/aa04e028.jpg",
        "name":  "aa04e028",
        "team":  "CHILE",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/CHILE/Universidad%20Cat%c3%b3lica/f34d853f.jpg",
        "name":  "f34d853f",
        "team":  "CHILE",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/CHILE/Universidad%20de%20Chile/23-24%20Universidad%20de%20Chile%20Blue%20Training.jpeg",
        "name":  "23-24 Universidad de Chile Blue Training",
        "team":  "CHILE",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/CHILE/Universidad%20de%20Chile/23-24%20University%20of%20Chile%20home.jpg",
        "name":  "23-24 University of Chile home",
        "team":  "CHILE",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/CHILE/Universidad%20de%20Chile/25_26.jpg",
        "name":  "25_26",
        "team":  "CHILE",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/CHILE/Universidad%20de%20Chile/59adf68f.jpg",
        "name":  "59adf68f",
        "team":  "CHILE",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/COLOMBIA/Atl%c3%a9tico%20Nacional/23-24%20Atl%c3%a9tico%20Nacional%20Home.jpg",
        "name":  "23-24 Atlético Nacional Home",
        "team":  "COLOMBIA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/COLOMBIA/Atl%c3%a9tico%20Nacional/23-24%20Atl%c3%a9tico%20Nacional%20Stadium%20away.jpg",
        "name":  "23-24 Atlético Nacional Stadium away",
        "team":  "COLOMBIA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/COLOMBIA/Atl%c3%a9tico%20Nacional/23-24%20Atl%c3%a9tico%20Nacional%20Training.jpg",
        "name":  "23-24 Atlético Nacional Training",
        "team":  "COLOMBIA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/COLOMBIA/Atl%c3%a9tico%20Nacional/23-24%20National%20Athletic.jpg",
        "name":  "23-24 National Athletic",
        "team":  "COLOMBIA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/COLOMBIA/Atl%c3%a9tico%20Nacional/4db89d9f.jpg",
        "name":  "4db89d9f",
        "team":  "COLOMBIA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/COLOMBIA/Millonarios/fa771d53.jpg",
        "name":  "fa771d53",
        "team":  "COLOMBIA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ESC%c3%93CIA/Celtic/23-24%20Celtic%20limited%20edition.jpg",
        "name":  "23-24 Celtic limited edition",
        "team":  "ESCÓCIA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ESC%c3%93CIA/Celtic/25f388bc.jpg",
        "name":  "25f388bc",
        "team":  "ESCÓCIA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ESC%c3%93CIA/Celtic/2d4d33da.jpg",
        "name":  "2d4d33da",
        "team":  "ESCÓCIA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ESC%c3%93CIA/Celtic/365c7dcd.jpg",
        "name":  "365c7dcd",
        "team":  "ESCÓCIA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ESC%c3%93CIA/Celtic/69fd5468.jpg",
        "name":  "69fd5468",
        "team":  "ESCÓCIA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ESC%c3%93CIA/Celtic/720d8563.jpg",
        "name":  "720d8563",
        "team":  "ESCÓCIA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ESC%c3%93CIA/Celtic/e6779159.jpg",
        "name":  "e6779159",
        "team":  "ESCÓCIA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ESC%c3%93CIA/Celtic/ed25a70e.jpg",
        "name":  "ed25a70e",
        "team":  "ESCÓCIA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ESTADOS%20UNIDOS/Atlanta%20United/23-24%20Atlanta%20Home.jpg",
        "name":  "23-24 Atlanta Home",
        "team":  "ESTADOS UNIDOS",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ESTADOS%20UNIDOS/Austin/23-24%20Austin%20home.jpg",
        "name":  "23-24 Austin home",
        "team":  "ESTADOS UNIDOS",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ESTADOS%20UNIDOS/Austin/a5d4a4d3.jpg",
        "name":  "a5d4a4d3",
        "team":  "ESTADOS UNIDOS",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ESTADOS%20UNIDOS/Charlotte/23-24%20Charlotte%20away.jpg",
        "name":  "23-24 Charlotte away",
        "team":  "ESTADOS UNIDOS",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ESTADOS%20UNIDOS/Charlotte/23-24%20Charlotte%20Special%20Edition.jpg",
        "name":  "23-24 Charlotte Special Edition",
        "team":  "ESTADOS UNIDOS",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ESTADOS%20UNIDOS/Inter%20Miami/02-%2024_25.jpg",
        "name":  "02- 24_25",
        "team":  "ESTADOS UNIDOS",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ESTADOS%20UNIDOS/Inter%20Miami/22-23%20Miami%20Home.jpg",
        "name":  "22-23 Miami Home",
        "team":  "ESTADOS UNIDOS",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ESTADOS%20UNIDOS/Inter%20Miami/23-24%20Miami%20away.jpg",
        "name":  "23-24 Miami away",
        "team":  "ESTADOS UNIDOS",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ESTADOS%20UNIDOS/Inter%20Miami/23-24%20Miami%20Training%20Suit.jpg",
        "name":  "23-24 Miami Training Suit",
        "team":  "ESTADOS UNIDOS",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ESTADOS%20UNIDOS/Inter%20Miami/23-24%20Miami%20White%20Training.jpg",
        "name":  "23-24 Miami White Training",
        "team":  "ESTADOS UNIDOS",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ESTADOS%20UNIDOS/Inter%20Miami/23-24%20Miami.jpg",
        "name":  "23-24 Miami",
        "team":  "ESTADOS UNIDOS",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ESTADOS%20UNIDOS/Inter%20Miami/24_25%20Miami%20away.jpg",
        "name":  "24_25 Miami away",
        "team":  "ESTADOS UNIDOS",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ESTADOS%20UNIDOS/Inter%20Miami/24_25%20Miami%20Home.jpg",
        "name":  "24_25 Miami Home",
        "team":  "ESTADOS UNIDOS",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ESTADOS%20UNIDOS/Inter%20Miami/4874f525.jpg",
        "name":  "4874f525",
        "team":  "ESTADOS UNIDOS",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ESTADOS%20UNIDOS/Inter%20Miami/4bc9e178.jpg",
        "name":  "4bc9e178",
        "team":  "ESTADOS UNIDOS",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ESTADOS%20UNIDOS/Inter%20Miami/66365ba8.jpg",
        "name":  "66365ba8",
        "team":  "ESTADOS UNIDOS",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ESTADOS%20UNIDOS/Inter%20Miami/a1ede8cd.jpg",
        "name":  "a1ede8cd",
        "team":  "ESTADOS UNIDOS",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ESTADOS%20UNIDOS/Inter%20Miami/e3eadce8.jpg",
        "name":  "e3eadce8",
        "team":  "ESTADOS UNIDOS",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ESTADOS%20UNIDOS/Los%20Angeles%20Football%20Club/23-24%20Los%20Angeles%20FC%20away.jpg",
        "name":  "23-24 Los Angeles FC away",
        "team":  "ESTADOS UNIDOS",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ESTADOS%20UNIDOS/Los%20Angeles%20Football%20Club/a8329ebf.jpg",
        "name":  "a8329ebf",
        "team":  "ESTADOS UNIDOS",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ESTADOS%20UNIDOS/Los%20Angeles%20Galaxy/23-24%20Los%20Angeles%20Galaxy%20away.jpg",
        "name":  "23-24 Los Angeles Galaxy away",
        "team":  "ESTADOS UNIDOS",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ESTADOS%20UNIDOS/Los%20Angeles%20Galaxy/6021f160.jpg",
        "name":  "6021f160",
        "team":  "ESTADOS UNIDOS",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ESTADOS%20UNIDOS/Los%20Angeles%20Galaxy/6b4eae53.jpg",
        "name":  "6b4eae53",
        "team":  "ESTADOS UNIDOS",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ESTADOS%20UNIDOS/Los%20Angeles%20Galaxy/eb7e41ac.jpg",
        "name":  "eb7e41ac",
        "team":  "ESTADOS UNIDOS",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ESTADOS%20UNIDOS/Minnesota/24_25%20Minnesota%20Home_.jpg",
        "name":  "24_25 Minnesota Home_",
        "team":  "ESTADOS UNIDOS",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/ESTADOS%20UNIDOS/Philadelphia/23-24%20Philadelphia%20Away.jpg",
        "name":  "23-24 Philadelphia Away",
        "team":  "ESTADOS UNIDOS",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/GR%c3%89CIA/Olympiacos/22.23%20Olympiakos%20at%20home.jpg",
        "name":  "22.23 Olympiakos at home",
        "team":  "GRÉCIA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/GR%c3%89CIA/Panathinaikos/8914ae19.jpg",
        "name":  "8914ae19",
        "team":  "GRÉCIA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/HOLANDA/Ajax/5ac1b1f9.jpg",
        "name":  "5ac1b1f9",
        "team":  "HOLANDA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/HOLANDA/Ajax/74ccb7cb.jpg",
        "name":  "74ccb7cb",
        "team":  "HOLANDA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/HOLANDA/Ajax/c7e491b6.jpg",
        "name":  "c7e491b6",
        "team":  "HOLANDA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/HOLANDA/Ajax/eb9cc418.jpg",
        "name":  "eb9cc418",
        "team":  "HOLANDA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/HOLANDA/Feyenoord/23-24%20Feyenoord%20Home.jpg",
        "name":  "23-24 Feyenoord Home",
        "team":  "HOLANDA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/HONDURAS/23-24%20Mottagua%20away.jpg",
        "name":  "23-24 Mottagua away",
        "team":  "HONDURAS",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/HONDURAS/23-24%20Mottagua%20Home.jpg",
        "name":  "23-24 Mottagua Home",
        "team":  "HONDURAS",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/M%c3%89XICO/Am%c3%a9rica%20do%20M%c3%a9xico/23-24%20American%20away.jpg",
        "name":  "23-24 American away",
        "team":  "MÉXICO",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/M%c3%89XICO/Am%c3%a9rica%20do%20M%c3%a9xico/23-24%20American%20Training.jpg",
        "name":  "23-24 American Training",
        "team":  "MÉXICO",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/M%c3%89XICO/Am%c3%a9rica%20do%20M%c3%a9xico/23-24%20Americas%20Home.jpg",
        "name":  "23-24 Americas Home",
        "team":  "MÉXICO",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/M%c3%89XICO/Am%c3%a9rica%20do%20M%c3%a9xico/3AF53294D2C6D3C35E9A64DC0305154E.jpg",
        "name":  "3AF53294D2C6D3C35E9A64DC0305154E",
        "team":  "MÉXICO",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/M%c3%89XICO/Chivas/2023%20Chivas%20Guadalajara%20CD%20200th%20Anniversary%20Edition%20Blue.jpeg",
        "name":  "2023 Chivas Guadalajara CD 200th Anniversary Edition Blue",
        "team":  "MÉXICO",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/M%c3%89XICO/Chivas/2023%20Chivas%20Guadalajara%20CD%20200th%20Anniversary%20Edition%20Red.jpeg",
        "name":  "2023 Chivas Guadalajara CD 200th Anniversary Edition Red",
        "team":  "MÉXICO",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/M%c3%89XICO/Monterrey/23-24%20Monterey%20Home.jpg",
        "name":  "23-24 Monterey Home",
        "team":  "MÉXICO",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/M%c3%89XICO/Necaxa/23-24%20Necaxa.jpg",
        "name":  "23-24 Necaxa",
        "team":  "MÉXICO",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/M%c3%89XICO/Pumas/23-24%20Pumas%20away.jpg",
        "name":  "23-24 Pumas away",
        "team":  "MÉXICO",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/M%c3%89XICO/Santos%20Laguna/23-24%20Mexico%20League%20Santos%20Home.jpg",
        "name":  "23-24 Mexico League Santos Home",
        "team":  "MÉXICO",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/M%c3%89XICO/Tigres/Tigres%20Away.jpg",
        "name":  "Tigres Away",
        "team":  "MÉXICO",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PARAGUAI/Cerro%20Porte%c3%b1o/23_24%20Cerro.jpg",
        "name":  "23_24 Cerro",
        "team":  "PARAGUAI",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PARAGUAI/Cerro%20Porte%c3%b1o/25_26(1).jpg",
        "name":  "25_26(1)",
        "team":  "PARAGUAI",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PARAGUAI/Cerro%20Porte%c3%b1o/875624f9.jpg",
        "name":  "875624f9",
        "team":  "PARAGUAI",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PARAGUAI/Olimpia/23-24%20Olimpia%20Home.jpeg",
        "name":  "23-24 Olimpia Home",
        "team":  "PARAGUAI",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PARAGUAI/Olimpia/23-24%20Olympia%20away.jpeg",
        "name":  "23-24 Olympia away",
        "team":  "PARAGUAI",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PARAGUAI/Olimpia/324cb9b0.jpg",
        "name":  "324cb9b0",
        "team":  "PARAGUAI",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Benfica/01-%2024_25%20Benfica%20Home_.jpg",
        "name":  "01- 24_25 Benfica Home_",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Benfica/112adba0.jpg",
        "name":  "112adba0",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Benfica/1a7432bc.jpg",
        "name":  "1a7432bc",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Benfica/2dca6ad9.jpg",
        "name":  "2dca6ad9",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Benfica/3de1e3b4.jpg",
        "name":  "3de1e3b4",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Benfica/550daed8.jpg",
        "name":  "550daed8",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Benfica/89847c05.jpg",
        "name":  "89847c05",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Benfica/93bb5fd6.jpg",
        "name":  "93bb5fd6",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Benfica/a15adcb8.jpg",
        "name":  "a15adcb8",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Benfica/bb72554e.jpg",
        "name":  "bb72554e",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Porto/2a8800c4.jpg",
        "name":  "2a8800c4",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Porto/38269fc9.jpg",
        "name":  "38269fc9",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Porto/38cd951b.jpg",
        "name":  "38cd951b",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Porto/3e6abe78.jpg",
        "name":  "3e6abe78",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Porto/44b7ccfd.jpg",
        "name":  "44b7ccfd",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Porto/641e9764.jpg",
        "name":  "641e9764",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Porto/6be5d7c3.jpg",
        "name":  "6be5d7c3",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Porto/71aafd78.jpg",
        "name":  "71aafd78",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Porto/bb0d8c35.jpg",
        "name":  "bb0d8c35",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Porto/bdd82d10.jpg",
        "name":  "bdd82d10",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Porto/c004ffc2.jpg",
        "name":  "c004ffc2",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Porto/ce07808f.jpg",
        "name":  "ce07808f",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Porto/ce558af1.jpg",
        "name":  "ce558af1",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Porto/e613ac45.jpg",
        "name":  "e613ac45",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Sporting/01-%2024_25%20Sporting%20Lisbon%20home.jpg",
        "name":  "01- 24_25 Sporting Lisbon home",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Sporting/1a471099.jpg",
        "name":  "1a471099",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Sporting/23-24%20Sporting%20Lisboa%20Away.jpg",
        "name":  "23-24 Sporting Lisboa Away",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Sporting/23-24%20Sporting%20Lisbon%20Home.jpg",
        "name":  "23-24 Sporting Lisbon Home",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Sporting/32eb5ae5.jpg",
        "name":  "32eb5ae5",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Sporting/624565cc.jpg",
        "name":  "624565cc",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Sporting/b5b9e222.jpg",
        "name":  "b5b9e222",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Sporting/db4af493.jpg",
        "name":  "db4af493",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Sporting/e0b362d2.jpg",
        "name":  "e0b362d2",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Sporting/fc7b56c7.jpg",
        "name":  "fc7b56c7",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/PORTUGAL/Vit%c3%b3ria%20Guimar%c3%a3es/bfe275a6.jpg",
        "name":  "bfe275a6",
        "team":  "PORTUGAL",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/RUSSIA/7679ccff.jpg",
        "name":  "7679ccff",
        "team":  "RUSSIA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/SU%c3%89CIA/AIK%20Sonina%20132nd%20Anniversary%20Edition.jpg",
        "name":  "AIK Sonina 132nd Anniversary Edition",
        "team":  "SUÉCIA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/TURQUIA/Besiktas/23-24%20Besiktas.jpg",
        "name":  "23-24 Besiktas",
        "team":  "TURQUIA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/TURQUIA/Fenerbah%c3%a7e/23-24%20Fenerbahce%20away.jpg",
        "name":  "23-24 Fenerbahce away",
        "team":  "TURQUIA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/TURQUIA/Fenerbah%c3%a7e/23-24%20Fenerbahce%20Home_.jpg",
        "name":  "23-24 Fenerbahce Home_",
        "team":  "TURQUIA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/TURQUIA/Galatasaray/17fe047a.jpg",
        "name":  "17fe047a",
        "team":  "TURQUIA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/TURQUIA/Galatasaray/de6d0faf.jpg",
        "name":  "de6d0faf",
        "team":  "TURQUIA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/URUGUAI/Nacional/01%20-%202024.jpg",
        "name":  "01 - 2024",
        "team":  "URUGUAI",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/URUGUAI/Nacional/01-%202023_24%20Uruguay%20National%20Blue.jpg",
        "name":  "01- 2023_24 Uruguay National Blue",
        "team":  "URUGUAI",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/URUGUAI/Nacional/01-%202023_24%20Uruguayan%20national%20red.jpg",
        "name":  "01- 2023_24 Uruguayan national red",
        "team":  "URUGUAI",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/URUGUAI/Nacional/01-%202023_24%20Uruguayan%20National%20Special%20Edition%20Dark%20Blue.jpg",
        "name":  "01- 2023_24 Uruguayan National Special Edition Dark Blue",
        "team":  "URUGUAI",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/URUGUAI/Nacional/1730f5a7.jpg",
        "name":  "1730f5a7",
        "team":  "URUGUAI",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/URUGUAI/Nacional/22_23%20Nacional%20de%20Football%20home.jpg",
        "name":  "22_23 Nacional de Football home",
        "team":  "URUGUAI",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/URUGUAI/Nacional/882ccbe4.jpg",
        "name":  "882ccbe4",
        "team":  "URUGUAI",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/URUGUAI/Nacional/96068907.jpg",
        "name":  "96068907",
        "team":  "URUGUAI",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/URUGUAI/Nacional/d6cda59c.jpg",
        "name":  "d6cda59c",
        "team":  "URUGUAI",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/URUGUAI/Nacional/d7ce4864.jpg",
        "name":  "d7ce4864",
        "team":  "URUGUAI",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/URUGUAI/Pe%c3%b1arol/01-%202024_25%20Penarol%20Home.jpg",
        "name":  "01- 2024_25 Penarol Home",
        "team":  "URUGUAI",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/URUGUAI/Pe%c3%b1arol/01-%2023-24%20Pe%c3%b1arol%20Home.jpg",
        "name":  "01- 23-24 Peñarol Home",
        "team":  "URUGUAI",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/URUGUAI/Pe%c3%b1arol/2023_24Penarol%20black.jpg",
        "name":  "2023_24Penarol black",
        "team":  "URUGUAI",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/URUGUAI/Pe%c3%b1arol/23.24%20Atl%c3%a9tico%20Pe%c3%b1arol%20131st%20Anniversary.jpeg",
        "name":  "23.24 Atlético Peñarol 131st Anniversary",
        "team":  "URUGUAI",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/URUGUAI/Pe%c3%b1arol/23.24%20Atl%c3%a9tico%20Pe%c3%b1arol%20Home.jpeg",
        "name":  "23.24 Atlético Peñarol Home",
        "team":  "URUGUAI",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/URUGUAI/Pe%c3%b1arol/23_24%20Penarol%20black.jpg",
        "name":  "23_24 Penarol black",
        "team":  "URUGUAI",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/URUGUAI/Pe%c3%b1arol/23_24%20Penarol%20Yellow.jpg",
        "name":  "23_24 Penarol Yellow",
        "team":  "URUGUAI",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/URUGUAI/Pe%c3%b1arol/26ada58e.jpg",
        "name":  "26ada58e",
        "team":  "URUGUAI",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/URUGUAI/Pe%c3%b1arol/3814459e.jpg",
        "name":  "3814459e",
        "team":  "URUGUAI",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/URUGUAI/Pe%c3%b1arol/77e14645.jpg",
        "name":  "77e14645",
        "team":  "URUGUAI",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/%c3%81USTRIA/2023_24.jpg",
        "name":  "2023_24",
        "team":  "ÁUSTRIA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/%c3%81USTRIA/23-24%20RB%20SALZBURG%20Bull%20Red%20Special%20Edition.jpg",
        "name":  "23-24 RB SALZBURG Bull Red Special Edition",
        "team":  "ÁUSTRIA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/OUTRAS%20LIGAS%20%f0%9f%8c%8f/%c3%81USTRIA/36907147.jpg",
        "name":  "36907147",
        "team":  "ÁUSTRIA",
        "league":  "OUTRAS LIGAS 🌏"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Arsenal/01-%2024_25%20Arsenal%20home.jpg",
        "name":  "01- 24_25 Arsenal home",
        "team":  "Arsenal",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Arsenal/02-%2024_25%20Arsenal%20away_.jpg",
        "name":  "02- 24_25 Arsenal away_",
        "team":  "Arsenal",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Arsenal/03%20-%2023-24%20Arsenal%20Home.jpg",
        "name":  "03 - 23-24 Arsenal Home",
        "team":  "Arsenal",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Arsenal/03-%2023-24%20Arsenal%20away%20size.jpg",
        "name":  "03- 23-24 Arsenal away size",
        "team":  "Arsenal",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Arsenal/2025_26%20Terrace%20Icons.jpg",
        "name":  "2025_26 Terrace Icons",
        "team":  "Arsenal",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Arsenal/23-24%20Arsenal%20Black%20Goalkeeper.jpg",
        "name":  "23-24 Arsenal Black Goalkeeper",
        "team":  "Arsenal",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Arsenal/4b400eae.jpg",
        "name":  "4b400eae",
        "team":  "Arsenal",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Arsenal/5f7d6722.jpg",
        "name":  "5f7d6722",
        "team":  "Arsenal",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Arsenal/6ef2248e.jpg",
        "name":  "6ef2248e",
        "team":  "Arsenal",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Arsenal/80c44c0c.jpg",
        "name":  "80c44c0c",
        "team":  "Arsenal",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Arsenal/9b2c6c2b.jpg",
        "name":  "9b2c6c2b",
        "team":  "Arsenal",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Arsenal/a3cb08fd.jpg",
        "name":  "a3cb08fd",
        "team":  "Arsenal",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Arsenal/a817c43d.jpg",
        "name":  "a817c43d",
        "team":  "Arsenal",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Arsenal/ac936d84.jpg",
        "name":  "ac936d84",
        "team":  "Arsenal",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Arsenal/b627348c.jpg",
        "name":  "b627348c",
        "team":  "Arsenal",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Arsenal/b8db9388.jpg",
        "name":  "b8db9388",
        "team":  "Arsenal",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Arsenal/c1515b84.jpg",
        "name":  "c1515b84",
        "team":  "Arsenal",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Arsenal/cd3eafe0.jpg",
        "name":  "cd3eafe0",
        "team":  "Arsenal",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Arsenal/dd467a24.jpg",
        "name":  "dd467a24",
        "team":  "Arsenal",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Arsenal/e2e67184.jpg",
        "name":  "e2e67184",
        "team":  "Arsenal",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Arsenal/edb5ac33.jpg",
        "name":  "edb5ac33",
        "team":  "Arsenal",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Aston%20Villa/23-24%20Aston%20Villa%20Home.jpg",
        "name":  "23-24 Aston Villa Home",
        "team":  "Aston Villa",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Aston%20Villa/4b92bf33.jpg",
        "name":  "4b92bf33",
        "team":  "Aston Villa",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Brighton/a2dab525.jpg",
        "name":  "a2dab525",
        "team":  "Brighton",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Chelsea/00d9812a.jpg",
        "name":  "00d9812a",
        "team":  "Chelsea",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Chelsea/01-%202024_25%20Chelsea%20away%20jersey.jpg",
        "name":  "01- 2024_25 Chelsea away jersey",
        "team":  "Chelsea",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Chelsea/01-%2023_24%20Chelsea%20Home.jpg",
        "name":  "01- 23_24 Chelsea Home",
        "team":  "Chelsea",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Chelsea/169afb03.jpg",
        "name":  "169afb03",
        "team":  "Chelsea",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Chelsea/23-24%20Chelsea%20Special.jpg",
        "name":  "23-24 Chelsea Special",
        "team":  "Chelsea",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Chelsea/23-24%20Chelsea%20training%20suit.jpg",
        "name":  "23-24 Chelsea training suit",
        "team":  "Chelsea",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Chelsea/23_24%20Chelsea%20training.jpg",
        "name":  "23_24 Chelsea training",
        "team":  "Chelsea",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Chelsea/45843445.jpg",
        "name":  "45843445",
        "team":  "Chelsea",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Chelsea/49f35c5c.jpg",
        "name":  "49f35c5c",
        "team":  "Chelsea",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Chelsea/95b75401.jpg",
        "name":  "95b75401",
        "team":  "Chelsea",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Chelsea/c0af4806.jpg",
        "name":  "c0af4806",
        "team":  "Chelsea",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Chelsea/e2bdab59.jpg",
        "name":  "e2bdab59",
        "team":  "Chelsea",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Chelsea/e483f441.jpg",
        "name":  "e483f441",
        "team":  "Chelsea",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Chelsea/e7cf2a02.jpg",
        "name":  "e7cf2a02",
        "team":  "Chelsea",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Crystal%20Palace/23-24%20The%20Crystal%20Palace_.jpg",
        "name":  "23-24 The Crystal Palace_",
        "team":  "Crystal Palace",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Crystal%20Palace/6363afc3.jpg",
        "name":  "6363afc3",
        "team":  "Crystal Palace",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Everton/23-24%20Everton%20away.jpg",
        "name":  "23-24 Everton away",
        "team":  "Everton",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Everton/23-24%20Everton%20Home.jpg",
        "name":  "23-24 Everton Home",
        "team":  "Everton",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Everton/629f84cd.jpg",
        "name":  "629f84cd",
        "team":  "Everton",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Fulham/2023_24%20Fulham%20away_.jpg",
        "name":  "2023_24 Fulham away_",
        "team":  "Fulham",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Fulham/23-24%20Fulham%20Home.jpg",
        "name":  "23-24 Fulham Home",
        "team":  "Fulham",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Leeds%20United/143685f1.jpg",
        "name":  "143685f1",
        "team":  "Leeds United",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Leeds%20United/23-24%20Leeds%20United%20home.jpg",
        "name":  "23-24 Leeds United home",
        "team":  "Leeds United",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Leeds%20United/2d2d571b.jpg",
        "name":  "2d2d571b",
        "team":  "Leeds United",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Leeds%20United/717c9f23.jpg",
        "name":  "717c9f23",
        "team":  "Leeds United",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Leeds%20United/ab96eec8.jpg",
        "name":  "ab96eec8",
        "team":  "Leeds United",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Leeds%20United/ccd4e1df.jpg",
        "name":  "ccd4e1df",
        "team":  "Leeds United",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Leicester%20City/01-%202023_24%20Leicester%20City%20Away.jpg",
        "name":  "01- 2023_24 Leicester City Away",
        "team":  "Leicester City",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Leicester%20City/31853bae.jpg",
        "name":  "31853bae",
        "team":  "Leicester City",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Liverpool/01-%202024_25%20Liverpool%20FC%20Goalkeeper%20Black.jpg",
        "name":  "01- 2024_25 Liverpool FC Goalkeeper Black",
        "team":  "Liverpool",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Liverpool/01-%202024_25%20Liverpool%20Home.png",
        "name":  "01- 2024_25 Liverpool Home",
        "team":  "Liverpool",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Liverpool/2025_26%20Jordan%20Concept_.jpg",
        "name":  "2025_26 Jordan Concept_",
        "team":  "Liverpool",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Liverpool/86df56b1.jpg",
        "name":  "86df56b1",
        "team":  "Liverpool",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Liverpool/99f8535b.jpg",
        "name":  "99f8535b",
        "team":  "Liverpool",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Liverpool/c7d2406b.jpg",
        "name":  "c7d2406b",
        "team":  "Liverpool",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Liverpool/e7b0dde8.jpg",
        "name":  "e7b0dde8",
        "team":  "Liverpool",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Liverpool/Liverpool%202024_25%20Away.jpg",
        "name":  "Liverpool 2024_25 Away",
        "team":  "Liverpool",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Manchester%20City/044f77c1.jpg",
        "name":  "044f77c1",
        "team":  "Manchester City",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Manchester%20City/23-24%20Manchester%20City%20away.jpg",
        "name":  "23-24 Manchester City away",
        "team":  "Manchester City",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Manchester%20City/23-24%20Manchester%20City%20Green%20Goalkeeper.jpg",
        "name":  "23-24 Manchester City Green Goalkeeper",
        "team":  "Manchester City",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Manchester%20City/23-24%20Manchester%20City%20Home.jpg",
        "name":  "23-24 Manchester City Home",
        "team":  "Manchester City",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Manchester%20City/23-24%20Manchester%20City%20Purple%20Goalkeeper.jpg",
        "name":  "23-24 Manchester City Purple Goalkeeper",
        "team":  "Manchester City",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Manchester%20City/23-24%20Manchester%20City%20white%20training.jpg",
        "name":  "23-24 Manchester City white training",
        "team":  "Manchester City",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Manchester%20City/23.24%20Manchester%20City%20Blue.jpeg",
        "name":  "23.24 Manchester City Blue",
        "team":  "Manchester City",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Manchester%20City/2941e5a2.jpg",
        "name":  "2941e5a2",
        "team":  "Manchester City",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Manchester%20City/555fe4aa.jpg",
        "name":  "555fe4aa",
        "team":  "Manchester City",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Manchester%20City/64ec52e5.jpg",
        "name":  "64ec52e5",
        "team":  "Manchester City",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Manchester%20City/76c6f404.jpg",
        "name":  "76c6f404",
        "team":  "Manchester City",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Manchester%20City/a614ac49.jpg",
        "name":  "a614ac49",
        "team":  "Manchester City",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Manchester%20City/f2d71031.jpg",
        "name":  "f2d71031",
        "team":  "Manchester City",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Manchester%20City/f9d8e042.jpg",
        "name":  "f9d8e042",
        "team":  "Manchester City",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Manchester%20United/01-%2024_25%20M-U%20Home.jpg",
        "name":  "01- 24_25 M-U Home",
        "team":  "Manchester United",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Manchester%20United/01-%2024_25%20Manchester%20United%20Away.jpg",
        "name":  "01- 24_25 Manchester United Away",
        "team":  "Manchester United",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Manchester%20United/02-%2023-24%20M-U%20away.jpg",
        "name":  "02- 23-24 M-U away",
        "team":  "Manchester United",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Manchester%20United/02-%2023-24%20M-U%20Home.jpg",
        "name":  "02- 23-24 M-U Home",
        "team":  "Manchester United",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Manchester%20United/03-%2023-24%20M-U%20away.jpg",
        "name":  "03- 23-24 M-U away",
        "team":  "Manchester United",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Manchester%20United/1c523ea2.jpg",
        "name":  "1c523ea2",
        "team":  "Manchester United",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Manchester%20United/23-24%20M-U%20Black.jpg",
        "name":  "23-24 M-U Black",
        "team":  "Manchester United",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Manchester%20United/23-24%20M-U%20goalkeeper%20green.jpg",
        "name":  "23-24 M-U goalkeeper green",
        "team":  "Manchester United",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Manchester%20United/23-24%20M-U%20Pre-competition%20training.jpg",
        "name":  "23-24 M-U Pre-competition training",
        "team":  "Manchester United",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Manchester%20United/23-24%20M-U%20Red%20Black%20Training.jpg",
        "name":  "23-24 M-U Red Black Training",
        "team":  "Manchester United",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Manchester%20United/24_25%20M-U%20Special%20Edition.jpg",
        "name":  "24_25 M-U Special Edition",
        "team":  "Manchester United",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Manchester%20United/5af5db8e.jpg",
        "name":  "5af5db8e",
        "team":  "Manchester United",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Manchester%20United/72b3fb53.jpg",
        "name":  "72b3fb53",
        "team":  "Manchester United",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Manchester%20United/93918855.jpg",
        "name":  "93918855",
        "team":  "Manchester United",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Manchester%20United/9743cc77.jpg",
        "name":  "9743cc77",
        "team":  "Manchester United",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Manchester%20United/98a60b0c.jpg",
        "name":  "98a60b0c",
        "team":  "Manchester United",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Manchester%20United/ac52cfd7.jpg",
        "name":  "ac52cfd7",
        "team":  "Manchester United",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Manchester%20United/eacd2db7.jpg",
        "name":  "eacd2db7",
        "team":  "Manchester United",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/New%20Castle/23-24%20Newcastle%20130th%20Anniversary%20Home%20Edition.jpg",
        "name":  "23-24 Newcastle 130th Anniversary Home Edition",
        "team":  "New Castle",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/New%20Castle/2d4c0eae.jpg",
        "name":  "2d4c0eae",
        "team":  "New Castle",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/New%20Castle/366a0a99.jpg",
        "name":  "366a0a99",
        "team":  "New Castle",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/New%20Castle/477af83e.jpg",
        "name":  "477af83e",
        "team":  "New Castle",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/New%20Castle/84a18aaa.jpg",
        "name":  "84a18aaa",
        "team":  "New Castle",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/New%20Castle/c9b8976c.jpg",
        "name":  "c9b8976c",
        "team":  "New Castle",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/New%20Castle/f277b40e.jpg",
        "name":  "f277b40e",
        "team":  "New Castle",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Nottingham%20Forest/11d8e7c8.jpg",
        "name":  "11d8e7c8",
        "team":  "Nottingham Forest",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Nottingham%20Forest/c7ad1789.jpg",
        "name":  "c7ad1789",
        "team":  "Nottingham Forest",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Nottingham%20Forest/e47749af.jpg",
        "name":  "e47749af",
        "team":  "Nottingham Forest",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Southampton_/Home%2022.23.jpg",
        "name":  "Home 22.23",
        "team":  "Southampton_",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Sunderland/fda44114.jpg",
        "name":  "fda44114",
        "team":  "Sunderland",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Tottenham/01-%2024_25%20Tottenham%20away.jpg",
        "name":  "01- 24_25 Tottenham away",
        "team":  "Tottenham",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Tottenham/23-24%20Tottenham%20goalkeeper.jpg",
        "name":  "23-24 Tottenham goalkeeper",
        "team":  "Tottenham",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Tottenham/23-24%20Tottenham%20Hotspur%20Home.jpg",
        "name":  "23-24 Tottenham Hotspur Home",
        "team":  "Tottenham",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Tottenham/23-24%20Tottenham%20Hotspur%20Two%20Guest.jpg",
        "name":  "23-24 Tottenham Hotspur Two Guest",
        "team":  "Tottenham",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Tottenham/2634ccff.jpg",
        "name":  "2634ccff",
        "team":  "Tottenham",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Tottenham/2ffd50e8.jpg",
        "name":  "2ffd50e8",
        "team":  "Tottenham",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Tottenham/30c5d833.jpg",
        "name":  "30c5d833",
        "team":  "Tottenham",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Tottenham/51d5953b.jpg",
        "name":  "51d5953b",
        "team":  "Tottenham",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Tottenham/7f7b81a3.jpg",
        "name":  "7f7b81a3",
        "team":  "Tottenham",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Tottenham/88e6c420.jpg",
        "name":  "88e6c420",
        "team":  "Tottenham",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Tottenham/a96947f0.jpg",
        "name":  "a96947f0",
        "team":  "Tottenham",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Tottenham/a9eace4e.jpg",
        "name":  "a9eace4e",
        "team":  "Tottenham",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/West%20Ham/01-%202024_25%20West%20Ham%20United%20White.jpg",
        "name":  "01- 2024_25 West Ham United White",
        "team":  "West Ham",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/West%20Ham/2023_24%20West%20Ham%20United%20III_.jpg",
        "name":  "2023_24 West Ham United III_",
        "team":  "West Ham",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/West%20Ham/c31074ef.jpg",
        "name":  "c31074ef",
        "team":  "West Ham",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Wolverhampton/10c05254.jpg",
        "name":  "10c05254",
        "team":  "Wolverhampton",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/Premier%20League%20%f0%9f%8f%b4%f3%a0%81%a7%f3%a0%81%a2%f3%a0%81%a5%f3%a0%81%ae%f3%a0%81%a7%f3%a0%81%bf/Wolverhampton/483d49c7.jpg",
        "name":  "483d49c7",
        "team":  "Wolverhampton",
        "league":  "Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Alemanha/0fa9570b.jpg",
        "name":  "0fa9570b",
        "team":  "Alemanha",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Alemanha/1b07a787.jpg",
        "name":  "1b07a787",
        "team":  "Alemanha",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Alemanha/22.23%20German%20vintage%20sweater%20version.jpg",
        "name":  "22.23 German vintage sweater version",
        "team":  "Alemanha",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Alemanha/3da31ee1.jpg",
        "name":  "3da31ee1",
        "team":  "Alemanha",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Alemanha/3e8704fa.jpg",
        "name":  "3e8704fa",
        "team":  "Alemanha",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Alemanha/442653d2.jpg",
        "name":  "442653d2",
        "team":  "Alemanha",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Alemanha/4e2d8bab.jpg",
        "name":  "4e2d8bab",
        "team":  "Alemanha",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Alemanha/532e0938.jpg",
        "name":  "532e0938",
        "team":  "Alemanha",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Alemanha/546af60f.jpg",
        "name":  "546af60f",
        "team":  "Alemanha",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Alemanha/584d62c0.jpg",
        "name":  "584d62c0",
        "team":  "Alemanha",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Alemanha/821d413e.jpg",
        "name":  "821d413e",
        "team":  "Alemanha",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Alemanha/a13b4cde.png",
        "name":  "a13b4cde",
        "team":  "Alemanha",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Alemanha/c24b63ed.jpg",
        "name":  "c24b63ed",
        "team":  "Alemanha",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Alemanha/d198c28f.jpg",
        "name":  "d198c28f",
        "team":  "Alemanha",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Alemanha/e12627f8.jpg",
        "name":  "e12627f8",
        "team":  "Alemanha",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Alemanha/f8d518bb.png",
        "name":  "f8d518bb",
        "team":  "Alemanha",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Argentina/00255780.jpg",
        "name":  "00255780",
        "team":  "Argentina",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Argentina/01%20-%20SOMENTE%20PATCH%20CAMPE%c3%83O%20-%203%20ESTRELAS%20-%20FAN.jpg",
        "name":  "01 - SOMENTE PATCH CAMPEÃO - 3 ESTRELAS - FAN",
        "team":  "Argentina",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Argentina/01%20-%20TODOS%20OS%20PATCHS%20-%203%20ESTRELAS%20-%20FAN.jpg",
        "name":  "01 - TODOS OS PATCHS - 3 ESTRELAS - FAN",
        "team":  "Argentina",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Argentina/02%20-%20SOMENTE%20PATCH%20CAMPE%c3%83O%20-%203%20ESTRELAS%20-%20FAN%20II.jpg",
        "name":  "02 - SOMENTE PATCH CAMPEÃO - 3 ESTRELAS - FAN II",
        "team":  "Argentina",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Argentina/02%20-%20TODOS%20OS%20PATCHS%20-%203%20ESTRELAS%20-%20FAN%20II.jpg",
        "name":  "02 - TODOS OS PATCHS - 3 ESTRELAS - FAN II",
        "team":  "Argentina",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Argentina/22-23%20Argentina%20grass%20green%20goalkeeper.jpg",
        "name":  "22-23 Argentina grass green goalkeeper",
        "team":  "Argentina",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Argentina/22-23%20Argentina%20red%20goalkeeper.jpg",
        "name":  "22-23 Argentina red goalkeeper",
        "team":  "Argentina",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Argentina/23-24%20Argentina%20training%20II.jpg",
        "name":  "23-24 Argentina training II",
        "team":  "Argentina",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Argentina/23-24%20Argentina%20training.jpg",
        "name":  "23-24 Argentina training",
        "team":  "Argentina",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Argentina/23-24%20Argentina.jpg",
        "name":  "23-24 Argentina",
        "team":  "Argentina",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Argentina/23-24%20Argentine%20Black%20Long%20Sleeve.jpg",
        "name":  "23-24 Argentine Black Long Sleeve",
        "team":  "Argentina",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Argentina/24_25%20Argentina%20away.jpg",
        "name":  "24_25 Argentina away",
        "team":  "Argentina",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Argentina/24_25%20Argentina%20home.jpg",
        "name":  "24_25 Argentina home",
        "team":  "Argentina",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Argentina/27f4f81c.jpg",
        "name":  "27f4f81c",
        "team":  "Argentina",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Argentina/31585fcd.jpg",
        "name":  "31585fcd",
        "team":  "Argentina",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Argentina/55583698.jpg",
        "name":  "55583698",
        "team":  "Argentina",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Argentina/7865F7ACE71BED5E7B4D9DD5BBD32815.jpg",
        "name":  "7865F7ACE71BED5E7B4D9DD5BBD32815",
        "team":  "Argentina",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Argentina/8e1c869a.jpg",
        "name":  "8e1c869a",
        "team":  "Argentina",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Argentina/c4a4f2bb.jpg",
        "name":  "c4a4f2bb",
        "team":  "Argentina",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Argentina/d35af4c1.jpg",
        "name":  "d35af4c1",
        "team":  "Argentina",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Argentina/e16ea11e.jpg",
        "name":  "e16ea11e",
        "team":  "Argentina",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Argentina/f7a05b3d.jpg",
        "name":  "f7a05b3d",
        "team":  "Argentina",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Argentina/fd567e7b.jpg",
        "name":  "fd567e7b",
        "team":  "Argentina",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Brasil/2024%20Brasil%20Home.jpg",
        "name":  "2024 Brasil Home",
        "team":  "Brasil",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Brasil/22-23%20Brazilian%20goalkeeper.jpg",
        "name":  "22-23 Brazilian goalkeeper",
        "team":  "Brasil",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Brasil/22_23%20Brasil%20Away.jpg",
        "name":  "22_23 Brasil Away",
        "team":  "Brasil",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Brasil/22_23%20Brasil%20Home.jpg",
        "name":  "22_23 Brasil Home",
        "team":  "Brasil",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Brasil/27efc0ae.jpg",
        "name":  "27efc0ae",
        "team":  "Brasil",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Brasil/4900965b.jpg",
        "name":  "4900965b",
        "team":  "Brasil",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Brasil/4e88d07c.jpg",
        "name":  "4e88d07c",
        "team":  "Brasil",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Brasil/5fee2feb.jpg",
        "name":  "5fee2feb",
        "team":  "Brasil",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Brasil/6a693a3a.jpg",
        "name":  "6a693a3a",
        "team":  "Brasil",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Brasil/6abb4e30.jpg",
        "name":  "6abb4e30",
        "team":  "Brasil",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Brasil/74560fd4.jpg",
        "name":  "74560fd4",
        "team":  "Brasil",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Brasil/8478a2df.jpg",
        "name":  "8478a2df",
        "team":  "Brasil",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Brasil/8b14d5ef.jpg",
        "name":  "8b14d5ef",
        "team":  "Brasil",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Brasil/e81e723a.jpg",
        "name":  "e81e723a",
        "team":  "Brasil",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Brasil/Edi%c3%a7%c3%a3o%20especial%2023-24.jpg",
        "name":  "Edição especial 23-24",
        "team":  "Brasil",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/B%c3%a9lgica/2024%20Belgium%20Away.jpg",
        "name":  "2024 Belgium Away",
        "team":  "Bélgica",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/B%c3%a9lgica/2024_25%20Belgium%20home.jpg",
        "name":  "2024_25 Belgium home",
        "team":  "Bélgica",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/B%c3%a9lgica/22.23%20Belgium%20White%20Away.jpg",
        "name":  "22.23 Belgium White Away",
        "team":  "Bélgica",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/B%c3%a9lgica/54673a1a.jpg",
        "name":  "54673a1a",
        "team":  "Bélgica",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/B%c3%a9lgica/B%c3%a9lgica%20I.jpeg",
        "name":  "Bélgica I",
        "team":  "Bélgica",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/B%c3%a9lgica/f33e2209.jpg",
        "name":  "f33e2209",
        "team":  "Bélgica",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Chile/e48488e8.jpg",
        "name":  "e48488e8",
        "team":  "Chile",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Col%c3%b4mbia/04163f87.jpg",
        "name":  "04163f87",
        "team":  "Colômbia",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Col%c3%b4mbia/3828126d.jpg",
        "name":  "3828126d",
        "team":  "Colômbia",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Col%c3%b4mbia/520571cc.jpg",
        "name":  "520571cc",
        "team":  "Colômbia",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Col%c3%b4mbia/62e49325.jpg",
        "name":  "62e49325",
        "team":  "Colômbia",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Costa%20do%20Marfim/2023%20Ivory%20Coast%20Away_.jpg",
        "name":  "2023 Ivory Coast Away_",
        "team":  "Costa do Marfim",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Costa%20Rica/23-24%20Costa%20Rica%20away.jpg",
        "name":  "23-24 Costa Rica away",
        "team":  "Costa Rica",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Costa%20Rica/23-24%20Costa%20Rica%20home.jpg",
        "name":  "23-24 Costa Rica home",
        "team":  "Costa Rica",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Cro%c3%a1cia/7c842d13.jpg",
        "name":  "7c842d13",
        "team":  "Croácia",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Cro%c3%a1cia/a4682d1c.jpg",
        "name":  "a4682d1c",
        "team":  "Croácia",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Dinamarca/2024%20Denmark%20Home.jpg",
        "name":  "2024 Denmark Home",
        "team":  "Dinamarca",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Dinamarca/4f2c3caa.jpg",
        "name":  "4f2c3caa",
        "team":  "Dinamarca",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Egito/FC7975CFBBB63FC7E893A306FF872A97.jpg",
        "name":  "FC7975CFBBB63FC7E893A306FF872A97",
        "team":  "Egito",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/El%20Salvador/23-24%20El%20Salvador.jpg",
        "name":  "23-24 El Salvador",
        "team":  "El Salvador",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Equador/23-24%20Ecuador%20Home.jpg",
        "name":  "23-24 Ecuador Home",
        "team":  "Equador",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Esc%c3%b3cia/23-24%20Scotland%20150th%20Anniversary%20(1).jpg",
        "name":  "23-24 Scotland 150th Anniversary (1)",
        "team":  "Escócia",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Esc%c3%b3cia/23-24%20Scottish%20Goalkeeper.jpg",
        "name":  "23-24 Scottish Goalkeeper",
        "team":  "Escócia",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Espanha/01-%2024_25%20HOME.jpg",
        "name":  "01- 24_25 HOME",
        "team":  "Espanha",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Espanha/01-%20AWAY%2024_25.jpg",
        "name":  "01- AWAY 24_25",
        "team":  "Espanha",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Espanha/02-%20%20GOLEIRO%2024_25.jpg",
        "name":  "02-  GOLEIRO 24_25",
        "team":  "Espanha",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Espanha/347044fe.jpg",
        "name":  "347044fe",
        "team":  "Espanha",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Espanha/5a3de9e0.jpg",
        "name":  "5a3de9e0",
        "team":  "Espanha",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Espanha/6538ecf0.jpg",
        "name":  "6538ecf0",
        "team":  "Espanha",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Espanha/72314cf2.jpg",
        "name":  "72314cf2",
        "team":  "Espanha",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Espanha/8ed907fb.jpg",
        "name":  "8ed907fb",
        "team":  "Espanha",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Espanha/b2b0a358.jpg",
        "name":  "b2b0a358",
        "team":  "Espanha",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Espanha/d8c1897a.jpg",
        "name":  "d8c1897a",
        "team":  "Espanha",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Estados%20Unidos/0a738d7b.jpg",
        "name":  "0a738d7b",
        "team":  "Estados Unidos",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Estados%20Unidos/23-24%20US%20white%20size.jpg",
        "name":  "23-24 US white size",
        "team":  "Estados Unidos",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Estados%20Unidos/8114b2ae.jpg",
        "name":  "8114b2ae",
        "team":  "Estados Unidos",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Fran%c3%a7a/2024%20Goalkeeper%20France%20Yellow.jpg",
        "name":  "2024 Goalkeeper France Yellow",
        "team":  "França",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Fran%c3%a7a/2024_25%20Flamengo%20home%20all%20sponsors.jpg",
        "name":  "2024_25 Flamengo home all sponsors",
        "team":  "França",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Fran%c3%a7a/2024_25%20French%20Training%20Wear%20Blue.jpg",
        "name":  "2024_25 French Training Wear Blue",
        "team":  "França",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Fran%c3%a7a/d439851b.jpg",
        "name":  "d439851b",
        "team":  "França",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Guatemala/23-24%20White%20Guatemala%20Away_.jpg",
        "name":  "23-24 White Guatemala Away_",
        "team":  "Guatemala",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Guatemala/23-24%20White%20Guatemala%20Home.jpg",
        "name":  "23-24 White Guatemala Home",
        "team":  "Guatemala",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Holanda/1ec1e50e.jpg",
        "name":  "1ec1e50e",
        "team":  "Holanda",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Holanda/2024%20Netherlands%20Away.jpg",
        "name":  "2024 Netherlands Away",
        "team":  "Holanda",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Holanda/71af040a.jpg",
        "name":  "71af040a",
        "team":  "Holanda",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Inglaterra/2024%20England%20Away(1).jpg",
        "name":  "2024 England Away(1)",
        "team":  "Inglaterra",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Inglaterra/2024%20England%20Away.jpg",
        "name":  "2024 England Away",
        "team":  "Inglaterra",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Inglaterra/2024%20England%20Home.jpg",
        "name":  "2024 England Home",
        "team":  "Inglaterra",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Inglaterra/2025_26%20Women%e2%80%99s%20Euro%20Away_.jpg",
        "name":  "2025_26 Women’s Euro Away_",
        "team":  "Inglaterra",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Inglaterra/22.23%20Inglaterra%20Home.jpg",
        "name":  "22.23 Inglaterra Home",
        "team":  "Inglaterra",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Inglaterra/22.23%20INGLATERRA.jpeg",
        "name":  "22.23 INGLATERRA",
        "team":  "Inglaterra",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Inglaterra/23_24%20England%20Special%20Edition.jpg",
        "name":  "23_24 England Special Edition",
        "team":  "Inglaterra",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Inglaterra/24_25%20England%20away.jpg",
        "name":  "24_25 England away",
        "team":  "Inglaterra",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Inglaterra/5c200a56.jpg",
        "name":  "5c200a56",
        "team":  "Inglaterra",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Inglaterra/69992fba.jpg",
        "name":  "69992fba",
        "team":  "Inglaterra",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Inglaterra/e630bf7f.jpg",
        "name":  "e630bf7f",
        "team":  "Inglaterra",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Irlanda/23-24%20Ireland%20Home.jpg",
        "name":  "23-24 Ireland Home",
        "team":  "Irlanda",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Irlanda/23-24%20Irish%20away.jpg",
        "name":  "23-24 Irish away",
        "team":  "Irlanda",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Irlanda/23_24%20Irish%20Two%20Away.jpg",
        "name":  "23_24 Irish Two Away",
        "team":  "Irlanda",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Israel/23_24%20Israel%20Blue(1).jpg",
        "name":  "23_24 Israel Blue(1)",
        "team":  "Israel",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Israel/23_24%20Israel%20Blue.jpg",
        "name":  "23_24 Israel Blue",
        "team":  "Israel",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/It%c3%a1lia/20c47589.jpg",
        "name":  "20c47589",
        "team":  "Itália",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/It%c3%a1lia/23-24%20Italian%20125th%20Anniversary%20Edition.jpg",
        "name":  "23-24 Italian 125th Anniversary Edition",
        "team":  "Itália",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/It%c3%a1lia/23-24%20Italy%20Green%20Special%20Edition.jpg",
        "name":  "23-24 Italy Green Special Edition",
        "team":  "Itália",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/It%c3%a1lia/23-24%20It%c3%a1lia%20goalkeeper.jpg",
        "name":  "23-24 Itália goalkeeper",
        "team":  "Itália",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/It%c3%a1lia/23-34%20Italian%20away.jpg",
        "name":  "23-34 Italian away",
        "team":  "Itália",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/It%c3%a1lia/23-34%20Italian%20home.jpg",
        "name":  "23-34 Italian home",
        "team":  "Itália",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/It%c3%a1lia/23_24%20Italy%20Away_.jpg",
        "name":  "23_24 Italy Away_",
        "team":  "Itália",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/It%c3%a1lia/23_24%20Italy%20Home.jpg",
        "name":  "23_24 Italy Home",
        "team":  "Itália",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/It%c3%a1lia/390f78cc.jpg",
        "name":  "390f78cc",
        "team":  "Itália",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/It%c3%a1lia/48a03870.jpg",
        "name":  "48a03870",
        "team":  "Itália",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/It%c3%a1lia/95c06466.jpg",
        "name":  "95c06466",
        "team":  "Itália",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/It%c3%a1lia/b1d27da0.jpg",
        "name":  "b1d27da0",
        "team":  "Itália",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/It%c3%a1lia/cc3bd4f2.jpg",
        "name":  "cc3bd4f2",
        "team":  "Itália",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/It%c3%a1lia/d27a4e47.jpg",
        "name":  "d27a4e47",
        "team":  "Itália",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/It%c3%a1lia/fd54dd04.jpg",
        "name":  "fd54dd04",
        "team":  "Itália",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Jamaica/2024%20Jamaica%20Black_.jpg",
        "name":  "2024 Jamaica Black_",
        "team":  "Jamaica",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Jamaica/23-24%20Jamaica%20away.jpg",
        "name":  "23-24 Jamaica away",
        "team":  "Jamaica",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Jamaica/23-24%20Jamaica%20Home.jpg",
        "name":  "23-24 Jamaica Home",
        "team":  "Jamaica",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Jamaica/23-24%20Jamaica%20Training%20Suit.jpg",
        "name":  "23-24 Jamaica Training Suit",
        "team":  "Jamaica",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Jamaica/448cbd08.jpg",
        "name":  "448cbd08",
        "team":  "Jamaica",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Jap%c3%a3o/22.23%20Japan%20Home.jpg",
        "name":  "22.23 Japan Home",
        "team":  "Japão",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Jap%c3%a3o/23-24%20Japanese%20anime%20Saint.jpg",
        "name":  "23-24 Japanese anime Saint",
        "team":  "Japão",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Jap%c3%a3o/23-24%20Japanese%20Black%20Dragon%20Special%20Edition.jpg",
        "name":  "23-24 Japanese Black Dragon Special Edition",
        "team":  "Japão",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Jap%c3%a3o/23-24%20Japanese%20Black%20Training%20Suit.jpg",
        "name":  "23-24 Japanese Black Training Suit",
        "team":  "Japão",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Jap%c3%a3o/23-24%20Japanese%20Blue%20Special%20Edition.jpg",
        "name":  "23-24 Japanese Blue Special Edition",
        "team":  "Japão",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Jap%c3%a3o/2b7a8053.jpg",
        "name":  "2b7a8053",
        "team":  "Japão",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Jap%c3%a3o/3e6deec9.jpg",
        "name":  "3e6deec9",
        "team":  "Japão",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Jap%c3%a3o/4b42efab.jpg",
        "name":  "4b42efab",
        "team":  "Japão",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Jap%c3%a3o/8b9e5879.jpg",
        "name":  "8b9e5879",
        "team":  "Japão",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Jap%c3%a3o/9b4c197c.jpg",
        "name":  "9b4c197c",
        "team":  "Japão",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Jap%c3%a3o/9d09d034.jpg",
        "name":  "9d09d034",
        "team":  "Japão",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Jap%c3%a3o/a2d21769.jpg",
        "name":  "a2d21769",
        "team":  "Japão",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Jap%c3%a3o/a436013c.jpg",
        "name":  "a436013c",
        "team":  "Japão",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Jap%c3%a3o/be42d13a.jpg",
        "name":  "be42d13a",
        "team":  "Japão",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Jap%c3%a3o/c8775a43.jpg",
        "name":  "c8775a43",
        "team":  "Japão",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Jap%c3%a3o/e5d5bd02.jpg",
        "name":  "e5d5bd02",
        "team":  "Japão",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Jap%c3%a3o/fd76e7af.jpg",
        "name":  "fd76e7af",
        "team":  "Japão",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Jap%c3%a3o/Jap%c3%a3o%20Anime%202022.jpg",
        "name":  "Japão Anime 2022",
        "team":  "Japão",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Marrocos/E21278A06026A340F7B291F09D11115D.jpg",
        "name":  "E21278A06026A340F7B291F09D11115D",
        "team":  "Marrocos",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/M%c3%a9xico/22.23%20M%c3%a9xico%20II.jpg",
        "name":  "22.23 México II",
        "team":  "México",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/M%c3%a9xico/22.23%20M%c3%a9xico.jpg",
        "name":  "22.23 México",
        "team":  "México",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/M%c3%a9xico/23-24%20Mexico%20White.jpg",
        "name":  "23-24 Mexico White",
        "team":  "México",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/M%c3%a9xico/23_24%20M%c3%a9xico%20Branco.jpg",
        "name":  "23_24 México Branco",
        "team":  "México",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/M%c3%a9xico/23_24%20M%c3%a9xico%20Vermelho.jpg",
        "name":  "23_24 México Vermelho",
        "team":  "México",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/M%c3%a9xico/345d5e7e.jpg",
        "name":  "345d5e7e",
        "team":  "México",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/M%c3%a9xico/692c7425.jpg",
        "name":  "692c7425",
        "team":  "México",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/M%c3%a9xico/7740b3b9.jpg",
        "name":  "7740b3b9",
        "team":  "México",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/M%c3%a9xico/97e07c82.jpg",
        "name":  "97e07c82",
        "team":  "México",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/M%c3%a9xico/a06266f6.jpg",
        "name":  "a06266f6",
        "team":  "México",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/M%c3%a9xico/a6c93de9.jpg",
        "name":  "a6c93de9",
        "team":  "México",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/M%c3%a9xico/c3d50822.jpg",
        "name":  "c3d50822",
        "team":  "México",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/M%c3%a9xico/c47099f8.jpg",
        "name":  "c47099f8",
        "team":  "México",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/M%c3%a9xico/c9e63f40.jpg",
        "name":  "c9e63f40",
        "team":  "México",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/M%c3%a9xico/eb8cba3b.jpg",
        "name":  "eb8cba3b",
        "team":  "México",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Nig%c3%a9ria/426e4c1f.jpg",
        "name":  "426e4c1f",
        "team":  "Nigéria",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Nig%c3%a9ria/5ee648c5.jpg",
        "name":  "5ee648c5",
        "team":  "Nigéria",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Nig%c3%a9ria/82bf506f.jpg",
        "name":  "82bf506f",
        "team":  "Nigéria",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Nova%20Zel%c3%a2ndia/4142217f.jpg",
        "name":  "4142217f",
        "team":  "Nova Zelândia",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Nova%20Zel%c3%a2ndia/935d9a75.jpg",
        "name":  "935d9a75",
        "team":  "Nova Zelândia",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Nova%20Zel%c3%a2ndia/aba581c5.jpg",
        "name":  "aba581c5",
        "team":  "Nova Zelândia",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Pa%c3%ads%20de%20Gales/4673c4dc.jpg",
        "name":  "4673c4dc",
        "team":  "País de Gales",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Pa%c3%ads%20de%20Gales/a7dd5ef7.jpg",
        "name":  "a7dd5ef7",
        "team":  "País de Gales",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Peru/31593ecb.jpg",
        "name":  "31593ecb",
        "team":  "Peru",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Pol%c3%b4nia/2024%20Poland%20Home.jpg",
        "name":  "2024 Poland Home",
        "team":  "Polônia",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Portugal/01%20-%202024_25%20Portugal%20home.jpg",
        "name":  "01 - 2024_25 Portugal home",
        "team":  "Portugal",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Portugal/02%20-%202024_25%20Portugal%20away.jpg",
        "name":  "02 - 2024_25 Portugal away",
        "team":  "Portugal",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Portugal/1fd90beb.jpg",
        "name":  "1fd90beb",
        "team":  "Portugal",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Portugal/2024%20Goalkeeper%20Portugal%20Yellow.jpg",
        "name":  "2024 Goalkeeper Portugal Yellow",
        "team":  "Portugal",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Portugal/2024%20Portugal%20Training%20Wear%20Red.jpg",
        "name":  "2024 Portugal Training Wear Red",
        "team":  "Portugal",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Portugal/23-24%20Portugal%20Training%20Suit.jpg",
        "name":  "23-24 Portugal Training Suit",
        "team":  "Portugal",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Portugal/23_24%20Portugal%20Special%20Edition_.jpg",
        "name":  "23_24 Portugal Special Edition_",
        "team":  "Portugal",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Portugal/23_24%20Portugal%20Special.jpg",
        "name":  "23_24 Portugal Special",
        "team":  "Portugal",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Portugal/24406cf6.jpg",
        "name":  "24406cf6",
        "team":  "Portugal",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Portugal/3ddbe713.jpg",
        "name":  "3ddbe713",
        "team":  "Portugal",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Portugal/6113f500.jpg",
        "name":  "6113f500",
        "team":  "Portugal",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Portugal/8dbce08f.jpg",
        "name":  "8dbce08f",
        "team":  "Portugal",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Portugal/8e452e4f.jpg",
        "name":  "8e452e4f",
        "team":  "Portugal",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Portugal/a16d7918.jpg",
        "name":  "a16d7918",
        "team":  "Portugal",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Portugal/a429c712.jpg",
        "name":  "a429c712",
        "team":  "Portugal",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Portugal/b7dc6e4b.jpg",
        "name":  "b7dc6e4b",
        "team":  "Portugal",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Portugal/c2fe1379.jpg",
        "name":  "c2fe1379",
        "team":  "Portugal",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Portugal/c3da61e0.jpg",
        "name":  "c3da61e0",
        "team":  "Portugal",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Su%c3%a9cia/81f09fbb.jpg",
        "name":  "81f09fbb",
        "team":  "Suécia",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Uruguai/2024%20Uruguay%20Special%20Edition.jpg",
        "name":  "2024 Uruguay Special Edition",
        "team":  "Uruguai",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Uruguai/2cc09f7b.jpg",
        "name":  "2cc09f7b",
        "team":  "Uruguai",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Uruguai/39421be7.jpg",
        "name":  "39421be7",
        "team":  "Uruguai",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Uruguai/48871c05.jpg",
        "name":  "48871c05",
        "team":  "Uruguai",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Uruguai/4b63bc7f.jpg",
        "name":  "4b63bc7f",
        "team":  "Uruguai",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Uruguai/5a12f276.jpg",
        "name":  "5a12f276",
        "team":  "Uruguai",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Uruguai/654da595.jpg",
        "name":  "654da595",
        "team":  "Uruguai",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Uruguai/90e46550.jpg",
        "name":  "90e46550",
        "team":  "Uruguai",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Uruguai/bad7fde8.jpg",
        "name":  "bad7fde8",
        "team":  "Uruguai",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/SELE%c3%87%c3%95ES%20%f0%9f%97%ba/Venezuela/f4c1bcbd.jpg",
        "name":  "f4c1bcbd",
        "team":  "Venezuela",
        "league":  "SELEÇÕES 🗺"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Atalanta/2023_24%20Atlanta%20home.jpg",
        "name":  "2023_24 Atlanta home",
        "team":  "Atalanta",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Atalanta/3061955b.jpg",
        "name":  "3061955b",
        "team":  "Atalanta",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Atalanta/451e2c21.jpg",
        "name":  "451e2c21",
        "team":  "Atalanta",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Atalanta/Atalanta%202023_24%20Joma%20Christmas%20Jersey.png",
        "name":  "Atalanta 2023_24 Joma Christmas Jersey",
        "team":  "Atalanta",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Atalanta/Atalanta%202024_25%20Final%20Edition%20Jersey.jpg",
        "name":  "Atalanta 2024_25 Final Edition Jersey",
        "team":  "Atalanta",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Atalanta/e21c87bf.jpg",
        "name":  "e21c87bf",
        "team":  "Atalanta",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Atalanta/fd6e796c.jpg",
        "name":  "fd6e796c",
        "team":  "Atalanta",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Fiorentina/073bbe1a.jpg",
        "name":  "073bbe1a",
        "team":  "Fiorentina",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Fiorentina/23-24%20Fiorentina%20Home.jpg",
        "name":  "23-24 Fiorentina Home",
        "team":  "Fiorentina",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Fiorentina/23_24%20Fiorentina%20away.jpg",
        "name":  "23_24 Fiorentina away",
        "team":  "Fiorentina",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Fiorentina/23_24%20Fiorentina%20third%20away_.jpg",
        "name":  "23_24 Fiorentina third away_",
        "team":  "Fiorentina",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Fiorentina/79219232.jpg",
        "name":  "79219232",
        "team":  "Fiorentina",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Genoa/44e2da2d.jpg",
        "name":  "44e2da2d",
        "team":  "Genoa",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Inter%20de%20Mil%c3%a3o/00293950.jpg",
        "name":  "00293950",
        "team":  "Inter de Milão",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Inter%20de%20Mil%c3%a3o/01%20-%2025_26.jpg",
        "name":  "01 - 25_26",
        "team":  "Inter de Milão",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Inter%20de%20Mil%c3%a3o/1d8ac348.jpg",
        "name":  "1d8ac348",
        "team":  "Inter de Milão",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Inter%20de%20Mil%c3%a3o/23-24%20Inter%20Milan%20Home(1).jpg",
        "name":  "23-24 Inter Milan Home(1)",
        "team":  "Inter de Milão",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Inter%20de%20Mil%c3%a3o/23-24%20Inter%20Milan%20Home.jpg",
        "name":  "23-24 Inter Milan Home",
        "team":  "Inter de Milão",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Inter%20de%20Mil%c3%a3o/23_24%20Inter%20Milan%20third%20away.jpg",
        "name":  "23_24 Inter Milan third away",
        "team":  "Inter de Milão",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Inter%20de%20Mil%c3%a3o/55a973a5.jpg",
        "name":  "55a973a5",
        "team":  "Inter de Milão",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Inter%20de%20Mil%c3%a3o/646ed0d9.jpg",
        "name":  "646ed0d9",
        "team":  "Inter de Milão",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Inter%20de%20Mil%c3%a3o/853609be.jpg",
        "name":  "853609be",
        "team":  "Inter de Milão",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Inter%20de%20Mil%c3%a3o/8d95320a.jpg",
        "name":  "8d95320a",
        "team":  "Inter de Milão",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Inter%20de%20Mil%c3%a3o/b6bc5613.jpg",
        "name":  "b6bc5613",
        "team":  "Inter de Milão",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Inter%20de%20Mil%c3%a3o/d4c97e38.jpg",
        "name":  "d4c97e38",
        "team":  "Inter de Milão",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Inter%20de%20Mil%c3%a3o/d893b8d2.jpg",
        "name":  "d893b8d2",
        "team":  "Inter de Milão",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Inter%20de%20Mil%c3%a3o/ded2167e.jpg",
        "name":  "ded2167e",
        "team":  "Inter de Milão",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Inter%20de%20Mil%c3%a3o/f52b7648.jpg",
        "name":  "f52b7648",
        "team":  "Inter de Milão",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Juventus/055d0caf.jpg",
        "name":  "055d0caf",
        "team":  "Juventus",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Juventus/16995d9f.jpg",
        "name":  "16995d9f",
        "team":  "Juventus",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Juventus/1ba811a2.jpg",
        "name":  "1ba811a2",
        "team":  "Juventus",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Juventus/2025_26%20Terrace%20Icons.jpg",
        "name":  "2025_26 Terrace Icons",
        "team":  "Juventus",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Juventus/3f226b8e.jpg",
        "name":  "3f226b8e",
        "team":  "Juventus",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Juventus/8158e766.jpg",
        "name":  "8158e766",
        "team":  "Juventus",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Juventus/81c8bf02.jpg",
        "name":  "81c8bf02",
        "team":  "Juventus",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Juventus/b6f438b1.jpg",
        "name":  "b6f438b1",
        "team":  "Juventus",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Juventus/ddb1cef4.jpg",
        "name":  "ddb1cef4",
        "team":  "Juventus",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Lazio/01-%2024_25%20Lazio%2050th%20Anniversary%20Black.jpg",
        "name":  "01- 24_25 Lazio 50th Anniversary Black",
        "team":  "Lazio",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Lazio/01-%2024_25%20Lazio%2050th%20Anniversary%20Blue.jpg",
        "name":  "01- 24_25 Lazio 50th Anniversary Blue",
        "team":  "Lazio",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Lazio/2023_24%20Lazio%20III.jpg",
        "name":  "2023_24 Lazio III",
        "team":  "Lazio",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Lazio/23-24%20Lazio%2010th%20Anniversary%20Edition.jpg",
        "name":  "23-24 Lazio 10th Anniversary Edition",
        "team":  "Lazio",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Lazio/23-24%20Lazio%20Home.jpg",
        "name":  "23-24 Lazio Home",
        "team":  "Lazio",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Lazio/5f0387ff.jpg",
        "name":  "5f0387ff",
        "team":  "Lazio",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Lazio/6c8b4789.jpg",
        "name":  "6c8b4789",
        "team":  "Lazio",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Lazio/7f6c4bee.jpg",
        "name":  "7f6c4bee",
        "team":  "Lazio",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Milan/0ab12917.jpg",
        "name":  "0ab12917",
        "team":  "Milan",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Milan/0eb63b48.jpg",
        "name":  "0eb63b48",
        "team":  "Milan",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Milan/23-24%20AC%20Home.jpg",
        "name":  "23-24 AC Home",
        "team":  "Milan",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Milan/23-24%20AC%20Milan%202%20away.jpg",
        "name":  "23-24 AC Milan 2 away",
        "team":  "Milan",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Milan/23-24%20Ac%20Milan%20Double.jpg",
        "name":  "23-24 Ac Milan Double",
        "team":  "Milan",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Milan/23-24%20AC%20Milan%20Green%20Goalkeeper.jpg",
        "name":  "23-24 AC Milan Green Goalkeeper",
        "team":  "Milan",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Milan/23-24%20AC%20Milan%20Special%20Edition.jpg",
        "name":  "23-24 AC Milan Special Edition",
        "team":  "Milan",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Milan/23-24%20AC%20training%20suit.jpg",
        "name":  "23-24 AC training suit",
        "team":  "Milan",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Milan/23_24%20AC%20Milan%20black_.jpg",
        "name":  "23_24 AC Milan black_",
        "team":  "Milan",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Milan/29fcb5f3.jpg",
        "name":  "29fcb5f3",
        "team":  "Milan",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Milan/3902383a.jpg",
        "name":  "3902383a",
        "team":  "Milan",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Milan/6f58a5fd.jpg",
        "name":  "6f58a5fd",
        "team":  "Milan",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Milan/6f69e517.jpg",
        "name":  "6f69e517",
        "team":  "Milan",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Milan/9f271963.jpg",
        "name":  "9f271963",
        "team":  "Milan",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Milan/a3689b38.jpg",
        "name":  "a3689b38",
        "team":  "Milan",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Milan/a8a2bada.jpg",
        "name":  "a8a2bada",
        "team":  "Milan",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Milan/AC%20Milan%202024_25%20Home%20Jersey.jpg",
        "name":  "AC Milan 2024_25 Home Jersey",
        "team":  "Milan",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Milan/c8f1c739.jpg",
        "name":  "c8f1c739",
        "team":  "Milan",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Milan/d3cc9508.jpg",
        "name":  "d3cc9508",
        "team":  "Milan",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Milan/d7992dbc.jpg",
        "name":  "d7992dbc",
        "team":  "Milan",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Milan/e1e52561.jpg",
        "name":  "e1e52561",
        "team":  "Milan",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Milan/ea187c78.jpg",
        "name":  "ea187c78",
        "team":  "Milan",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Napoli/04bfe6be.jpg",
        "name":  "04bfe6be",
        "team":  "Napoli",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Napoli/1fdb4c2b.jpg",
        "name":  "1fdb4c2b",
        "team":  "Napoli",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Napoli/3587aa5f.jpg",
        "name":  "3587aa5f",
        "team":  "Napoli",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Napoli/5da7cb28.jpg",
        "name":  "5da7cb28",
        "team":  "Napoli",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Napoli/cbd1778a.jpg",
        "name":  "cbd1778a",
        "team":  "Napoli",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Napoli/e8223202.jpg",
        "name":  "e8223202",
        "team":  "Napoli",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Napoli/fc57928f.jpg",
        "name":  "fc57928f",
        "team":  "Napoli",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Parma/23-24%20Parma%20Home.jpg",
        "name":  "23-24 Parma Home",
        "team":  "Parma",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Parma/fb300d18.jpg",
        "name":  "fb300d18",
        "team":  "Parma",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Roma/272e4d17.jpg",
        "name":  "272e4d17",
        "team":  "Roma",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Roma/4d550cd1.jpg",
        "name":  "4d550cd1",
        "team":  "Roma",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Roma/51d251cc.jpg",
        "name":  "51d251cc",
        "team":  "Roma",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Roma/6eb352da.jpg",
        "name":  "6eb352da",
        "team":  "Roma",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Roma/825914e0.jpg",
        "name":  "825914e0",
        "team":  "Roma",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Roma/849682be.jpg",
        "name":  "849682be",
        "team":  "Roma",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Roma/a18dc1cc.jpg",
        "name":  "a18dc1cc",
        "team":  "Roma",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Roma/a756b40c.jpg",
        "name":  "a756b40c",
        "team":  "Roma",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Roma/c256bf28.jpg",
        "name":  "c256bf28",
        "team":  "Roma",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Sampdoria/Sampdoria%20Home.jpg",
        "name":  "Sampdoria Home",
        "team":  "Sampdoria",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Sassuolo/23-24%20Sassuolo.jpg",
        "name":  "23-24 Sassuolo",
        "team":  "Sassuolo",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Torino/2023_24%20Turin%20Red.jpg",
        "name":  "2023_24 Turin Red",
        "team":  "Torino",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Torino/23-24%20Torino%20Home.jpg",
        "name":  "23-24 Torino Home",
        "team":  "Torino",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Udinese/2023_24%20Udinese%20White.jpg",
        "name":  "2023_24 Udinese White",
        "team":  "Udinese",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Venezia/06f36fcf.jpg",
        "name":  "06f36fcf",
        "team":  "Venezia",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Venezia/23-24%20Venezia%20Away.jpg",
        "name":  "23-24 Venezia Away",
        "team":  "Venezia",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Venezia/23-24%20VeneziaTraining%20Suit.jpg",
        "name":  "23-24 VeneziaTraining Suit",
        "team":  "Venezia",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Venezia/23-24%20Venice%20Training%20Suit.jpg",
        "name":  "23-24 Venice Training Suit",
        "team":  "Venezia",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Venezia/23_24%20Venice%20Training%20Wear%20Yellow.jpg",
        "name":  "23_24 Venice Training Wear Yellow",
        "team":  "Venezia",
        "league":  "SÉRIE A 🇮🇹"
    },
    {
        "path":  "images/S%c3%89RIE%20A%20%f0%9f%87%ae%f0%9f%87%b9/Venezia/a94f0f5f.jpg",
        "name":  "a94f0f5f",
        "team":  "Venezia",
        "league":  "SÉRIE A 🇮🇹"
    }
]
;
