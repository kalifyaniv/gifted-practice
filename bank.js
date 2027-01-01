// Word pairs: a|b|right pair|wrong pair|wrong pair|wrong pair|why
const PAIRS=`violin|instrument|hammer:tool|string:guitar|singer:song|saw:wood|A violin is a kind of instrument; a hammer is a kind of tool.
robin|bird|salmon:fish|nest:egg|wing:feather|dog:kennel|A robin is a kind of bird; a salmon is a kind of fish.
garage|car|stable:horse|wheel:lorry|driver:bus|road:bridge|A garage is where a car is kept; a stable is where a horse is kept.
wallet|money|vase:flowers|coin:metal|shop:price|letter:stamp|The first is made to hold the second.
warm|hot|damp:soaked|wet:dry|cold:warm|loud:quiet|The second word is a stronger form of the first.
like|adore|dislike:hate|laugh:cry|give:take|sit:stand|The second word is a much stronger feeling.
tailor|suit|carpenter:table|needle:thread|actor:theatre|patient:nurse|The first person makes the second thing.
poet|poem|composer:symphony|piano:pianist|story:reader|brush:painter|The first creates the second.
page|book|branch:tree|shelf:library|ink:pen|window:glass|The first is a part of the second.
key|keyboard|string:harp|car:engine|house:brick|team:player|The first is one part of the second.
flour|cake|grape:juice|bread:toast oven|table:wood|leaf:green|The first is used to make the second.
sand|glass|milk:cheese|wall:brick|ring:gold|egg:hen|The first is the material the second is made from.
early|late|generous:selfish|quick:rapid|big:huge|calm:peaceful|The words are opposites.
accept|refuse|arrive:depart|begin:start|shout:yell|keep:hold|The words are opposites.
cough|illness|yawn:tiredness|medicine:doctor|sneeze:tissue|sleep:pillow|The first is a sign of the second.
clouds|rain|sparks:fire|sun:moon|wind:kite|snow:white|The first is a warning that the second may come.
fan|cool|heater:heat|ice:water|lamp:bulb|scissors:paper|The first thing is used to do the second.
pen|write|spoon:stir|cook:pot|sing:song|ball:round|The first is a tool used for that action.
tadpole|frog|caterpillar:butterfly|hen:chick|lion:cub|bee:honey|The first grows into the second.
puppy|dog|lamb:sheep|horse:foal|goose:farm|cat:mouse|The first is a young form of the second.
captain|team|principal:school|pupil:teacher|ball:game|sailor:sea|The first leads the second.
star|galaxy|tree:forest|river:bridge|moon:night|fish:hook|Many of the first make up the second.
speedometer|speed|compass:direction|clock:wall|scale:fish|map:traveller|The instrument shows that thing.
glasses|see|crutch:walk|shoe:lace|book:shelf|eye:nose|The first helps a person to do the second.
dentist|teeth|mechanic:engine|hospital:nurse|farmer:tractor|chef:knife|The person takes care of the second.
sculptor|chisel|painter:brush|statue:museum|writer:story|doctor:patient|The person uses that tool.
den|bear|hive:bee|spider:web|bird:feather|fox:hunt|The first is the home of the second.
seat belt|injury|sunscreen:sunburn|rain:puddle|fire:smoke|soap:bath|The first protects against the second.
flock|sheep|swarm:bees|wolf:howl|cow:milk|zoo:cage|The first is the name of a group of the second.
minute|hour|centimetre:metre|week:day|kilogram:weight|clock:time|The first is a small unit inside the second.
odour|smell|sound:hear|eye:blink|taste:sweet|hand:glove|We notice the first by doing the second.
anchor|ship|brake:bicycle|sail:wind|oar:water|captain:map|The first stops the second from moving.`;
// Sentences (_ = blank): sentence|answer|wrong|wrong|wrong|why
const SENTENCES=`The path was so _ that we needed torches to see our way.|dim|bright|wide|short|Needing torches shows there was little light.
Lina was tired; _, she finished her homework.|however|so|because|for example|The two ideas contrast.
The puppy was _ and chased every leaf in the garden.|playful|sleepy|timid|unwell|Chasing leaves shows it wanted to play.
We took an umbrella _ the sky was full of dark clouds.|because|although|unless|until|The clouds are the reason.
The instructions were so _ that nobody knew what to do.|confusing|helpful|simple|brief|Nobody knowing what to do shows they were unclear.
Omar is usually punctual, _ today he arrived late.|but|so|since|therefore|Being late contrasts with being punctual.
The museum guard asked us not to touch the _ vase.|fragile|sturdy|ordinary|plastic|A rule against touching suggests it breaks easily.
After the long drought, the farmers were _ to see rain.|relieved|annoyed|afraid|bored|Rain ends the problem.
Neta practised every day; _, her playing improved greatly.|as a result|instead|on the other hand|even so|Practice caused the improvement.
The story was so _ that I could not stop reading.|gripping|dull|lengthy|difficult|Not being able to stop shows it was exciting.
Unlike his _ brother, Yoni rarely says a word.|talkative|silent|younger|shy|"Unlike" means the brother is the opposite of quiet.
The bridge was closed, _ we had to find another way.|so|yet|although|whereas|The closing caused the search.
Water is _ for life: no plant or animal can survive without it.|essential|harmful|optional|rare|Nothing survives without it.
The magician seemed to make the coin _ into thin air.|vanish|appear|expand|shine|"Into thin air" means disappear.
Even though the puzzle looked _, it took us a whole hour.|easy|hard|huge|new|"Even though" signals a surprise.
The explorer was _ to find out what lay beyond the hills.|curious|unwilling|forbidden|ashamed|Wanting to find out is curiosity.
Please speak _ so that the baby does not wake up.|softly|clearly|quickly|proudly|Quiet speech will not wake a baby.
The shop offers a _ of fruit, from apples to mangoes.|variety|shortage|shadow|single|Many kinds make a variety.
Rami did not want to _ the secret, so he changed the subject.|reveal|keep|protect|forget|Changing the subject avoids telling it.
The climbers were exhausted; _, they refused to give up.|nevertheless|therefore|similarly|consequently|Refusing to give up contrasts with exhaustion.
The new road will _ the journey, saving us twenty minutes.|shorten|delay|repeat|cancel|Saving time means a shorter journey.
A hedgehog's spines _ it from hungry animals.|protect|attract|feed|hide food for|Spines are a defence.
The _ instructions took only a minute to read but told us everything.|concise|vague|endless|missing|Short and complete is concise.
Tamar was _ at first, but soon she was chatting with everyone.|shy|friendly|cheerful|noisy|"But soon" shows she began differently.
The plan failed _ nobody had checked the weather.|because|despite|unless|although|This gives the cause of the failure.
Since the two paintings were almost _, it was hard to tell them apart.|identical|opposite|invisible|unrelated|Hard to tell apart means nearly the same.
The sun was _; _, we stayed in the shade.|fierce / therefore|weak / therefore|fierce / however|hidden / because|Strong sun leads to staying in the shade.
Although the box was _, it was surprisingly _.|small / heavy|large / heavy|small / light|heavy / weighty|"Although" and "surprisingly" need a contrast.
The witness gave a _ account, so the police could _ exactly what happened.|detailed / understand|vague / understand|detailed / forget|brief / invent|Detail helps people understand.
To _ energy, we switch off lights when a room is _.|save / empty|waste / empty|save / crowded|spend / dark|Nobody needs light in an empty room.
The team was _ to win, so their victory was a great _.|unlikely / surprise|certain / surprise|unlikely / bore|expected / shock|An unlikely win is surprising.
His directions were _, and as a result we got _.|wrong / lost|clear / lost|wrong / home early|exact / confused|Wrong directions cause getting lost.
The desert is _ during the day, yet it can be _ at night.|scorching / freezing|warm / hot|cold / freezing|scorching / boiling|"Yet" needs opposites.
Noa _ the glass carefully, knowing it could easily _.|carried / shatter|dropped / shatter|carried / float|threw / bounce|Care is needed for something breakable.
Because the ground was _, the runners moved _ to avoid falling.|slippery / cautiously|dry / nervously|slippery / recklessly|firm / slowly|A slippery ground makes people careful.
Although the task seemed _, Dana managed to _ it before lunch.|impossible / complete|simple / finish|impossible / abandon|easy / forget|"Although" needs a surprise: a very hard task got done.
The speaker's voice was so _ that people at the back could barely _ her.|faint / hear|loud / hear|faint / ignore|clear / see|A weak voice is hard to hear.
If we had _ earlier, we would not have _ the train.|left / missed|slept / caught|left / boarded|waited / missed|Leaving earlier would have stopped us missing it.
The gardener was _ when the seeds she had _ finally began to grow.|delighted / planted|disappointed / planted|delighted / destroyed|bored / bought|Growing seeds make a gardener happy.
Unlike the _ streets of the city, the village was remarkably _.|crowded / peaceful|empty / quiet|crowded / noisy|narrow / busy|"Unlike" needs opposites.
The scientist did not _ the result until she had _ the experiment again.|trust / repeated|doubt / repeated|publish / cancelled|believe / forgotten|She checks before believing.
His excuse was so _ that even his best friend did not _ him.|unlikely / believe|honest / believe|unlikely / thank|sensible / doubt|A strange excuse is not believed.
The food supplies were _, so the campers had to use them _.|scarce / sparingly|plentiful / carefully|scarce / freely|fresh / rarely|Little food must be used a bit at a time.
Rather than _ the broken chair, Grandpa decided to _ it.|discard / repair|fix / mend|buy / sell|paint / colour|"Rather than" needs two different choices.
The instructions were _; therefore, everyone _ what to do.|precise / understood|vague / understood|precise / wondered|confusing / knew|Clear instructions are understood.
Even though the hikers were _, they _ until they reached the top.|weary / persisted|fresh / stopped|weary / surrendered|lazy / rested|"Even though" shows they went on while tired.
The knight was praised for being _, because he never _ from danger.|courageous / fled|timid / fled|courageous / suffered|careless / learned|A brave person does not run away.
The museum keeps the _ letter in a glass case to _ it from damage.|ancient / protect|modern / prevent|ancient / expose|ordinary / remove|Old, precious things are protected.
Her answer was _ but complete: in only two sentences she _ everything.|brief / explained|long / explained|brief / confused|vague / missed|Short and complete.
The dog is usually _, yet today it barked _ at every visitor.|calm / fiercely|noisy / loudly|calm / gently|angry / quietly|"Yet" needs a contrast.
Since the bridge was _, cars were _ to cross it.|unsafe / forbidden|new / forbidden|unsafe / invited|strong / unable|An unsafe bridge is closed.
The more the class _, the more _ they became about the play.|rehearsed / confident|practised / forgetful|slept / skilful|forgot / certain|Practice builds confidence.
The clue was _ hidden, so the children _ it at first.|cleverly / overlooked|badly / missed|cleverly / spotted|openly / ignored|A well hidden clue is missed.
A good referee must be _ and never _ one team over the other.|fair / favour|strict / punish|biased / favour|fair / defeat|Being fair means not preferring a side.
The weather was _ for a picnic, so we had to _ it until Sunday.|unsuitable / postpone|perfect / delay|unsuitable / enjoy|ideal / cancel|Bad weather puts a picnic off.
Maya was _ to share her idea, fearing that others might _ at it.|reluctant / laugh|eager / laugh|reluctant / admire|happy / stare|Fear makes her unwilling.
The river, once _, is now so _ that fish have returned to it.|polluted / clean|clean / dirty|polluted / shallow|wide / narrow|Fish return when dirty water becomes clean.
Only after the _ had cleared could the pilot _ the runway.|fog / see|sky / see|fog / build|noise / paint|Fog blocks the view.
The twins look _, but their characters could not be more _.|alike / different|different / alike|tall / similar|young / equal|"But" contrasts looks with character.
We were _ by the magician's trick and could not _ how it was done.|puzzled / explain|bored / explain|puzzled / forget|amused / refuse|A clever trick is hard to explain.`;
