// Approximate geography atlas calibrated to the hand-drawn Known World coastline.
// Coordinates use the original 213 x 232 land grid, NOT a conventional world projection.
// Reference catchments are deliberately approximate; they are used for naming only.
// The whole generated territory footprint is scored against overlapping geographic areas.
const DATA = {
NA: `Canada|43,99|North Canada;53,96;36,105
United States|45,116|;50,119;38,115
Mexico|45,131
Guatemala|51,140
Belize|54,139
Honduras|56,141
El Salvador|53,142
Nicaragua|56,143
Costa Rica|58,145
Panama|60,146
Cuba|66,132
Haiti|70,134
Dominican Republic|73,134
Jamaica|67,136
Bahamas|69,128`,
SA: `Colombia|59,150
Venezuela|69,150
Ecuador|55,156
Peru|56,164
Brazil|68,166|;73,158;66,173
Bolivia|62,172
Paraguay|67,177
Uruguay|65,184
Argentina|60,189|;59,196
Chile|55,184|;55,194
Guyana|72,151
Suriname|75,153`,
EU: `Iceland|99,96
Ireland|100,105
United Kingdom|105,104
Portugal|96,116
Spain|102,116
France|109,111
Belgium|113,108
Netherlands|114,106
Luxembourg|114,109
Germany|118,106
Switzerland|116,111
Austria|121,110
Italy|120,116
Denmark|117,101
Norway|119,92|;117,87
Sweden|124,95
Finland|130,92
Estonia|131,100
Latvia|131,102
Lithuania|130,104
Poland|126,106
Czechia|123,108
Slovakia|127,110
Hungary|127,112
Slovenia|122,113
Croatia|125,115
Bosnia and Herzegovina|127,116
Serbia|130,116
Montenegro|128,118
Albania|129,120
North Macedonia|132,119
Greece|132,122
Bulgaria|135,118
Romania|135,114
Moldova|138,112
Ukraine|139,108
Belarus|135,103`,
AF: `Morocco|96,129
Algeria|103,133
Tunisia|109,129
Libya|114,134
Egypt|122,134
Mauritania|96,139
Mali|104,142
Niger|112,142
Chad|119,143
Sudan|125,143
Eritrea|128,147
Djibouti|129,149
Somalia|130,153
Senegal|94,145
Gambia|94,146
Guinea-Bissau|95,148
Guinea|97,149
Sierra Leone|98,151
Liberia|100,152
Ivory Coast|103,151
Burkina Faso|106,147
Ghana|107,152
Togo|109,152
Benin|111,151
Nigeria|114,151
Cameroon|116,155
Central African Republic|120,153
South Sudan|124,151
Ethiopia|128,152
Equatorial Guinea|114,158
Gabon|115,160
Republic of the Congo|118,160
Democratic Republic of the Congo|121,162
Uganda|125,158
Kenya|128,160
Rwanda|124,161
Burundi|124,163
Tanzania|126,165
Angola|114,168
Zambia|120,170
Malawi|125,171
Mozambique|124,175
Zimbabwe|119,175
Namibia|113,174
Botswana|117,177
South Africa|113,180
Lesotho|117,181
Eswatini|121,179
Madagascar|129,178`,
AS: `Russia|159,82|;139,88;173,77;188,80;197,78;156,98
Turkey|139,119
Georgia|143,115
Armenia|145,118
Azerbaijan|148,117
Cyprus|135,124
Syria|141,124
Lebanon|139,127
Israel|139,130
Palestine|140,129
Jordan|142,130
Iraq|146,126
Saudi Arabia|147,137
Kuwait|150,132
Bahrain|152,136
Qatar|153,137
United Arab Emirates|154,139
Oman|156,141
Yemen|150,143
Iran|153,124
Afghanistan|158,121
Pakistan|161,129
India|165,133|;165,140
Nepal|166,125
Bhutan|169,125
Bangladesh|169,130
Sri Lanka|165,147
Kazakhstan|155,107
Uzbekistan|151,113
Turkmenistan|149,117
Kyrgyzstan|160,113
Tajikistan|158,116
Mongolia|174,102
China|179,116|;167,114;185,123
North Korea|188,115
South Korea|189,120
Japan|195,111
Taiwan|191,129
Myanmar|173,134
Thailand|176,139
Laos|178,134
Cambodia|179,141
Vietnam|182,137
Malaysia|177,148
Singapore|179,151
Indonesia|181,155|;172,153;190,158
Brunei|187,151
Philippines|192,141
Timor-Leste|191,159`,
OC: `Australia|181,176|;171,180;189,178;188,169
Papua New Guinea|192,157
New Zealand|195,188`
};
// Major regions are overlapping reference areas, not exclusive political units.
// Rectangles are clipped to the calibrated continent and original land outline.
const REGIONS = [
['Greenland','NA',65,63,107,94],['Northern Greenland','NA',65,63,107,78],['Southern Greenland','NA',65,78,107,94],['Western Greenland','NA',65,63,85,94],['Eastern Greenland','NA',85,63,107,94],
['Northern Canada','NA',32,76,65,102],['Western Canada','NA',30,89,46,110],['Eastern Canada','NA',46,89,78,110],
['Central Canada','NA',39,88,57,108],['Canadian Arctic','NA',45,76,65,97],['Pacific Northwest','NA',32,103,42,118],
['Western United States','NA',32,104,45,129],['Eastern United States','NA',47,105,66,128],['Central United States','NA',40,107,55,128],
['New England','NA',55,105,67,114],['Great Lakes','NA',45,103,60,116],['Midwest','NA',41,107,56,119],['Great Plains','NA',38,106,49,126],['Southwest','NA',33,116,47,129],['Southeast','NA',48,116,61,129],['Rocky Mountains','NA',34,103,44,123],['Southern Plains','NA',41,116,52,128],
['Central America','NA',47,135,65,147],['Caribbean','NA',63,124,80,144],['Northern Mexico','NA',34,123,53,135],['Southern Mexico','NA',44,132,55,141],
['Northern South America','SA',48,145,80,160],['Andes','SA',49,148,59,188],['Amazonia','SA',54,153,82,174],['Northern Brazil','SA',60,150,82,166],['Southern Brazil','SA',60,166,80,182],['Patagonia','SA',52,180,68,202],['Southern Cone','SA',52,173,76,202],
['British Isles','EU',94,98,110,111],['Scandinavia','EU',112,80,134,104],['Northern Europe','EU',109,81,135,106],['Western Europe','EU',94,101,122,119],['Central Europe','EU',112,100,132,116],['Eastern Europe','EU',127,98,144,120],['Southern Europe','EU',97,110,139,126],['Iberia','EU',94,111,109,122],['Balkans','EU',123,111,138,125],['Baltic States','EU',128,98,136,106],
['North Africa','AF',90,123,131,143],['West Africa','AF',90,138,115,158],['East Africa','AF',120,141,134,173],['Central Africa','AF',107,143,126,168],['Southern Africa','AF',105,164,129,186],['Sahara','AF',94,129,128,147],['Sahel','AF',94,140,128,152],['Horn of Africa','AF',124,143,135,159],['Congo Basin','AF',110,153,126,168],
['Siberia','AS',139,63,202,104],['Western Siberia','AS',136,65,157,105],['Central Siberia','AS',154,64,178,104],['Eastern Siberia','AS',176,64,202,107],['Russian Far East','AS',186,65,203,112],['Western Russia','AS',130,75,150,109],
['Central Asia','AS',145,99,168,121],['East Asia','AS',165,98,203,134],['South Asia','AS',154,119,174,149],['Southeast Asia','AS',170,130,201,162],['Middle East','AS',133,115,157,145],['Arabian Peninsula','AS',140,131,157,146],['Anatolia','AS',134,114,146,123],['Caucasus','AS',139,108,151,120],['Northern China','AS',166,101,189,117],['Southern China','AS',168,117,191,132],['Western China','AS',158,107,173,125],['Eastern China','AS',178,108,192,130],['Tibet','AS',162,119,173,128],['Northern India','AS',158,123,172,135],['Southern India','AS',160,135,171,148],['Indochina','AS',170,130,185,150],['Malay Archipelago','AS',168,147,202,163],
['Western Australia','OC',163,165,181,191],['Eastern Australia','OC',180,163,202,192],['Northern Australia','OC',165,162,199,177],['Southern Australia','OC',164,176,202,192],['Queensland','OC',185,163,201,178],['New South Wales','OC',185,175,201,185],['Victoria','OC',180,182,193,191],['South Australia','OC',175,174,187,187],
['Quebec','NA',49,94,69,110],['Ontario','NA',43,96,55,110],['British Columbia','NA',29,90,43,110],['Alberta','NA',39,91,47,108],['Manitoba','NA',46,90,54,106],['Saskatchewan','NA',43,90,50,107],['Yukon','NA',29,76,43,94],['Nunavut','NA',42,76,65,94],['Newfoundland','NA',63,101,79,112]
];
// All 50 states, with compact local anchors in the drawn continental US.
// Hawaii is retained in the library but explicitly unavailable on this coastline.
const STATES=`Washington,35,107;Oregon,35,111;California,34,119;Nevada,38,117;Idaho,39,110;Montana,43,108;Wyoming,43,113;Utah,41,118;Colorado,45,118;Arizona,39,124;New Mexico,44,124;North Dakota,47,108;South Dakota,47,112;Nebraska,48,116;Kansas,48,119;Oklahoma,48,122;Texas,47,127;Minnesota,51,108;Iowa,51,114;Missouri,52,118;Arkansas,52,122;Louisiana,52,126;Wisconsin,54,110;Illinois,54,116;Michigan,57,109;Indiana,56,116;Ohio,58,115;Kentucky,57,119;Tennessee,56,122;Mississippi,54,125;Alabama,57,125;Georgia,59,124;Florida,60,129;South Carolina,61,122;North Carolina,62,119;Virginia,62,116;West Virginia,60,117;Pennsylvania,61,113;New York,63,109;Maine,67,106;Vermont,64,108;New Hampshire,66,108;Massachusetts,66,111;Rhode Island,66,112;Connecticut,65,113;New Jersey,64,114;Delaware,64,116;Maryland,63,116;Alaska,25,85;Hawaii,-999,-999`;
const CITIES = {
NA:`Vancouver,34,103;Seattle,35,107;Portland,35,111;San Francisco,34,117;Los Angeles,35,122;San Diego,36,124;Phoenix,39,123;Las Vegas,38,118;Denver,45,116;Dallas,48,124;Houston,49,127;Austin,47,126;Chicago,54,114;Detroit,57,112;Minneapolis,51,109;St. Louis,52,118;Kansas City,49,117;New Orleans,53,127;Atlanta,58,123;Miami,60,130;Washington DC,63,116;Philadelphia,63,114;New York City,64,112;Boston,66,110;Toronto,57,108;Montreal,62,105;Ottawa,60,105;Quebec City,65,104;Calgary,41,100;Edmonton,41,96;Winnipeg,49,101;Mexico City,45,133;Guadalajara,42,132;Monterrey,47,130;Havana,66,132;Guatemala City,52,141;Panama City,60,146;Anchorage,25,87;Fairbanks,25,82;Nuuk,74,89;Ilulissat,76,81;Sisimiut,74,85;Upernavik,73,75;Qaanaaq,74,68;Tasiilaq,98,85;Ittoqqortoormiit,101,76;Qaqortoq,82,92;Kangerlussuaq,81,83;Narsarsuaq,87,90;Yellowknife,42,87;Whitehorse,34,88;Inuvik,36,80;Iqaluit,60,90;Rankin Inlet,52,91;Churchill,52,95;Resolute,59,79;Cambridge Bay,48,80;Baker Lake,49,88;Fort Smith,43,93;Kuujjuaq,65,97;Sept-Iles,65,101;St. John's,75,108;Halifax,69,110;Regina,46,100;Saskatoon,46,97;Prince George,36,99;Nome,20,85;Utqiagvik,27,77`,
SA:`Bogota,59,150;Caracas,68,148;Quito,54,155;Lima,55,163;La Paz,61,170;Santiago,55,185;Buenos Aires,64,184;Montevideo,66,184;Asuncion,67,177;Sao Paulo,69,175;Rio de Janeiro,72,174;Brasilia,69,166;Manaus,64,158;Recife,77,163;Salvador,75,168;Medellin,58,149;Guayaquil,54,158;Iquitos,59,159;Leticia,62,156;Porto Velho,62,165;Rio Branco,60,168;Boa Vista,67,153;Santarem,70,158;Belem,75,157;Macapa,75,154;Cuiaba,66,172;Campo Grande,68,177;Goiania,70,169;Belo Horizonte,73,172;Curitiba,68,179;Porto Alegre,66,182;Cordoba,61,181;Mendoza,58,183;Salta,60,176;Neuquen,58,189;Bariloche,57,191;Comodoro Rivadavia,61,193;Rio Gallegos,59,197;Ushuaia,60,200;Punta Arenas,56,198;Coyhaique,55,194;Puerto Montt,54,190`,
EU:`Reykjavik,99,96;Dublin,100,105;London,106,106;Edinburgh,104,101;Lisbon,96,117;Madrid,103,116;Barcelona,107,115;Paris,109,110;Brussels,113,108;Amsterdam,114,106;Berlin,120,105;Munich,118,110;Zurich,116,111;Vienna,123,110;Prague,122,108;Rome,121,116;Milan,118,113;Naples,123,119;Copenhagen,117,101;Oslo,119,94;Stockholm,124,96;Helsinki,130,94;Warsaw,127,106;Budapest,127,112;Belgrade,130,116;Athens,132,122;Bucharest,135,114;Kyiv,139,108;Minsk,135,103;Riga,131,102;Tallinn,131,100;Bergen,116,93;Trondheim,118,89;Tromso,121,84;Bodo,119,87;Kiruna,124,87;Lulea,126,91;Rovaniemi,130,87;Oulu,129,91;Turku,128,95;Gothenburg,122,99;Malmo,121,101;Seville,100,119;Valencia,106,119;Bilbao,104,113;Bordeaux,108,113;Lyon,112,113;Marseille,113,116;Hamburg,118,103;Frankfurt,117,108;Cologne,115,107;Gdansk,126,103;Krakow,127,109;Lviv,133,110;Odesa,138,114;Kharkiv,141,105;Sofia,135,117;Thessaloniki,133,120`,
AF:`Casablanca,96,130;Algiers,103,131;Tunis,109,129;Tripoli,114,132;Cairo,122,133;Alexandria,121,131;Dakar,94,145;Bamako,103,142;Accra,107,152;Lagos,114,151;Abuja,114,148;Kinshasa,118,163;Luanda,114,169;Nairobi,128,160;Addis Ababa,128,151;Khartoum,125,142;Dar es Salaam,127,165;Kampala,125,158;Lusaka,120,170;Harare,119,175;Johannesburg,116,179;Cape Town,111,182;Maputo,123,178;Mogadishu,130,154;Nouakchott,94,139;Atar,97,137;Timbuktu,105,138;Gao,108,141;Tamanrasset,106,135;Agadez,112,139;Niamey,110,146;Zinder,115,145;Faya-Largeau,119,138;N'Djamena,118,147;El Fasher,123,145;Dongola,125,138;Aswan,123,136;Kufra,119,134;Sebha,114,135;Ghadames,110,132;Benghazi,117,131;Port Sudan,128,140;Bangui,120,154;Kisangani,122,158;Mbandaka,117,159;Lubumbashi,122,167;Bujumbura,124,164;Kigali,125,162;Gaborone,118,177;Windhoek,113,173;Walvis Bay,111,175;Livingstone,119,173;Ndola,121,169;Bulawayo,119,176;Beira,124,174;Antananarivo,129,177`,
AS:`Moscow,140,93;Saint Petersburg,133,88;Novosibirsk,160,95;Yekaterinburg,151,94;Omsk,154,98;Krasnoyarsk,169,91;Irkutsk,176,96;Yakutsk,186,83;Vladivostok,190,106;Istanbul,137,119;Ankara,141,120;Tbilisi,143,115;Baku,148,117;Damascus,141,124;Jerusalem,139,130;Baghdad,146,126;Riyadh,148,137;Jeddah,144,139;Dubai,154,138;Tehran,153,124;Kabul,158,121;Tashkent,153,114;Almaty,160,112;Astana,155,105;Karachi,160,132;Lahore,162,126;Delhi,164,128;Mumbai,163,137;Kolkata,169,132;Bengaluru,165,142;Chennai,167,143;Dhaka,169,130;Kathmandu,166,125;Ulaanbaatar,174,102;Beijing,182,111;Shanghai,187,121;Chengdu,174,119;Wuhan,180,120;Guangzhou,183,127;Hong Kong,185,128;Chongqing,176,121;Xi'an,177,115;Lhasa,166,123;Urumqi,163,108;Seoul,189,120;Pyongyang,188,115;Tokyo,195,111;Osaka,194,115;Taipei,191,129;Yangon,173,137;Bangkok,176,139;Hanoi,180,134;Ho Chi Minh City,181,143;Kuala Lumpur,177,148;Singapore,179,151;Jakarta,179,156;Surabaya,185,157;Manila,192,141;Murmansk,130,83;Arkhangelsk,137,85;Vorkuta,146,79;Salekhard,151,83;Norilsk,160,73;Dudinka,157,72;Igarka,161,79;Turukhansk,162,84;Tura,170,81;Khatanga,174,70;Tiksi,182,68;Chokurdakh,190,72;Pevek,197,69;Anadyr,198,82;Magadan,193,88;Srednekolymsk,190,80;Verkhoyansk,184,77;Oymyakon,189,86;Mirny,178,88;Lensk,178,94;Bratsk,170,95;Ust-Kut,173,92;Chita,182,99;Blagoveshchensk,188,100;Khabarovsk,192,102;Tomsk,162,92;Kemerovo,164,96;Barnaul,160,99;Surgut,151,90;Nizhnevartovsk,155,89;Tyumen,148,98;Perm,145,93;Syktyvkar,141,88;Kirov,141,95;Ufa,146,99;Chelyabinsk,151,99;Nizhny Novgorod,138,98;Kazan,141,100;Samara,143,104;Saratov,140,106;Volgograd,142,109;Astrakhan,145,111;Atyrau,148,111;Aktobe,151,108;Karaganda,158,108;Semey,162,106;Kyzyl,167,103;Olgii,169,105;Hohhot,178,108;Naryan-Mar,139,75;Belushya Guba,143,70;Amderma,145,75;Ust-Kara,146,76;Varandey,140,75;Yamburg,149,73;Dikson,158,68;Sabetta,152,70;Eilat,130,131;Aqaba,131,133;Taba,129,130;Sharm el-Sheikh,128,133;Tabuk,134,134;Haifa,137,128;Gaza,137,131`,
OC:`Perth,168,182;Darwin,179,166;Adelaide,181,183;Melbourne,188,187;Sydney,194,182;Brisbane,196,176;Canberra,191,184;Port Moresby,192,158;Auckland,195,187;Wellington,195,190;Alice Springs,181,176;Broome,169,167;Port Hedland,167,173;Karratha,167,176;Geraldton,168,179;Kalgoorlie,174,180;Esperance,175,185;Albany,171,187;Katherine,180,169;Mount Isa,187,173;Cairns,196,168;Townsville,196,171;Rockhampton,196,174;Toowoomba,194,178;Dubbo,191,180;Broken Hill,185,180;Mildura,185,184;Bendigo,188,185;Hobart,188,190`
};
const CONTINENTS={NA:'North America',SA:'South America',EU:'Europe',AF:'Africa',AS:'Asia',OC:'Oceania'};
const labelFor=name=>({'United States':'USA','United Kingdom':'UK','North America':'N. America','South America':'S. America','Democratic Republic of the Congo':'DR Congo','United Arab Emirates':'UAE','Bosnia and Herzegovina':'Bosnia','North Macedonia':'N. Macedonia','Central African Republic':'Central Africa','Washington DC':'Washington DC'}[name]||name.replace(/^Northern /,'N. ').replace(/^Southern /,'S. ').replace(/^Eastern /,'E. ').replace(/^Western /,'W. '));
// Greenland's drawn island is separated by water from Canada except for a
// deliberate game bridge. Eurasia and the Sinai are similarly split logically.
function continent(x,y){
 if(x<88||(x<=106&&y<=94&&x>=65))return y>=146&&x<88?'SA':'NA';
 if(y>=156&&x>=160)return 'OC';
 if(y>=124&&x<=130&&(x<124||y>=140))return 'AF';
 if(x<=136&&y<124&&!(x>=131&&y<91))return 'EU';
 return 'AS';
}
function parseCountries(){
 const a=[];for(const [region,rows] of Object.entries(DATA))for(const row of rows.split('\n')){
  const [name,point,extra='']=row.trim().split('|');const anchors=[point,...extra.split(';').filter(v=>v&&v.includes(','))].map(v=>v.split(',').map(Number));
  a.push({name,region,anchors,kind:'country',label:labelFor(name)});
 }
 return a;
}
function parsePoints(rows,region,kind){return rows.split(';').map(r=>{const [name,x,y]=r.split(',');return {name,region,anchors:[[+x,+y]],kind,label:labelFor(name)};});}
const SMALL_COUNTRIES=new Set('Belize|Bahamas|Jamaica|Haiti|Dominican Republic|Luxembourg|Montenegro|Slovenia|Cyprus|Lebanon|Palestine|Israel|Bahrain|Qatar|Kuwait|Singapore|Brunei|Timor-Leste|Djibouti|Gambia|Equatorial Guinea|Rwanda|Burundi|Lesotho|Eswatini'.split('|'));
const countries=parseCountries();
const states=parsePoints(STATES,'NA','state');
const cities=Object.entries(CITIES).flatMap(([r,rows])=>parsePoints(rows,r,'city')).filter(c=>!countries.some(p=>p.name===c.name));
const regions=REGIONS.map(([name,region,x0,y0,x1,y1])=>({name,region,box:[x0,y0,x1,y1],kind:'region',label:labelFor(name)}));
const continents=Object.entries(CONTINENTS).map(([region,name])=>({name,region,kind:'continent',label:labelFor(name)}));
const d2=(x,y,p)=>(x-p[0])**2+(y-p[1])**2;
const nearest=(list,x,y)=>{let best=null,dist=Infinity;for(const p of list)for(const a of p.anchors){const d=d2(x,y,a);if(d<dist){dist=d;best=p;}}return best;};
const inside=(x,y,b)=>x>=b[0]&&x<=b[2]&&y>=b[1]&&y<=b[3];
const group=(arr,r)=>arr.filter(p=>p.region===r);
const countryGroups=Object.fromEntries(Object.keys(CONTINENTS).map(r=>[r,group(countries,r)]));
// Preserve the original footprint scoring city pool; extra settlements are only for capital substitutions.
const ORIGINAL_CITY_NAMES=new Set(["Vancouver","Seattle","Portland","San Francisco","Los Angeles","San Diego","Phoenix","Las Vegas","Denver","Dallas","Houston","Austin","Chicago","Detroit","Minneapolis","St. Louis","Kansas City","New Orleans","Atlanta","Miami","Washington DC","Philadelphia","New York City","Boston","Toronto","Montreal","Ottawa","Quebec City","Calgary","Edmonton","Winnipeg","Mexico City","Guadalajara","Monterrey","Havana","Guatemala City","Panama City","Anchorage","Fairbanks","Bogota","Caracas","Quito","Lima","La Paz","Santiago","Buenos Aires","Montevideo","Asuncion","Sao Paulo","Rio de Janeiro","Brasilia","Manaus","Recife","Salvador","Medellin","Guayaquil","Reykjavik","Dublin","London","Edinburgh","Lisbon","Madrid","Barcelona","Paris","Brussels","Amsterdam","Berlin","Munich","Zurich","Vienna","Prague","Rome","Milan","Naples","Copenhagen","Oslo","Stockholm","Helsinki","Warsaw","Budapest","Belgrade","Athens","Bucharest","Kyiv","Minsk","Riga","Tallinn","Casablanca","Algiers","Tunis","Tripoli","Cairo","Alexandria","Dakar","Bamako","Accra","Lagos","Abuja","Kinshasa","Luanda","Nairobi","Addis Ababa","Khartoum","Dar es Salaam","Kampala","Lusaka","Harare","Johannesburg","Cape Town","Maputo","Mogadishu","Moscow","Saint Petersburg","Novosibirsk","Yekaterinburg","Omsk","Krasnoyarsk","Irkutsk","Yakutsk","Vladivostok","Istanbul","Ankara","Tbilisi","Baku","Damascus","Jerusalem","Baghdad","Riyadh","Jeddah","Dubai","Tehran","Kabul","Tashkent","Almaty","Astana","Karachi","Lahore","Delhi","Mumbai","Kolkata","Bengaluru","Chennai","Dhaka","Kathmandu","Ulaanbaatar","Beijing","Shanghai","Chengdu","Wuhan","Guangzhou","Hong Kong","Chongqing","Xi'an","Lhasa","Urumqi","Seoul","Pyongyang","Tokyo","Osaka","Taipei","Yangon","Bangkok","Hanoi","Ho Chi Minh City","Kuala Lumpur","Singapore","Jakarta","Surabaya","Manila","Perth","Darwin","Adelaide","Melbourne","Sydney","Brisbane","Canberra","Port Moresby","Auckland","Wellington"]);
const cityGroups=Object.fromEntries(Object.keys(CONTINENTS).map(r=>[r,group(cities,r).filter(c=>ORIGINAL_CITY_NAMES.has(c.name))]));
const stateAnchors=states.filter(p=>p.name!=='Alaska'&&p.name!=='Hawaii');
const greenland=regions.find(p=>p.name==='Greenland'),alaska=states.find(p=>p.name==='Alaska');
// Use actual land pixel extents to reverse the generator's proportional
// enlargement. Reference coordinates are the original occupied bounds.
function mappedPixels(map){
 let minX=Infinity,minY=Infinity,maxX=-1,maxY=-1;
 for(let i=0;i<map.cells.length;i++)if(map.cells[i]){const x=i%map.w,y=i/map.w|0;minX=Math.min(x,minX);maxX=Math.max(x,maxX);minY=Math.min(y,minY);maxY=Math.max(y,maxY);}
 const out=[];for(let i=0;i<map.cells.length;i++)if(map.cells[i]){
  const x=17+(i%map.w-minX)*183/Math.max(1,maxX-minX),y=64+((i/map.w|0)-minY)*137/Math.max(1,maxY-minY);
  out.push({id:map.cells[i],x,y,region:continent(x,y)});
 }return out;
}
function buildReference(map){
 const pixels=mappedPixels(map),territories=new Map(),areas=new Map();
 // Countries and US states use nearest-anchor catchments inside their own
 // land region; regions and continents are overlapping independent areas.
 for(const p of pixels){
  let t=territories.get(p.id);if(!t)territories.set(p.id,t={id:p.id,n:0,x:0,y:0,regions:{},hits:new Map()});
  t.n++;t.x+=p.x;t.y+=p.y;t.regions[p.region]=(t.regions[p.region]||0)+1;
  const active=new Set([continents.find(a=>a.region===p.region)]);
  const country=nearest(countryGroups[p.region],p.x,p.y);
  const isGreen=p.region==='NA'&&p.x>=65&&p.y<=94;
  const isAlaska=p.region==='NA'&&p.x<=35&&p.y<=96;
  if(isGreen)active.add(greenland);
  else if(isAlaska){active.add(alaska);active.add(countries.find(a=>a.name==='United States'));}
  else if(country){
   // Small islands and microstates must not acquire a huge mainland catchment.
   const tiny=SMALL_COUNTRIES.has(country.name),radius=tiny?2.5:Infinity;
   if(country.anchors.some(a=>d2(p.x,p.y,a)<=radius*radius))active.add(country);
   if(country.name==='United States')active.add(nearest(stateAnchors,p.x,p.y));
  }
  for(const region of regions)if(region.region===p.region&&inside(p.x,p.y,region.box)&&(!isGreen||region.name.includes('Greenland'))&&!isAlaska)active.add(region);
  // Cities occupy a small local reference area. Large provinces naturally
  // score poorly for them; cities outside their drawn area never qualify.
  if(!isGreen)for(const city of cityGroups[p.region])if(d2(p.x,p.y,city.anchors[0])<=16)active.add(city);
  const seenNames=new Set();for(const a of active)if(a&&!seenNames.has(a.name)){seenNames.add(a.name);let total=areas.get(a.name);if(!total)areas.set(a.name,total={...a,n:0,x:0,y:0});total.n++;total.x+=p.x;total.y+=p.y;t.hits.set(a.name,(t.hits.get(a.name)||0)+1);}
 }
 return {territories:[...territories.values()].sort((a,b)=>a.id-b.id),areas};
}
function score(t,a,hit){
 if(!hit)return -1000;
 const purity=hit/t.n,coverage=hit/a.n;
 // Explicit eligibility ensures a name cannot be moved to a distant province.
 if(purity<.15||coverage<.06)return -1000;
 if(a.kind==='city'&&(purity<.20||t.n>3*a.n))return -1000;
 if((a.kind==='country'||a.kind==='state')&&t.n>4*a.n)return -1000;
 const scale=Math.min(t.n,a.n)/Math.max(t.n,a.n);
 const dist=Math.hypot(t.x/t.n-a.x/a.n,t.y/t.n-a.y/a.n);
 const proximity=Math.exp(-dist/15);
 let s=.40*purity+.35*coverage+.15*scale+.10*proximity;
 // A continent name is inappropriate for a small piece of a continent.
 if(a.kind==='continent'&&coverage<.45)s-=.28;
 if(a.kind==='region'&&coverage<.30)s-=.08;
 if(a.kind==='city')s-=.12;
 // Prefer recognisable political/geographic areas when scores are essentially tied.
 if(a.kind==='country'||a.kind==='state')s+=.025;
 if(a.name==='Greenland'&&coverage>.55)s+=.06;
 return s;
}
// Reversible presentation rule. Disable to restore the footprint names.
const USE_CAPITAL_NAMES=true;
const CAPITAL_CITIES=new Set(["Ottawa","Washington DC","Mexico City","Havana","Guatemala City","Panama City","Bogota","Caracas","Quito","Lima","La Paz","Santiago","Buenos Aires","Montevideo","Asuncion","Brasilia","Reykjavik","Dublin","London","Lisbon","Madrid","Paris","Brussels","Amsterdam","Berlin","Vienna","Prague","Rome","Copenhagen","Oslo","Stockholm","Helsinki","Warsaw","Budapest","Belgrade","Athens","Bucharest","Kyiv","Minsk","Riga","Tallinn","Algiers","Tunis","Tripoli","Cairo","Dakar","Bamako","Accra","Abuja","Kinshasa","Luanda","Nairobi","Addis Ababa","Khartoum","Kampala","Lusaka","Harare","Maputo","Mogadishu","Moscow","Ankara","Tbilisi","Baku","Damascus","Jerusalem","Baghdad","Riyadh","Tehran","Kabul","Tashkent","Astana","Delhi","Dhaka","Kathmandu","Ulaanbaatar","Beijing","Seoul","Pyongyang","Tokyo","Taipei","Bangkok","Hanoi","Kuala Lumpur","Jakarta","Manila","Canberra","Port Moresby","Wellington","Nuuk","Whitehorse","Yellowknife","Iqaluit","Nouakchott","Niamey","N'Djamena","Bangui","Kigali","Gaborone","Windhoek","Antananarivo","Sofia"]);
const MAJOR_CITIES=new Set(["New York City","Chicago","Los Angeles","San Francisco","Toronto","Montreal","Vancouver","Houston","Dallas","Atlanta","Miami","Boston","Philadelphia","Seattle","Sao Paulo","Rio de Janeiro","Manaus","Barcelona","Munich","Milan","Saint Petersburg","Istanbul","Lagos","Johannesburg","Cape Town","Casablanca","Alexandria","Novosibirsk","Yekaterinburg","Omsk","Krasnoyarsk","Irkutsk","Yakutsk","Vladivostok","Dubai","Karachi","Lahore","Mumbai","Kolkata","Bengaluru","Shanghai","Chengdu","Wuhan","Guangzhou","Hong Kong","Chongqing","Xi'an","Osaka","Ho Chi Minh City","Sydney","Melbourne","Perth","Brisbane","Auckland"]);
// Resolve each calibrated city anchor to exactly one occupied pixel. A tiny
// coastal/raster adjustment is permitted, but never borrow a city from a
// different province or move it to a remote landmass.
function capitalStyleNames(map,territories,assigned,minimumAssignment){
 if(!USE_CAPITAL_NAMES)return assigned;
 const pixels=mappedPixels(map);
 const generic=new Set(['region','continent','fallback']);
 const targets=territories.filter(t=>generic.has(assigned[t.id].kind));
 if(!targets.length)return assigned;
 const reserved=new Set(territories.filter(t=>!generic.has(assigned[t.id].kind)).map(t=>assigned[t.id].name));
 const cityOptions=[];
 for(const city of cities){
  if(reserved.has(city.name))continue;
  const [x,y]=city.anchors[0];let best=null,dist=Infinity;
  for(const p of pixels){
   if(p.region!==city.region)continue;
   const d=(p.x-x)**2+(p.y-y)**2;
   if(d<dist){dist=d;best=p;}
  }
  if(best&&dist<=4)cityOptions.push({...city,owner:best.id,px:best.x,py:best.y});
 }
 // Each original geographic name is a private fallback, preserving a
 // sensible name when there is no calibrated city inside the territory.
 const choices=[...cityOptions,...targets.map(t=>({owner:t.id,fallback:true}))];
 const cost=targets.map(t=>choices.map(city=>{
  if(city.owner!==t.id)return 10000;
  if(city.fallback)return 1000;
  const d=Math.hypot(city.px-t.x/t.n,city.py-t.y/t.n);
  const original=assigned[t.id];
  const reference=regions.find(a=>a.name===original.name);
  // Prefer cities belonging to the underlying named area, even when a
  // generated territory crosses into a neighbouring continent or region.
  const regionPenalty=city.region===original.region?0:28;
  const footprintPenalty=reference&&!inside(city.px,city.py,reference.box)?12:0;
  const europeanRussia=['Moscow','Saint Petersburg','Kazan','Samara','Nizhny Novgorod','Murmansk','Arkhangelsk','Kirov','Syktyvkar','Naryan-Mar','Vorkuta','Perm','Ufa'];
  const siberiaPenalty=original.name.includes('Siberia')&&europeanRussia.includes(city.name)?24:0;
  return d+regionPenalty+footprintPenalty+siberiaPenalty-(CAPITAL_CITIES.has(city.name)?20:MAJOR_CITIES.has(city.name)?16:0);
 }));
 const match=minimumAssignment(cost);
 for(let i=0;i<targets.length;i++){
  const t=targets[i],city=choices[match[i]],original=assigned[t.id];
  if(!city.fallback)assigned[t.id]={...original,name:city.name,label:city.label,kind:'capital',originalName:original.name,originalKind:original.kind,cityAnchor:city.anchors[0],cityPixel:[city.px,city.py]};
 }
 return assigned;
}
function worldTerritoryNames(map,minimumAssignment){
 const {territories,areas}=buildReference(map);
 const candidates=[...areas.values()];
 // Each territory receives its own local, unique fallback, never a far-away
 // name. Directional names are derived from its highest-overlap reference.
 const used=new Set(candidates.map(a=>a.name)),fallbacks=[];
 for(const t of territories){
  const r=Object.entries(t.regions).sort((a,b)=>b[1]-a[1])[0][0];
  const local=candidates.filter(a=>a.region===r&&a.kind!=='city'&&(t.hits.get(a.name)||0)/t.n>=.25)
   .sort((a,b)=>score(t,b,t.hits.get(b.name))-score(t,a,t.hits.get(a.name)));
  const greenShare=(t.hits.get('Greenland')||0)/t.n;
  const base=greenShare>=.40?areas.get('Greenland'):(local[0]||areas.get(CONTINENTS[r]));
  const dx=t.x/t.n-base.x/base.n,dy=t.y/t.n-base.y/base.n;
  const dirs=Math.abs(dx)>Math.abs(dy)?[dx<0?'Western':'Eastern',dy<0?'Northern':'Southern']: [dy<0?'Northern':'Southern',dx<0?'Western':'Eastern'];
  const stem=base.name.replace(/^(Northern|Southern|Eastern|Western|Central) /,'');
  let name=[...dirs,'Central',dirs[0]+' '+dirs[1]].map(d=>d+' '+stem).find(n=>!used.has(n));
  if(!name){let i=2;do{name=stem+' District '+i++;}while(used.has(name));}
  used.add(name);fallbacks.push({name,label:labelFor(name),kind:'fallback',region:r,owner:t.id,n:t.n,x:t.x,y:t.y});
 }
 candidates.push(...fallbacks);
 const cost=territories.map(t=>candidates.map(a=>a.kind==='fallback'?(a.owner===t.id?-.35:1000):-score(t,a,t.hits.get(a.name)||0)));
 const match=minimumAssignment(cost);
 const assigned=Object.fromEntries(territories.map((t,i)=>{const a=candidates[match[i]];return [t.id,{name:a.name,label:a.label,region:a.region,kind:a.kind,overlap:a.kind==='fallback'?null:(t.hits.get(a.name)||0)/t.n}];}));
 return capitalStyleNames(map,territories,assigned,minimumAssignment);
}
function atlasCounts(){return {countries:countries.length,states:states.length,cities:cities.length,regions:regions.length,continents:continents.length};}
export {worldTerritoryNames,atlasCounts,buildReference};
