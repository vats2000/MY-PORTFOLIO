// Page behaviour. Everything on the page can be read without this file.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let paused = calm.matches;

/* Muted loops: load when near, play while on screen */
const loops = $$('video[data-src]');
const seen = new Set();
const run = (v) => {
  if (paused || !seen.has(v) || v.hidden || v.closest('.idle')) return v.pause();
  if (!v.src) v.src = v.dataset.src;
  v.play().catch(() => {});
};
const near = new IntersectionObserver((list) => list.forEach((e) => { e.isIntersecting ? seen.add(e.target) : seen.delete(e.target); run(e.target); }), { rootMargin: '80px' });
loops.forEach((v) => near.observe(v));

/* One button stops everything that moves */
const pause = $('.pause'), film = $('#film');
function setPause(on) {
  paused = on;
  pause.setAttribute('aria-pressed', on);
  pause.setAttribute('aria-label', on ? 'Play all videos' : 'Pause all videos');
  $('.hero').classList.toggle('still', on);
  loops.forEach(run);
  if (on) film.pause();
}
pause.addEventListener('click', () => setPause(!paused));
setPause(paused);
$$('#menu a').forEach((a) => a.addEventListener('click', () => $('#menu').hidePopover()));

/* Claim: words ink in as they rise up the screen */
const ink = $('.ink'), words = [];
for (const n of [...ink.childNodes]) if (n.nodeType === 3) {
  const bits = n.textContent.split(/(\s+)/).map((t) => { if (!t.trim()) return t; const s = document.createElement('span'); s.className = 'w'; s.textContent = t; words.push(s); return s; });
  n.replaceWith(...bits);
}
function drawInk() {
  const b = ink.getBoundingClientRect(), h = innerHeight;
  const p = calm.matches ? 1 : (h * 0.86 - b.top) / (b.height + h * 0.22);
  words.forEach((w, i) => w.classList.toggle('on', p * words.length > i));
}

