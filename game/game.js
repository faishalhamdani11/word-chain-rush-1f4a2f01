"use strict";
/* Word Chain Rush - an original word-chain game.
   Type a word that starts with the last letter of the previous word.
   Longer words score more and add time; streaks raise the combo;
   the golden letter triples points. No network, no assets. */

const WORDS = [
"aaa","aarons","abandoned","abbreviate","ability","able","abnormal","abort","about","above","abroad","abrupt",
"abs","absent","absolute","absolutely","absolutes","absorbs","abstract","academic","accent","accented","accept","acceptable",
"acceptance","accepted","accepting","accepts","access","accessed","accessible","accident","accidental","accomplish","accor","according",
"account","accountant","accounting","accounts","accrual","accuracy","accurate","accurately","ace","aceadb","acef","acefitness",
"achieved","acid","acquired","acrobat","acroform","acronyms","across","act","acting","action","actionable","actions",
"activate","activating","activation","active","actively","activities","activity","actor","acts","actual","actually","acute",
"adapt","adaptation","adapters","adapts","add","added","adding","addition","additional","address","addressed","addresses",
"adds","adherence","adjacent","adjust","adjustable","adjusted","adjusting","adjustment","admin","admins","admission","admissions",
"admit","admitted","adobe","adopt","adoption","adr","ads","adult","adults","advance","advanced","advancing",
"advantage","advertise","advertised","advertiser","advertises","advice","advise","adviser","advising","advisories","advisory","aenergy",
"aerobus","affect","affected","affects","affirm","affordable","afp","afresh","after","afternoon","aftership","afterward",
"afterwards","again","against","age","aged","agency","agenda","agent","agentic","agents","ages","agg",
"aggregate","aggregated","aggregates","aggregator","aggressive","aging","agoda","agree","agreed","agreeing","agreement","agrees",
"ahead","aider","aim","air","airbnb","aircraft","airline","airlines","airplane","airport","airports","airside",
"airtrain","alarm","alarms","album","albums","alcohol","alert","alerts","alex","algae","algorithm","alhambra",
"alias","aliases","alice","alien","align","aligned","alignment","alike","alive","all","allergen","allergies",
"allergy","allocation","allow","allowance","allowances","allowed","allowing","allowlist","allows","almost","alone","along",
"alongside","aloud","alpha","alphabet","already","also","alt","altar","alter","alternates","although","altitude",
"always","amazon","ambassador","amber","ambient","ambiguity","ambiguous","ambulance","amd","amend","amendment","amendments",
"amends","amenities","amenity","america","american","among","amount","amounts","amp","ample","amtrak","amuse",
"analysis","analytics","analyze","analyzed","analyzing","ancestor","ancestors","ancestry","anchor","anchored","anchors","ancient",
"and","anderson","android","anecdotal","angel","anghami","angle","angles","angry","animal","animation","ankle",
"ann","annot","annotated","annotation","annots","announce","announced","announces","annoy","annual","annualize","anonymous",
"another","answer","answered","answering","answers","anthem","anthropic","anton","any","anyone","anything","anytime",
"anyway","anywhere","apart","apartments","api","apis","apower","app","appealed","appear","appearance","appeared",
"appears","append","appendix","appends","apple","appliances","applicable","applied","applies","apply","applying","approach",
"approval","approvals","approve","approved","approves","approving","apps","apr","april","apron","aptly","arabic",
"arbiter","arbitrary","arbor","arcade","arch","archetype","archival","archive","archived","archives","archiving","archivo",
"are","area","arena","argentina","argos","args","argue","argument","arguments","argv","aria","arial",
"arise","arithmetic","arlo","arm","arming","armor","arms","army","aroma","around","arrange","arranged",
"array","arrays","arrival","arrivals","arrive","arrived","arrives","arriving","arrow","art","article","articles",
"artifact","artifacts","artificial","artist","artists","artnqq","artwork","asana","ascii","ashen","asia","aside",
"ask","asked","askew","asking","asks","asleep","aspect","aspects","assemble","assembled","assembles","assembly",
"assert","asserts","assessment","asset","assets","assign","assigned","assignee","assignees","assignment","assigns","assist",
"assistant","associated","assume","assumed","assumes","assuming","assumption","asterisks","asymmetric","async","atif","atlas",
"atlassian","atmosphere","atom","atomically","ats","attach","attached","attaches","attaching","attachment","attacking","attempt",
"attempted","attempts","attend","attendee","attendees","attention","attest","attested","attic","attr","attraction","attribute",
"attributed","attributes","auction","audience","audiences","audio","audit","audited","audits","aufqssqem","aunt","australia",
"australian","austria","auth","authd","authentic","author","authored","authoring","authority","authorize","authorized","authorizes",
"authors","authorship","auto","autodial","autodials","autoeurope","automate","automated","automatic","automation","autumn","avail",
"available","avatar","avenge","avenue","average","averages","avg","aviator","avic","avif","avis","avocado",
"avoid","avoiding","avoids","await","awaited","awaiting","awake","award","awarded","aware","awareness","away",
"awful","awkward","awkwardly","axes","axis","axs","azure","back","backdrop","backed","backend","backfill",
"background","backing","backlog","backoff","backstop","backticks","backup","backups","bacon","bad","badge","badges",
"badly","bag","bagel","baggage","bags","bahn","baidu","bait","bake","balance","balanced","balances",
"balancing","bald","ball","ballpark","bamboo","ban","banana","band","bandcamp","bandit","bands","banjo",
"bank","banker","banking","bankrate","banned","banner","bans","bar","barber","bare","bargain","bark",
"barn","barrel","barrier","bars","base","based","baseline","basename","bases","bash","basic","basil",
"basin","basis","basket","bass","batch","batches","bath","battle","bayou","bbb","bbox","bcc",
"bcferries","bcp","beach","beacon","bead","beak","beam","bean","bear","beard","bearer","bearing",
"bears","beast","beat","beats","beauty","beaver","bebas","became","because","become","becomes","becoming",
"bed","bedroom","beef","beehiiv","been","beep","beer","before","began","begin","beginner","beginning",
"begins","begun","behalf","behave","behaves","behavior","behaviour","behind","being","belief","believable","bell",
"belong","belonging","belongs","below","belt","bench","benchmark","benchmarks","bend","beneath","benefit","benefits",
"bengali","bent","bento","berry","beside","besides","best","bestbuy","bet","betray","better","between",
"bevel","beware","beyond","bhh","bicycle","bid","bids","big","bigger","biggest","bigint","bike",
"bikes","bilingual","bill","billed","billing","bills","bin","binaries","binary","bind","binding","bindings",
"bing","bingo","bio","biological","biology","biomarkers","biometric","biometrics","bird","birth","birthday","bishop",
"bit","bitcoin","bite","bitter","black","blade","blame","blaming","blank","blanked","blast","blayzer",
"blaze","ble","bleached","bleak","bleed","bleeding","bleeds","blend","blending","bless","blind","blindly",
"blink","bliss","blitz","blob","blobs","blobstore","block","blocked","blocker","blockers","blocking","blocks",
"blog","blond","blood","bloom","blossom","blot","blow","blown","blue","bluetooth","blur","blurry",
"blush","board","boarding","boards","boast","boat","bobcat","bodies","body","bodyweight","bogus","boil",
"bold","bolded","bolt","bomb","bond","bone","bongo","bonus","book","bookable","booked","booking",
"bookings","bookish","bookmark","books","bool","boolean","boost","boosting","boot","booth","boots","bootstrap",
"border","borders","bore","born","borrow","borrowed","borrower","boss","bot","botany","both","bother",
"bots","bottle","bottleneck","bottom","bought","bounce","bounced","bound","boundaries","boundary","bounded","bounding",
"bounds","bounties","bounty","bowel","bowl","box","boxer","boxes","boxing","boy","bpgfrje","bpm",
"brace","bradley","brain","brainstorm","brake","branch","branches","branching","brand","branded","branding","brands",
"bras","brass","brave","brazil","breach","bread","break","breakdowns","breakfast","breaking","breakout","breakouts",
"breaks","breathe","breathing","breeze","brett","brevity","brevo","brew","briar","brick","bride","bridge",
"bridges","brief","briefed","briefing","briefings","briefly","briefs","bright","brightness","brim","bring","bringing",
"brings","brink","brisk","britain","british","bro","broad","broaden","broadening","broader","broadly","broccoli",
"brochure","broke","broken","broker","brokerage","bronze","brood","brook","broom","brother","brought","brow",
"brown","browsable","browse","browser","browsing","bruise","brunch","brush","brushes","brutal","btb","bthome",
"btn","btrim","bubble","bucket","buckle","buddy","budget","budgeted","budgeting","budgets","buffalo","buffer",
"buffers","buffet","bug","buggy","build","builder","building","builds","built","builtin","bulb","bulk",
"bulky","bull","bullet","bullets","bully","bump","bun","bunch","bundle","bundled","bundles","bundling",
"bunker","bunny","burbank","burden","bureau","burger","burglar","burial","buried","burly","burn","burned",
"burst","bursts","bury","bus","buses","bush","business","businesses","busy","busyness","but","butcher",
"butler","butter","button","buttons","buy","buyer","buying","buys","buzz","byline","bypass","byte",
"bytea","bytes","caa","cabbage","cabin","cabins","cable","cacao","cache","cached","caches","caching",
"cactus","caddy","cadence","cadet","cafe","cage","cake","calculate","calculator","calendar","calendars","calendly",
"calf","calibri","call","callback","called","caller","callers","calling","callout","calls","calm","calorie",
"calories","came","camel","camera","camp","campaign","campaigns","campus","can","canada","canadian","canal",
"canary","cancel","canceled","cancelled","cancelling","cancels","cancer","candid","candidate","candidates","candle","candy",
"cane","canine","cannon","cannot","canoe","canonical","canopy","cantaloupe","canva","canvas","canyon","cap",
"capability","capable","capacity","cape","capital","capped","caps","capsule","captain","captcha","captchas","caption",
"captions","capture","captured","captures","car","caramel","carat","carbon","card","cardboard","cards","care",
"cared","career","careful","carefully","caregiving","careless","cargo","caribou","carmen","carnival","carol","carousel",
"carousels","carp","carpet","carriage","carried","carrier","carriers","carries","carrot","carry","carrying","cars",
"cart","carton","cartoon","carts","carve","cas","cascade","case","cases","caseta","cash","cashback",
"cashier","casing","casino","casket","cast","casting","castle","casts","casual","cat","catalog","cataloged",
"catalogs","catbox","catch","catchall","catches","categories","category","cater","cattle","caught","cause","caused",
"causes","caution","cave","caveat","caveats","cavern","cavity","cbo","cbsja","ccbcdfa","ccd","ccr",
"cdn","cdnjs","cease","cebaa","cedar","ceil","ceiling","ceilings","celebrate","celery","cell","cellar",
"cells","cellular","cement","census","cent","center","centered","centering","central","centrally","centre","cents",
"century","ceo","cereal","ceremony","certain","certified","certify","cfcc","chain","chains","chair","chalk",
"challenge","challenges","chamber","champion","chance","chances","change","changed","changes","changing","channel","channels",
"chant","chaos","chapter","char","character","characters","charcoal","charge","charged","charges","charging","chariot",
"charity","charm","chars","charset","chart","charting","charts","chase","chasm","chat","chatbox","chatgpt",
"chats","cheap","cheaper","cheapest","cheaply","cheat","check","checkbox","checked","checker","checkin","checking",
"checklist","checklists","checkout","checkouts","checkpoint","checks","checksum","cheddar","cheek","cheer","cheese","chef",
"chemical","cherry","chess","chest","chew","chick","chicken","chief","child","children","chili","chill",
"chimney","chin","china","chinese","chip","chipmunk","chips","chisel","chive","chmod","chocolate","choice",
"choices","choose","chooses","choosing","chop","chord","chore","chorus","chose","chosen","chowder","chrome",
"chromium","chronicle","chrono","chubby","chuck","chuckle","chunk","chunking","chunks","church","churn","chute",
"cider","cigar","cinch","cinema","cinnamon","circle","circleback","circus","cistern","citadel","citation","citations",
"cite","cited","cites","cities","citizen","citrus","city","civil","claim","claimable","claimant","claimed",
"claiming","claims","clam","clamp","clan","clap","clarify","clarifying","clarinet","clarity","clash","clasp",
"class","classes","classic","classified","classifier","classify","claude","clause","claw","clay","clean","cleaned",
"cleaning","cleanly","cleanup","clear","clearance","cleared","clearer","clearing","clearly","clears","cleat","cleaver",
"cleft","clerk","clever","cli","click","clickable","clicking","clicks","client","clients","cliff","climate",
"climb","climbing","clinch","cline","clinic","clinical","clinician","clinicians","clip","clipped","clipping","clips",
"clis","cloak","clock","clocks","clog","clone","close","closed","closely","closeness","closer","closes",
"closest","closet","closing","closings","closure","cloth","clothes","clothing","cloud","cloudflare","clout","clove",
"clover","clown","club","clubmaster","clubs","cluck","clue","clues","clump","clumsy","clunk","cluster",
"clustering","clutch","clutter","cmd","coach","coaching","coal","coalesce","coalition","coarse","coast","coat",
"coax","cobalt","cobble","cobra","cobweb","cockatoo","cocktail","coco","cocoa","coconut","cocoon","cod",
"code","codebuddy","codebuff","coded","codename","codenames","codes","codesha","codeshare","codeshares","codex","coding",
"coffee","coffer","coffin","cog","coherent","cohost","coil","coin","coinbase","coke","cola","colander",
"cold","cole","coleslaw","colic","collage","collapse","collapses","collapsing","collar","collect","collected","collecting",
"collection","collectors","collects","college","collide","colliding","collie","collision","colloid","colloquial","collude","colon",
"colonel","colonial","colons","colony","color","colored","colorful","colorless","colors","colossal","colour","colt",
"columbine","column","columnist","columns","com","combat","combination","combine","combined","combines","combining","come",
"comeback","comedian","comedy","comely","comer","comes","comet","comfort","comfortable","comfy","comic","comical",
"coming","comma","command","commander","commando","commands","commas","comment","commentary","commentex","comments","commerce",
"commercial","commission","commit","commitment","commits","committed","committee","committing","commodity","common","commonly","commonplace",
"commonsense","commonwealth","commotion","comms","communal","commune","communicate","community","commute","commuter","compact","compaction",
"companies","companion","company","comparable","comparator","compare","compared","compares","comparing","comparison","compass","compatible",
"compel","compete","competing","competitor","compile","compiles","complain","complaint","complete","completed","completes","completing",
"completion","complex","compliance","complicate","compliment","comply","component","components","compose","composed","composer","composing",
"composio","composite","composited","composites","composition","compost","compound","comprehend","compress","compressed","comprise","compromise",
"compulsion","compulsory","compute","computed","computer","computes","computing","comrade","con","concat","concave","conceal",
"concede","conceit","conceive","concentrate","concept","conceptual","concern","concerning","concerns","concert","concession","concierge",
"concise","conclude","concludes","concluding","conclusion","concoct","concord","concourse","concrete","concur","concurrent","concussion",
"condemn","condense","condenser","condiment","condition","conditional","conditioner","conditions","condo","condole","condominium","condone",
"condor","conduce","conduct","conductor","conducts","conduit","cone","confection","confectioner","confederate","confer","conference",
"confess","confession","confetti","confidant","confide","confidence","confident","confidential","config","configuration","configure","configured",
"confine","confined","confinement","confirm","confirmation","confirmed","confirming","confirms","confiscate","conflict","conflicts","confluence",
"conform","conformist","conformity","confound","confront","confrontation","confuse","confused","confusing","confusion","confute","conga",
"congeal","congee","congenial","congeniality","congenital","conger","congest","congested","congestion","conglomerate","congratulate","congratulation",
"congratulations","congregate","congregation","congress","congressional","congressman","congresswoman","congruent","congruity","congruous","conic","conifer",
"coniferous","conjecture","conjoin","conjugal","conjugate","conjugated","conjugates","conjugating","conjugation","conjunct","conjunction","conjunctive",
"conjunctivitis","conjuncture","conjuration","conjure","conjured","conjurer","conjures","conjuring","conk","conked","conker","conking",
"conks","conman","conmen","conn","connect","connected","connectedness","connecter","connectible","connecting","connection","connections",
"connective","connectively","connectivity","connector","connectors","connects","conner","conners","connexion","connexions","connexive","connexives",
"conney","conneys","connie","connies","connive","connived","conniver","connivers","connives","conniving","connoisseur","connoisseurs",
"connotation","connotations","connotative","connotatively","connotativeness","connotatives","connote","connoted","connotes","connoting","connubial","consent",
"consented","consider","considered","consistent","console","const","constant","constants","constraint","construct","consult","consulted",
"consume","consumed","consumer","contact","contacting","contacts","contain","contained","container","containers","containing","contains",
"contender","contenders","content","contents","contest","contests","context","contexts","continue","continued","continues","continuing",
"continuous","contract","contracts","contradict","contrast","contribute","control","controlled","controls","conv","convenient","conversely",
"conversion","convert","converted","converting","conveys","cookie","cookies","cool","cooldown","coordinate","copernicus","copied",
"copies","copilot","copy","copyable","copying","core","corner","corners","corolla","corporate","corpus","correct",
"corrected","correction","correctly","corrects","corrupt","cosmos","cost","costs","could","count","counted","counter",
"counters","counting","countries","country","counts","county","couple","coupon","courier","course","courses","court",
"cover","coverage","covered","covering","covers","coworker","cozy","cpc","cpm","cpu","cpus","craft",
"craigslist","cramped","crash","crashed","crashes","crates","crawl","create","created","creates","creating","creation",
"creative","creatives","creator","creators","credential","credit","credited","credits","crisis","crisp","criteria","criterion",
"critic","crm","cron","crons","crop","cropped","cropping","crops","cross","crossed","crossing","crossover",
"crowd","crowded","crowds","crush","crushing","crypto","css","csv","csvs","cta","cte","ctes",
"ctr","ctranslate","cue","cuisine","cultural","cumulative","cups","curated","curation","curiosity","curl","curly",
"currencies","currency","current","currently","curriculum","currys","cursor","cursors","curve","custody","custom","customer",
"customers","customs","cut","cutoff","cuts","cutting","cvm","cvms","cvv","cvvs","cyber","cycles",
"cyomsr","dac","dad","daemon","daily","damage","damaged","damped","dana","danger","dangerous","dark",
"darker","darkmode","dash","dashboard","dashboards","dashes","data","database","databases","dataset","datatype","date",
"dated","dates","datetime","dating","dawn","day","daylight","days","dds","dead","deadline","deadlines",
"deal","dealer","deals","debris","debt","debts","debugging","dec","december","deception","decide","decided",
"decides","deciding","decimal","decimals","decision","decisions","decisive","deck","decks","declare","declared","declares",
"decline","declined","declines","declining","decoded","decorate","decorative","decrypt","dedicated","dedup","dedupe","deep",
"deepai","deepen","deeper","deepl","deeply","deepseek","deezer","def","default","defaults","defeat","defect",
"defects","defensive","deferred","deferring","define","defined","defines","defining","definition","definitive","deglaze","degraded",
"dejavu","del","delay","delayed","delays","delegate","delegated","delegates","delegating","delegation","deletable","delete",
"deleted","deletes","deleting","deletion","deletions","deliberate","delightful","delights","deliver","delivered","deliveries","delivering",
"deliveroo","delivers","delivery","deltext","demand","demotions","denial","denials","denied","denmark","dense","denser",
"density","dentist","deny","denying","depart","departing","department","departs","departure","departures","depend","dependably",
"dependency","dependents","depends","depicts","deploy","deployment","deposit","deposits","depot","deprecate","depth","derivation",
"derive","derived","derives","desc","descendant","describe","described","describes","describing","descript","descriptor","deserves",
"design","designated","designed","designing","designs","desirable","desired","desk","desks","desktop","despegar","dest",
"detail","detailed","details","detected","detecting","detection","detections","detector","determine","determined","determines","deterrence",
"deutsche","dev","develop","developer","developers","developing","device","devices","devin","dfs","dhcp","diagnose",
"diagnosing","diagnosis","diagnostic","diagonal","diagram","diagrams","dial","dialed","dialing","dialled","dialog","dialogue",
"diary","dice","dict","dictate","dictates","dictating","dictation","did","dietary","diff","differ","difference",
"different","differs","difficult","digest","digests","digging","digit","digital","digits","dim","dimensions","dining",
"dinner","dir","direct","directing","direction","directions","directive","directly","directory","disable","disabled","disagree",
"disagrees","disappears","discards","discharge","discipline","disclaimer","disclose","disclosed","disclosure","disconnect","discord","discount",
"discounted","discounts","discover","discovered","discovery","discreet","discuss","discussed","discussing","dish","disk","dismiss",
"dismissal","dismissals","dismissed","dismisses","dismissing","dispatch","dispatched","dispatches","display","displayed","disposable","dispute",
"disputed","disputes","disputing","disrupt","disrupted","disruption","dist","distance","distinct","distortion","district","disturb",
"div","diverse","diversion","dividers","dizziness","dns","doc","dock","docprops","docs","doctolib","doctor",
"doctors","doctype","document","documented","documents","docx","does","doesn","doing","dollars","dom","domain",
"domains","domestic","done","doodle","door","doordash","doors","doses","dossier","dossiers","dot","dotx",
"double","down","downgrade","download","downloaded","downloads","downstream","dpi","draft","drafted","drafting","drafts",
"drag","dragged","dragging","drags","drama","dramas","dramatic","drand","drape","draw","drawing","drawings",
"drawn","draws","dream","dreaming","dreams","dress","drift","drifted","drifts","drinks","drip","drive",
"driven","driver","drivers","drives","driving","droid","drone","drop","dropbox","dropped","dropping","drops",
"dry","dub","due","duffel","dumps","duplicate","duplicates","durability","durable","durableid","durably","duration",
"durations","during","dutch","dwell","dynamic","each","eae","ear","earlier","earliest","early","earn",
"earning","earnings","earns","ears","earth","ease","easier","easiest","east","eastern","easy","easyjet",
"eat","eats","ebay","ebe","ecc","ecg","echo","ecjv","economy","edge","edges","edison",
"edit","editable","edited","editing","edition","editions","editor","editorial","edits","education","effect","effective",
"effects","effort","egress","eight","either","elaborate","electric","electronic","elegant","element","elements","eligible",
"elite","ellipsis","else","elsewhere","email","emailed","emails","embassy","embed","embedded","embedder","embedding",
"embeddings","embeds","emergency","emission","emit","emitted","emoji","emotional","emphasis","employer","employers","employment",
"empty","enable","enabled","enables","encode","encodes","encrypted","encryption","end","ended","ending","endpoint",
"endpoints","ends","energy","enforce","enforced","enforces","engagement","engine","england","english","enjoy","enjoyed",
"enjoyment","enlarge","enlarged","enough","enquiry","enrolling","enrollment","ensure","enter","entered","entering","enterprise",
"enters","entire","entirely","entities","entity","entrance","entrant","entrants","entries","entry","entrypoint","enumerable",
"enumerate","env","environ","enzo","ephemeral","episode","episodes","epjfwdd","eplus","epoch","equal","equals",
"equate","equations","equipment","equivalent","erase","erased","erases","erasure","err","error","errors","esc",
"escalation","escape","escaping","escrow","escrowed","esim","esm","esp","especially","espresso","essential","essentials",
"establish","estate","estimate","estimated","estimates","etsy","eur","eurail","europa","europcar","europe","european",
"eval","evaluate","evaluates","even","evening","evenings","event","eventim","events","ever","evernote","every",
"everyday","everyone","everything","everywhere","evidence","evolution","evolve","exact","exactly","example","examples","exceed",
"excel","except","exception","exceptions","excerpts","exchange","exchanges","exclude","excluded","excludes","exclusion","exclusions",
"exclusive","exclusives","excuse","exec","execstart","executable","execute","executing","execution","executions","executive","executor",
"executors","exempt","exemption","exercise","exercises","exercising","exhausted","exif","exist","existed","existing","exists",
"exit","exits","expand","expanded","expanding","expect","expected","expects","expedia","expense","expenses","expensive",
"experience","experiment","expert","expire","expired","expires","expiring","expiry","explain","explained","explaining","explains",
"explicit","explicitly","exploding","exploiting","explore","explores","exploring","export","exported","exporting","exports","expose",
"exposed","exposing","exposure","expr","express","expression","extended","extensible","extension","extensions","external","extra",
"extract","extracted","extracting","extraction","extractor","extractors","extracts","extras","eye","eyebrows","fabeffc","fabric",
"fabricated","face","facebook","faces","facilities","facing","fact","factor","factors","factory","facts","factual",
"fade","fades","faf","fail","failed","failing","fails","failure","failures","fainting","faintness","fair",
"fairly","faishal","faithful","fake","fall","fallback","fallbacks","falling","falls","false","familiar","families",
"family","fan","fans","fao","far","fare","fares","fast","faster","fatigue","fault","favor",
"favorite","favorites","favour","fbc","fbids","fdc","feasible","feature","featured","features","fec","fee",
"feed","feedback","feeds","feel","feeling","feels","fees","feet","fef","fell","felt","female",
"fence","fenced","ferries","ferry","festival","fetch","fetched","fetches","fetching","fever","few","fewer",
"fewest","fff","ffffffe","fffffff","ffmpeg","fictional","field","fields","fifteen","fifth","fifty","fighter",
"figure","figures","file","filed","filename","filenames","files","filing","filings","fill","fillable","filled",
"filler","filling","fills","film","filter","filtered","filtering","filters","fin","final","finalists","finalize",
"finalizes","finance","finances","financial","financing","find","finding","findings","finds","fine","finish","finished",
"finishes","finishing","finite","fire","fireflies","fires","firm","firmness","firmware","first","fishing","fit",
"fitness","fits","fitted","fitting","five","fix","fixed","fixes","fixing","fkey","flag","flagged",
"flags","flash","flat","flatten","flattened","flattening","flattens","flattery","fleet","flew","flex","flexible",
"flexport","flicking","flies","flight","flights","flixbus","float","floating","flock","flood","floor","flow",
"flowing","flown","flows","fluency","flushes","flux","fly","flying","flypeach","flyporter","fmt","focal",
"focus","focused","focuses","fog","foggy","fold","folded","folder","folders","follow","followed","follower",
"followers","following","follows","font","fontmono","fonts","fontsans","fontweight","food","foods","foot","footer",
"footers","footnotes","for","forbids","force","forced","forces","forcing","forecast","foreground","foreign","forest",
"forget","forgetting","forgotten","fork","form","format","formats","formatted","formatting","formed","former","forms",
"formula","formulas","forth","forty","forward","forwarded","forwards","found","foundation","four","fourth","fractions",
"frag","fragment","fragments","frame","frames","framing","framings","france","freddie","freddiemac","free","freely",
"frees","freight","french","frequency","frequent","fresh","freshbooks","freshest","freshly","freshness","friday","friend",
"friendly","friends","from","front","frontier","frontpage","frosted","frozen","frustrated","fss","fssl","fssli",
"ftp","fts","fuel","fulfill","full","fullstack","fully","fun","function","functions","fund","funded",
"funding","funds","furniture","further","future","futures","fuzzy","gadget","gadgets","gain","gains","galleries",
"gallery","game","games","gaming","gamma","gap","gaps","garbled","garmin","gate","gated","gates",
"gateway","gather","gathered","gathering","gauges","gave","gaza","gbp","gdpr","gear","gemini","gen",
"genai","gender","general","generalize","generally","generate","generated","generates","generating","generation","generator","generic",
"generous","genius","genre","genres","genuinely","geo","geocode","geocoded","geocoding","geofence","geographic","geography",
"geometry","georgia","german","germany","gesture","gestures","get","gets","getstatus","getting","gflights","ghibli",
"ghl","ghotels","gib","gif","gifaexd","gift","gifting","gifts","gik","git","github","give",
"giveaway","given","gives","giving","glance","glass","glasses","glm","glob","global","globally","globs",
"glossaries","glossary","glsl","glyph","glyphs","gmail","goal","goals","goes","going","golden","golds",
"gone","good","goodbye","goods","google","googleapis","gopuff","got","gov","govern","government","governs",
"gps","grab","graceful","grade","graded","grader","grades","gradient","gradients","grading","gradual","gradually",
"grain","granada","grand","grandpa","granola","grant","granted","grants","graphics","gray","greater","greatest",
"greece","green","greeting","grep","grey","greyhound","grid","gridlines","grids","grief","grilled","groceries",
"grocery","grok","gross","ground","grounded","groundwork","group","grouped","groups","grow","grows","growth",
"grubhub","grumpy","gstatic","guarantee","guaranteed","guarantees","guard","guardian","guardrails","guess","guessed","guesses",
"guessing","guest","guesthouse","guests","guidance","guide","guided","guideline","guidelines","guides","guilt","gumroad",
"gumtree","gym","habits","had","hailey","hair","half","hamburger","hand","handed","handing","handle",
"handled","handler","handlers","handles","handling","handmade","handoff","handoffs","handover","hands","handy","hang",
"hap","happen","happened","happening","happens","harassment","hard","hardcode","hardcoded","harder","hardware","harmful",
"harmless","harmonizes","harness","harnesses","has","hasdata","hash","hashtag","hashtags","hass","hatch","hats",
"have","having","hazy","head","header","headers","heading","headings","headless","headline","headliner","headscale",
"headset","headsets","health","healthcare","healthex","healthkit","healthy","hear","heard","hears","heart","heartbeat",
"heartbreak","heat","heats","heavier","heavy","hebrew","hedge","heic","height","held","helio","hello",
"helmet","help","helper","helpers","helpful","helping","helps","her","here","hermes","hermetic","hero",
"hertz","hesitate","hesitates","hex","heygen","hidden","hide","hides","hierarchy","high","higher","highest",
"highlevel","highlight","highlights","hijacked","him","himself","hindi","hinge","hint","historic","historical","histories",
"history","hit","hitl","hits","hobbies","hobby","hoc","hold","holding","holdings","holds","holiday",
"holidays","hologram","home","homedepot","homekit","homepage","homes","homophone","honest","honestly","honor","honored",
"honors","hook","hooks","hootsuite","hopes","horizon","horizontal","hormuz","host","hosted","hosting","hostname",
"hosts","hotel","hotels","hotlink","hour","hourly","hours","house","household","houses","housing","houthi",
"hover","how","however","href","hsla","hstn","hsurr","html","http","https","huang","hub",
"hubs","hubspot","hue","human","humane","hundred","hunger","hunt","hunting","hunts","hurdles","hurtful",
"hygiene","hyphen","hyphens","hypothesis","iana","iata","iate","icao","ice","icloud","icmp","icon",
"icons","ide","idea","ideal","idealista","ideas","ident","identical","identified","identifier","identifies","identify",
"identities","identity","ids","iferror","iframe","ifs","ignorable","ignore","ignored","ignores","ignoring","igyxjis",
"illness","illustrate","image","imagery","images","imagine","imap","imessage","imessages","img","immediate","immutable",
"impact","impartial","imperfect","implements","implicit","implied","imply","implying","import","importance","important","importing",
"importlib","imports","imposed","impossible","impression","improve","improves","improving","inaccurate","inbound","inbox","inch",
"inches","incidental","include","included","includes","including","inclusion","inclusions","inclusive","incognito","income","incoming",
"incomplete","increase","increasing","indent","index","indexed","indexes","india","indian","indicate","indicates","indicative",
"indirectly","individual","indonesian","industry","ineligible","infant","infants","infer","inference","inferred","inflate","influence",
"info","infomaniak","inform","ingest","ingested","ingestion","ingredient","inherit","inherits","init","initial","initiate",
"initiated","injected","injects","injured","injuries","injury","ink","inline","inlined","inmuebles","inner","input",
"inputs","ins","insert","insertion","inserts","inset","inside","insight","insights","inspect","inspecting","inspection",
"inspects","instacart","instagram","install","installed","installer","installing","installs","instance","instances","instant","instead",
"instruct","instructed","instructs","instrument","insulin","insurance","insurer","int","intact","intake","integer","integrity",
"intended","intent","intentions","interact","intercom","interest","interests","interface","interfaces","interim","internal","internet",
"interpret","interrupt","intersect","interval","intervals","interview","into","intro","introduce","invalid","invent","invented",
"inventing","inventory","inverse","inverter","inverts","investing","investment","invisible","invitation","invite","invited","invitees",
"inviting","invocation","invoice","invoices","invoicing","invoke","invoked","invoking","involve","involved","ios","ipad",
"ipads","iphone","iphones","ipnext","ipp","ipv","irregular","irrelevant","iserror","islnk","iso","isolated",
"isometric","ispjykhw","israel","israeli","issue","issued","issuer","issues","issuing","ita","italian","italy",
"item","itemized","items","iterate","iteration","iterations","iterator","itinerary","its","itself","jalan","jan",
"janzen","japan","japanese","jargon","jarvis","javascript","jaw","jazeera","jean","jellypod","jensen","jewel",
"jewelry","jiosaavn","jira","job","jobs","john","johnlewis","join","joined","joining","joins","jordan",
"jotform","journal","journalctl","journald","journey","journeys","jpeg","jpg","jsdelivr","json","jsonb","jsonl",
"judge","judged","judges","judging","judgment","jump","jumps","just","justify","justpark","jvwc","jwk",
"kaiseki","kannada","kansai","karaoke","kayak","kcal","kebab","keep","keeping","keeps","kept","key",
"keyboard","keyed","keygen","keypair","keypairs","keys","keyword","keywords","kib","kicker","kickers","kickoff",
"kid","kids","kijiji","killed","killmode","kimi","kind","kinds","kiro","kit","kitchen","klarna",
"klaviyo","klook","knalpot","knew","know","knowing","knowledge","known","knows","korea","korean","kpatb",
"kpi","krea","ktlverror","kyiv","kyushu","lab","labcorp","label","labeled","labeling","labelled","labels",
"labs","lack","lacks","lag","laid","lake","lamports","land","landed","landing","lands","landscape",
"lane","lang","language","languages","lap","lapse","lapsed","laptop","laptops","large","larger","largest",
"last","lasting","lasts","lat","latched","late","latency","later","latest","latex","latin","latitude",
"latter","launch","launched","launcher","launchers","launches","launching","law","laws","lawyer","lay","layer",
"layers","layout","layouts","layover","lazy","lead","leaders","leading","leads","leaf","leaning","leans",
"learn","learned","learning","learnings","lease","leases","least","leave","leaves","leaving","leboncoin","led",
"ledger","left","leftovers","leg","legacy","legal","legalistic","legend","legends","leggings","legible","legitimate",
"legroom","legs","len","lender","lenders","length","lengthen","lengths","lens","lenses","less","lesson",
"lessons","let","lets","letter","letterbox","letters","letting","level","levels","leverage","levers","lewis",
"lgw","liability","liberation","libraries","library","libre","licence","license","licensed","lies","life","lifecycle",
"lifestyle","lifetime","lift","lifted","light","lighter","lightest","lighting","lightly","lights","like","liked",
"likeliest","likely","likeness","likes","likewise","limit","limitation","limited","limits","line","lineage","linear",
"linearly","lines","lingerie","lingering","linguee","link","linked","linkedin","linking","links","linux","lip",
"lisbon","list","listed","listen","listener","listeners","listening","listing","listings","lists","lit","literal",
"literally","litterbox","little","live","lived","liverpool","lives","living","load","loaded","loading","loads",
"loan","local","locale","locales","localhost","localized","locally","locals","locate","location","locations","locator",
"locators","lock","locked","locking","lockout","locks","lockup","lockups","lodging","log","logged","logging",
"logic","logical","login","logins","logistic","logistics","logo","logos","logs","lon","lone","long",
"longer","longitude","look","lookalike","lookback","looked","looking","looks","lookup","lookups","loop","loopback",
"looping","loose","lose","loses","losing","loss","lost","lot","loud","love","loved","loves",
"low","lowepro","lower","lowercase","lowers","lowes","lowest","loyalty","ltrim","luggage","lutron","lyft",
"mac","machine","machinery","machines","macos","macro","macros","made","madsen","magazine","magi","magic",
"magicdns","magnific","mai","mail","mailbox","mailboxes","mailchimp","mailed","main","mainland","mainnet","maintain",
"maintained","maintains","major","make","makefun","maker","makes","making","malay","male","mamen","man",
"manage","managed","management","manager","managers","manages","managing","mandatory","manhattan","manifest","manual","manually",
"manuals","many","map","mapping","mappings","maps","mar","marathi","marathon","margin","margins","mark",
"markdown","marked","marker","markers","market","marketing","markets","marks","markup","markups","mary","mask",
"masked","masking","masks","mastering","mastery","masthead","match","matched","matches","matching","material","materially",
"materials","math","matplotlib","matrix","matter","matters","mature","max","maxdepth","maxifs","maximize","maximum",
"may","maya","mbbpfkvqfz","mcp","mcps","mdd","mdns","meadow","meal","meals","mean","meaning",
"meaningful","meanings","means","meant","meanwhile","measurable","measurably","measure","measured","measures","measuring","mechanics",
"mechanism","mechanisms","media","mediamarkt","median","medical","medication","medicine","medicines","medium","meet","meeting",
"meetings","meets","meetup","meetups","member","members","membership","memo","memories","memory","mending","mention",
"mentioned","mentioning","mentions","menu","menus","mercado","mercari","merchant","merchants","mercury","merely","merge",
"merged","merges","merino","mess","messa","message","messages","messaging","messenger","messi","messy","met",
"meta","metadata","metalwork","meter","metering","meters","method","methods","metric","metrics","metro","mexico",
"mfc","mib","mic","micro","microphone","microsoft","microwave","mid","middle","midpoint","might","migrate",
"migrates","migration","migrations","mileage","miles","milestone","milestones","milk","milky","million","millionths","mime",
"min","mind","mine","mined","minidom","minified","minifs","minimal","minimum","minmax","minor","mint",
"mints","minute","minutes","mirror","mirrored","mirroring","mirrors","misaligned","misbehaved","misbehaves","mislead","misleads",
"mismatch","mismatched","mismatches","miss","missed","misses","missing","misstate","mistake","mistakes","mistral","misty",
"misuse","mit","mix","mixed","mixes","mjs","mkdir","mms","mobile","mobility","mobimatter","mock",
"mod","mode","model","models","modes","modified","modify","modifying","module","modules","moe","moltbook",
"moment","moments","momentum","money","moneysmart","monitor","monitoring","month","monthly","mood","moon","more",
"morning","mortgage","most","mostly","motif","motion","motivates","motivation","motorway","mount","mountain","mounts",
"mouse","movable","move","moved","movement","moves","movie","moving","mozilla","mqtt","msl","much",
"multi","multicast","multimodal","multiple","multiples","muscle","muse","muses","museum","music","must","mutate",
"mutation","mutations","mute","muted","mutually","mylabcorp","myquest","myself","mysterious","name","nameable","named",
"nameobject","names","namespace","naming","narrate","narrated","narration","narrative","narrator","narrow","narrowed","narrower",
"narrowing","narrowly","nasa","national","native","natively","natural","naturally","nature","nav","navbar","naver",
"navigate","navigation","near","nearby","nearest","nears","necessary","neck","need","needed","needing","needs",
"negative","negatives","negotiable","negotiates","neither","neon","nepal","nerdwallet","nest","nested","nesting","net",
"network","networking","networks","neue","neural","neutral","never","new","newegg","newer","newest","newly",
"news","newsletter","newspaper","next","nextcursor","nextdns","nextval","nhs","niche","nickname","night","nightly",
"nike","ninety","nobel","nobody","node","nodes","noise","noisy","non","nonce","none","nonempty",
"nonogram","nonstop","noon","nor","noredirect","normal","normalize","normalized","normally","norms","north","norway",
"nostalgic","not","notation","note","notebook","notebooks","noted","notes","notetaker","notetakers","nothing","notice",
"notices","notified","notifies","notify","noting","notion","noto","nov","novelty","november","now","nowhere",
"npm","ntc","nth","ntile","nuclear","nudges","null","nullable","nullif","number","numbered","numbering",
"numberless","numbers","numeric","numpy","nutrition","nvidia","nyala","nyc","nymag","nytimes","oacr","oakley",
"oat","oauth","object","objection","objective","objectives","objects","obligation","obscure","obscured","observe","observed",
"observes","obtain","obtained","obvious","ocado","occasion","occasional","occupancy","occupants","occupation","occurred","occurrence",
"ocean","oceans","ocr","octet","october","off","offending","offer","offered","offering","offers","office",
"official","offline","offset","offsets","often","oil","okafor","okay","old","older","oldest","ollama",
"omakase","omissions","omit","omits","omitting","omlx","onboard","onboarded","onboarding","onboards","once","one",
"onedrive","onenote","ones","ongoing","online","only","onsale","onto","onward","oom","opacity","opaque",
"open","openai","openclaw","opened","opener","openhands","opening","openings","openly","openpyxl","openrouter","opens",
"opentable","operate","operated","operates","operating","operation","operations","operator","operators","opinions","opposite","oprah",
"oprahdaily","opt","opted","optics","optimistic","optimize","optimized","optimizes","optimizing","option","optional","options",
"order","ordered","ordering","orders","ordina","ordinal","ordinary","org","organic","organize","organized","organizers",
"organizing","oriented","origin","original","originals","originate","orphan","orphaned","osi","other","others","otherwise",
"otter","oua","our","ousts","out","outage","outages","outbound","outbox","outboxes","outcome","outcomes",
"outdated","outdir","outdoor","outer","outfile","outgoing","outing","outlast","outline","outlined","outlook","output",
"outputs","outrank","outreach","outright","outrun","outs","outside","outweigh","over","overall","overcast","overdue",
"overflow","overflows","overflowx","overflowy","overhead","overlap","overlaps","overlay","overlays","overleaf","overloaded","overnight",
"overpower","override","overrides","overrules","oversized","overview","overwork","overwrite","overwrites","owed","owes","own",
"owned","owner","owners","ownership","owning","owns","oyhaoa","pace","pacing","pack","package","packages",
"packaging","packed","packets","packing","pad","padded","padding","page","pageable","paged","pages","paginated",
"pagination","paging","paid","pain","paint","paints","pair","paired","pairing","pairings","pairs","pairsetup",
"palette","pan","panasonic","pandas","pane","panel","panels","panes","pants","paper","papers","paperwork",
"papua","par","paragraph","paraid","parallel","param","parameter","parameters","params","paraphrase","parcel","parent",
"parented","parents","paris","pariscope","park","parked","parking","parks","parliament","parse","parsed","parser",
"parses","part","partial","partially","particular","partly","partner","partners","parts","partway","party","pass",
"passage","passages","passed","passenger","passengers","passes","passing","passkey","passkeys","passport","password","passwords",
"past","paste","pasted","pastels","pastes","pasting","patch","path","paths","patient","patriots","pattern",
"patterns","pause","paused","pauses","pausing","pay","payer","paying","payload","payloads","payment","payments",
"payoff","payout","payouts","paypal","pays","pbkpw","pcm","pct","pdf","pdfimages","pdfinfo","pdfreader",
"pdfs","pdftoppm","pdftotext","pdfunite","pdfwriter","pdp","peach","peer","peers","peloton","penalties","pending",
"people","per","percent","percentage","perfectly","perform","performed","performer","performing","performs","period","periodic",
"periods","permalink","permalinks","permanent","permission","permit","permits","permitted","persian","persist","persisted","persistent",
"persisting","persists","person","persona","personal","personally","personas","pet","phase","phaser","phases","philips",
"phishing","phone","phones","phonetic","photo","photograph","photos","phrase","phrased","phrases","phrasing","physical",
"pia","piano","pick","pickable","picked","picker","picking","picks","pickup","pickups","picture","pictures",
"pid","pids","piece","pieces","pillow","pills","pilot","pin","pinch","ping","pinned","pinning",
"pins","pinterest","pip","pipe","pipeline","pipelines","pitch","pitfalls","pivot","pixar","pixel","pixelated",
"pixels","pkce","pkey","pktc","place","placed","placement","placements","places","placing","plaid","plain",
"plainly","plan","plane","planes","planned","planner","planning","plans","plates","platform","platforms","plausible",
"play","playable","playback","played","player","players","playful","playing","playlist","playlists","playoff","plays",
"playwright","pleading","plot","plots","plotted","plotting","plug","plugin","plugs","plumbing","plus","pmms",
"png","pngs","pocket","podcast","podcasts","point","pointer","pointers","points","police","policies","policy",
"polish","polished","political","poll","polling","polygon","pool","pop","poppler","poppy","popular","populated",
"population","popup","port","portable","portal","portals","porter","portfolio","portrait","ports","portugal","portuguese",
"pose","posed","position","positioned","positions","positive","possible","post","postal","postcode","posted","postgresql",
"posting","postings","posts","pot","potential","power","powered","powerpoint","ppr","ppt","pptx","pqqgjrtks",
"practical","practice","practices","praise","praised","pre","preamble","preapprove","prebooked","precedence","preceding","precise",
"precision","predates","predicates","predict","predicted","preemptive","prefer","preference","preferred","prefers","prefilled","prefix",
"prefixes","preflight","premium","prep","prepaid","prepare","prepared","prepares","preparing","prepayment","preprocess","presale",
"presales","prescribe","presence","present","presented","presenter","presenting","presents","preserve","preserved","preserves","preserving",
"preset","press","pressed","presses","pressing","pressure","pretrained","pretty","prevent","preventing","prevents","preview",
"previewers","previews","previous","previously","price","priced","prices","pricier","pricing","primary","principal","print",
"printable","printed","printer","printers","printify","printing","prints","prior","priorities","prioritize","priority","privacy",
"private","privatekey","privately","privilege","privsep","prix","prize","prizes","pro","proactive","probe","probes",
"probing","problem","problems","procedures","proceed","proceeds","process","processed","processes","processing","processor","produce",
"produced","producer","producers","produces","producing","product","production","productive","products","profile","profiles","program",
"programme","programs","progress","progresses","prohibit","project","projected","projection","projects","prominent","promise","promised",
"promises","promising","promo","promos","promote","promoted","promoter","promoting","promotion","promotions","prompt","prompting",
"promptless","promptly","prompts","pronounce","proof","prooferr","properly","properties","property","proposal","proposals","propose",
"proposed","proposing","prose","protect","protected","protecting","protection","protocol","protocols","proton","provable","prove",
"proven","provenance","proves","provide","provided","provider","providers","provides","proving","proxied","proximity","proxy",
"pti","public","publicly","publish","published","publisher","publishes","publishing","puerto","pulled","pulling","pulls",
"punjabi","puppy","purchase","purchased","purchases","purchasing","purpose","purposes","pursuing","push","pushable","pushed",
"pushes","pushing","put","puts","putting","puzzle","pwg","pypdf","pypi","python","qoder","qodercli",
"qualified","qualifiers","qualifies","qualify","qualifying","quality","quandoo","quantities","quantity","quarter","quarterly","queried",
"queries","query","queryable","querying","quest","question","questions","queue","queued","queueing","quick","quickbooks",
"quickly","quiesce","quiet","quietly","quit","quo","quota","quotation","quotations","quote","quoted","quotes",
"quoting","qxr","race","racing","radar","radio","radius","rail","rainy","raise","raised","raises",
"raising","rakuten","ran","randint","random","randomized","randomness","range","ranges","rank","ranked","ranking",
"rankings","ranks","ransom","rare","raster","rasterize","rasterized","rasterizes","rate","rated","rates","rather",
"rating","ratings","ratio","rationale","raw","ray","rbvikk","rcs","reach","reachable","reached","reaches",
"reaching","react","reaction","reactions","read","readable","readai","reader","readers","readiness","reading","readings",
"readme","reads","readwise","ready","real","realestate","realistic","really","realtor","reapply","reason","reasonable",
"reasoning","reasons","reassure","reattach","rebase","rebook","rebooked","rebooking","rebuild","rebuilding","rebuilt","recalc",
"recap","recast","recasting","receipt","receipts","receive","received","receives","receiving","recency","recent","recently",
"recheck","rechecking","recipe","recipes","recipient","recipients","recite","recognise","recognises","recognize","recognized","recommend",
"recommends","recompute","recomputes","reconcile","reconciled","reconciles","reconnect","reconnects","reconsider","record","recorded","recording",
"recordings","records","recover","recovered","recovering","recovers","recovery","recreate","recreating","recruiter","recruiting","recs",
"rectangle","recur","recurrence","recurring","recursive","red","redact","redacted","redacting","redaction","redactions","redacts",
"redeem","redeemed","redeeming","redefine","redefining","redemption","redesign","redfin","redials","redirect","redirects","redlining",
"redress","reduce","reducing","reel","reels","ref","refer","reference","referenced","references","referer","referral",
"referrals","refers","refinance","refine","refinement","refinery","refining","reflect","reflection","refresh","refreshed","refreshes",
"refund","refundable","refunded","refunding","refunds","refusal","refusals","refuse","refused","refuses","regardless","regclass",
"regconfig","regenerate","regexp","region","regional","regions","register","registered","registry","regraders","regression","regular",
"regularly","regulated","rei","reindent","reindex","reinforced","reinsert","reject","rejected","rejection","rejections","rejects",
"rel","relate","related","relational","relations","relative","relax","relaxed","relaxing","relay","relayed","relays",
"release","released","releases","relevance","relevant","reliable","reliably","relies","religion","relocated","relocating","relocation",
"relpath","rels","rely","relying","rem","remain","remaining","remains","remark","remarks","remaster","remember",
"remembered","remembers","remind","reminded","reminder","reminders","reminding","remote","remotely","removable","removal","removals",
"remove","removed","removes","removing","rename","renamed","renames","renaming","render","renderable","rendered","renderer",
"rendering","renderings","renders","renew","renewal","renewed","renfe","rent","rental","rentals","rents","renumber",
"reopen","reopened","reopening","reopens","reorder","reordered","reordering","reorders","repack","repackage","repacked","repair",
"repairing","repairs","repayment","repeat","repeatably","repeated","repeatedly","repeating","repeats","repetition","rephrase","replace",
"replaced","replaces","replacing","replay","replaying","replies","reply","replying","repo","report","reported","reporter",
"reporting","reports","repos","repository","repost","reposted","represent","represents","reprices","reproduce","reproduced","reproduces",
"reps","repurpose","reputable","reputation","request","requested","requester","requesting","requests","require","required","requires",
"requiring","rerank","reread","rereads","reroute","rerun","reruns","resale","research","researched","researches","resell",
"reseller","reselling","resend","reserve","reserved","reset","resets","resetting","reshaping","residence","residency","resident",
"resize","resizing","resolution","resolve","resolved","resolver","resolves","resolving","resource","resources","respect","responded",
"respondent","responding","responds","response","responses","responsive","rest","restart","restarted","restarting","restarts","restartsec",
"restate","restating","restaurant","resting","restock","restocking","restore","restored","restores","restoring","restrained","restraint",
"restrict","restricted","restricts","restyle","restyling","resubmit","result","results","resumable","resume","resumed","resumes",
"resuming","resy","retail","retailer","retailers","retain","retained","retains","retention","retimed","retire","retired",
"retirement","retires","retopic","retract","retracting","retraction","retracts","retried","retries","retrieval","retrieve","retrieved",
"retriever","retry","retryable","retrying","return","returned","returning","returns","reusable","reuse","reused","reuses",
"reusing","reuters","rev","revalidate","reveal","revealing","revenue","reverse","reverses","reversible","revert","reverting",
"reverts","review","reviewed","reviewer","reviewing","reviews","revise","revised","revision","revisions","revisit","revisiting",
"revives","revocation","revoke","revoked","revokes","revoking","reward","rewards","reworded","rewording","rewordings","rework",
"rewrite","rewrites","rewriting","rewritten","rewrote","rfc","rgb","rgba","rhythm","rich","richer","rico",
"ride","rides","right","rightmove","rights","ring","rio","rise","rises","risk","risky","ritz",
"rival","riyadh","roadmap","roaming","roas","robinhood","roblox","robot","robustness","rocket","role","roles",
"roll","rollback","rollbacks","rolling","rollout","roman","romanian","rome","roof","room","rooms","root",
"rose","rough","roughly","round","rounded","rounds","roundups","route","routed","routes","routine","routines",
"routing","routings","row","rows","rpc","rpr","rsid","rss","rtrim","rule","ruled","rules",
"run","runner","running","runonce","runs","runtime","runtimes","runway","ruptured","russian","rust","rwrh",
"ryanair","ryokan","safe","safeguard","safeguards","safely","safer","safety","said","sailing","sailings","sainsburys",
"sale","sales","salience","same","sample","sampled","samples","sampling","sanctioned","sanctions","sandbox","sans",
"sanyo","satisfies","satisfy","satisfying","saturate","saturday","save","saved","saveids","saves","saving","savings",
"saw","say","saying","says","scaffold","scaffolds","scalar","scale","scaled","scaling","scam","scan",
"scanned","scanning","scans","scarcity","scarves","scenario","scenarios","scene","scenes","schedule","scheduled","scheduler",
"schedules","scheduling","schema","schemas","scheme","school","schools","scmp","scooters","scope","scoped","scopes",
"scoping","score","scored","scorer","scores","scoring","scratch","screen","screening","screens","screenshot","scriber",
"scrim","script","scripted","scripting","scripts","scroll","scrolling","scuba","sdk","sea","sealed","seam",
"seamless","sean","search","searchable","searched","searches","searching","season","seasonal","seasons","seat","seated",
"seatgeek","seating","seats","sec","second","secondary","seconds","secret","secretly","secrets","secs","section",
"sections","sectors","secure","secured","securely","securities","security","see","seed","seeded","seeding","seeing",
"seek","seem","seems","seen","sees","seetickets","segment","segments","select","selectable","selected","selection",
"selections","selector","selects","self","selfie","selfies","sell","seller","sellers","selling","sells","seloger",
"semantic","semantics","semi","semicolons","senate","send","sender","senders","sending","sends","sense","sensible",
"sensitive","sensor","sent","sentence","sentences","sentinel","separate","separated","separately","separates","separation","separators",
"sepia","september","seq","sequence","sequential","serializes","series","serif","serve","served","server","servers",
"serves","service","serviced","services","serving","session","sessions","set","setconfig","sets","settable","setting",
"settings","settle","settled","settlement","settles","settling","setup","seven","sevenrooms","several","severe","sfo",
"sha","shade","shades","shading","shadow","shadowless","shadows","shake","shaking","shallow","shame","shape",
"shaped","shapes","share","shareable","shared","shares","sharing","sharp","sharpens","sharper","shawn","shc",
"she","sheet","sheets","shell","shelly","shields","shift","shifted","shinkansen","ship","shipment","shipped",
"shipping","ships","shirt","shoes","shop","shopback","shopify","shopping","shops","short","shortcode","shortcodes",
"shortcut","shortcuts","shorten","shortening","shorter","shortest","shortlist","shortly","shortwave","shot","shots","should",
"shoulders","show","showed","showing","shown","shows","showtimes","shrink","shrinking","shrunk","shuaiba","shutdown",
"shuttle","sibling","side","sidebar","sidecar","sides","sight","sightings","sightline","sign","signal","signals",
"signature","signed","signing","signs","silence","silent","silently","sim","similar","similarly","simple","simpler",
"simplest","simplified","simplify","simply","since","singapore","single","singleton","singletons","singlish","sinks","siren",
"sister","sit","site","sites","sits","situation","situations","siws","six","sixt","size","sized",
"sizes","sizing","sketch","skew","skill","skills","skin","skip","skipped","skipping","skips","skus",
"sky","skyler","skyscanner","slack","slash","sleep","sleeps","slice","slices","slide","slides","slightly",
"slim","slip","slipping","slips","slope","slot","slots","slow","slower","slowest","slowness","slug",
"slugs","sly","sma","small","smaller","smallest","smallint","smart","smartex","smoke","sms","smuggling",
"snacks","snap","snapshot","snapshots","sncf","snippet","snippets","snow","social","sock","socket","sofa",
"soffice","soft","softbox","software","sol","solana","sold","sole","solely","solid","solution","solve",
"solver","solves","solving","some","someone","something","sometimes","somewhere","song","soon","sort","sorted",
"sorting","sought","soul","sound","sounding","sounds","source","sourced","sources","sourcing","sourdough","south",
"southeast","space","spacebar","spacer","spaces","spacing","spain","spam","span","spanish","spanning","spans",
"spare","sparingly","spark","sparse","spawn","spawned","spawning","spawns","spdx","speak","speaker","speakers",
"speaking","speaks","spec","special","specialist","specialty","specific","specifics","specified","specifier","specs","speech",
"speed","spell","spelled","spelling","spellings","spend","spending","spends","spike","spill","spilled","spilling",
"spills","spine","split","splits","splitting","splurge","spoke","spoken","sponsor","sponsored","sports","spot",
"spotify","spotlights","spots","spotter","spread","sql","sqrt","square","squareup","squashed","src","srcset",
"srgb","ssdp","sse","ssh","stable","stack","stacked","stacking","stacks","stadium","staff","stage",
"staged","stages","staging","stake","stakes","stale","stalled","stamp","stance","stand","standalone","standard",
"standing","standings","standout","standouts","stands","star","starbasic","starry","stars","start","started","starter",
"starters","starting","starts","startup","starved","stashes","stat","state","stated","stateful","statement","statements",
"states","static","station","stations","statistic","statistics","stats","status","statuses","stay","staying","stays",
"std","stderr","stdin","stdio","stdlib","stdout","stealth","steer","steering","steers","stem","step",
"steps","stick","still","stitch","stn","stock","stockpile","stop","stopped","stopping","stops","storage",
"store","stored","storefront","stores","stories","storing","story","storyboard","straight","strain","strait","strangers",
"strategies","strategist","strategy","strava","stray","streak","stream","streamable","streaming","streams","street","strength",
"stretch","stretched","stretches","stretching","strict","strictly","strike","striking","string","stringify","strings","strip",
"stripe","stripes","stripped","stripping","strips","stroke","stroller","strong","stronger","strongest","strongly","strpos",
"struck","structural","structure","structured","stub","stubhub","studied","studio","studocu","study","studying","style",
"styled","styleplan","styles","stylesheet","styling","sub","subagent","subagents","subcommand","subdomain","subdued","subgoal",
"subgoals","subject","subjects","submission","submit","submits","submitted","submitting","subnet","subphase","subscribe","subscribed",
"subscriber","subsection","subsets","substance","substitute","substr","substring","subsystem","subtags","subtask","subtasks","subtitle",
"subtitles","subtotal","subtotals","subtype","subtypes","succeed","succeeded","succeeds","success","successful","such","sudden",
"suffix","suggest","suggested","suggesting","suggestion","suggests","suit","suitable","suite","suited","suits","sum",
"sumifs","summaries","summarise","summarize","summarized","summarizes","summary","summer","summons","sumproduct","sums","sun",
"sunglasses","sunlit","sunrise","sunset","superbot","superhuman","supersede","supersedes","supervise","supplement","supplied","supplier",
"supplies","supply","supplying","support","supported","supporting","supports","suppress","suppressed","suppresses","surcharges","sure",
"surface","surfaced","surfaces","surge","surrogate","survey","surveys","survive","survives","sushi","sustained","suumo",
"svg","swahili","swap","swapping","swaps","sweep","swimwear","swipe","swiping","swiss","switch","switched",
"switching","sworn","sxg","sxljhysr","symbol","symbols","symlink","symlinks","symptom","symptoms","sync","synced",
"syncs","synonym","synonyms","syntax","synthesis","synthesize","synthetic","sys","system","systemd","systems","tab",
"tabelog","table","tablecheck","tables","tablets","tabs","tabular","tactics","tag","tagalog","tagged","tagging",
"tagline","tags","tailnet","tailscale","take","takeaway","takeaways","taken","takeout","takeover","takes","taking",
"talk","talking","tall","taller","tallest","tamil","taneco","tanker","tap","tappable","tapped","tapping",
"taps","tar","tarball","target","targeted","targeting","targets","task","tasks","taste","tastes","tax",
"taxes","taxi","tcp","tcpa","tea","teach","teaches","team","teammates","teams","teardown","tears",
"tech","technical","technique","telegram","telemetry","tell","telling","tells","telnet","telugu","template","templates",
"temporary","tempting","ten","tentative","tenth","term","terminal","terminals","termium","terms","terry","tertiary",
"test","tested","testing","tests","text","texting","textjoin","textmuted","texts","texture","thai","than",
"that","the","thefork","theft","their","theirs","them","theme","themes","themselves","then","therapist",
"therapy","there","therefore","these","they","thin","thing","things","think","thinking","third","thirds",
"thirty","this","thoroughly","those","though","thousand","thousands","thread","threads","threatens","three","threshold",
"thresholds","throttles","through","throughout","thumbnail","thumbnails","thursday","ticker","ticket","ticketed","ticketing","tickets",
"ticketswap","ticktick","tide","tides","tie","tied","tier","tiers","ties","tight","tighten","tightening",
"tightest","tightly","tiktok","tilde","tile","time","timed","timeframe","timeline","timely","timeout","timeouts",
"timer","times","timespent","timestamp","timestamps","timetable","timetz","timezone","timezones","timing","tint","tip",
"tips","tires","title","titled","titles","tls","tmp","tmux","tock","today","todo","todoist",
"together","toggle","toggles","toggling","tokaido","token","tokens","tokio","tokyo","told","tolerance","tolerates",
"tolls","tombstone","toml","tomm","tomorrow","tonal","tone","tones","too","took","tool","toolbar",
"tooling","tools","top","topic","topics","total","totals","touch","touched","touches","touching","tour",
"tourism","tours","toward","tower","town","toyota","trace","traceroute","traces","tracing","track","tracked",
"tracker","trackers","tracking","tracks","trade","tradeoff","tradeoffs","trades","trading","traffic","trail","trailhead",
"trailing","train","trained","training","trainline","trains","traits","trajectory","tranche","transact","transacts","transcribe",
"transcript","transfer","transfers","transform","transient","transit","translate","translated","translates","translator","transport","transports",
"traps","trash","trashed","trashing","travel","traveler","travelers","traveling","traversal","tray","treasury","treat",
"treating","treatment","treats","tree","trello","trend","trending","trends","trenitalia","triage","trial","trials",
"tried","tries","trigger","triggered","triggering","triggers","trim","trimmed","trims","trip","trips","troop",
"trouble","true","truly","trunc","truncate","truncated","trust","trusted","truth","try","trying","tryon",
"tscode","tstzrange","tsvector","ttl","tts","tui","tunnel","turkish","turn","turned","turning","turns",
"turo","tutorial","tvs","twelve","twenty","twice","twickets","twist","two","txt","type","typed",
"typefaces","typeform","typeof","types","typescript","typical","typically","typing","typography","tzvwuhfq","uber","ubereats",
"ubl","ucn","ucp","udp","ukrainian","umbrella","unable","unaffected","unanchored","unanswered","unasked","unattended",
"unblocks","unbounded","uncertain","unchanged","unchecked","unchecks","unchosen","unclaimed","unclear","uncommon","unconsumed","uncovered",
"undecided","undeclared","under","underlying","underneath","understand","underway","underwear","undo","undoes","undone","unexpired",
"unfamiliar","unfilled","unfinished","unhappy","unicode","unified","uniform","unintended","union","unique","unit","united",
"units","unix","unknown","unless","unlike","unlikely","unlinked","unlisted","unlock","unlocked","unlocking","unmapped",
"unmatched","unmeasured","unnamed","uno","unofficial","unpack","unpacked","unpaid","unpaired","unpin","unpkg","unplanned",
"unplug","unpriced","unprompted","unpublish","unquoted","unrankable","unread","unreadable","unrelated","unreleased","unreliable","unresolved",
"unrest","unsafe","unscoped","unsent","unserved","unset","unsettled","unsharing","unsigned","unstable","unstyled","untested",
"until","untouched","untried","untrusted","unusable","unused","unusual","unverified","unwanted","unwrap","unwraps","unzip",
"upbeat","upcoming","update","updated","updates","updating","upfront","upgrade","upgraded","upgrades","upkeep","upload",
"uploaded","uploading","uploads","upon","upper","uppercase","upright","ups","upscaled","upscaling","upstream","urdu",
"urgent","uri","uris","url","urllib","urls","usable","usage","usd","usdc","use","used",
"useful","usefulness","user","username","usernames","users","uses","using","usual","usually","utc","utf",
"util","utility","uuid","uuidv","vacation","vague","valid","validate","validated","validates","validation","validity",
"valuable","valuation","value","valueerror","values","vanguard","vanilla","vanish","var","varchar","variable","variables",
"variant","variants","variation","variations","varied","varies","variety","vary","varying","vault","vba","vector",
"vehicle","vehicles","vendor","vendored","vendors","venmo","venue","venues","venv","verb","verbatim","verbose",
"verdict","verdicts","verifiable","verified","verifier","verifies","verify","verifying","version","versioned","versions","versus",
"vert","vertical","vertically","very","vggo","via","viagogo","viarail","viator","vibe","video","videos",
"vidiq","vietnamese","view","viewer","viewers","viewing","viewpoints","viewport","views","vignettes","vintage","violations",
"viral","virtual","visa","visas","visibility","visible","visibly","visit","visited","visiting","visitor","visits",
"visual","visualize","visually","visuals","vitals","viva","vivid","vividseats","vms","vocab","vocabulary","voice",
"voiceid","voices","voicing","void","voids","volaris","volatile","voltage","volume","vote","votes","vouch",
"vouchers","vpvxatexg","vrbo","wait","waiting","waitlist","waitlisted","waits","waivers","wake","wakeup","waking",
"wal","walk","walking","wall","wallet","wallets","walmart","want","wanted","wanting","wants","warehouse",
"warm","warmer","warmly","warmth","warn","warning","warnings","warns","warrant","warranted","warrants","warranty",
"was","wasd","wash","washington","wasted","watch","watchers","watches","watching","water","watercolor","watermark",
"watermarks","watt","watts","wav","wavy","way","wayfarer","ways","weak","weakest","wear","wearable",
"wearables","wearer","wearing","wears","weather","web","webfont","webfonts","webkit","webmail","webp","website",
"websites","week","weekday","weekend","weekly","weeks","weigh","weighed","weighing","weight","weights","welcome",
"well","wellformed","wellness","went","were","wes","west","wetransfer","wgsl","what","whatever","whatsapp",
"when","whenever","where","wherever","whether","which","whichever","while","whisper","whistle","white","whitespace",
"who","whole","whoop","whose","why","wide","widely","widen","wider","widget","widgets","width",
"widths","wiki","will","win","window","windows","winds","winner","winners","winning","wins","winter",
"wipe","wipes","wire","wirecutter","wish","wishes","wishlist","with","withdraw","withdrawal","withdrawn","withheld",
"withholds","within","withings","without","witnessed","wix","wizz","wizzair","woman","wonder","wool","woop",
"word","wording","wordplay","wordpress","words","work","workable","workaround","workbook","workbooks","workbuddy","worked",
"worker","workers","workflow","workflows","working","workload","workout","workouts","workplace","workplaces","works","worksheet",
"workspace","world","worn","worry","worse","worth","worthwhile","would","wpagt","wqqzftsp","wrap","wrapped",
"wrapper","wrappers","writable","write","writer","writers","writes","writing","written","wrong","wrote","wsdot",
"www","wxh","xai","xargs","xdt","xero","xlfn","xlookup","xlsm","xlsx","xmatch","xml",
"xxxx","xzybapc","yahoo","yaml","ycddo","year","years","yellow","yelp","yes","yesterday","yet",
"yield","yields","yodobashi","york","you","young","your","yours","yourself","youtube","yux","yyyy",
"zapier","zdnycdgzsp","zealand","zelle","zena","zero","zeros","zillow","zip","zipfile","zkgu","zocdoc",
"zone","zones","zoom","zoopla","ztl"
];


