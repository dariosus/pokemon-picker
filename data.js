// ── Compact base data ──────────────────────────────────────────────────────
// Format per line: "id|Name|type1[,type2]"
// spriteId defaults to id; variants override via VARIANTS array below.
const _RAW = `
1|Bulbasaur|grass,poison
2|Ivysaur|grass,poison
3|Venusaur|grass,poison
4|Charmander|fire
5|Charmeleon|fire
6|Charizard|fire,flying
7|Squirtle|water
8|Wartortle|water
9|Blastoise|water
10|Caterpie|bug
11|Metapod|bug
12|Butterfree|bug,flying
13|Weedle|bug,poison
14|Kakuna|bug,poison
15|Beedrill|bug,poison
16|Pidgey|normal,flying
17|Pidgeotto|normal,flying
18|Pidgeot|normal,flying
19|Rattata|normal
20|Raticate|normal
21|Spearow|normal,flying
22|Fearow|normal,flying
23|Ekans|poison
24|Arbok|poison
25|Pikachu|electric
26|Raichu|electric
27|Sandshrew|ground
28|Sandslash|ground
29|Nidoran♀|poison
30|Nidorina|poison
31|Nidoqueen|poison,ground
32|Nidoran♂|poison
33|Nidorino|poison
34|Nidoking|poison,ground
35|Clefairy|fairy
36|Clefable|fairy
37|Vulpix|fire
38|Ninetales|fire
39|Jigglypuff|normal,fairy
40|Wigglytuff|normal,fairy
41|Zubat|poison,flying
42|Golbat|poison,flying
43|Oddish|grass,poison
44|Gloom|grass,poison
45|Vileplume|grass,poison
46|Paras|bug,grass
47|Parasect|bug,grass
48|Venonat|bug,poison
49|Venomoth|bug,poison
50|Diglett|ground
51|Dugtrio|ground
52|Meowth|normal
53|Persian|normal
54|Psyduck|water
55|Golduck|water
56|Mankey|fighting
57|Primeape|fighting
58|Growlithe|fire
59|Arcanine|fire
60|Poliwag|water
61|Poliwhirl|water
62|Poliwrath|water,fighting
63|Abra|psychic
64|Kadabra|psychic
65|Alakazam|psychic
66|Machop|fighting
67|Machoke|fighting
68|Machamp|fighting
69|Bellsprout|grass,poison
70|Weepinbell|grass,poison
71|Victreebel|grass,poison
72|Tentacool|water,poison
73|Tentacruel|water,poison
74|Geodude|rock,ground
75|Graveler|rock,ground
76|Golem|rock,ground
77|Ponyta|fire
78|Rapidash|fire
79|Slowpoke|water,psychic
80|Slowbro|water,psychic
81|Magnemite|electric,steel
82|Magneton|electric,steel
83|Farfetch'd|normal,flying
84|Doduo|normal,flying
85|Dodrio|normal,flying
86|Seel|water
87|Dewgong|water,ice
88|Grimer|poison
89|Muk|poison
90|Shellder|water
91|Cloyster|water,ice
92|Gastly|ghost,poison
93|Haunter|ghost,poison
94|Gengar|ghost,poison
95|Onix|rock,ground
96|Drowzee|psychic
97|Hypno|psychic
98|Krabby|water
99|Kingler|water
100|Voltorb|electric
101|Electrode|electric
102|Exeggcute|grass,psychic
103|Exeggutor|grass,psychic
104|Cubone|ground
105|Marowak|ground
106|Hitmonlee|fighting
107|Hitmonchan|fighting
108|Lickitung|normal
109|Koffing|poison
110|Weezing|poison
111|Rhyhorn|ground,rock
112|Rhydon|ground,rock
113|Chansey|normal
114|Tangela|grass
115|Kangaskhan|normal
116|Horsea|water
117|Seadra|water
118|Goldeen|water
119|Seaking|water
120|Staryu|water
121|Starmie|water,psychic
122|Mr. Mime|psychic,fairy
123|Scyther|bug,flying
124|Jynx|ice,psychic
125|Electabuzz|electric
126|Magmar|fire
127|Pinsir|bug
128|Tauros|normal
129|Magikarp|water
130|Gyarados|water,flying
131|Lapras|water,ice
132|Ditto|normal
133|Eevee|normal
134|Vaporeon|water
135|Jolteon|electric
136|Flareon|fire
137|Porygon|normal
138|Omanyte|rock,water
139|Omastar|rock,water
140|Kabuto|rock,water
141|Kabutops|rock,water
142|Aerodactyl|rock,flying
143|Snorlax|normal
144|Articuno|ice,flying
145|Zapdos|electric,flying
146|Moltres|fire,flying
147|Dratini|dragon
148|Dragonair|dragon
149|Dragonite|dragon,flying
150|Mewtwo|psychic
151|Mew|psychic
152|Chikorita|grass
153|Bayleef|grass
154|Meganium|grass
155|Cyndaquil|fire
156|Quilava|fire
157|Typhlosion|fire
158|Totodile|water
159|Croconaw|water
160|Feraligatr|water
161|Sentret|normal
162|Furret|normal
163|Hoothoot|normal,flying
164|Noctowl|normal,flying
165|Ledyba|bug,flying
166|Ledian|bug,flying
167|Spinarak|bug,poison
168|Ariados|bug,poison
169|Crobat|poison,flying
170|Chinchou|water,electric
171|Lanturn|water,electric
172|Pichu|electric
173|Cleffa|fairy
174|Igglybuff|normal,fairy
175|Togepi|fairy
176|Togetic|fairy,flying
177|Natu|psychic,flying
178|Xatu|psychic,flying
179|Mareep|electric
180|Flaaffy|electric
181|Ampharos|electric
182|Bellossom|grass
183|Marill|water,fairy
184|Azumarill|water,fairy
185|Sudowoodo|rock
186|Politoed|water
187|Hoppip|grass,flying
188|Skiploom|grass,flying
189|Jumpluff|grass,flying
190|Aipom|normal
191|Sunkern|grass
192|Sunflora|grass
193|Yanma|bug,flying
194|Wooper|water,ground
195|Quagsire|water,ground
196|Espeon|psychic
197|Umbreon|dark
198|Murkrow|dark,flying
199|Slowking|water,psychic
200|Misdreavus|ghost
201|Unown|psychic
202|Wobbuffet|psychic
203|Girafarig|normal,psychic
204|Pineco|bug
205|Forretress|bug,steel
206|Dunsparce|normal
207|Gligar|ground,flying
208|Steelix|steel,ground
209|Snubbull|fairy
210|Granbull|fairy
211|Qwilfish|water,poison
212|Scizor|bug,steel
213|Shuckle|bug,rock
214|Heracross|bug,fighting
215|Sneasel|dark,ice
216|Teddiursa|normal
217|Ursaring|normal
218|Slugma|fire
219|Magcargo|fire,rock
220|Swinub|ice,ground
221|Piloswine|ice,ground
222|Corsola|water,rock
223|Remoraid|water
224|Octillery|water
225|Delibird|ice,flying
226|Mantine|water,flying
227|Skarmory|steel,flying
228|Houndour|dark,fire
229|Houndoom|dark,fire
230|Kingdra|water,dragon
231|Phanpy|ground
232|Donphan|ground
233|Porygon2|normal
234|Stantler|normal
235|Smeargle|normal
236|Tyrogue|fighting
237|Hitmontop|fighting
238|Smoochum|ice,psychic
239|Elekid|electric
240|Magby|fire
241|Miltank|normal
242|Blissey|normal
243|Raikou|electric
244|Entei|fire
245|Suicune|water
246|Larvitar|rock,ground
247|Pupitar|rock,ground
248|Tyranitar|rock,dark
249|Lugia|psychic,flying
250|Ho-Oh|fire,flying
251|Celebi|psychic,grass
252|Treecko|grass
253|Grovyle|grass
254|Sceptile|grass
255|Torchic|fire
256|Combusken|fire,fighting
257|Blaziken|fire,fighting
258|Mudkip|water
259|Marshtomp|water,ground
260|Swampert|water,ground
261|Poochyena|dark
262|Mightyena|dark
263|Zigzagoon|normal
264|Linoone|normal
265|Wurmple|bug
266|Silcoon|bug
267|Beautifly|bug,flying
268|Cascoon|bug
269|Dustox|bug,poison
270|Lotad|water,grass
271|Lombre|water,grass
272|Ludicolo|water,grass
273|Seedot|grass
274|Nuzleaf|grass,dark
275|Shiftry|grass,dark
276|Taillow|normal,flying
277|Swellow|normal,flying
278|Wingull|water,flying
279|Pelipper|water,flying
280|Ralts|psychic,fairy
281|Kirlia|psychic,fairy
282|Gardevoir|psychic,fairy
283|Surskit|bug,water
284|Masquerain|bug,flying
285|Shroomish|grass
286|Breloom|grass,fighting
287|Slakoth|normal
288|Vigoroth|normal
289|Slaking|normal
290|Nincada|bug,ground
291|Ninjask|bug,flying
292|Shedinja|bug,ghost
293|Whismur|normal
294|Loudred|normal
295|Exploud|normal
296|Makuhita|fighting
297|Hariyama|fighting
298|Azurill|normal,fairy
299|Nosepass|rock
300|Skitty|normal
301|Delcatty|normal
302|Sableye|dark,ghost
303|Mawile|steel,fairy
304|Aron|steel,rock
305|Lairon|steel,rock
306|Aggron|steel,rock
307|Meditite|fighting,psychic
308|Medicham|fighting,psychic
309|Electrike|electric
310|Manectric|electric
311|Plusle|electric
312|Minun|electric
313|Volbeat|bug
314|Illumise|bug
315|Roselia|grass,poison
316|Gulpin|poison
317|Swalot|poison
318|Carvanha|water,dark
319|Sharpedo|water,dark
320|Wailmer|water
321|Wailord|water
322|Numel|fire,ground
323|Camerupt|fire,ground
324|Torkoal|fire
325|Spoink|psychic
326|Grumpig|psychic
327|Spinda|normal
328|Trapinch|ground
329|Vibrava|ground,dragon
330|Flygon|ground,dragon
331|Cacnea|grass
332|Cacturne|grass,dark
333|Swablu|normal,flying
334|Altaria|dragon,flying
335|Zangoose|normal
336|Seviper|poison
337|Lunatone|rock,psychic
338|Solrock|rock,psychic
339|Barboach|water,ground
340|Whiscash|water,ground
341|Corphish|water
342|Crawdaunt|water,dark
343|Baltoy|ground,psychic
344|Claydol|ground,psychic
345|Lileep|rock,grass
346|Cradily|rock,grass
347|Anorith|rock,bug
348|Armaldo|rock,bug
349|Feebas|water
350|Milotic|water
351|Castform|normal
352|Kecleon|normal
353|Shuppet|ghost
354|Banette|ghost
355|Duskull|ghost
356|Dusclops|ghost
357|Tropius|grass,flying
358|Chimecho|psychic
359|Absol|dark
360|Wynaut|psychic
361|Snorunt|ice
362|Glalie|ice
363|Spheal|ice,water
364|Sealeo|ice,water
365|Walrein|ice,water
366|Clamperl|water
367|Huntail|water
368|Gorebyss|water
369|Relicanth|water,rock
370|Luvdisc|water
371|Bagon|dragon
372|Shelgon|dragon
373|Salamence|dragon,flying
374|Beldum|steel,psychic
375|Metang|steel,psychic
376|Metagross|steel,psychic
377|Regirock|rock
378|Regice|ice
379|Registeel|steel
380|Latias|dragon,psychic
381|Latios|dragon,psychic
382|Kyogre|water
383|Groudon|ground
384|Rayquaza|dragon,flying
385|Jirachi|steel,psychic
386|Deoxys|psychic
387|Turtwig|grass
388|Grotle|grass
389|Torterra|grass,ground
390|Chimchar|fire
391|Monferno|fire,fighting
392|Infernape|fire,fighting
393|Piplup|water
394|Prinplup|water
395|Empoleon|water,steel
396|Starly|normal,flying
397|Staravia|normal,flying
398|Staraptor|normal,flying
399|Bidoof|normal
400|Bibarel|normal,water
401|Kricketot|bug
402|Kricketune|bug
403|Shinx|electric
404|Luxio|electric
405|Luxray|electric
406|Budew|grass,poison
407|Roserade|grass,poison
408|Cranidos|rock
409|Rampardos|rock
410|Shieldon|rock,steel
411|Bastiodon|rock,steel
412|Burmy|bug
413|Wormadam|bug,grass
414|Mothim|bug,flying
415|Combee|bug,flying
416|Vespiquen|bug,flying
417|Pachirisu|electric
418|Buizel|water
419|Floatzel|water
420|Cherubi|grass
421|Cherrim|grass
422|Shellos|water
423|Gastrodon|water,ground
424|Ambipom|normal
425|Drifloon|ghost,flying
426|Drifblim|ghost,flying
427|Buneary|normal
428|Lopunny|normal
429|Mismagius|ghost
430|Honchkrow|dark,flying
431|Glameow|normal
432|Purugly|normal
433|Chingling|psychic
434|Stunky|poison,dark
435|Skuntank|poison,dark
436|Bronzor|steel,psychic
437|Bronzong|steel,psychic
438|Bonsly|rock
439|Mime Jr.|psychic,fairy
440|Happiny|normal
441|Chatot|normal,flying
442|Spiritomb|ghost,dark
443|Gible|dragon,ground
444|Gabite|dragon,ground
445|Garchomp|dragon,ground
446|Munchlax|normal
447|Riolu|fighting
448|Lucario|fighting,steel
449|Hippopotas|ground
450|Hippowdon|ground
451|Skorupi|poison,bug
452|Drapion|poison,dark
453|Croagunk|poison,fighting
454|Toxicroak|poison,fighting
455|Carnivine|grass
456|Finneon|water
457|Lumineon|water
458|Mantyke|water,flying
459|Snover|grass,ice
460|Abomasnow|grass,ice
461|Weavile|dark,ice
462|Magnezone|electric,steel
463|Lickilicky|normal
464|Rhyperior|ground,rock
465|Tangrowth|grass
466|Electivire|electric
467|Magmortar|fire
468|Togekiss|fairy,flying
469|Yanmega|bug,flying
470|Leafeon|grass
471|Glaceon|ice
472|Gliscor|ground,flying
473|Mamoswine|ice,ground
474|Porygon-Z|normal
475|Gallade|psychic,fighting
476|Probopass|rock,steel
477|Dusknoir|ghost
478|Froslass|ice,ghost
479|Rotom|electric,ghost
480|Uxie|psychic
481|Mesprit|psychic
482|Azelf|psychic
483|Dialga|steel,dragon
484|Palkia|water,dragon
485|Heatran|fire,steel
486|Regigigas|normal
487|Giratina|ghost,dragon
488|Cresselia|psychic
489|Phione|water
490|Manaphy|water
491|Darkrai|dark
492|Shaymin|grass
493|Arceus|normal
494|Victini|psychic,fire
495|Snivy|grass
496|Servine|grass
497|Serperior|grass
498|Tepig|fire
499|Pignite|fire,fighting
500|Emboar|fire,fighting
501|Oshawott|water
502|Dewott|water
503|Samurott|water
504|Patrat|normal
505|Watchog|normal
506|Lillipup|normal
507|Herdier|normal
508|Stoutland|normal
509|Purrloin|dark
510|Liepard|dark
511|Pansage|grass
512|Simisage|grass
513|Pansear|fire
514|Simisear|fire
515|Panpour|water
516|Simipour|water
517|Munna|psychic
518|Musharna|psychic
519|Pidove|normal,flying
520|Tranquill|normal,flying
521|Unfezant|normal,flying
522|Blitzle|electric
523|Zebstrika|electric
524|Roggenrola|rock
525|Boldore|rock
526|Gigalith|rock
527|Woobat|psychic,flying
528|Swoobat|psychic,flying
529|Drilbur|ground
530|Excadrill|ground,steel
531|Audino|normal
532|Timburr|fighting
533|Gurdurr|fighting
534|Conkeldurr|fighting
535|Tympole|water
536|Palpitoad|water,ground
537|Seismitoad|water,ground
538|Throh|fighting
539|Sawk|fighting
540|Sewaddle|bug,grass
541|Swadloon|bug,grass
542|Leavanny|bug,grass
543|Venipede|bug,poison
544|Whirlipede|bug,poison
545|Scolipede|bug,poison
546|Cottonee|grass,fairy
547|Whimsicott|grass,fairy
548|Petilil|grass
549|Lilligant|grass
550|Basculin|water
551|Sandile|ground,dark
552|Krokorok|ground,dark
553|Krookodile|ground,dark
554|Darumaka|fire
555|Darmanitan|fire
556|Maractus|grass
557|Dwebble|bug,rock
558|Crustle|bug,rock
559|Scraggy|dark,fighting
560|Scrafty|dark,fighting
561|Sigilyph|psychic,flying
562|Yamask|ghost
563|Cofagrigus|ghost
564|Tirtouga|water,rock
565|Carracosta|water,rock
566|Archen|rock,flying
567|Archeops|rock,flying
568|Trubbish|poison
569|Garbodor|poison
570|Zorua|dark
571|Zoroark|dark
572|Minccino|normal
573|Cinccino|normal
574|Gothita|psychic
575|Gothorita|psychic
576|Gothitelle|psychic
577|Solosis|psychic
578|Duosion|psychic
579|Reuniclus|psychic
580|Ducklett|water,flying
581|Swanna|water,flying
582|Vanillite|ice
583|Vanillish|ice
584|Vanilluxe|ice
585|Deerling|normal,grass
586|Sawsbuck|normal,grass
587|Emolga|electric,flying
588|Karrablast|bug
589|Escavalier|bug,steel
590|Foongus|grass,poison
591|Amoonguss|grass,poison
592|Frillish|water,ghost
593|Jellicent|water,ghost
594|Alomomola|water
595|Joltik|bug,electric
596|Galvantula|bug,electric
597|Ferroseed|grass,steel
598|Ferrothorn|grass,steel
599|Klink|steel
600|Klang|steel
601|Klinklang|steel
602|Tynamo|electric
603|Eelektrik|electric
604|Eelektross|electric
605|Elgyem|psychic
606|Beheeyem|psychic
607|Litwick|ghost,fire
608|Lampent|ghost,fire
609|Chandelure|ghost,fire
610|Axew|dragon
611|Fraxure|dragon
612|Haxorus|dragon
613|Cubchoo|ice
614|Beartic|ice
615|Cryogonal|ice
616|Shelmet|bug
617|Accelgor|bug
618|Stunfisk|ground,electric
619|Mienfoo|fighting
620|Mienshao|fighting
621|Druddigon|dragon
622|Golett|ground,ghost
623|Golurk|ground,ghost
624|Pawniard|dark,steel
625|Bisharp|dark,steel
626|Bouffalant|normal
627|Rufflet|normal,flying
628|Braviary|normal,flying
629|Vullaby|dark,flying
630|Mandibuzz|dark,flying
631|Heatmor|fire
632|Durant|bug,steel
633|Deino|dark,dragon
634|Zweilous|dark,dragon
635|Hydreigon|dark,dragon
636|Larvesta|bug,fire
637|Volcarona|bug,fire
638|Cobalion|steel,fighting
639|Terrakion|rock,fighting
640|Virizion|grass,fighting
641|Tornadus|flying
642|Thundurus|electric,flying
643|Reshiram|dragon,fire
644|Zekrom|dragon,electric
645|Landorus|ground,flying
646|Kyurem|dragon,ice
647|Keldeo|water,fighting
648|Meloetta|normal,psychic
649|Genesect|bug,steel
650|Chespin|grass
651|Quilladin|grass
652|Chesnaught|grass,fighting
653|Fennekin|fire
654|Braixen|fire
655|Delphox|fire,psychic
656|Froakie|water
657|Frogadier|water
658|Greninja|water,dark
659|Bunnelby|normal
660|Diggersby|normal,ground
661|Fletchling|normal,flying
662|Fletchinder|fire,flying
663|Talonflame|fire,flying
664|Scatterbug|bug
665|Spewpa|bug
666|Vivillon|bug,flying
667|Litleo|fire,normal
668|Pyroar|fire,normal
669|Flabébé|fairy
670|Floette|fairy
671|Florges|fairy
672|Skiddo|grass
673|Gogoat|grass
674|Pancham|fighting
675|Pangoro|fighting,dark
676|Furfrou|normal
677|Espurr|psychic
678|Meowstic|psychic
679|Honedge|steel,ghost
680|Doublade|steel,ghost
681|Aegislash|steel,ghost
682|Spritzee|fairy
683|Aromatisse|fairy
684|Swirlix|fairy
685|Slurpuff|fairy
686|Inkay|dark,psychic
687|Malamar|dark,psychic
688|Binacle|rock,water
689|Barbaracle|rock,water
690|Skrelp|poison,water
691|Dragalge|poison,dragon
692|Clauncher|water
693|Clawitzer|water
694|Helioptile|electric,normal
695|Heliolisk|electric,normal
696|Tyrunt|rock,dragon
697|Tyrantrum|rock,dragon
698|Amaura|rock,ice
699|Aurorus|rock,ice
700|Sylveon|fairy
701|Hawlucha|fighting,flying
702|Dedenne|electric,fairy
703|Carbink|rock,fairy
704|Goomy|dragon
705|Sliggoo|dragon
706|Goodra|dragon
707|Klefki|steel,fairy
708|Phantump|ghost,grass
709|Trevenant|ghost,grass
710|Pumpkaboo|ghost,grass
711|Gourgeist|ghost,grass
712|Bergmite|ice
713|Avalugg|ice
714|Noibat|flying,dragon
715|Noivern|flying,dragon
716|Xerneas|fairy
717|Yveltal|dark,flying
718|Zygarde|dragon,ground
719|Diancie|rock,fairy
720|Hoopa|psychic,ghost
721|Volcanion|fire,water
722|Rowlet|grass,flying
723|Dartrix|grass,flying
724|Decidueye|grass,ghost
725|Litten|fire
726|Torracat|fire
727|Incineroar|fire,dark
728|Popplio|water
729|Brionne|water
730|Primarina|water,fairy
731|Pikipek|normal,flying
732|Trumbeak|normal,flying
733|Toucannon|normal,flying
734|Yungoos|normal
735|Gumshoos|normal
736|Grubbin|bug
737|Charjabug|bug,electric
738|Vikavolt|bug,electric
739|Crabrawler|fighting
740|Crabominable|fighting,ice
741|Oricorio|fire,flying
742|Cutiefly|bug,fairy
743|Ribombee|bug,fairy
744|Rockruff|rock
745|Lycanroc|rock
746|Wishiwashi|water
747|Mareanie|poison,water
748|Toxapex|poison,water
749|Mudbray|ground
750|Mudsdale|ground
751|Dewpider|water,bug
752|Araquanid|water,bug
753|Fomantis|grass
754|Lurantis|grass
755|Morelull|grass,fairy
756|Shiinotic|grass,fairy
757|Salandit|poison,fire
758|Salazzle|poison,fire
759|Stufful|normal,fighting
760|Bewear|normal,fighting
761|Bounsweet|grass
762|Steenee|grass
763|Tsareena|grass
764|Comfey|fairy
765|Oranguru|normal,psychic
766|Passimian|fighting
767|Wimpod|bug,water
768|Golisopod|bug,water
769|Sandygast|ghost,ground
770|Palossand|ghost,ground
771|Pyukumuku|water
772|Type: Null|normal
773|Silvally|normal
774|Minior|rock,flying
775|Komala|normal
776|Turtonator|fire,dragon
777|Togedemaru|electric,steel
778|Mimikyu|fairy,ghost
779|Bruxish|water,psychic
780|Drampa|normal,dragon
781|Dhelmise|ghost,grass
782|Jangmo-o|dragon
783|Hakamo-o|dragon,fighting
784|Kommo-o|dragon,fighting
785|Tapu Koko|electric,fairy
786|Tapu Lele|psychic,fairy
787|Tapu Bulu|grass,fairy
788|Tapu Fini|water,fairy
789|Cosmog|psychic
790|Cosmoem|psychic
791|Solgaleo|psychic,steel
792|Lunala|psychic,ghost
793|Nihilego|rock,poison
794|Buzzwole|bug,fighting
795|Pheromosa|bug,fighting
796|Xurkitree|electric
797|Celesteela|steel,flying
798|Kartana|grass,steel
799|Guzzlord|dark,dragon
800|Necrozma|psychic
801|Magearna|steel,fairy
802|Marshadow|fighting,ghost
803|Poipole|poison
804|Naganadel|poison,dragon
805|Stakataka|rock,steel
806|Blacephalon|fire,ghost
807|Zeraora|electric
808|Meltan|steel
809|Melmetal|steel
810|Grookey|grass
811|Thwackey|grass
812|Rillaboom|grass
813|Scorbunny|fire
814|Raboot|fire
815|Cinderace|fire
816|Sobble|water
817|Drizzile|water
818|Inteleon|water
819|Skwovet|normal
820|Greedent|normal
821|Rookidee|flying
822|Corvisquire|flying
823|Corviknight|flying,steel
824|Blipbug|bug
825|Dottler|bug,psychic
826|Orbeetle|bug,psychic
827|Nickit|dark
828|Thievul|dark
829|Gossifleur|grass
830|Eldegoss|grass
831|Wooloo|normal
832|Dubwool|normal
833|Chewtle|water
834|Drednaw|water,rock
835|Yamper|electric
836|Boltund|electric
837|Rolycoly|rock
838|Carkol|rock,fire
839|Coalossal|rock,fire
840|Applin|grass,dragon
841|Flapple|grass,dragon
842|Appletun|grass,dragon
843|Silicobra|ground
844|Sandaconda|ground
845|Cramorant|flying,water
846|Arrokuda|water
847|Barraskewda|water
848|Toxel|electric,poison
849|Toxtricity|electric,poison
850|Sizzlipede|fire,bug
851|Centiskorch|fire,bug
852|Clobbopus|fighting
853|Grapploct|fighting
854|Sinistea|ghost
855|Polteageist|ghost
856|Hatenna|psychic
857|Hattrem|psychic
858|Hatterene|psychic,fairy
859|Impidimp|dark,fairy
860|Morgrem|dark,fairy
861|Grimmsnarl|dark,fairy
862|Obstagoon|dark,normal
863|Perrserker|steel
864|Cursola|ghost
865|Sirfetch'd|fighting
866|Mr. Rime|ice,psychic
867|Runerigus|ground,ghost
868|Milcery|fairy
869|Alcremie|fairy
870|Falinks|fighting
871|Pincurchin|electric
872|Snom|ice,bug
873|Frosmoth|ice,bug
874|Stonjourner|rock
875|Eiscue|ice
876|Indeedee|psychic,normal
877|Morpeko|electric,dark
878|Cufant|steel
879|Copperajah|steel
880|Dracozolt|electric,dragon
881|Arctozolt|electric,ice
882|Dracovish|water,dragon
883|Arctovish|water,ice
884|Duraludon|steel,dragon
885|Dreepy|dragon,ghost
886|Drakloak|dragon,ghost
887|Dragapult|dragon,ghost
888|Zacian|fairy
889|Zamazenta|fighting
890|Eternatus|poison,dragon
891|Kubfu|fighting
892|Urshifu|fighting,dark
893|Zarude|dark,grass
894|Regieleki|electric
895|Regidrago|dragon
896|Glastrier|ice
897|Spectrier|ghost
898|Calyrex|psychic,grass
899|Wyrdeer|normal,psychic
900|Kleavor|bug,rock
901|Ursaluna|ground,normal
902|Basculegion|water,ghost
903|Sneasler|poison,fighting
904|Overqwil|dark,poison
905|Enamorus|fairy,flying
906|Sprigatito|grass
907|Floragato|grass
908|Meowscarada|grass,dark
909|Fuecoco|fire
910|Crocalor|fire
911|Skeledirge|fire,ghost
912|Quaxly|water
913|Quaxwell|water
914|Quaquaval|water,fighting
915|Lechonk|normal
916|Oinkologne|normal
917|Tarountula|bug
918|Spidops|bug
919|Nymble|bug
920|Lokix|bug,dark
921|Pawmi|electric
922|Pawmo|electric,fighting
923|Pawmot|electric,fighting
924|Tandemaus|normal
925|Maushold|normal
926|Fidough|fairy
927|Dachsbun|fairy
928|Smoliv|grass,normal
929|Dolliv|grass,normal
930|Arboliva|grass,normal
931|Squawkabilly|normal,flying
932|Nacli|rock
933|Naclstack|rock
934|Garganacl|rock
935|Charcadet|fire
936|Armarouge|fire,psychic
937|Ceruledge|fire,ghost
938|Tadbulb|electric
939|Bellibolt|electric
940|Wattrel|electric,flying
941|Kilowattrel|electric,flying
942|Maschiff|dark
943|Mabosstiff|dark
944|Shroodle|poison,normal
945|Grafaiai|poison,normal
946|Bramblin|grass,ghost
947|Brambleghast|grass,ghost
948|Toedscool|ground,grass
949|Toedscruel|ground,grass
950|Klawf|rock
951|Capsakid|grass
952|Scovillain|grass,fire
953|Rellor|bug
954|Rabsca|bug,psychic
955|Flittle|psychic
956|Espathra|psychic
957|Tinkatink|fairy,steel
958|Tinkatuff|fairy,steel
959|Tinkaton|fairy,steel
960|Wiglett|water
961|Wugtrio|water
962|Bombirdier|flying,dark
963|Finizen|water
964|Palafin|water
965|Varoom|steel,poison
966|Revavroom|steel,poison
967|Cyclizar|dragon,normal
968|Orthworm|steel
969|Glimmet|rock,poison
970|Glimmora|rock,poison
971|Greavard|ghost
972|Houndstone|ghost
973|Flamigo|flying,fighting
974|Cetoddle|ice
975|Cetitan|ice
976|Veluza|water,psychic
977|Dondozo|water
978|Tatsugiri|dragon,water
979|Annihilape|fighting,ghost
980|Clodsire|poison,ground
981|Farigiraf|normal,psychic
982|Dudunsparce|normal
983|Kingambit|dark,steel
984|Great Tusk|ground,fighting
985|Scream Tail|fairy,psychic
986|Brute Bonnet|grass,dark
987|Flutter Mane|ghost,fairy
988|Slither Wing|bug,fighting
989|Sandy Shocks|electric,ground
990|Iron Treads|ground,steel
991|Iron Bundle|ice,water
992|Iron Hands|fighting,electric
993|Iron Jugulis|dark,flying
994|Iron Moth|fire,poison
995|Iron Thorns|rock,electric
996|Frigibax|dragon,ice
997|Arctibax|dragon,ice
998|Baxcalibur|dragon,ice
999|Gimmighoul|ghost
1000|Gholdengo|ghost,steel
1001|Wo-Chien|dark,grass
1002|Chien-Pao|dark,ice
1003|Ting-Lu|dark,ground
1004|Chi-Yu|dark,fire
1005|Roaring Moon|dragon,dark
1006|Iron Valiant|fairy,fighting
1007|Koraidon|fighting,dragon
1008|Miraidon|electric,dragon
1009|Walking Wake|water,dragon
1010|Iron Leaves|grass,psychic
1011|Dipplin|grass,dragon
1012|Poltchageist|grass,ghost
1013|Sinistcha|grass,ghost
1014|Okidogi|poison,fighting
1015|Munkidori|poison,psychic
1016|Fezandipiti|poison,fairy
1017|Ogerpon|grass
1018|Archaludon|steel,dragon
1019|Hydrapple|grass,dragon
1020|Gouging Fire|fire,dragon
1021|Raging Bolt|electric,dragon
1022|Iron Boulder|rock,psychic
1023|Iron Crown|steel,psychic
1024|Terapagos|normal
1025|Pecharunt|poison,ghost
`.trim();