/* Journey: the line follows the chapters */
const reels = '211,CDQJoVQJI_G,253;213,CDVXrjWpLmC,202;215,CDbi877lm2U,196;480,COE4sJAj8Xa,235;485,CORtcm7j0qR,263;506,CPHx-gAjnVT,448;530,CQGbg6GDe01,1481;532,CQLJfZ5D-Uo,713;533,CQN-lRcDV0F,514;566,CRimu2jDg_D,485;1021,Cj3YxqejJ8R,548;1026,CkD9w8GJhOT,519;1083,CmW4owBj8Pt,518;1085,CmalfmqhuEO,339;1086,CmdPM_cB660,601;1104,CnLoGxZBdRM,199;1136,CoetSQ2pl0i,383;1187,Cqhq9B0J4E0,383;1244,Cs0GnFApLMb,474;1276,CuHmC2YJvMm,398;1279,CuOMymSp5zi,433;1382,CyYxEolIpeK,700;1385,CyfFVsMNOd5,572;1408,Czb5aCaJF5d,772;1421,Cz73UVJSyGk,498;1458,C1cnZvOytiE,616;1513,C3qVZJnyKXU,1028;1519,C34oXMDSZ_m,867;1545,C48P6WEyx_L,636;1591,C6yRP1Yyn-P,630;1609,C7fzCJRyRlh,495;1682,C-dTl4pCWxb,2100;1688,C-rbTKyi-zO,412;1693,C-5dZ3WC5eF,655;1697,C_D8aMxC5kB,685;1699,C_JJmTZilvh,580;1699,C_H7OSrC-j2,841;1711,C_m8UI0OvWC,822;1721,DABatOcC60A,720;1737,DApp_jfCq7Q,659;1742,DA2REMJC3Ls,846;1743,DA6iWPHiAJo,692;1803,DDUTD89irnA,944;1810,DDmh0gnitT-,725;1854,DFX4oLlCEuw,740;1988,DKv27v-zgM9,1018;1991,DK3ix-XTxwx,1627;1992,DK68mazTZCL,1018;2061,DNtDN9I0k0a,1153;2062,DNvTVox0sjd,1719;2063,DNx71Nu0qgB,1390;2064,DN0hBU7Xovz,1244;2066,DN5tRBlid-D,1500;2067,DN8UdPOiR1S,1810;2068,DN-15vCiW-S,1685;2069,DOBV-nHCduk,1544;2070,DOD44n0iQW-,1624;2072,DOKJmZQk3FN,1380;2072,DOJGyZtCR5R,1571;2073,DOLxnpcFcYN,1636;2074,DOOLQ3NDGn1,2328;2075,DOQxUJsgiXa,1894;2076,DOTU5sJDv1W,2771;2077,DOV8LaCjCIh,2411;2078,DOYjB7jCUNN,3203;2079,DOa_o60AHuG,2116;2080,DOdoz4YADJb,2275;2081,DOgNCCLlfgK,2037;2082,DOi8XWxje6l,2832;2083,DOlcvAkCWCt,3308;2084,DOoCKH9iRkP,2757;2085,DOqgX0dlZ70,2608;2086,DOtMlhTj4D-,6148;2087,DOvvDh5iW6D,2774;2088,DOyRr7sCRCL,3216;2089,DO0xdFHCb49,2904;2090,DO3l6U7ifI7,3868;2095,DPEUYZsiU_s,4633;2096,DPF6RjXAfSu,4778;2097,DPJ02M9iXYX,5249;2101,DPTp7K9CU6g,3526;2105,DPeFQS9Fbhz,5472;2108,DPl11eeiUMH,3041;2113,DPyu0XpCYH4,3528;2115,DP36mNxCd08,3660;2117,DP8vZrCidu0,3023;2118,DP-rzaoiXyX,3031;2123,DQMaJAMkwhd,6892;2128,DQZNnDvieRL,2868;2134,DQou9pPiVsh,3671;2143,DQ_2EMqCr-E,3573;2146,DRHyQXmCaAQ,4089;2147,DRKNfUficDS,4507;2148,DRM3_Shieq5,4106;2150,DRR3tQZDzI-,3842;2151,DRUcebKk48x,4094;2152,DRXBSQKieZa,6705;2154,DRcK19Zk3Md,4505;2156,DRhUVOfk5Mq,4416;2157,DRj5KQ9jBTa,4686;2162,DRwxKa_AR_i,5241;2163,DRzV5pojiIf,6054;2164,DR16pyIjaqP,5342;2165,DR4gm02CVGb,5750;2166,DR7ZNptFQUD,6120;2167,DR9pHZcjRYF,8528;2168,DSAN4WLgGG2,8546;2169,DSCyrSEgfaJ,6906;2170,DSFXgYViI-y,7234;2171,DSH8PDTDHgR,9778;2172,DSKv10dlcdE,81000;2173,DSNF7j3DCSR,11600;2174,DSPqtd0EUW0,7808;2175,DSSPbbVDMLU,8627;2176,DSU0DKxER7S,8723;2177,DSXZDV2Ccc4,10900;2178,DSZ9zfKATf4,13500;2179,DScing_DF5C,10100;2180,DSfHaWdDxWS,14600;2181,DShsK3ODLyd,10200;2182,DSkhN9uifu4,11300;2183,DSm8nrojd8Y,11400;2184,DSpvL7TCkoE,12400;2185,DSsUBTmiIKO,11200;2186,DSu4zIMjW30,12600;2187,DSxdnyoDMBA,13600;2188,DS0F2VHCEpU,15900;2190,DS5L-KlFHOW,20000;2191,DS7wwFZk13y,23500;2192,DS96CveleVM,16300;2193,DTA6Up-Di2E,50300;2194,DTDl8zNkaDc,19000000;2195,DTGD5Pakj2m,23000;2196,DTIosb4gcJA,22000;2197,DTLNf7zD2gj,21900;2198,DTNyWiHjmHt,97200;2198,DTMOvxUE6gk,26500;2200,DTS74INjb2e,26200;2201,DTVgsD5CsOZ,407000;2202,DTYFgisAXAT,1200000;2203,DTaqV5fiPKF,37300;2204,DTdPDiDjUoi,31900;2205,DTfz7hOjuet,559000;2206,DTiVMiDErD6,28900;2207,DTk9cqICSj9,1700000;2208,DTnpKK1iE4E,688000;2209,DTqKZPXEfES,2200000;2210,DTsyuwljlOM,40100;2211,DTvXgvpAeEY,30700;2212,DTx8XXmCCiJ,1500000;2213,DT0hEwsAjuI,45600;2214,DT3JzmJjqdr,1600000;2216,DT8OkgoiZ2P,42500;2218,DUBZDG1CS5U,203000;2219,DUD934qCWeE,44500;2220,DUGipGyl312,139000;2221,DUJHfJOj2I1,286000;2222,DULsSAbCZ_x,52000;2223,DUORAe7CF46,2400000;2224,DUQ14jQFs0X,4900000;2225,DUTapS-CFrL,37700000;2226,DUV_asvDykx,1100000;2227,DUYkPISk36D,79600;2228,DUbJCMUlmjY,1200000;2229,DUdt13RFGOo,393000;2231,DUi9-Dpidlz,2100000;2232,DUlcMLAjV_f,427000;2233,DUoBDOjj9_H,573000;2234,DUql4mUExm-,87800;2235,DUtAPq8jGww,342000;2236,DUvlHPLkcuC,41000;2237,DUyJ1E-ieht,52200;2238,DU049GoDSVJ,2100000;2239,DU3dyDrjjUJ,9300000;2240,DU6Cj3DCJ4Z,74800;2241,DU8nXvOFF2W,1400000;2242,DU_NurpCiUE,274000;2243,DVBxAKmEhr5,733000;2244,DVEVw2UDpMp,870000;2245,DVG8RshiWd9,3200000;2246,DVJfUp2ijbN,35800;2247,DVMEFx5DGfy,212000;2248,DVOpAPokfGV,48000;2249,DVRNvFsDJQ9,54400;2250,DVTvGy4mTjC,2900000;2251,DVWXWSfDZ8T,1500000;2252,DVZASt5kcpq,5100000;2253,DVbizgilZpD,609000;2255,DVgf8P8Efts,2900000;2256,DVjPlJJEeg3,3300000;2257,DVl0HM7DAi1,159000;2258,DVoY6N-DrmU,34000;2259,DVq9aI-mRbF,32700;2260,DVtjCmagJRG,1500000;2261,DVwHTfVjk7e,35200;2262,DVyqidQk3U7,642000;2263,DV1RAp3gXp4,146000;2264,DV32Cf3k0Ff,1500000;2265,DV6adtlAqM7,265000;2267,DV_oEUCl82C,53500;2268,DWCMGjAiXyZ,224000;2269,DWEt8HyD4LT,27000;2270,DWHSZkHAHw6,52000;2271,DWJ3QvMDHkF,29200;2272,DWMZo-LCc9i,102000;2273,DWPBK3XjV2Z,1000000;2274,DWRlyFQjcrQ,280000;2275,DWUKjRRlxrt,983000;2276,DWWu1rtDkbi,304000;2277,DWZUL2jlFUo,398000;2278,DWb43Ihms23,853000;2279,DWedlIljYGY,317000;2280,DWhCYljjLIh,28200;2281,DWjnNFBAGEW,2000000;2282,DWmIdkjlNDk,202000;2284,DWrVslRD25J,89300;2284,DWp1bYpjead,2400000;2285,DWt986-iRZh,115000;2288,DW1uMTAj7l3,24700;2289,DW4N2atjGcU,61900;2291,DW9XOw1kk8I,2100000;2293,DXCgrcYjSkH,27200;2294,DXFFpaEgWGA,87600;2295,DXHpttJFlvc,187000;2296,DXKQUc6E7li,25800;2297,DXMz4n1gtR1,1200000;2298,DXPbSDzCC_H,38500;2299,DXR52KyjJIF,33800;2300,DXUiYIPiOtF,443000;2301,DXXHX7UD34x,1300000;2302,DXZyceVgv4z,28600;2303,DXcQ4gmCkv6,1300000;2304,DXe1axNFJcu,515000;2305,DXhbbKTDj3y,45200;2306,DXkHCyniRmZ,7000000;2307,DXmirKWEYvm,2900000;2308,DXpJX1wiL8A,111000;2309,DXrt2GCDvlA,171000;2310,DXuSK5KEkR6,645000;2311,DXw3PZpAilX,442000;2312,DXzcvAMAppW,33800;2313,DX2G2OWCekp,22600;2314,DX4lgnQDFnb,248000;2315,DX7K1qVEUWA,381000;2317,DYATj7Uj1R0,999000;2326,DYXfJitmvWW,2300000;2327,DYaDupACUre,184000;2328,DYcolZDlIJO,200000;2329,DYfNUWqEna-,696000;2330,DYhyGb0gUtH,1200000;2331,DYkW-Asgd5l,38600;2332,DYm7tqcoD8Z,54500;2333,DYpgPYIt3gL,24900;2334,DYsD-5okkgD,92200;2335,DYuurp5Jb-R,27600;2336,DYxO8nNjyBV,846000;2337,DYzzqtUlIfv,3100000;2338,DY2YdBwCbHe,25900;2339,DY49TX-Ao1-,1500000;2340,DY7iHGyjY_j,152000;2341,DY-G2kWgohz,1100000;2342,DZArqKhDUBb,357000;2343,DZDQfg-gXkv,30000;2344,DZF1NwZiRbA,230000;2345,DZIaEQID6AJ,1600000;2346,DZK-02xjFKM,4000000;2347,DZNjtbdjAuw,75300;2348,DZQIe-fD_Ut,1400000;2350,DZVR-bGjynn,98000;2351,DZYDS-JCuuP,111000;2352,DZabj-gFHWE,27500;2354,DZfllRODLFW,104000;2354,DZeGw4eBavu,1300000;2355,DZiJ9MHj3NS,1600000;2356,DZkuu9ZjNHs,705000;2357,DZnVYH5haN3,21800;2358,DZp6DpOlMCH,83400;2358,DZp4VxWjCma,36700;2360,DZvCB04DEOQ,641000;2361,DZxmtpajcZw,268000;2362,DZ0LfpuDZ6t,159000;2363,DZ2wX45jMfD,549000;2364,DZ5VMSXAahq,151000;2364,DZ4aytXgEZK,248000;2365,DZ759ENDCPi,35200;2366,DZ-ewQRkvAI,28500;2367,DaBDjekiCiN,16300;2368,DaDoRpbjZF3,21000;2369,DaGNCUSFwQ2,458000;2369,DaEg7PcDrL6,272000;2370,DaIWY_4CAZK,16100;2370,DaHFuXjlWU-,19100;2371,DaLWvxzD9o8,31400;2372,DaN7k29gn8s,45300;2373,DaQgRoECFJW,1500000;2374,DaTFBHZDL43,843000;2375,DaVp83Gj2Cm,52100;2376,DaYOm0sjIhE,19800;2377,DaazfVkjE2-,733000;2378,DadYPEciAvo,73200;2379,Daf9DDgiDRq,20100;2380,Daih5q1jqEO,237000;2381,DalGspSjAV2,42400;2382,DanriGPiI8W,17200;2383,DaqQPs5Dz3v,400000;2384,Das0__vAHmv,22600;2385,DavZ4VJDzDP,492000;2386,Dax-pJtjI49,22300;2387,Da0jc99iT1L,60700;2388,Da3IM4Okq6P,14700;2389,Da5tApmgsCP,22000;2390,Da8RzSMjmTL,670000;2391,Da-2jj3lFFf,22200;2392,DbBbbjHjt3t,381000;2393,DbEAKy4FCgU,20700;2394,DbGk7cwjD4a,362000;2395,DbJJv9ziDab,180000;2396,DbLujODEyH3,72600;2397,DbOTZX3FDzQ,171000;2398,DbQ4LhFDGsp,1000000;2399,DbTc6fAlQ4O,131000;2400,DbWBt2ND8n6,485000;2401,DbYmmurkUdV,68100;2402,DbbLYI-CK_v,104000;2403,DbdwIC_DeiR,15100;2404,DbgU64MCCoP,46100;2405,Dbi5q1WDI7v,177000;2406,Dblehp6iVKr,39300;2406,DblDEKmEr0K,20100;2407,DboDX2TisST,57200;2408,DbqoG1Bjb1F,358000;2409,DbtM4hIAex1,36000;2410,DbvxtawkV2A,35000;2411,DbyWi7PAgsR,14300;2412,Db07R4hgfvp,845000;2412,DbzekQ1DMiu,136000;2413,Db3gDYdlFiR,14900;2414,Db6E316jQxS,70900;2414,Db51aMaCtd1,53600;2415,Db8pn0oDGBT,50100;2416,Db_7CULD8x8,64200;2416,Db_Oe69DMql,270000;2417,DcBzM7cjXa8,15000;2418,DcEYEvMEYz9,25400;2419,DcG84WZitUU,206000;2420,DcJhmCMlPia,66900;2421,DcMGcEUEZmQ,279000;2421,DcKpxcoFEnA,12600;2422,DcOrSPPmP1G,16600;2423,DcRP_CdjslH,129000;2424,DcT04lNEb-I,15500;2425,DcWZjeEgZkf,29500;2426,DcY-clCge9K,4300000;2427,DcbjQxBmE8j,21300;2428,DceIBkbD5aa,76200;2429,DcgszzNjepu,15100;2430,DcjUrPEE5Iy,17400;2431,Dcl2ZfmCRie,15400;2432,DcobOaJDJvk,13600;2433,DcrABSQDglD,15600;2434,DctkybkAStG,239000;2435,DcwJhWgjSsn,15000;2436,DcyuUengXkc,21800;2437,Dc1TJbTozlb,3600000;2438,Dc338UGjAOk,16200;2439,Dc6cyAFD2gG,201000;2440,Dc9BmIRFewZ,163000;2441,Dc_mS97EakU,10600;2442,DdCLJ00lLzG,157000;2442,DdBwRhmCf4E,3800000;2443,DdEv7HZAZq7,12000;2444,DdG5XK3Dd5d,20200;2445,DdJ5lXIDFsK,11800;2445,DdJvPyhiQgG,93500;2446,DdMeSS-Docn,158000;2448,DdRi_IKjlu3,205000;2449,DdUM0RijYi0,822000;2450,DdWxgqdj6b5,27800;2451,DdZWQRSgalr,1500000;2452,Ddb7HiglFpm,65700;2453,Ddef_z0lGvf,35000;2454,DdhEwE8jSD-,52000;2455,DdjplorAa1v,16200;2456,DdmPb9Kk05Y,13200;2457,DdozE0qjIOG,56000;2458,DdrX49Imy71,69000;2459,Ddt8q-9D1K6,15400;2460,DdwheJgDMRa,11300;2461,DdzGPLqDfhh,27100;2462,Dd1rDgiDW6F,370000;2463,Dd4P1Q6CLnT,7638;2464,Dd60qBHjBwo,97100;2465,Dd9ZY6yDGPD,55000;2466,Dd_-MsTjcN6,10700;2467,DeCjCsRAVOt,22000;2468,DeFHy6dgWfA,8353;2469,DeHsjQwjiOW,259000;2470,DeKRbWYiWvi,50700;2471,DeM2Qsxgfd3,136000;2472,DePa-jZFCG4,14900;2473,DeR_zc0jWzz,11000;2474,DeUkmbUjbdk,13700;2475,DeXCiZYgesE,9184;2477,DecS9ZEAZh_,698000;2478,Dee3wMWAbRZ,340000;2479,DehckHgCGTO,7957;2480,DekBWZyjJGy,14400;2481,DemmHlej42N,29000;2482,DepK_cAiZMm,8948;2483,DervwDMDvmG,24900;2484,DeuUe6Qjepx,12300;2485,Dew5TQxAT6A,65600;2486,DezeHfmjWW2,1500000;2487,De2C4I5Ccb8,16000;2488,De4nvDVDNm9,18200;2490,De9xUqFjD0s,38600;2491,DfAY3jVjVrC,345000;2491,De-5XuDjZ11,71500;2492,DfDFOVcihDc,129000;2492,DfC65vXj_B6,97800;2492,DfCi9ETjREr,140000;2493,DfFfrlACgid,10700;2494,DfIEbaOj6IL,12900;2495,DfKpRsnAe1L,10300;2496,DfNOBaYjYVw,10300;2497,DfPy0GliecD,322000;2498,DfSXmLYDll8,451000;2499,DfU8bl8AVUf,9943;2500,DfXhTLcAZOY,13000;2501,DfaF_07jwnE,10300;2502,Dfcq03TinaG,14300;2505,DfkatzHBvMI,1000000;2507,Dfpix0EATYw,15100;2508,DfsHlDqDOsg,304000;2509,DfusWDiFEJI,115000;2510,DfxcvjhCfkU,40200;2511,Dfz2B4dCQhl,18500;2512,Df2awgOkdiP,16500;2514,Df7kYXODBnq,263000;2514,Df7FZ5SFDzz,16300;2515,Df-JHurCUtA,249000;2516,DgAuADYk787,34100;2517,DgDSxKLlGFW,207000;2518,DgF3jxxCXhn,8315;2519,DgIcU8HiDY7,162000;2520,DgLBKV0Dlj1,59200;2521,DgNl51BkUDZ,185000;2521,DgNHAmYGXGG,23800;2522,DgQKu8xDVHf,74300;2523,DgSvhQ5G2ty,149000;2524,DgVUY6enIwd,9349;2525,DgX5KqXEbNZ,3500000;2525,DgXaPrqDLid,84600;2526,Dgad5c2lELp,68400;2526,DgZ_B81jUY4,139000;2527,DgdCrZWkp0V,36200;2527,DgcjuSPlejc,25000;2528,DgfngYcDRax,19800;2529,DgiMRhKCQCY,21300;2530,DgkxF7ODIzI,12000;2531,DgnV5PEAsGc,105000;2532,Dgp6rF0nXqV,147000;2533,Dgsff88DGq2,11400;2534,DgvEUb8nHnc,29200;2536,Dg0N38fj-nP,17100;2537,Dg2yqfyCkld,61600;2538,Dg5XcSUEeYb,65500;2539,Dg78O26Dw5G,96000;2540,Dg-hCz0ldCj,19300;2541,DhBFx8qj0rv,349000;2542,DhDql28ES_f,54900;2543,DhGPYroE13v,40700;2544,DhI0N7sj03R,17400;2545,DhLZC__EYSD,35500;2546,DhN9wZcDSUk,24100'.split(';').map((s) => { const [d, code, v] = s.split(','); return { code, views: +v, day: new Date(Date.UTC(2020, 0, 1 + +d)) }; });
let sum = 0; for (const r of reels) { sum += r.views; r.sum = sum; }
const N = reels.length, TOP = 240e6;
const short = (n) => n >= 1e6 ? `${(n / 1e6).toFixed(1).replace('.0', '')}M` : n >= 1e4 ? `${Math.round(n / 1e3)}K` : n.toLocaleString('en-IN');
const when = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const tell = $('.tell'), chapters = $$('.ch'), card = $('.card'), cards = $$('video', card), big = $('.count b'), plot = $('.plot'), tip = $('.tip');
const at = (code) => reels.findIndex((r) => r.code === code) + 1;
const stops = [100, 118, at('DUTapS-CFrL'), N];
let chapter = -1;
function show(k) {
  if (k === chapter) return; chapter = k;
  chapters.forEach((c, i) => c.classList.toggle('on', i === k));
  const key = chapters[k].dataset.clip;
  card.classList.toggle('off', !key);
  if (key) cards.forEach((v) => { v.hidden = v.dataset.key !== key; });
  loops.filter((v) => tell.contains(v)).forEach(run);
}
function setLine(n) {
  const k = Math.max(0, Math.min(N, n)), i = Math.floor(k), views = i ? reels[i - 1].sum : 0;
  plot.style.setProperty('--p', k / N);
  plot.style.setProperty('--dy', 1 - views / TOP);
  big.textContent = short(views);
}
function drawTell() {
  if (!tell.classList.contains('live')) return;
  const small = innerWidth < 900, eye = innerHeight * (small ? 0.76 : 0.5);
  const mids = chapters.map((c) => { const b = c.getBoundingClientRect(); return b.top + b.height / 2; });
  let k = 0; mids.forEach((m, i) => { if (m - eye < chapters[i].offsetHeight / 2) k = i; });
  show(k);
  let n;
  if (mids[0] > eye) n = stops[0] * Math.min(1, Math.max(0, 1.2 - (mids[0] - eye) / (innerHeight * 0.45)));
  else { const j = mids.findLastIndex((m) => m <= eye); n = j >= stops.length - 1 ? N : stops[j] + (stops[j + 1] - stops[j]) * Math.min(1, Math.max(0, (eye - mids[j]) / (mids[j + 1] - mids[j]) - 0.3) / 0.5); }
  setLine(n);
}
let width = 0;
function fit() {
  if (innerWidth === width) return; width = innerWidth;
  const live = !calm.matches && innerHeight >= 600;
  tell.classList.toggle('live', live);
  if (!live) { chapter = -1; card.classList.remove('off'); setLine(N); }
  draw();
}
let queued = false;
function draw() { queued = false; drawInk(); drawTell(); }
const queue = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
fit();
addEventListener('resize', () => { fit(); queue(); });
addEventListener('scroll', queue, { passive: true });
calm.addEventListener('change', () => { width = 0; fit(); setPause(calm.matches); });
plot.addEventListener('pointermove', (e) => {
  const b = plot.getBoundingClientRect(), i = Math.max(0, Math.min(N - 1, Math.floor((e.clientX - b.left) / b.width * N))), r = reels[i];
  tip.hidden = false;
  tip.innerHTML = `<b>${short(r.views)} views</b>${when.format(r.day)}`;
  tip.style.left = `${Math.max(76, Math.min(b.width - 76, (i + 0.5) / N * b.width))}px`;
});
plot.addEventListener('pointerleave', () => { tip.hidden = true; });