const DICT = new Set(WORDS);
const BY_FIRST = {};
for (const w of WORDS) { (BY_FIRST[w[0]] = BY_FIRST[w[0]] || []).push(w); }
const LETTER_VALUE = { j:4, q:5, x:5, z:5, k:3, v:3, y:2, f:2, h:2, w:2, b:2, c:2, m:2, p:2 };

const $ = (id) => document.getElementById(id);
const screens = { title: $("screen-title"), play: $("screen-play"), over: $("screen-over") };
function show(name) { for (const k in screens) screens[k].classList.toggle("hidden", k !== name); }

let S = null;
let audioCtx = null, muted = false;
function beep(freq, dur, type) {
  if (muted) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = type || "sine"; o.frequency.value = freq;
    g.gain.setValueAtTime(0.12, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    o.connect(g).connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + dur);
  } catch (e) { /* sound is optional */ }
}

function pickStarter() {
  const pool = WORDS.filter((w) => w.length >= 4 && w.length <= 6);
  return pool[Math.floor(Math.random() * pool.length)];
}
function pickGolden() {
  const letters = "abcdefghijklmnopqrstuvwxyz".split("");
  return letters[Math.floor(Math.random() * letters.length)];
}

function newGame() {
  const starter = pickStarter();
  S = {
    score: 0, combo: 1, bestCombo: 1, streak: 0, level: 1, words: 0,
    time: 60, last: starter, used: new Set([starter]), chain: [starter],
    golden: pickGolden(), longest: starter, timer: null, over: false,
  };
  renderAll();
  feedback("Go! First word must start with " + starter.slice(-1).toUpperCase(), "good");
  show("play");
  $("word-input").value = ""; $("word-input").focus();
  S.timer = setInterval(tick, 200);
}