// ── Parse base data ────────────────────────────────────────────────────────
function _parse(raw) {
  return raw.split('\n').map(line => {
    const [id, name, typeStr] = line.split('|');
    return { id: parseInt(id), name, types: typeStr.split(','), spriteId: parseInt(id) };
  });
}

// ── Variants / forms (spriteId = PokeAPI form sprite ID) ──────────────────
// Only Pokemon with ≤ 8 total forms are listed here.
const VARIANTS = [
  // ── Gen 3-4 forms (all API-verified) ──────────────────────────────────────
  {id:'386-attack',  name:'Deoxys (Attack)',  types:['psychic'],        spriteId:10001},
  {id:'386-defense', name:'Deoxys (Defense)', types:['psychic'],        spriteId:10002},
  {id:'386-speed',   name:'Deoxys (Speed)',   types:['psychic'],        spriteId:10003},
  {id:'413-sandy',   name:'Wormadam (Sandy)', types:['bug','ground'],   spriteId:10004},
  {id:'413-trash',   name:'Wormadam (Trash)', types:['bug','steel'],    spriteId:10005},
  {id:'492-sky',     name:'Shaymin (Sky)',    types:['grass','flying'], spriteId:10006},
  {id:'487-origin',  name:'Giratina (Origin)',types:['ghost','dragon'], spriteId:10007},
  {id:'479-heat',    name:'Rotom (Heat)',     types:['electric','fire'],   spriteId:10008},
  {id:'479-wash',    name:'Rotom (Wash)',     types:['electric','water'],  spriteId:10009},
  {id:'479-frost',   name:'Rotom (Frost)',    types:['electric','ice'],    spriteId:10010},
  {id:'479-fan',     name:'Rotom (Fan)',      types:['electric','flying'], spriteId:10011},
  {id:'479-mow',     name:'Rotom (Mow)',      types:['electric','grass'],  spriteId:10012},
  {id:'351-sunny',   name:'Castform (Sunny)', types:['fire'],   spriteId:10013},
  {id:'351-rainy',   name:'Castform (Rainy)', types:['water'],  spriteId:10014},
  {id:'351-snowy',   name:'Castform (Snowy)', types:['ice'],    spriteId:10015},

  // ── Gen 5 forms ───────────────────────────────────────────────────────────
  {id:'550-blue',       name:'Basculin (Blue-Striped)',  types:['water'],              spriteId:10016},
  {id:'555-zen',        name:'Darmanitan (Zen)',         types:['fire','psychic'],     spriteId:10017},
  {id:'648-pirouette',  name:'Meloetta (Pirouette)',     types:['normal','fighting'],  spriteId:10018},
  {id:'641-therian',    name:'Tornadus (Therian)',       types:['flying'],             spriteId:10019},
  {id:'642-therian',    name:'Thundurus (Therian)',      types:['electric','flying'],  spriteId:10020},
  {id:'645-therian',    name:'Landorus (Therian)',       types:['ground','flying'],    spriteId:10021},
  {id:'646-black',      name:'Kyurem (Black)',           types:['dragon','ice'],       spriteId:10022},
  {id:'646-white',      name:'Kyurem (White)',           types:['dragon','ice'],       spriteId:10023},
  {id:'647-resolute',   name:'Keldeo (Resolute)',        types:['water','fighting'],   spriteId:10024},
  {id:'550-white',      name:'Basculin (White-Striped)', types:['water'],              spriteId:10247},

  // ── Gen 6 forms ───────────────────────────────────────────────────────────
  {id:'678-f',      name:'Meowstic (F)',       types:['psychic'],        spriteId:10025},
  {id:'681-blade',  name:'Aegislash (Blade)',  types:['steel','ghost'],  spriteId:10026},
  {id:'710-small',  name:'Pumpkaboo (Small)',  types:['ghost','grass'],  spriteId:10027},
  {id:'710-large',  name:'Pumpkaboo (Large)',  types:['ghost','grass'],  spriteId:10028},
  {id:'710-super',  name:'Pumpkaboo (Super)',  types:['ghost','grass'],  spriteId:10029},
  {id:'711-small',  name:'Gourgeist (Small)',  types:['ghost','grass'],  spriteId:10030},
  {id:'711-large',  name:'Gourgeist (Large)',  types:['ghost','grass'],  spriteId:10031},
  {id:'711-super',  name:'Gourgeist (Super)',  types:['ghost','grass'],  spriteId:10032},
  {id:'720-unbound',name:'Hoopa (Unbound)',    types:['psychic','dark'], spriteId:10086},

  // ── Gen 7 forms ───────────────────────────────────────────────────────────
  {id:'741-pompom',    name:'Oricorio (Pom-Pom)',     types:['electric','flying'], spriteId:10123},
  {id:'741-pau',       name:"Oricorio (Pa'u)",        types:['psychic','flying'],  spriteId:10124},
  {id:'741-sensu',     name:'Oricorio (Sensu)',        types:['ghost','flying'],    spriteId:10125},
  {id:'745-midnight',  name:'Lycanroc (Midnight)',    types:['rock'],              spriteId:10126},
  {id:'746-school',    name:'Wishiwashi (School)',    types:['water'],             spriteId:10127},
  {id:'745-dusk',      name:'Lycanroc (Dusk)',        types:['rock'],              spriteId:10152},
  {id:'778-busted',    name:'Mimikyu (Busted)',       types:['fairy','ghost'],     spriteId:10143},
  {id:'800-dusk',      name:'Necrozma (Dusk Mane)',   types:['psychic','steel'],   spriteId:10155},
  {id:'800-dawn',      name:'Necrozma (Dawn Wings)',  types:['psychic','ghost'],   spriteId:10156},
  {id:'800-ultra',     name:'Necrozma (Ultra)',       types:['psychic'],           spriteId:10157},
  {id:'718-complete',  name:'Zygarde (Complete)',     types:['dragon','ground'],   spriteId:10120},
  {id:'718-10',        name:'Zygarde (10%)',          types:['dragon','ground'],   spriteId:10181},

  // ── Alolan forms ──────────────────────────────────────────────────────────
  {id:'19-alola',  name:'Rattata (Alola)',   types:['dark','normal'],     spriteId:10091},
  {id:'20-alola',  name:'Raticate (Alola)',  types:['dark','normal'],     spriteId:10092},
  {id:'26-alola',  name:'Raichu (Alola)',    types:['electric','psychic'],spriteId:10100},
  {id:'27-alola',  name:'Sandshrew (Alola)', types:['ice','steel'],       spriteId:10101},
  {id:'28-alola',  name:'Sandslash (Alola)', types:['ice','steel'],       spriteId:10102},
  {id:'37-alola',  name:'Vulpix (Alola)',    types:['ice'],               spriteId:10103},
  {id:'38-alola',  name:'Ninetales (Alola)', types:['ice','fairy'],       spriteId:10104},
  {id:'50-alola',  name:'Diglett (Alola)',   types:['ground','steel'],    spriteId:10105},
  {id:'51-alola',  name:'Dugtrio (Alola)',   types:['ground','steel'],    spriteId:10106},
  {id:'52-alola',  name:'Meowth (Alola)',    types:['dark'],              spriteId:10107},
  {id:'53-alola',  name:'Persian (Alola)',   types:['dark'],              spriteId:10108},
  {id:'74-alola',  name:'Geodude (Alola)',   types:['rock','electric'],   spriteId:10109},
  {id:'75-alola',  name:'Graveler (Alola)',  types:['rock','electric'],   spriteId:10110},
  {id:'76-alola',  name:'Golem (Alola)',     types:['rock','electric'],   spriteId:10111},
  {id:'88-alola',  name:'Grimer (Alola)',    types:['poison','dark'],     spriteId:10112},
  {id:'89-alola',  name:'Muk (Alola)',       types:['poison','dark'],     spriteId:10113},
  {id:'103-alola', name:'Exeggutor (Alola)', types:['grass','dragon'],    spriteId:10114},
  {id:'105-alola', name:'Marowak (Alola)',   types:['fire','ghost'],      spriteId:10115},

  // ── Galarian forms ────────────────────────────────────────────────────────
  {id:'52-galar',  name:'Meowth (Galar)',     types:['steel'],            spriteId:10161},
  {id:'77-galar',  name:'Ponyta (Galar)',     types:['psychic'],          spriteId:10162},
  {id:'78-galar',  name:'Rapidash (Galar)',   types:['psychic','fairy'],  spriteId:10163},
  {id:'79-galar',  name:'Slowpoke (Galar)',   types:['psychic'],          spriteId:10164},
  {id:'80-galar',  name:'Slowbro (Galar)',    types:['poison','psychic'], spriteId:10165},
  {id:'83-galar',  name:"Farfetch'd (Galar)", types:['fighting'],         spriteId:10166},
  {id:'110-galar', name:'Weezing (Galar)',    types:['poison','fairy'],   spriteId:10167},
  {id:'122-galar', name:'Mr. Mime (Galar)',   types:['ice','psychic'],    spriteId:10168},
  {id:'144-galar', name:'Articuno (Galar)',   types:['psychic','flying'], spriteId:10169},
  {id:'145-galar', name:'Zapdos (Galar)',     types:['fighting','flying'],spriteId:10170},
  {id:'146-galar', name:'Moltres (Galar)',    types:['dark','flying'],    spriteId:10171},
  {id:'199-galar', name:'Slowking (Galar)',   types:['poison','psychic'], spriteId:10172},
  {id:'222-galar', name:'Corsola (Galar)',    types:['ghost'],            spriteId:10173},
  {id:'263-galar', name:'Zigzagoon (Galar)',  types:['dark','normal'],    spriteId:10174},
  {id:'264-galar', name:'Linoone (Galar)',    types:['dark','normal'],    spriteId:10175},
  {id:'554-galar', name:'Darumaka (Galar)',   types:['ice'],              spriteId:10176},
  {id:'555-galar', name:'Darmanitan (Galar)', types:['ice'],              spriteId:10177},
  {id:'555-galar-zen', name:'Darmanitan (Galar Zen)', types:['ice','fire'], spriteId:10178},
  {id:'562-galar', name:'Yamask (Galar)',     types:['ground','ghost'],   spriteId:10179},
  {id:'618-galar', name:'Stunfisk (Galar)',   types:['ground','steel'],   spriteId:10180},

  // ── Hisuian forms ─────────────────────────────────────────────────────────
  {id:'58-hisui',  name:'Growlithe (Hisui)',  types:['fire','rock'],       spriteId:10229},
  {id:'59-hisui',  name:'Arcanine (Hisui)',   types:['fire','rock'],       spriteId:10230},
  {id:'100-hisui', name:'Voltorb (Hisui)',    types:['electric','grass'],  spriteId:10231},
  {id:'101-hisui', name:'Electrode (Hisui)',  types:['electric','grass'],  spriteId:10232},
  {id:'157-hisui', name:'Typhlosion (Hisui)', types:['fire','ghost'],      spriteId:10233},
  {id:'211-hisui', name:'Qwilfish (Hisui)',   types:['dark','poison'],     spriteId:10234},
  {id:'215-hisui', name:'Sneasel (Hisui)',    types:['fighting','poison'], spriteId:10235},
  {id:'503-hisui', name:'Samurott (Hisui)',   types:['water','dark'],      spriteId:10236},
  {id:'549-hisui', name:'Lilligant (Hisui)',  types:['grass','fighting'],  spriteId:10237},
  {id:'570-hisui', name:'Zorua (Hisui)',      types:['normal','ghost'],    spriteId:10238},
  {id:'571-hisui', name:'Zoroark (Hisui)',    types:['normal','ghost'],    spriteId:10239},
  {id:'628-hisui', name:'Braviary (Hisui)',   types:['psychic','flying'],  spriteId:10240},
  {id:'705-hisui', name:'Sliggoo (Hisui)',    types:['steel','dragon'],    spriteId:10241},
  {id:'706-hisui', name:'Goodra (Hisui)',     types:['steel','dragon'],    spriteId:10242},
  {id:'713-hisui', name:'Avalugg (Hisui)',    types:['ice','rock'],        spriteId:10243},
  {id:'724-hisui', name:'Decidueye (Hisui)',  types:['grass','fighting'],  spriteId:10244},

  // ── Paldean forms ─────────────────────────────────────────────────────────
  {id:'128-paldea-combat', name:'Tauros (Paldea, Combat)', types:['fighting'],        spriteId:10250},
  {id:'128-paldea-blaze',  name:'Tauros (Paldea, Blaze)',  types:['fighting','fire'], spriteId:10251},
  {id:'128-paldea-aqua',   name:'Tauros (Paldea, Aqua)',   types:['fighting','water'],spriteId:10252},
  {id:'194-paldea',        name:'Wooper (Paldea)',         types:['poison','ground'], spriteId:10253},

  // ── Gen 8 forms ───────────────────────────────────────────────────────────
  {id:'849-low-key',   name:'Toxtricity (Low Key)',      types:['electric','poison'],  spriteId:10184},
  {id:'875-noice',     name:'Eiscue (Noice Face)',       types:['ice'],                spriteId:10185},
  {id:'876-f',         name:'Indeedee (F)',              types:['psychic','normal'],   spriteId:10186},
  {id:'877-hangry',    name:'Morpeko (Hangry)',          types:['electric','dark'],    spriteId:10187},
  {id:'888-crowned',   name:'Zacian (Crowned)',          types:['fairy','steel'],      spriteId:10188},
  {id:'889-crowned',   name:'Zamazenta (Crowned)',       types:['fighting','steel'],   spriteId:10189},
  {id:'892-rapid',     name:'Urshifu (Rapid Strike)',    types:['fighting','water'],   spriteId:10191},
  {id:'898-ice',       name:'Calyrex (Ice Rider)',       types:['psychic','ice'],      spriteId:10193},
  {id:'898-shadow',    name:'Calyrex (Shadow Rider)',    types:['psychic','ghost'],    spriteId:10194},
  {id:'902-f',         name:'Basculegion (F)',           types:['water','ghost'],      spriteId:10248},
  {id:'905-therian',   name:'Enamorus (Therian)',        types:['fairy','flying'],     spriteId:10249},

  // ── Gen 9 forms ───────────────────────────────────────────────────────────
  {id:'916-f',         name:'Oinkologne (F)',            types:['normal'],             spriteId:10254},
  {id:'982-three',     name:'Dudunsparce (Three-Seg)',   types:['normal'],             spriteId:10255},
  {id:'964-hero',      name:'Palafin (Hero)',            types:['water'],              spriteId:10256},
  {id:'925-three',     name:'Maushold (Three)',          types:['normal'],             spriteId:10257},
  {id:'978-droopy',    name:'Tatsugiri (Droopy)',        types:['dragon','water'],     spriteId:10258},
  {id:'978-stretchy',  name:'Tatsugiri (Stretchy)',      types:['dragon','water'],     spriteId:10259},
  {id:'931-blue',      name:'Squawkabilly (Blue)',       types:['normal','flying'],    spriteId:10260},
  {id:'931-yellow',    name:'Squawkabilly (Yellow)',     types:['normal','flying'],    spriteId:10261},
  {id:'931-white',     name:'Squawkabilly (White)',      types:['normal','flying'],    spriteId:10262},
  {id:'999-roaming',   name:'Gimmighoul (Roaming)',      types:['ghost'],              spriteId:10263},
  {id:'1017-wellspring',  name:'Ogerpon (Wellspring)',   types:['grass','water'],      spriteId:10273},
  {id:'1017-hearthflame', name:'Ogerpon (Hearthflame)',  types:['grass','fire'],       spriteId:10274},
  {id:'1017-cornerstone', name:'Ogerpon (Cornerstone)',  types:['grass','rock'],       spriteId:10275},
  {id:'1024-terastal', name:'Terapagos (Terastal)',      types:['normal'],             spriteId:10276},
  {id:'1024-stellar',  name:'Terapagos (Stellar)',       types:['normal'],             spriteId:10277},
];