/* The edit: real reel, real shot times */
const END = 66.83, strip = $('#strip'), cells = $$('i', strip), sound = $('#sound'), toggle = $('#toggle'), shotSay = $('#shot'), head = $('.playhead'), notes = $$('.notes button');
const shots = cells.map((el, i) => ({ el, a: +el.dataset.a, b: +(cells[i + 1]?.dataset.a ?? END), kind: el.dataset.k }));
const clock = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
let shot = -1, touched = false;
film.controls = false; film.muted = true; film.loop = true;
function follow() {
  const t = film.currentTime, i = Math.max(0, shots.findLastIndex((s) => t >= s.a));
  head.style.left = `${Math.min(99.7, t / END * 100)}%`;
  if (i !== shot) {
    shot = i;
    shots.forEach((s, n) => s.el.classList.toggle('on', n === i));
    shotSay.textContent = `Shot ${i + 1} of ${shots.length}, ${shots[i].kind}, ${clock(shots[i].a)}`;
    strip.setAttribute('aria-valuenow', i + 1);
    strip.setAttribute('aria-valuetext', shotSay.textContent);
    const on = t < 6.04 ? 0 : t >= 9.7 && t < 13.46 ? 1 : t >= 13.46 && t < 50.8 ? 2 : -1;
    notes.forEach((b, n) => b.classList.toggle('on', n === on));
  }
  if (!film.paused) requestAnimationFrame(follow);
}
function go(t) {
  touched = true; strip.classList.add('used');
  const start = () => { film.currentTime = t + 0.02; film.play().catch(() => {}); };
  if (film.readyState >= 1) start(); else { film.addEventListener('loadedmetadata', start, { once: true }); film.load(); }
}
const label = () => { toggle.textContent = film.paused ? 'Play' : 'Pause'; sound.textContent = film.muted ? 'Play with sound' : 'Turn sound off'; };
film.addEventListener('play', () => { strip.classList.add('used'); label(); follow(); });
['pause', 'volumechange'].forEach((e) => film.addEventListener(e, label));
film.addEventListener('seeked', follow);
film.addEventListener('error', () => { shotSay.textContent = 'The video did not load. It is on Instagram.'; });
toggle.addEventListener('click', () => { touched = true; film.paused ? film.play().catch(() => {}) : film.pause(); });
film.addEventListener('click', () => toggle.click());
sound.addEventListener('click', () => { touched = true; film.muted = !film.muted; if (!film.muted) { film.currentTime = 0; film.play().catch(() => {}); } });
notes.forEach((b) => b.addEventListener('click', () => go(+b.dataset.at)));
Object.entries({ role: 'slider', tabindex: 0, 'aria-label': 'Shots in the reel', 'aria-valuemin': 1, 'aria-valuemax': shots.length, 'aria-valuenow': 1 }).forEach(([k, v]) => strip.setAttribute(k, v));
const under = (e) => { const b = strip.getBoundingClientRect(), t = (e.clientX - b.left) / b.width * END; return Math.max(0, shots.findLastIndex((s) => t >= s.a)); };
strip.addEventListener('pointerdown', (e) => { if (e.button) return; strip.setPointerCapture(e.pointerId); go(shots[under(e)].a); });
strip.addEventListener('pointermove', (e) => { if (strip.hasPointerCapture(e.pointerId) && under(e) !== shot) go(shots[under(e)].a); });
strip.addEventListener('keydown', (e) => {
  const s = Math.max(0, shot), to = { ArrowRight: s + 1, ArrowUp: s + 1, ArrowLeft: s - 1, ArrowDown: s - 1, Home: 0, End: shots.length - 1 }[e.key];
  if (to !== undefined) go(shots[Math.max(0, Math.min(shots.length - 1, to))].a); else if (e.key === 'Enter' || e.key === ' ') toggle.click(); else return;
  e.preventDefault();
});
// Starts quietly when it comes into view, unless the visitor has already used the controls.
new IntersectionObserver(([e]) => {
  if (!e.isIntersecting) film.pause(); else if (!paused && !touched) film.play().catch(() => {});
}, { threshold: 0.35 }).observe(film);
label();