function minLen() { return Math.min(3 + Math.floor((S.level - 1) / 2), 6); }

function tick() {
  if (!S || S.over) return;
  S.time -= 0.2;
  if (S.time <= 0) { S.time = 0; gameOver(); }
  renderTimer();
}

function renderTimer() {
  const pct = Math.max(0, Math.min(100, (S.time / 60) * 100));
  $("timer-bar").style.width = pct + "%";
  $("timer-text").textContent = Math.ceil(S.time);
}
function renderAll() {
  $("hud-score").textContent = S.score;
  $("hud-combo").textContent = "x" + S.combo;
  $("hud-level").textContent = S.level;
  $("hud-words").textContent = S.words;
  $("hud-golden").textContent = S.golden.toUpperCase();
  const w = S.last.toUpperCase();
  $("cw-word").innerHTML = w.slice(0, -1) + '<span class="last">' + w.slice(-1) + "</span>";
  $("cw-letter").textContent = w.slice(-1);
  $("chain-strip").innerHTML = S.chain.slice(-10).map((c) => {
    const u = c.toUpperCase();
    return '<span class="chip">' + u.slice(0, -1) + "<b>" + u.slice(-1) + "</b></span>";
  }).join("");
  renderTimer();
}
function feedback(msg, kind) {
  const f = $("feedback"); f.textContent = msg; f.className = "feedback " + (kind || "");
}
function popup(text) {
  const p = document.createElement("div"); p.className = "popup"; p.textContent = text;
  $("popup-layer").appendChild(p); setTimeout(() => p.remove(), 1000);
}

