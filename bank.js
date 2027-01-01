// Analogies: a|b|c|answer|wrong|wrong|wrong|why
const ANALOGIES=`Glove|hand|sock|foot|shoe|leg|toe|A glove covers a hand; a sock covers a foot.
Bird|nest|bee|hive|honey|flower|wing|A bird lives in a nest; a bee lives in a hive.
Hot|cold|ancient|modern|old|dusty|historic|The words are opposites.
Petal|flower|feather|bird|pillow|sky|egg|A petal is part of a flower; a feather is part of a bird.
Author|novel|sculptor|statue|museum|chisel|painting|Each person creates that work.
Warm|boiling|cool|freezing|mild|wet|fresh|The second word is a much stronger form of the first.
Eye|see|tongue|taste|mouth|food|speak loudly|An eye is used to see; a tongue is used to taste.
Kitten|cat|calf|cow|horse|leg|farm|A kitten is a young cat; a calf is a young cow.
Knife|cut|shovel|dig|soil|garden|hold|The tool is used for that action.
Fish|school|wolf|pack|forest|howl|den|A group of fish is a school; a group of wolves is a pack.
Tiny|enormous|timid|bold|shy|small|quiet|The words are opposites.
Wheel|bicycle|keyboard|computer|letter|music|finger|The first is a part of the second.
Teacher|school|chef|restaurant|food|apron|recipe|Each person works in that place.
Seed|plant|egg|chick|nest|shell|farm|The first grows into the second.
Clock|time|scale|weight|fish|kitchen|number|A clock measures time; a scale measures weight.
Whisper|shout|breeze|gale|leaf|air|kite|A gentle thing and its very strong form.
Library|books|gallery|paintings|painters|frames|tickets|A library holds books; a gallery holds paintings.
Captain|ship|pilot|aeroplane|airport|sky|ticket|Each person is in charge of that vehicle.
Wool|sheep|silk|silkworm|dress|spider web|cotton|The material comes from that creature.
Frequent|rare|shallow|deep|wet|narrow|low|The words are opposites.
Chapter|book|scene|play|actor|stage|curtain|The first is one section of the second.
Umbrella|rain|helmet|injury|bicycle|head|road|The first protects you from the second.
Doctor|patient|lawyer|client|court|law|judge|The first helps the second.
Drop|ocean|grain|desert|camel|bread|heat|A tiny unit of a very large whole.
Hungry|eat|tired|sleep|bed|yawn|night|The feeling makes you want to do the action.
Thermometer|temperature|ruler|length|pencil|line|paper|The tool measures that quantity.
Courage|fear|knowledge|ignorance|wisdom|school|memory|The words are opposites.
Telescope|stars|microscope|germs|laboratory|lens|doctor|The instrument is used to look at these.
Island|water|oasis|desert|palm|camel|well|The first is surrounded by the second.
Fragile|break|flammable|burn|melt|fire|float|The adjective says what can easily happen.
Conductor|orchestra|coach|team|stadium|whistle|medal|The first leads the second.
Bark|tree|peel|banana|monkey|fruit salad|seed|The outer covering of each.
Drought|water|famine|food|farmer|rain|money|Each is a serious lack of something.
Glance|stare|sip|gulp|drink|cup|thirst|A small action and a much bigger version of it.
Map|traveller|score|musician|song|audience|match|The person follows it to do their activity.
Brave|courageous|rapid|swift|slow|late|careful|The words mean the same.`;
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
Noa _ the glass carefully, knowing it could easily _.|carried / shatter|dropped / shatter|carried / float|threw / bounce|Care is needed for something breakable.`;