/* Reel rail */
const rail = $('.rail');
$$('.arrows button').forEach((b) => b.addEventListener('click', () => rail.scrollBy({ left: b.dataset.dir * rail.clientWidth * 0.7, behavior: calm.matches ? 'auto' : 'smooth' })));

/* Full films open on the page; without this file the link goes to Drive */
const player = $('#player'), screen = $('video', player);
$$('[data-film]').forEach((a) => a.addEventListener('click', (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || !player.showModal) return;
  e.preventDefault();
  screen.poster = `media/${a.dataset.film}.webp`;
  screen.src = `media/${a.dataset.film}.mp4`;
  player.showModal();
  screen.play().catch(() => {});
}));
player.addEventListener('close', () => { screen.pause(); screen.removeAttribute('src'); screen.load(); });
player.addEventListener('click', (e) => { if (e.target === player) player.close(); });

/* The three reels climb once, when the walnut wall comes into view */
const steps = $('.steps');
if (!calm.matches) {
  steps.classList.add('low');
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { steps.classList.remove('low'); o.disconnect(); } }, { threshold: 0.2 }).observe($('.zero'));
}

/* Stacked panels: bring a panel out from under the next one when the keyboard reaches it */
const slabs = $$('.slab');
$('.stack').addEventListener('focusin', (e) => {
  const i = slabs.findIndex((s) => s.contains(e.target));
  if (i < 0 || getComputedStyle(slabs[i]).position !== 'sticky' || !e.target.matches(':focus-visible')) return;
  const top = $('.stack').getBoundingClientRect().top + scrollY + slabs.slice(0, i).reduce((t, s) => t + s.offsetHeight + 14, 0);
  scrollTo({ top: top - 92, behavior: 'instant' });
});