function submitWord() {
  if (!S || S.over) return;
  const input = $("word-input");
  const raw = input.value.trim().toLowerCase().replace(/[^a-z]/g, "");
  input.value = "";
  if (!raw) return;
  const need = S.last.slice(-1);
  const fail = (msg) => {
    S.time = Math.max(0, S.time - 3); S.streak = 0; S.combo = 1;
    feedback(msg + "  (-3s)", "bad"); beep(160, 0.18, "square");
    input.classList.remove("shake"); void input.offsetWidth; input.classList.add("shake");
    renderAll(); input.focus();
  };
  if (raw[0] !== need) return fail("Must start with " + need.toUpperCase() + "!");
  if (raw.length < minLen()) return fail("Too short - level " + S.level + " needs " + minLen() + "+ letters.");
  if (!DICT.has(raw)) return fail('"' + raw.toUpperCase() + '" is not in the dictionary.');
  if (S.used.has(raw)) return fail("Already used - no repeats!");

  // accepted
  S.used.add(raw); S.chain.push(raw); S.last = raw; S.words++;
  S.streak++; S.combo = Math.min(5, 1 + Math.floor(S.streak / 3)); S.bestCombo = Math.max(S.bestCombo, S.combo);
  if (raw.length > S.longest.length) S.longest = raw;
  let pts = raw.length * raw.length;
  for (const ch of raw) pts += LETTER_VALUE[ch] || 0;
  pts *= S.combo;
  const goldenHit = raw.includes(S.golden);
  if (goldenHit) pts *= 3;
  S.score += pts;
  const bonus = Math.min(8, 2 + raw.length);
  S.time = Math.min(60, S.time + bonus);
  if (S.words % 8 === 0) { S.level++; S.golden = pickGolden(); feedback("Level " + S.level + "! Min length " + minLen() + ", new golden letter " + S.golden.toUpperCase(), "good"); }
  else feedback("+" + pts + " pts" + (goldenHit ? " - golden letter x3!" : "") + "  (+" + bonus + "s)", "good");
  popup("+" + pts);
  beep(520 + S.combo * 60, 0.12, "triangle");
  renderAll(); input.focus();
}