// ── Mega evolutions: pokemonId → array of mega names ─────────────────────
const MEGA_EVOLUTIONS = {
  3:   ['Mega Venusaur'],
  6:   ['Mega Charizard X', 'Mega Charizard Y'],
  9:   ['Mega Blastoise'],
  15:  ['Mega Beedrill'],
  18:  ['Mega Pidgeot'],
  65:  ['Mega Alakazam'],
  80:  ['Mega Slowbro'],
  94:  ['Mega Gengar'],
  115: ['Mega Kangaskhan'],
  127: ['Mega Pinsir'],
  130: ['Mega Gyarados'],
  142: ['Mega Aerodactyl'],
  150: ['Mega Mewtwo X', 'Mega Mewtwo Y'],
  181: ['Mega Ampharos'],
  208: ['Mega Steelix'],
  212: ['Mega Scizor'],
  214: ['Mega Heracross'],
  229: ['Mega Houndoom'],
  248: ['Mega Tyranitar'],
  254: ['Mega Sceptile'],
  257: ['Mega Blaziken'],
  260: ['Mega Swampert'],
  282: ['Mega Gardevoir'],
  302: ['Mega Sableye'],
  303: ['Mega Mawile'],
  306: ['Mega Aggron'],
  308: ['Mega Medicham'],
  310: ['Mega Manectric'],
  319: ['Mega Sharpedo'],
  323: ['Mega Camerupt'],
  334: ['Mega Altaria'],
  354: ['Mega Banette'],
  359: ['Mega Absol'],
  362: ['Mega Glalie'],
  373: ['Mega Salamence'],
  376: ['Mega Metagross'],
  380: ['Mega Latias'],
  381: ['Mega Latios'],
  384: ['Mega Rayquaza'],
  428: ['Mega Lopunny'],
  445: ['Mega Garchomp'],
  448: ['Mega Lucario'],
  460: ['Mega Abomasnow'],
  475: ['Mega Gallade'],
  531: ['Mega Audino'],
  719: ['Mega Diancie'],
};

