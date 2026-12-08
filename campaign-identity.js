import {worldTerritoryNames} from './world-geography.js?v=capital-v1';
// Map identity is presentation-only. Coordinates are approximate anchors in the original supplied coastline, normalized after generation.
function config(name,land,friend,foe,forest,pool=null,bounds=null){return {name,land,friend,foe,forest,pool,bounds};}
function normalizePool(pool,bounds){const [x0,y0,x1,y1]=bounds;return pool.map(([name,x,y,label,region])=>({name,x:(x-x0)/(x1-x0),y:(y-y0)/(y1-y0),label:label||name,region}));}
function fantasyPool(names){return names.map((name,i)=>({name,x:((i%5)+.5)/5,y:(Math.floor(i/5)+.5)/8,label:name.length>10?name.slice(0,8)+'.':name}));}
const configs={
  'pacific-islands':{...config('Pacific Islands','the Pacific Islands','Allied','Rival','',null,null),id:'pacific-islands'},
  "england": {
    "name": "England",
    "land": "England",
    "friend": "Saxon",
    "foe": "Norman",
    "forest": "Sherwood Forest",
    "pool": null,
    "bounds": null
  },
  "england-custom": {
    "name": "England",
    "land": "England",
    "friend": "Royalist",
    "foe": "Usurper",
    "forest": "Scottish Fort",
    "pool": [
      {
        "name": "Northumberland",
        "x": 0.5827814569536424,
        "y": 0.05056179775280899,
        "label": "Northumb."
      },
      {
        "name": "Cumberland",
        "x": 0.3973509933774834,
        "y": 0.1853932584269663,
        "label": "Cumberland"
      },
      {
        "name": "Durham",
        "x": 0.6357615894039735,
        "y": 0.19101123595505617,
        "label": "Durham"
      },
      {
        "name": "Westmorland",
        "x": 0.4966887417218543,
        "y": 0.2640449438202247,
        "label": "Westmorl."
      },
      {
        "name": "Yorkshire",
        "x": 0.6423841059602649,
        "y": 0.3595505617977528,
        "label": "Yorks."
      },
      {
        "name": "Lancashire",
        "x": 0.4370860927152318,
        "y": 0.38202247191011235,
        "label": "Lancs."
      },
      {
        "name": "Cheshire",
        "x": 0.46357615894039733,
        "y": 0.4943820224719101,
        "label": "Cheshire"
      },
      {
        "name": "Derbyshire",
        "x": 0.6158940397350994,
        "y": 0.5168539325842697,
        "label": "Derbys."
      },
      {
        "name": "Nottinghamshire",
        "x": 0.7152317880794702,
        "y": 0.5056179775280899,
        "label": "Notts."
      },
      {
        "name": "Lincolnshire",
        "x": 0.7947019867549668,
        "y": 0.4943820224719101,
        "label": "Lincs."
      },
      {
        "name": "Rutland",
        "x": 0.7417218543046358,
        "y": 0.5898876404494382,
        "label": "Rutland"
      },
      {
        "name": "Leicestershire",
        "x": 0.6754966887417219,
        "y": 0.5842696629213483,
        "label": "Leics."
      },
      {
        "name": "Staffordshire",
        "x": 0.5298013245033113,
        "y": 0.5674157303370787,
        "label": "Staffs."
      },
      {
        "name": "Shropshire",
        "x": 0.44370860927152317,
        "y": 0.5898876404494382,
        "label": "Shrops."
      },
      {
        "name": "Warwickshire",
        "x": 0.5761589403973509,
        "y": 0.6348314606741573,
        "label": "Warwicks."
      },
      {
        "name": "Worcestershire",
        "x": 0.4900662251655629,
        "y": 0.6573033707865169,
        "label": "Worcs."
      },
      {
        "name": "Herefordshire",
        "x": 0.40397350993377484,
        "y": 0.6741573033707865,
        "label": "Heref."
      },
      {
        "name": "Norfolk",
        "x": 0.9403973509933775,
        "y": 0.5898876404494382,
        "label": "Norfolk"
      },
      {
        "name": "Suffolk",
        "x": 0.9403973509933775,
        "y": 0.6741573033707865,
        "label": "Suffolk"
      },
      {
        "name": "Cambridgeshire",
        "x": 0.8278145695364238,
        "y": 0.6629213483146067,
        "label": "Cambs."
      },
      {
        "name": "Huntingdonshire",
        "x": 0.7748344370860927,
        "y": 0.6573033707865169,
        "label": "Hunts."
      },
      {
        "name": "Northamptonshire",
        "x": 0.7152317880794702,
        "y": 0.6573033707865169,
        "label": "Northants."
      },
      {
        "name": "Bedfordshire",
        "x": 0.7549668874172185,
        "y": 0.7134831460674157,
        "label": "Beds."
      },
      {
        "name": "Buckinghamshire",
        "x": 0.6887417218543046,
        "y": 0.7471910112359551,
        "label": "Bucks."
      },
      {
        "name": "Hertfordshire",
        "x": 0.7947019867549668,
        "y": 0.7528089887640449,
        "label": "Herts."
      },
      {
        "name": "Essex",
        "x": 0.8874172185430463,
        "y": 0.7471910112359551,
        "label": "Essex"
      },
      {
        "name": "Middlesex",
        "x": 0.7615894039735099,
        "y": 0.7921348314606742,
        "label": "Middx."
      },
      {
        "name": "London",
        "x": 0.8079470198675497,
        "y": 0.8033707865168539,
        "label": "London"
      },
      {
        "name": "Kent",
        "x": 0.9205298013245033,
        "y": 0.8426966292134831,
        "label": "Kent"
      },
      {
        "name": "Surrey",
        "x": 0.7748344370860927,
        "y": 0.8426966292134831,
        "label": "Surrey"
      },
      {
        "name": "Sussex",
        "x": 0.7947019867549668,
        "y": 0.8876404494382022,
        "label": "Sussex"
      },
      {
        "name": "Berkshire",
        "x": 0.6423841059602649,
        "y": 0.7921348314606742,
        "label": "Berks."
      },
      {
        "name": "Oxfordshire",
        "x": 0.6291390728476821,
        "y": 0.7247191011235955,
        "label": "Oxon."
      },
      {
        "name": "Gloucestershire",
        "x": 0.4768211920529801,
        "y": 0.7415730337078652,
        "label": "Glos."
      },
      {
        "name": "Wiltshire",
        "x": 0.5231788079470199,
        "y": 0.8202247191011236,
        "label": "Wilts."
      },
      {
        "name": "Hampshire",
        "x": 0.6423841059602649,
        "y": 0.8876404494382022,
        "label": "Hants."
      },
      {
        "name": "Dorset",
        "x": 0.45695364238410596,
        "y": 0.9044943820224719,
        "label": "Dorset"
      },
      {
        "name": "Somerset",
        "x": 0.36423841059602646,
        "y": 0.8202247191011236,
        "label": "Somerset"
      },
      {
        "name": "Devon",
        "x": 0.23841059602649006,
        "y": 0.898876404494382,
        "label": "Devon"
      },
      {
        "name": "Cornwall",
        "x": 0.07947019867549669,
        "y": 0.9606741573033708,
        "label": "Cornwall"
      }
    ],
    "bounds": null
  },
  "six-realms": {
    "name": "The Six Realms",
    "land": "the Six Realms",
    "friend": "Eldorian",
    "foe": "Valdorian",
    "forest": "Elderwood Forest",
    "pool": [
      {
        "name": "Frostmoor",
        "x": 0.1,
        "y": 0.0625,
        "label": "Frostmoor"
      },
      {
        "name": "Northwatch",
        "x": 0.3,
        "y": 0.0625,
        "label": "Northwatch"
      },
      {
        "name": "Wintercrest",
        "x": 0.5,
        "y": 0.0625,
        "label": "Wintercr."
      },
      {
        "name": "Snowmere",
        "x": 0.7,
        "y": 0.0625,
        "label": "Snowmere"
      },
      {
        "name": "Icewick",
        "x": 0.9,
        "y": 0.0625,
        "label": "Icewick"
      },
      {
        "name": "Ravenmoor",
        "x": 0.1,
        "y": 0.1875,
        "label": "Ravenmoor"
      },
      {
        "name": "Ironvale",
        "x": 0.3,
        "y": 0.1875,
        "label": "Ironvale"
      },
      {
        "name": "Stormhold",
        "x": 0.5,
        "y": 0.1875,
        "label": "Stormhold"
      },
      {
        "name": "Greyfen",
        "x": 0.7,
        "y": 0.1875,
        "label": "Greyfen"
      },
      {
        "name": "Wolfmarch",
        "x": 0.9,
        "y": 0.1875,
        "label": "Wolfmarch"
      },
      {
        "name": "Blackhaven",
        "x": 0.1,
        "y": 0.3125,
        "label": "Blackhaven"
      },
      {
        "name": "Thornwick",
        "x": 0.3,
        "y": 0.3125,
        "label": "Thornwick"
      },
      {
        "name": "Eldermere",
        "x": 0.5,
        "y": 0.3125,
        "label": "Eldermere"
      },
      {
        "name": "Oakheart",
        "x": 0.7,
        "y": 0.3125,
        "label": "Oakheart"
      },
      {
        "name": "Westmarch",
        "x": 0.9,
        "y": 0.3125,
        "label": "Westmarch"
      },
      {
        "name": "Ashenford",
        "x": 0.1,
        "y": 0.4375,
        "label": "Ashenford"
      },
      {
        "name": "King's Vale",
        "x": 0.3,
        "y": 0.4375,
        "label": "King's V."
      },
      {
        "name": "Silverwood",
        "x": 0.5,
        "y": 0.4375,
        "label": "Silverwood"
      },
      {
        "name": "Highrock",
        "x": 0.7,
        "y": 0.4375,
        "label": "Highrock"
      },
      {
        "name": "Eastwatch",
        "x": 0.9,
        "y": 0.4375,
        "label": "Eastwatch"
      },
      {
        "name": "Mistport",
        "x": 0.1,
        "y": 0.5625,
        "label": "Mistport"
      },
      {
        "name": "Briar Glen",
        "x": 0.3,
        "y": 0.5625,
        "label": "Briar Glen"
      },
      {
        "name": "Greenhollow",
        "x": 0.5,
        "y": 0.5625,
        "label": "Greenhol."
      },
      {
        "name": "Goldfield",
        "x": 0.7,
        "y": 0.5625,
        "label": "Goldfield"
      },
      {
        "name": "Stonebridge",
        "x": 0.9,
        "y": 0.5625,
        "label": "Stonebri."
      },
      {
        "name": "Duskmere",
        "x": 0.1,
        "y": 0.6875,
        "label": "Duskmere"
      },
      {
        "name": "Fairhaven",
        "x": 0.3,
        "y": 0.6875,
        "label": "Fairhaven"
      },
      {
        "name": "Ambermarch",
        "x": 0.5,
        "y": 0.6875,
        "label": "Ambermarch"
      },
      {
        "name": "Sunreach",
        "x": 0.7,
        "y": 0.6875,
        "label": "Sunreach"
      },
      {
        "name": "Redwater",
        "x": 0.9,
        "y": 0.6875,
        "label": "Redwater"
      },
      {
        "name": "Saltwick",
        "x": 0.1,
        "y": 0.8125,
        "label": "Saltwick"
      },
      {
        "name": "Stormport",
        "x": 0.3,
        "y": 0.8125,
        "label": "Stormport"
      },
      {
        "name": "Emberfall",
        "x": 0.5,
        "y": 0.8125,
        "label": "Emberfall"
      },
      {
        "name": "Willowdeep",
        "x": 0.7,
        "y": 0.8125,
        "label": "Willowdeep"
      },
      {
        "name": "Foxglade",
        "x": 0.9,
        "y": 0.8125,
        "label": "Foxglade"
      },
      {
        "name": "Brightmoor",
        "x": 0.1,
        "y": 0.9375,
        "label": "Brightmoor"
      },
      {
        "name": "Rosewood",
        "x": 0.3,
        "y": 0.9375,
        "label": "Rosewood"
      },
      {
        "name": "Dawnkeep",
        "x": 0.5,
        "y": 0.9375,
        "label": "Dawnkeep"
      },
      {
        "name": "Southreach",
        "x": 0.7,
        "y": 0.9375,
        "label": "Southreach"
      },
      {
        "name": "Suncrest",
        "x": 0.9,
        "y": 0.9375,
        "label": "Suncrest"
      }
    ],
    "bounds": null
  },
  "six-peninsulas": {
    "name": "The Six Peninsulas",
    "land": "the Six Peninsulas",
    "friend": "Aurelan",
    "foe": "Karthian",
    "forest": "Silverpine Forest",
    "pool": [
      {
        "name": "Frostcape",
        "x": 0.1,
        "y": 0.0625,
        "label": "Frostcape"
      },
      {
        "name": "Norveth",
        "x": 0.3,
        "y": 0.0625,
        "label": "Norveth"
      },
      {
        "name": "Vintera",
        "x": 0.5,
        "y": 0.0625,
        "label": "Vintera"
      },
      {
        "name": "Eisgard",
        "x": 0.7,
        "y": 0.0625,
        "label": "Eisgard"
      },
      {
        "name": "Stormreach",
        "x": 0.9,
        "y": 0.0625,
        "label": "Stormreach"
      },
      {
        "name": "Vespera",
        "x": 0.1,
        "y": 0.1875,
        "label": "Vespera"
      },
      {
        "name": "Arkenfell",
        "x": 0.3,
        "y": 0.1875,
        "label": "Arkenfell"
      },
      {
        "name": "Draevon",
        "x": 0.5,
        "y": 0.1875,
        "label": "Draevon"
      },
      {
        "name": "Velmora",
        "x": 0.7,
        "y": 0.1875,
        "label": "Velmora"
      },
      {
        "name": "Highcape",
        "x": 0.9,
        "y": 0.1875,
        "label": "Highcape"
      },
      {
        "name": "Seabourne",
        "x": 0.1,
        "y": 0.3125,
        "label": "Seabourne"
      },
      {
        "name": "Caldris",
        "x": 0.3,
        "y": 0.3125,
        "label": "Caldris"
      },
      {
        "name": "Valoria",
        "x": 0.5,
        "y": 0.3125,
        "label": "Valoria"
      },
      {
        "name": "Auremont",
        "x": 0.7,
        "y": 0.3125,
        "label": "Auremont"
      },
      {
        "name": "Eastport",
        "x": 0.9,
        "y": 0.3125,
        "label": "Eastport"
      },
      {
        "name": "Saltmere",
        "x": 0.1,
        "y": 0.4375,
        "label": "Saltmere"
      },
      {
        "name": "Brinwater",
        "x": 0.3,
        "y": 0.4375,
        "label": "Brinwater"
      },
      {
        "name": "Lunaris",
        "x": 0.5,
        "y": 0.4375,
        "label": "Lunaris"
      },
      {
        "name": "Maravelle",
        "x": 0.7,
        "y": 0.4375,
        "label": "Maravelle"
      },
      {
        "name": "Karthmere",
        "x": 0.9,
        "y": 0.4375,
        "label": "Karthmere"
      },
      {
        "name": "Wavecrest",
        "x": 0.1,
        "y": 0.5625,
        "label": "Wavecrest"
      },
      {
        "name": "Corvessa",
        "x": 0.3,
        "y": 0.5625,
        "label": "Corvessa"
      },
      {
        "name": "Dalmora",
        "x": 0.5,
        "y": 0.5625,
        "label": "Dalmora"
      },
      {
        "name": "Asteron",
        "x": 0.7,
        "y": 0.5625,
        "label": "Asteron"
      },
      {
        "name": "Silvershore",
        "x": 0.9,
        "y": 0.5625,
        "label": "Silversh."
      },
      {
        "name": "Tidewatch",
        "x": 0.1,
        "y": 0.6875,
        "label": "Tidewatch"
      },
      {
        "name": "Meridia",
        "x": 0.3,
        "y": 0.6875,
        "label": "Meridia"
      },
      {
        "name": "Solvara",
        "x": 0.5,
        "y": 0.6875,
        "label": "Solvara"
      },
      {
        "name": "Rivessa",
        "x": 0.7,
        "y": 0.6875,
        "label": "Rivessa"
      },
      {
        "name": "Cape Veyra",
        "x": 0.9,
        "y": 0.6875,
        "label": "Cape Veyra"
      },
      {
        "name": "Windharbor",
        "x": 0.1,
        "y": 0.8125,
        "label": "Windharbor"
      },
      {
        "name": "Ostara",
        "x": 0.3,
        "y": 0.8125,
        "label": "Ostara"
      },
      {
        "name": "Sundara",
        "x": 0.5,
        "y": 0.8125,
        "label": "Sundara"
      },
      {
        "name": "Belmora",
        "x": 0.7,
        "y": 0.8125,
        "label": "Belmora"
      },
      {
        "name": "Pearl Coast",
        "x": 0.9,
        "y": 0.8125,
        "label": "Pearl Co."
      },
      {
        "name": "Azure Bay",
        "x": 0.1,
        "y": 0.9375,
        "label": "Azure Bay"
      },
      {
        "name": "Sunspire",
        "x": 0.3,
        "y": 0.9375,
        "label": "Sunspire"
      },
      {
        "name": "Rosavelle",
        "x": 0.5,
        "y": 0.9375,
        "label": "Rosavelle"
      },
      {
        "name": "Goldhaven",
        "x": 0.7,
        "y": 0.9375,
        "label": "Goldhaven"
      },
      {
        "name": "Southcape",
        "x": 0.9,
        "y": 0.9375,
        "label": "Southcape"
      }
    ],
    "bounds": null
  },
  "united-states": {
    "name": "American Revolution",
    "land": "the United States",
    "friend": "Patriot",
    "foe": "Loyalist",
    "forest": "Oneida Longhouse",
    "pool": [
      {
        "name": "Washington",
        "x": 0.08888888888888889,
        "y": 0.06030150753768844,
        "label": "WA"
      },
      {
        "name": "Oregon",
        "x": 0.07301587301587302,
        "y": 0.16080402010050251,
        "label": "OR"
      },
      {
        "name": "California",
        "x": 0.06349206349206349,
        "y": 0.4120603015075377,
        "label": "CA"
      },
      {
        "name": "Nevada",
        "x": 0.1365079365079365,
        "y": 0.36683417085427134,
        "label": "NV"
      },
      {
        "name": "Idaho",
        "x": 0.19682539682539682,
        "y": 0.16080402010050251,
        "label": "ID"
      },
      {
        "name": "Montana",
        "x": 0.30158730158730157,
        "y": 0.09045226130653267,
        "label": "MT"
      },
      {
        "name": "Wyoming",
        "x": 0.3047619047619048,
        "y": 0.24623115577889448,
        "label": "WY"
      },
      {
        "name": "Utah",
        "x": 0.2253968253968254,
        "y": 0.39195979899497485,
        "label": "UT"
      },
      {
        "name": "Colorado",
        "x": 0.3396825396825397,
        "y": 0.4120603015075377,
        "label": "CO"
      },
      {
        "name": "Arizona",
        "x": 0.20634920634920634,
        "y": 0.5879396984924623,
        "label": "AZ"
      },
      {
        "name": "New Mexico",
        "x": 0.32063492063492066,
        "y": 0.6030150753768844,
        "label": "NM"
      },
      {
        "name": "North Dakota",
        "x": 0.4253968253968254,
        "y": 0.15577889447236182,
        "label": "ND"
      },
      {
        "name": "South Dakota",
        "x": 0.42857142857142855,
        "y": 0.2613065326633166,
        "label": "SD"
      },
      {
        "name": "Nebraska",
        "x": 0.4444444444444444,
        "y": 0.37185929648241206,
        "label": "NE"
      },
      {
        "name": "Kansas",
        "x": 0.45396825396825397,
        "y": 0.4824120603015075,
        "label": "KS"
      },
      {
        "name": "Oklahoma",
        "x": 0.4603174603174603,
        "y": 0.592964824120603,
        "label": "OK"
      },
      {
        "name": "Texas",
        "x": 0.45714285714285713,
        "y": 0.7587939698492462,
        "label": "TX"
      },
      {
        "name": "Minnesota",
        "x": 0.5428571428571428,
        "y": 0.1708542713567839,
        "label": "MN"
      },
      {
        "name": "Iowa",
        "x": 0.5428571428571428,
        "y": 0.3768844221105528,
        "label": "IA"
      },
      {
        "name": "Missouri",
        "x": 0.5682539682539682,
        "y": 0.49246231155778897,
        "label": "MO"
      },
      {
        "name": "Arkansas",
        "x": 0.580952380952381,
        "y": 0.6130653266331658,
        "label": "AR"
      },
      {
        "name": "Louisiana",
        "x": 0.580952380952381,
        "y": 0.7738693467336684,
        "label": "LA"
      },
      {
        "name": "Wisconsin",
        "x": 0.6095238095238096,
        "y": 0.2562814070351759,
        "label": "WI"
      },
      {
        "name": "Illinois",
        "x": 0.6317460317460317,
        "y": 0.41708542713567837,
        "label": "IL"
      },
      {
        "name": "Michigan",
        "x": 0.692063492063492,
        "y": 0.24623115577889448,
        "label": "MI"
      },
      {
        "name": "Indiana",
        "x": 0.6857142857142857,
        "y": 0.4321608040201005,
        "label": "IN"
      },
      {
        "name": "Ohio",
        "x": 0.7428571428571429,
        "y": 0.4020100502512563,
        "label": "OH"
      },
      {
        "name": "Kentucky",
        "x": 0.707936507936508,
        "y": 0.5175879396984925,
        "label": "KY"
      },
      {
        "name": "Tennessee",
        "x": 0.6984126984126984,
        "y": 0.5829145728643216,
        "label": "TN"
      },
      {
        "name": "Mississippi",
        "x": 0.6444444444444445,
        "y": 0.7035175879396985,
        "label": "MS"
      },
      {
        "name": "Alabama",
        "x": 0.6952380952380952,
        "y": 0.7085427135678392,
        "label": "AL"
      },
      {
        "name": "Georgia",
        "x": 0.7619047619047619,
        "y": 0.7035175879396985,
        "label": "GA"
      },
      {
        "name": "Florida",
        "x": 0.8063492063492064,
        "y": 0.9095477386934674,
        "label": "FL"
      },
      {
        "name": "South Carolina",
        "x": 0.8285714285714286,
        "y": 0.6633165829145728,
        "label": "SC"
      },
      {
        "name": "North Carolina",
        "x": 0.8507936507936508,
        "y": 0.5879396984924623,
        "label": "NC"
      },
      {
        "name": "Virginia",
        "x": 0.8698412698412699,
        "y": 0.4824120603015075,
        "label": "VA"
      },
      {
        "name": "West Virginia",
        "x": 0.8,
        "y": 0.46733668341708545,
        "label": "WV"
      },
      {
        "name": "Pennsylvania",
        "x": 0.8571428571428571,
        "y": 0.34673366834170855,
        "label": "PA"
      },
      {
        "name": "New York",
        "x": 0.8920634920634921,
        "y": 0.23618090452261306,
        "label": "NY"
      },
      {
        "name": "Maine",
        "x": 0.9650793650793651,
        "y": 0.12060301507537688,
        "label": "ME"
      },
      {
        "name": "Vermont",
        "x": 0.9174603174603174,
        "y": 0.19095477386934673,
        "label": "VT"
      },
      {
        "name": "New Hampshire",
        "x": 0.9428571428571428,
        "y": 0.20100502512562815,
        "label": "NH"
      },
      {
        "name": "Massachusetts",
        "x": 0.9523809523809523,
        "y": 0.2613065326633166,
        "label": "MA"
      },
      {
        "name": "Rhode Island",
        "x": 0.9650793650793651,
        "y": 0.2914572864321608,
        "label": "RI"
      },
      {
        "name": "Connecticut",
        "x": 0.926984126984127,
        "y": 0.2914572864321608,
        "label": "CT"
      },
      {
        "name": "New Jersey",
        "x": 0.9111111111111111,
        "y": 0.36180904522613067,
        "label": "NJ"
      },
      {
        "name": "Delaware",
        "x": 0.8984126984126984,
        "y": 0.4120603015075377,
        "label": "DE"
      },
      {
        "name": "Maryland",
        "x": 0.873015873015873,
        "y": 0.41708542713567837,
        "label": "MD"
      }
    ],
    "bounds": null
  },
  "known-world": {
    "name": "The Known World",
    "land": "the Known World",
    "friend": "Sovereign",
    "foe": "Imperialist",
    "forest": "Indian Ocean",
    "pool": [
      {
        "name": "Canada",
        "x": 0.16304347826086957,
        "y": 0.16666666666666666,
        "label": "Canada",
        "region": "NA"
      },
      {
        "name": "United States",
        "x": 0.15760869565217392,
        "y": 0.3333333333333333,
        "label": "USA",
        "region": "NA"
      },
      {
        "name": "Mexico",
        "x": 0.14130434782608695,
        "y": 0.45652173913043476,
        "label": "Mexico",
        "region": "NA"
      },
      {
        "name": "Guatemala",
        "x": 0.20652173913043478,
        "y": 0.5434782608695652,
        "label": "Guatemala",
        "region": "NA"
      },
      {
        "name": "Cuba",
        "x": 0.2717391304347826,
        "y": 0.4927536231884058,
        "label": "Cuba",
        "region": "NA"
      },
      {
        "name": "Honduras",
        "x": 0.23369565217391305,
        "y": 0.5652173913043478,
        "label": "Honduras",
        "region": "NA"
      },
      {
        "name": "Colombia",
        "x": 0.20108695652173914,
        "y": 0.6304347826086957,
        "label": "Colombia",
        "region": "SA"
      },
      {
        "name": "Peru",
        "x": 0.20108695652173914,
        "y": 0.7318840579710145,
        "label": "Peru",
        "region": "SA"
      },
      {
        "name": "Brazil",
        "x": 0.28804347826086957,
        "y": 0.7101449275362319,
        "label": "Brazil",
        "region": "SA"
      },
      {
        "name": "Argentina",
        "x": 0.24456521739130435,
        "y": 0.8768115942028986,
        "label": "Argentina",
        "region": "SA"
      },
      {
        "name": "Chile",
        "x": 0.20652173913043478,
        "y": 0.8913043478260869,
        "label": "Chile",
        "region": "SA"
      },
      {
        "name": "United Kingdom",
        "x": 0.4673913043478261,
        "y": 0.2608695652173913,
        "label": "UK",
        "region": "EU"
      },
      {
        "name": "France",
        "x": 0.5108695652173914,
        "y": 0.3188405797101449,
        "label": "France",
        "region": "EU"
      },
      {
        "name": "Spain",
        "x": 0.45652173913043476,
        "y": 0.3695652173913043,
        "label": "Spain",
        "region": "EU"
      },
      {
        "name": "Germany",
        "x": 0.5543478260869565,
        "y": 0.2753623188405797,
        "label": "Germany",
        "region": "EU"
      },
      {
        "name": "Italy",
        "x": 0.5652173913043478,
        "y": 0.34782608695652173,
        "label": "Italy",
        "region": "EU"
      },
      {
        "name": "Norway",
        "x": 0.5543478260869565,
        "y": 0.13768115942028986,
        "label": "Norway",
        "region": "EU"
      },
      {
        "name": "Poland",
        "x": 0.6032608695652174,
        "y": 0.26811594202898553,
        "label": "Poland",
        "region": "EU"
      },
      {
        "name": "Ukraine",
        "x": 0.657608695652174,
        "y": 0.2898550724637681,
        "label": "Ukraine",
        "region": "EU"
      },
      {
        "name": "Morocco",
        "x": 0.43478260869565216,
        "y": 0.463768115942029,
        "label": "Morocco",
        "region": "AF"
      },
      {
        "name": "Algeria",
        "x": 0.4782608695652174,
        "y": 0.5,
        "label": "Algeria",
        "region": "AF"
      },
      {
        "name": "Egypt",
        "x": 0.5652173913043478,
        "y": 0.4782608695652174,
        "label": "Egypt",
        "region": "AF"
      },
      {
        "name": "Nigeria",
        "x": 0.483695652173913,
        "y": 0.572463768115942,
        "label": "Nigeria",
        "region": "AF"
      },
      {
        "name": "Ethiopia",
        "x": 0.5706521739130435,
        "y": 0.6159420289855072,
        "label": "Ethiopia",
        "region": "AF"
      },
      {
        "name": "Kenya",
        "x": 0.5652173913043478,
        "y": 0.6739130434782609,
        "label": "Kenya",
        "region": "AF"
      },
      {
        "name": "Congo",
        "x": 0.5,
        "y": 0.6594202898550725,
        "label": "Congo",
        "region": "AF"
      },
      {
        "name": "South Africa",
        "x": 0.5163043478260869,
        "y": 0.8188405797101449,
        "label": "S. Africa",
        "region": "AF"
      },
      {
        "name": "Russia",
        "x": 0.8260869565217391,
        "y": 0.10869565217391304,
        "label": "Russia",
        "region": "AS"
      },
      {
        "name": "Turkey",
        "x": 0.6358695652173914,
        "y": 0.38405797101449274,
        "label": "Turkey",
        "region": "AS"
      },
      {
        "name": "Saudi Arabia",
        "x": 0.6521739130434783,
        "y": 0.5072463768115942,
        "label": "Arabia",
        "region": "AS"
      },
      {
        "name": "Iran",
        "x": 0.6956521739130435,
        "y": 0.43478260869565216,
        "label": "Iran",
        "region": "AS"
      },
      {
        "name": "Kazakhstan",
        "x": 0.7228260869565217,
        "y": 0.30434782608695654,
        "label": "Kazakh.",
        "region": "AS"
      },
      {
        "name": "India",
        "x": 0.7608695652173914,
        "y": 0.47101449275362317,
        "label": "India",
        "region": "AS"
      },
      {
        "name": "Pakistan",
        "x": 0.7282608695652174,
        "y": 0.4057971014492754,
        "label": "Pakistan",
        "region": "AS"
      },
      {
        "name": "China",
        "x": 0.8478260869565217,
        "y": 0.32608695652173914,
        "label": "China",
        "region": "AS"
      },
      {
        "name": "Mongolia",
        "x": 0.8369565217391305,
        "y": 0.2318840579710145,
        "label": "Mongolia",
        "region": "AS"
      },
      {
        "name": "Japan",
        "x": 0.9510869565217391,
        "y": 0.35507246376811596,
        "label": "Japan",
        "region": "AS"
      },
      {
        "name": "Thailand",
        "x": 0.842391304347826,
        "y": 0.5217391304347826,
        "label": "Thailand",
        "region": "AS"
      },
      {
        "name": "Australia",
        "x": 0.8913043478260869,
        "y": 0.8188405797101449,
        "label": "Australia",
        "region": "OC"
      },
      {
        "name": "New Zealand",
        "x": 0.9565217391304348,
        "y": 0.9420289855072463,
        "label": "N. Zealand",
        "region": "OC"
      }
    ],
    "bounds": null
  },
  "random": {
    "name": "The Shattered Kingdom",
    "land": "the Shattered Kingdom",
    "friend": "Alderan",
    "foe": "Dravarian",
    "forest": "Wildwood Forest",
    "pool": [
      {
        "name": "Frostfell",
        "x": 0.1,
        "y": 0.0625,
        "label": "Frostfell"
      },
      {
        "name": "Northhold",
        "x": 0.3,
        "y": 0.0625,
        "label": "Northhold"
      },
      {
        "name": "Wintermere",
        "x": 0.5,
        "y": 0.0625,
        "label": "Wintermere"
      },
      {
        "name": "Rimewatch",
        "x": 0.7,
        "y": 0.0625,
        "label": "Rimewatch"
      },
      {
        "name": "Snowcrest",
        "x": 0.9,
        "y": 0.0625,
        "label": "Snowcrest"
      },
      {
        "name": "Ravenkeep",
        "x": 0.1,
        "y": 0.1875,
        "label": "Ravenkeep"
      },
      {
        "name": "Ironmarch",
        "x": 0.3,
        "y": 0.1875,
        "label": "Ironmarch"
      },
      {
        "name": "Greystone",
        "x": 0.5,
        "y": 0.1875,
        "label": "Greystone"
      },
      {
        "name": "Wolfvale",
        "x": 0.7,
        "y": 0.1875,
        "label": "Wolfvale"
      },
      {
        "name": "Thornhold",
        "x": 0.9,
        "y": 0.1875,
        "label": "Thornhold"
      },
      {
        "name": "Blackport",
        "x": 0.1,
        "y": 0.3125,
        "label": "Blackport"
      },
      {
        "name": "Elderwood",
        "x": 0.3,
        "y": 0.3125,
        "label": "Elderwood"
      },
      {
        "name": "Oakmere",
        "x": 0.5,
        "y": 0.3125,
        "label": "Oakmere"
      },
      {
        "name": "Kingsrest",
        "x": 0.7,
        "y": 0.3125,
        "label": "Kingsrest"
      },
      {
        "name": "Eastmarch",
        "x": 0.9,
        "y": 0.3125,
        "label": "Eastmarch"
      },
      {
        "name": "Ashford",
        "x": 0.1,
        "y": 0.4375,
        "label": "Ashford"
      },
      {
        "name": "Silvervale",
        "x": 0.3,
        "y": 0.4375,
        "label": "Silvervale"
      },
      {
        "name": "Highmere",
        "x": 0.5,
        "y": 0.4375,
        "label": "Highmere"
      },
      {
        "name": "Greenwick",
        "x": 0.7,
        "y": 0.4375,
        "label": "Greenwick"
      },
      {
        "name": "Brightwatch",
        "x": 0.9,
        "y": 0.4375,
        "label": "Brightwa."
      },
      {
        "name": "Mistwick",
        "x": 0.1,
        "y": 0.5625,
        "label": "Mistwick"
      },
      {
        "name": "Briarwood",
        "x": 0.3,
        "y": 0.5625,
        "label": "Briarwood"
      },
      {
        "name": "Greenfell",
        "x": 0.5,
        "y": 0.5625,
        "label": "Greenfell"
      },
      {
        "name": "Goldmere",
        "x": 0.7,
        "y": 0.5625,
        "label": "Goldmere"
      },
      {
        "name": "Stonecross",
        "x": 0.9,
        "y": 0.5625,
        "label": "Stonecross"
      },
      {
        "name": "Duskwood",
        "x": 0.1,
        "y": 0.6875,
        "label": "Duskwood"
      },
      {
        "name": "Fairmead",
        "x": 0.3,
        "y": 0.6875,
        "label": "Fairmead"
      },
      {
        "name": "Amberhold",
        "x": 0.5,
        "y": 0.6875,
        "label": "Amberhold"
      },
      {
        "name": "Sunvale",
        "x": 0.7,
        "y": 0.6875,
        "label": "Sunvale"
      },
      {
        "name": "Redmarch",
        "x": 0.9,
        "y": 0.6875,
        "label": "Redmarch"
      },
      {
        "name": "Saltport",
        "x": 0.1,
        "y": 0.8125,
        "label": "Saltport"
      },
      {
        "name": "Stormbay",
        "x": 0.3,
        "y": 0.8125,
        "label": "Stormbay"
      },
      {
        "name": "Emberwick",
        "x": 0.5,
        "y": 0.8125,
        "label": "Emberwick"
      },
      {
        "name": "Willowmere",
        "x": 0.7,
        "y": 0.8125,
        "label": "Willowmere"
      },
      {
        "name": "Foxwood",
        "x": 0.9,
        "y": 0.8125,
        "label": "Foxwood"
      },
      {
        "name": "Brightfall",
        "x": 0.1,
        "y": 0.9375,
        "label": "Brightfall"
      },
      {
        "name": "Rosevale",
        "x": 0.3,
        "y": 0.9375,
        "label": "Rosevale"
      },
      {
        "name": "Dawnwatch",
        "x": 0.5,
        "y": 0.9375,
        "label": "Dawnwatch"
      },
      {
        "name": "Southhold",
        "x": 0.7,
        "y": 0.9375,
        "label": "Southhold"
      },
      {
        "name": "Sunhaven",
        "x": 0.9,
        "y": 0.9375,
        "label": "Sunhaven"
      }
    ],
    "bounds": null
  }
};
// Generated kingdoms share England's factions and forest, but keep fictional geography.
// Preserve the existing identity for user-uploaded outlines and unknown custom maps.
const uploadedRandomConfig=configs.random;
configs.random={...uploadedRandomConfig,name:'Thy Kingdom',land:'the kingdom',friend:'Saxon',foe:'Norman',forest:'Sherwood Forest'};
function campaignConfig(id){return id==='uploaded-random'?uploadedRandomConfig:configs[id]||uploadedRandomConfig;}
// Pacific display vocabulary only; engine and storage keep their original keys.
export function pacificCopy(value){
 const words={troop:'warrior',troops:'warriors',soldier:'fighter',soldiers:'fighters',knight:'elite warrior',knights:'elite warriors',catapult:'war canoe',catapults:'war canoes',army:'warband',armies:'warbands',stronghold:'chiefdom',strongholds:'chiefdoms',castle:'fort',castles:'forts',garrison:'defenders',garrisons:'defenders',garrisoned:'stationed',garrisoning:'stationing',lord:'chief',lords:'chiefs',vassal:'recruit',vassals:'recruits',province:'territory',provinces:'territories',gold:'wealth',tax:'tribute',taxes:'tribute',bombard:'ranged attack'};
 const keepCase=(m,v)=>m===m.toUpperCase()?v.toUpperCase():m[0]===m[0].toUpperCase()?v[0].toUpperCase()+v.slice(1):v;
 return String(value)
  .replace(/\bRoyal Accounts\b/gi,m=>m===m.toUpperCase()?'CHIEFDOM ACCOUNTS':m[0]===m[0].toUpperCase()?'Chiefdom Accounts':'chiefdom accounts')
  .replace(/\bGold\s*\/\s*month\b/gi,m=>keepCase(m,'monthly tribute'))
  .replace(/\bBombard\b/g,'Ranged Attack')
  .replace(/\b(?:a\s+)?(\d+)[ -]soldiers?\s+garrison\b/gi,(m,n)=>n+' '+(n==='1'?'defender':'defenders'))
  .replace(/\b(troops?|soldiers?|knights?|catapults?|army|armies|strongholds?|castles?|garrison(?:s|ed|ing)?|lords?|vassals?|provinces?|gold|tax(?:es)?|bombard)\b/gi,m=>keepCase(m,words[m.toLowerCase()]))
  .replace(/\ban (warband|fighter|war canoe|chiefdom|fort)\b/gi,(m,n)=>(m[0]==='A'?'A':'a')+' '+n)
  .replace(/\ba (elite warrior)\b/gi,(m,n)=>(m[0]==='A'?'An':'an')+' '+n)
  .replace(/\b1 (fighters|elite warriors|war canoes|warriors|defenders|recruits)\b/gi,(m,n)=>'1 '+n.slice(0,-1));
}
export function pacificSummary(army){
 return [[army.soldiers,'fighter'],[army.knights,'elite warrior'],[army.catapults,'war canoe']].map(([n,label])=>n+' '+label+(n===1?'':'s')).join(' / ');
}
function campaignText(value,cfg){
 let s=String(value);
 if(cfg===configs.england)return s;
 const f=cfg.friend,e=cfg.foe,forest=cfg.forest;
 s=s.replace(/\bSherwood Forest\b/g,forest).replace(/\bSherwood\b/g,forest.replace(/ Forest$/,''));
 s=s.replace(/\bSaxons\b/g,f+'s').replace(/\bNormans\b/g,e+'s').replace(/\bSaxon\b/g,f).replace(/\bNorman\b/g,e);
 s=s.replace(/\bEngland\b/g,(_,offset,whole)=>offset===0||/[.!?]\s*$/.test(whole.slice(0,offset))?cfg.name:cfg.land);
 s=s.replace(/\bA (Imperialist|Eldorian|Aurelan|Alderan)\b/g,'An $1').replace(/\ba (Imperialist|Eldorian|Aurelan|Alderan)\b/g,'an $1');
 return cfg.id==='pacific-islands'?pacificCopy(s):s;
}
function minimumAssignment(cost){
 const n=cost.length,m=cost[0]?.length||0;if(!n)return [];if(n>m)throw Error('Not enough unique territory names.');
 const u=Array(n+1).fill(0),v=Array(m+1).fill(0),p=Array(m+1).fill(0),way=Array(m+1).fill(0);
 for(let i=1;i<=n;i++){p[0]=i;let j0=0;const min=Array(m+1).fill(Infinity),used=Array(m+1).fill(false);
  do{used[j0]=true;const i0=p[j0];let delta=Infinity,j1=0;
   for(let j=1;j<=m;j++)if(!used[j]){const cur=cost[i0-1][j-1]-u[i0]-v[j];if(cur<min[j]){min[j]=cur;way[j]=j0;}if(min[j]<delta){delta=min[j];j1=j;}}
   for(let j=0;j<=m;j++)if(used[j]){u[p[j]]+=delta;v[j]-=delta;}else min[j]-=delta;
   j0=j1;
  }while(p[j0]!==0);
  do{const j1=way[j0];p[j0]=p[j1];j0=j1;}while(j0);
 }
 const ans=Array(n);for(let j=1;j<=m;j++)if(p[j])ans[p[j]-1]=j-1;return ans;
}
function territoryNames(map,cfg){
 if(map?.identityId==='pacific-islands')return map.territoryNames;
 if(!map||!cfg.pool)return {};
 if(cfg===configs['known-world'])return worldTerritoryNames(map,minimumAssignment);
 const stats=new Map();let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;
 for(let i=0;i<map.cells.length;i++){const id=map.cells[i];if(!id)continue;const x=i%map.w,y=Math.floor(i/map.w);x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);let t=stats.get(id);if(!t)stats.set(id,t=[0,0,0]);t[0]+=x;t[1]+=y;t[2]++;}
 const points=[...stats].sort((a,b)=>a[0]-b[0]).map(([id,[x,y,n]])=>({id,x:(x/n-x0)/Math.max(1,x1-x0),y:(y/n-y0)/Math.max(1,y1-y0)}));
 const d=(a,b)=>(a.x-b.x)**2+(a.y-b.y)**2;
 const cost=points.map(pt=>{const nearest=cfg.pool.reduce((a,b)=>d(pt,a)<=d(pt,b)?a:b);return cfg.pool.map(place=>d(pt,place)+(place.region&&place.region!==nearest.region?0.10:0));});
 const assigned=minimumAssignment(cost);return Object.fromEntries(points.map((pt,i)=>[pt.id,cfg.pool[assigned[i]]]));
}
export {campaignConfig,campaignText,minimumAssignment,territoryNames};