function gameOver() {
  S.over = true; clearInterval(S.timer); beep(220, 0.4, "sawtooth");
  const best = Math.max(S.score, Number(localStorage.getItem("wcr-best") || 0));
  try { localStorage.setItem("wcr-best", String(best)); } catch (e) {}
  $("st-score").textContent = S.score;
  $("st-words").textContent = S.words;
  $("st-longest").textContent = S.longest.toUpperCase();
  $("st-combo").textContent = "x" + S.bestCombo;
  $("st-level").textContent = S.level;
  $("st-best").textContent = best;
  $("chain-strip-over").innerHTML = S.chain.slice(-14).map((c) => {
    const u = c.toUpperCase();
    return '<span class="chip">' + u.slice(0, -1) + "<b>" + u.slice(-1) + "</b></span>";
  }).join("");
  show("over");
}

$("btn-start").addEventListener("click", newGame);
$("btn-again").addEventListener("click", newGame);
$("btn-submit").addEventListener("click", submitWord);
$("word-input").addEventListener("keydown", (e) => { if (e.key === "Enter") submitWord(); });
document.addEventListener("keydown", (e) => {
  if (e.key === "m" || e.key === "M") { if (document.activeElement !== $("word-input")) muted = !muted; }
  if ((e.key === "Enter") && !screens.title.classList.contains("hidden")) newGame();
  if ((e.key === "Enter") && !screens.over.classList.contains("hidden")) newGame();
});