// ── Mega sprite IDs (mega name → PokeAPI sprite ID) ───────────────────────
const MEGA_SPRITE_IDS = {
  'Mega Venusaur':    10033,
  'Mega Charizard X': 10034,
  'Mega Charizard Y': 10035,
  'Mega Blastoise':   10036,
  'Mega Beedrill':    10090,
  'Mega Pidgeot':     10073,
  'Mega Alakazam':    10037,
  'Mega Slowbro':     10071,
  'Mega Gengar':      10038,
  'Mega Kangaskhan':  10039,
  'Mega Pinsir':      10040,
  'Mega Gyarados':    10041,
  'Mega Aerodactyl':  10042,
  'Mega Mewtwo X':    10043,
  'Mega Mewtwo Y':    10044,
  'Mega Ampharos':    10045,
  'Mega Steelix':     10072,
  'Mega Scizor':      10046,
  'Mega Heracross':   10047,
  'Mega Houndoom':    10048,
  'Mega Tyranitar':   10049,
  'Mega Sceptile':    10065,
  'Mega Blaziken':    10050,
  'Mega Swampert':    10064,
  'Mega Gardevoir':   10051,
  'Mega Sableye':     10066,
  'Mega Mawile':      10052,
  'Mega Aggron':      10053,
  'Mega Medicham':    10054,
  'Mega Manectric':   10055,
  'Mega Sharpedo':    10070,
  'Mega Camerupt':    10087,
  'Mega Altaria':     10067,
  'Mega Banette':     10056,
  'Mega Absol':       10057,
  'Mega Glalie':      10074,
  'Mega Salamence':   10089,
  'Mega Metagross':   10076,
  'Mega Latias':      10062,
  'Mega Latios':      10063,
  'Mega Rayquaza':    10079,
  'Mega Lopunny':     10088,
  'Mega Garchomp':    10058,
  'Mega Lucario':     10059,
  'Mega Abomasnow':   10060,
  'Mega Gallade':     10068,
  'Mega Audino':      10069,
  'Mega Diancie':     10075,
};

// ── Type colours ───────────────────────────────────────────────────────────
const TYPE_COLORS = {
  normal:'#A8A878',   fire:'#F08030',    water:'#6890F0',
  electric:'#F8D030', grass:'#78C850',   ice:'#98D8D8',
  fighting:'#C03028', poison:'#A040A0',  ground:'#E0C068',
  flying:'#A890F0',   psychic:'#F85888', bug:'#A8B820',
  rock:'#B8A038',     ghost:'#705898',   dragon:'#7038F8',
  dark:'#705848',     steel:'#B8B8D0',   fairy:'#EE99AC',
};

// ── Build the full list (variants inserted after their base form) ──────────
function _buildAllPokemon() {
  const base = _parse(_RAW);
  const result = [];
  const used = new Set();
  for (const p of base) {
    result.push(p);
    for (const v of VARIANTS) {
      if (parseInt(v.id) === p.id) { result.push(v); used.add(v.id); }
    }
  }
  for (const v of VARIANTS) { if (!used.has(v.id)) result.push(v); }
  return result;
}
const ALL_POKEMON = _buildAllPokemon();