// Demo scenes for screenshots: ?scene=play or ?scene=over
(function demo() {
  const q = new URLSearchParams(location.search).get("scene");
  if (q === "play") {
    S = { score: 1240, combo: 3, bestCombo: 3, streak: 7, level: 2, words: 11, time: 42,
      last: "tiger", used: new Set(["cat","tiger","rabbit","turtle","eagle","elephant","tiger"]),
      chain: ["cat","tiger","rabbit","turtle","eagle","elephant","tiger"],
      golden: "z", longest: "elephant", timer: null, over: false };
    renderAll(); feedback("+180 pts  (+7s)", "good"); show("play");
    $("word-input").value = "RAB";
  } else if (q === "over") {
    S = { score: 2865, combo: 4, bestCombo: 4, streak: 0, level: 3, words: 23, time: 0,
      last: "zebra", used: new Set(), chain: ["cat","tiger","rabbit","turtle","eagle","elephant","tiger","rabbit","turtle","eagle","elephant","tiger","zebra"],
      golden: "q", longest: "elephant", timer: null, over: true };
    $("st-score").textContent = 2865; $("st-words").textContent = 23;
    $("st-longest").textContent = "ELEPHANT"; $("st-combo").textContent = "x4";
    $("st-level").textContent = 3; $("st-best").textContent = 3100;
    $("chain-strip-over").innerHTML = S.chain.map((c) => {
      const u = c.toUpperCase();
      return '<span class="chip">' + u.slice(0, -1) + "<b>" + u.slice(-1) + "</b></span>";
    }).join("");
    show("over");
  }
})();
