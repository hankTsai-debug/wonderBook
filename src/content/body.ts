import type { Topic } from './types.ts'

const HEART = 'https://www.nemours.org/kidshealth/parents/articles/circulatory-system.html'
const BONES = 'https://www.nemours.org/kidshealth/parents/articles/bones-muscles-joints.html'
const SKELETON = 'https://training.seer.cancer.gov/anatomy/skeletal/divisions/'
const TEETH = 'https://www.nemours.org/kidshealth/parents/articles/mouth-teeth.html'
const BRAIN = 'https://www.nemours.org/kidshealth/parents/articles/nervous-system.html'
const LUNGS = 'https://www.nemours.org/kidshealth/parents/articles/respiratory-system.html'
const SLEEP_NHLBI_HOURS = 'https://www.nhlbi.nih.gov/health/sleep/how-much-sleep'
const SLEEP_NHLBI_WHY = 'https://www.nhlbi.nih.gov/health/sleep/why-sleep-important'
const SLEEP_NEMOURS = 'https://www.nemours.org/kidshealth/parents/articles/sleep.html'
const BLINKING_AAO_TEARS = 'https://www.aao.org/eye-health/tips-prevention/facts-about-tears'
const BLINKING_AAO_SCREENS = 'https://www.aao.org/eye-health/tips-prevention/computer-usage'
const BLINKING_NEMOURS = 'https://www.nemours.org/kidshealth/parents/articles/eyes.html'
const DIGESTION = 'https://www.nemours.org/kidshealth/parents/articles/digestive-system.html'
const MUSCLES = BONES
const EARS = 'https://www.nemours.org/kidshealth/parents/articles/ears.html'
const HEARING_NIDCD = 'https://www.nidcd.nih.gov/health/how-do-we-hear'
const BLOOD = 'https://www.nemours.org/kidshealth/parents/articles/blood.html'
const SKIN = 'https://www.nemours.org/kidshealth/parents/articles/skin.html'
const HAIR_SKIN_NAILS = 'https://www.nemours.org/kidshealth/parents/articles/skin-hair-nails.html'
const SUN_SAFETY = 'https://www.nemours.org/kidshealth/parents/articles/sun-safety.html'
const EXERCISE = 'https://www.nemours.org/kidshealth/parents/articles/exercise.html'
const HEALTHY_EATING = 'https://www.nemours.org/kidshealth/parents/articles/habits.html'
// InformedHealth.org (Germany's IQWiG) "Structure of the nails": the matrix under the cuticle keeps making keratin
// that pushes the nail forward; the pale half-moon is the lunula; fingernails grow about 3 mm a month, toenails slower.
const NAIL_GROWTH = 'https://www.informedhealth.org/structure-of-the-nails.html'
// KidsHealth "Hand Washing": scrub "under the nails where germs like to hang out", lather for about 20 seconds.
// AAD "Manicure and pedicure safety": nails yellowed from polish return to normal colour over several weeks;
// most removers contain chemicals that dry the nails, so moisturise after removing polish.
const NAIL_POLISH_AAD = 'https://www.aad.org/public/everyday-care/nail-care-secrets/basics/pedicures/manicure-pedicure-safety'
const HAND_WASHING = 'https://www.nemours.org/kidshealth/parents/articles/hand-washing.html'
// KidsHealth "Your Child's Eyes": light enters through the pupil, the lens focuses it on the retina at the back
// of the eye, the retina turns it into nerve signals, and the optic nerve carries them to the brain. The retina
// has three types of cones, for red, green and blue, which together let us see millions of colours.
const EYES_NEMOURS = 'https://www.nemours.org/kidshealth/parents/articles/eyes.html'
// American Academy of Ophthalmology "Depth Perception": our two eyes see an object from slightly different
// angles, and the brain compares the two views to form one image; depth perception is the ability to see in
// three dimensions and judge how far away an object is.
const DEPTH_AAO = 'https://www.aao.org/eye-health/tips-prevention/depth-perception'
// AAO "The Sun, UV Light and Your Eyes": "Never look directly at the sun", at any time, including during an
// eclipse, because it can damage the retina; clouds don't block UV light; children need hats and sunglasses;
// broad-brimmed hats are best; choose sunglasses that block UV.
const SUN_AAO = 'https://www.aao.org/eye-health/tips-prevention/sun'
// KidsHealth "Your Child's Nose": you breathe air in through the nostrils; receptors on the roof of the nasal
// cavity sense odour molecules that travel through the air; there are about 10 million of them; signals go to
// the olfactory bulb under the front of the brain, then to other parts of the brain; the brain can recognise
// about 10,000 smells; smell warns you about rotten food and smoke.
const NOSE_NEMOURS = 'https://www.nemours.org/kidshealth/parents/articles/nose.html'
// NIDCD "Smell Disorders": smells reach the smell cells two ways, through the nostrils and through a channel
// from the roof of the throat to the nose; chewing food releases aromas that take the second way; when a cold
// stuffs up the nose, odours can't reach the cells, you lose much of a food's flavour and food tastes bland.
const SMELL_NIDCD = 'https://www.nidcd.nih.gov/health/smell-disorders'
// NIDCD "Taste Disorders": taste cells sit in taste buds; many of the small bumps on the tongue contain taste
// buds; you have about 10,000 at birth; food releases tiny molecules that stimulate them, and they send messages
// through taste nerves to the brain. The five basic tastes are sweet, sour, bitter, salty and umami (savoury,
// as in chicken broth, meat extracts and some cheeses). Separate taste regions on the tongue are "a common
// misconception": the different types of taste cells are scattered throughout the tongue.
const TASTE_NIDCD = 'https://www.nidcd.nih.gov/health/taste-disorders'
// KidsHealth "Your Child's Mouth and Teeth": the tongue is a bundle of muscles from the floor of the mouth; it
// pushes food to the teeth; soft food is pushed to the back of the mouth to be swallowed; lips, tongue and teeth
// form words, and the tongue strikes the teeth or the roof of the mouth for some sounds.
const MOUTH_NEMOURS = 'https://www.nemours.org/kidshealth/parents/articles/mouth-teeth.html'
// Cleveland Clinic "Vocal Cords": the vocal cords (vocal folds) are two bands of muscle inside the voice box
// (larynx); they open when you breathe so air flows freely; when you speak they close in the middle of the air
// you breathe out and vibrate, which makes the sound of your voice; they may vibrate hundreds of times a second;
// thicker vocal cords make a lower pitch.
const VOCAL_FOLDS_CC = 'https://my.clevelandclinic.org/health/body/24456-vocal-cords'
// Alberta Health Services "How your voice works": put your fingers on your neck under your chin and swallow to
// feel the larynx move up and down; then hum to feel it vibrate against your fingers; air from your lungs makes
// the vocal folds vibrate and come together in a wave motion.
const VOICE_AHS = 'https://myhealth.alberta.ca/speech-language-hearing/voice-and-resonance/how-your-voice-works'
// Cleveland Clinic "Yawning": a yawn is a long breath in, a strong stretch of the muscles around the mouth and
// throat, then a quick breath out; it usually lasts four to seven seconds. Seeing or hearing others yawn can set
// one off ("contagious yawning"), it is hard to stop, it happens more with loved ones, and researchers think it
// is related to empathy. Tiredness is the most common trigger, with boredom and waking up. Scientists have
// several theories but none are certain: staying alert, brain cooling, and communication; the old "more oxygen"
// theory was discarded because a lack of oxygen doesn't cause more yawning.
const YAWN_CC = 'https://my.clevelandclinic.org/health/symptoms/yawning'
// KidsHealth "Fighting Germs": germs are microscopic bacteria, viruses, fungi and protozoa that can cause
// disease; they can lead to sniffles, sneezing, coughing and fever.
const GERMS_WHAT = 'https://www.nemours.org/kidshealth/parents/articles/fighting-germs.html'
// CDC "About Handwashing": germs spread when you touch your eyes, nose and mouth with unwashed hands, eat with
// unwashed hands, touch objects with germs on them, or sneeze into your hands and then touch people or objects.
const GERMS_SPREAD = 'https://www.cdc.gov/clean-hands/about/index.html'
// KidsHealth "Immune System": the immune system is the body's defence against infections; phagocytes chew up
// invaders; lymphocytes help the body remember and destroy them; B cells find targets like military
// intelligence and T cells destroy invaders like soldiers; B cells make antibodies that lock onto antigens
// and usually stay in the body; immunizations let the body make antibodies without making someone sick.
const IMMUNE = 'https://www.nemours.org/kidshealth/parents/articles/immune-system.html'
// KidsHealth "Fever": a fever is 100.4°F (38°C) or higher; most fevers come from infections and help the
// body's immune system kick into action and fight off germs.
const FEVER = 'https://www.nemours.org/kidshealth/parents/articles/fever.html'
// Cleveland Clinic "Scab": a scab is a dried blood clot that stops bleeding and protects the wound from germs
// like a mini shield; it is made of platelets, red and white blood cells, fibrin (a sticky string-like protein
// that forms a mesh) and plasma; it stays until new skin grows underneath, usually at least a week, then falls
// off; peeling it early removes new skin, slows healing and makes scar tissue more likely.
const SCAB = 'https://my.clevelandclinic.org/health/body/scab'
// KidsHealth "What to Do About Cuts": most cuts are small and can be cared for at home; wash your hands, rinse
// the cut with water, wash around it with mild soap, cover with a clean bandage changed each day; call the
// doctor if it is red, swollen, tender, warm or draining pus.
const CUTS = 'https://www.nemours.org/kidshealth/parents/articles/cuts-sheet.html'
// KidsHealth "Your Child's Nose": the moist mucous membrane makes mucus ("snot") that captures dust, germs and
// small particles that could irritate the lungs; nose hairs trap larger particles like dirt or pollen; tiny
// cilia move the mucus along; when something gets trapped you sneeze. The mucous membrane warms the air and moistens it.
const NOSE = 'https://www.nemours.org/kidshealth/parents/articles/nose.html'
// KidsHealth "Fighting Germs": most germs spread through the air in sneezes or coughs; cover your mouth and
// nose with a tissue and throw it out, or sneeze into your elbow, not your hands.
const GERMS = 'https://www.nemours.org/kidshealth/parents/articles/fighting-germs.html'
// NIDDK "Symptoms & Causes of Gas in the Digestive Tract": everyone swallows a little air when eating and
// drinking; swallowed air that is not burped up moves into the intestines and passes through the anus; you
// swallow more air when you chew gum, drink fizzy drinks or eat too fast. Some gas is normal; people pass gas
// on average 8 to 14 times a day, and experts consider up to 25 times a day normal.
const GAS_CAUSES = 'https://www.niddk.nih.gov/health-information/digestive-diseases/gas-digestive-tract/symptoms-causes'
// NIDDK "Eating, Diet, & Nutrition for Gas": carbohydrates the stomach and small intestine don't fully digest
// reach the large intestine, where bacteria break them down and make gas; examples include beans, peas,
// lentils, broccoli, cauliflower, apples, and milk.
const GAS_FOOD = 'https://www.niddk.nih.gov/health-information/digestive-diseases/gas-digestive-tract/eating-diet-nutrition'
// MSD Manual Consumer Version "About Body Water": water is one-half to two-thirds of an average person's weight,
// higher (70%) at birth and in early childhood; it sits inside cells, around cells and in the blood. The body loses
// water mostly as urine; a little less than a litre a day evaporates from the skin and is breathed out by the lungs;
// heavy sweating (exercise, hot weather) loses much more.
const BODY_WATER = 'https://www.msdmanuals.com/home/hormonal-and-metabolic-disorders/water-balance/about-body-water'
// MedlinePlus "Water in diet": drink fluids when thirsty and with meals to get enough; there is no set amount to drink;
// choose water over sweetened drinks (too many calories); some water comes from food and drinks like soup and milk.
const WATER_DIET = 'https://medlineplus.gov/ency/article/002471.htm'
// Cleveland Clinic "What Is Sweat & Why Do We Sweat?": sweat glands are small structures in the skin; each has a coil that
// makes sweat and a tube (duct) that carries it to the surface; most are eccrine glands, spread all over the body; their
// sweat is about 99% water, and sodium and chloride (table salt) make up most of the rest. When sweat reaches the skin it
// evaporates (liquid to gas), which cools the skin and the tissues underneath, keeping the body near 37 °C.
const SWEAT = 'https://my.clevelandclinic.org/health/body/sweat'
// KidsHealth "Dehydration": kids can get dehydrated in hot weather or when very active; kids should drink often in hot
// weather; active kids drink extra beforehand and take drink breaks about every 20 minutes.
const DEHYDRATION = 'https://www.nemours.org/kidshealth/parents/articles/dehydration.html'
// Harvard Health "Wondering about goosebumps? Of course you are": tiny muscles in the skin (arrectores pilorum) flex and
// make hairs stand up; it is involuntary, run by the fight-or-flight nerves; you see goosebumps most when cold, and also
// with fear, excitement, pride, awe and moving music or art; raised hairs trap a layer of warm air, which matters more
// for furry animals than for humans; a threatened animal puffs out its fur to look bigger (the porcupine raises its
// quills); in humans goosebumps may be a leftover from our ancestors.
const GOOSEBUMPS = 'https://www.health.harvard.edu/blog/wondering-about-goosebumps-of-course-you-are-2020080320688'
// KidsHealth "Hiccups": the diaphragm, the dome-shaped muscle at the bottom of the chest, gets irritated and has a spasm
// (a sudden muscle squeeze you don't control); it pulls down in a jerky way, so air rushes into the throat; the air hits
// the voice box, the vocal cords close suddenly, and you hiccup. Triggers: eating too quickly or too much, stomach or
// throat irritation, feeling nervous or excited; slow down and chew well. Almost all hiccups last only a few minutes.
const HICCUPS = 'https://www.nemours.org/kidshealth/parents/articles/hiccup.html'
// KidsHealth "Urinary System & Kidneys": two bean-shaped kidneys under the ribcage in the back filter waste from the
// blood and make urine; each has about one million tiny filters (nephrons); water and useful things go back into the
// blood while waste and extra water become pee. Two thin tubes (ureters) carry pee to the bladder, a stretchy sac; when
// it is full, nerves in its wall tell the brain. Urochrome makes pee yellow; drinking a lot makes more, paler pee.
// To keep kidneys healthy: exercise, eat a nutritious diet, stay hydrated.
const URINARY = 'https://www.nemours.org/kidshealth/parents/articles/urinary-system.html'
// Cleveland Clinic "Reflexes": a reflex is a quick, automatic movement; on a hot surface, a sensory neuron carries a
// message to the spinal cord, where it connects to a motor neuron; the brain gets the message only after the response.
// The knee-jerk test (tap a tendon just below the kneecap, the leg kicks out) helps show how well the nervous system
// works. Blinking (to prevent eye harm) and gagging (to prevent choking) are reflexes.
const REFLEXES = 'https://my.clevelandclinic.org/health/body/reflexes'
// KidsHealth "Growth Plate Fractures": growth plates are areas of active, new bone growth near the ends of bones, made
// of cartilage, a rubbery, flexible material; when kids are done growing they harden into solid bone, in girls around
// ages 13–15 and in boys around ages 15–17.
const GROWTH_PLATES = 'https://www.nemours.org/kidshealth/parents/articles/growth-plate-injuries.html'
// Cleveland Clinic "Human Growth Hormone (HGH)": the pituitary gland, "a small, pea-sized" gland at the base of the
// brain, releases HGH in pulses "throughout the day and night, with peaks that occur mostly during the night"; sleep
// stimulates its release; HGH increases vertical growth in children, but once growth plates fuse it cannot make you taller.
const GROWTH_HORMONE = 'https://my.clevelandclinic.org/health/articles/23309-human-growth-hormone-hgh'
// KidsHealth "Growth Charts": "Kids grow at their own pace"; genetics, gender, nutrition, physical activity, health
// problems, environment and hormones all play a role; girls and boys use different charts; one set is for ages 2–20.
const GROWTH_CHARTS = 'https://www.nemours.org/kidshealth/parents/articles/growth-charts.html'
// MedlinePlus Genetics "Are fingerprints determined by genetics?": fingerprints are patterns of skin ridges
// (dermatoglyphs) on the finger pads, also on the palms and soles; basic whorl, arch and loop patterns; the ridges'
// function "is not entirely clear, but they likely increase sensitivity to touch"; fingerprints are unique and have
// long been used to identify people; "Even identical twins, who have the same DNA, have different fingerprints";
// ridges begin to develop in the third month of fetal development, are fully formed by the sixth month, and stay the
// same throughout life. It does NOT say the ridges help grip, so the text says they help you feel.
const FINGERPRINTS = 'https://medlineplus.gov/genetics/understanding/traits/fingerprints/'
// Cleveland Clinic "Umbilical Cord": a flexible, tube-like lifeline that "allows oxygen and nutrients to flow to the
// fetus and carries away waste products"; it attaches at the spot that later becomes the belly button; cutting it
// "is simple, routine and doesn't hurt your baby", because "the umbilical cord doesn't have nerves"; the stump
// "typically dries up and falls off one to three weeks after birth", revealing the belly button.
const UMBILICAL_CORD = 'https://my.clevelandclinic.org/health/body/umbilical-cord'
// Cleveland Clinic "Navel (Belly Button)": the navel is a scar left over from the umbilical cord; the basic types are
// informally the "innie" and the "outie"; soap, water and a fingertip keep it clean, then rinse and dry it well, so
// germs don't move in. (It does not say how common each type is, so the text doesn't either.)
const NAVEL = 'https://my.clevelandclinic.org/health/body/navel-belly-button'

// KidsHealth "Why Does Your Foot Fall Asleep?" (for parents): after sitting or lying in one position, maybe with a leg
// tucked under the body, a foot may feel numb or heavy, or have a tingling "pins and needles" feeling. Many people think
// the blood supply was cut off, "but the nerves are more to blame": nerves carry messages back and forth between the
// brain and body; sitting on a foot temporarily compresses (squashes) them, so they can't send messages back to the
// brain normally and you don't feel anything, like a phone call where the brain says "hello" but the foot can't answer.
// When the nerves are no longer compressed the feeling soon comes back; it might feel tingly or a little painful, but
// it lasts only a few seconds as the connection returns to normal, and it won't hurt the body.
const FOOT_ASLEEP = 'https://www.nemours.org/kidshealth/parents/articles/foot-asleep.html'
// Cleveland Clinic "Paresthesia": paresthesia is the technical term for tingling, numbness or "pins and needles"; it is
// most often a harmless sign that a limb is "asleep" and you need to shift position or move around; it comes from body
// positioning that puts pressure on a nerve or limits blood flow; once you extend your leg the feeling should return to
// normal. Talk to a healthcare provider if it keeps happening for unknown reasons, happens often and isn't
// posture-related, or won't go away.
const PARESTHESIA = 'https://my.clevelandclinic.org/health/symptoms/24932-paresthesia'

// 為什麼要吃蔬菜水果？ Why eat vegetables and fruit? (2026-12-29). No diet, weight or "bad food" talk.
// 國民健康署 (on the 衛福部 site), 天然蔬果 抗疫給力~吃出五彩人生: 蔬果富含維生素、礦物質及膳食纖維，還有各種不同的
// 植化素; 植化素是植物天然色素和氣味的主要來源，人體無法自己製造，必須從各種食物中攝取; 植化素…提升抵抗力;
// 不同顏色的蔬果含有不同種類的植化素 (綠、黃橘、紅、藍紫、白); 每餐1個拳頭大水果，蔬菜比水果再多一些.
const FRUITVEG_HPA_COLOURS = 'https://www.mohw.gov.tw/cp-16-61105-1.html'
// 國民健康署「我的餐盤」(衛福部 site): 每天早晚一杯奶，每餐水果拳頭大、菜比水果多一點、飯跟蔬菜一樣多、豆魚蛋肉一掌心、
// 堅果種子一茶匙.
const FRUITVEG_HPA_PLATE = 'https://www.mohw.gov.tw/cp-16-43065-1.html'
// NIH MedlinePlus, Fiber: dietary fiber is found in fruits, vegetables and grains; insoluble fiber adds bulk to the
// stool and helps move food more quickly through the stomach and intestines; fiber aids digestion and helps
// prevent constipation. (The page also talks about weight; our text does not.)
const FRUITVEG_FIBRE_MEDLINE = 'https://medlineplus.gov/ency/article/002470.htm'

export const TOPICS: Topic[] = [
  {
    id: 'heart',
    category: 'body',
    title: { zh: '心臟', en: 'The heart' },
    scene: 'heart',
    facts: [
      {
        focus: 'beat',
        source: HEART,
        text: {
          little: { zh: '心臟像幫浦，把血送到全身。', en: 'Your heart pumps blood all around your body.' },
          middle: {
            zh: '心臟每跳一下，就把血送到全身。血裡帶著氧氣，送給每個細胞。',
            en: 'With every beat, your heart sends blood all through your body. The blood carries oxygen to every cell.',
          },
          big: {
            zh: '心臟像一個幫浦，通常每分鐘跳大約 60 到 100 下。每跳一下，就把帶著氧氣的血送到全身的細胞。',
            en: 'The heart is a pump that usually beats about 60 to 100 times a minute. Each beat sends blood with oxygen to cells all over the body.',
          },
        },
      },
      {
        focus: 'chambers',
        source: HEART,
        text: {
          little: { zh: '心臟裡有四個腔室。', en: 'Your heart has four parts called chambers.' },
          middle: { zh: '心臟有四個腔室，上面兩個，下面兩個。', en: 'The heart has four chambers: two on top and two on the bottom.' },
          big: {
            zh: '心臟有四個腔室，上面兩個叫心房，下面兩個叫心室。心室會收縮，把血推出心臟。',
            en: 'The heart has four chambers. The two on top are the atria, and the two on the bottom are the ventricles. The ventricles pump blood out of the heart.',
          },
        },
      },
      {
        focus: 'exercise',
        source: HEART,
        text: {
          little: { zh: '跑跑跳跳時，心臟跳得更快。', en: 'When you run, your heart beats faster.' },
          middle: {
            zh: '運動的時候，心臟會跳得更快，讓肌肉得到更多氧氣。',
            en: 'When you exercise, your heart pumps faster. Then your muscles get more oxygen.',
          },
          big: {
            zh: '睡覺時，身體需要的氧氣比較少，心臟只送剛好夠的血。運動時，心臟跳得更快，肌肉就有更多氧氣可以用力。',
            en: 'When you sleep, your body needs less oxygen, so the heart pumps just enough blood. When you exercise, it pumps faster so your muscles get more oxygen.',
          },
        },
      },
    ],
    deeper: {
      focus: 'chambers',
      source: HEART,
      text: {
        zh: '心臟裡有叫「瓣膜」的小門，讓血只往一個方向流。心跳「咚、噠」兩聲，就是這些小門關上的聲音。',
        en: 'Little doors called valves keep blood flowing one way through the heart. The "lub-dub" sound of a heartbeat is these valves closing.',
      },
    },
    quiz: {
      question: { zh: '運動的時候，心臟會怎樣？', en: 'What does your heart do when you exercise?' },
      answers: [
        { zh: '跳得更快', en: 'It beats faster' },
        { zh: '跳得更慢', en: 'It beats slower' },
      ],
      correct: 0,
    },
  },
  {
    id: 'bones',
    category: 'body',
    title: { zh: '骨頭', en: 'Bones' },
    scene: 'skeleton',
    facts: [
      {
        focus: 'count',
        source: SKELETON,
        text: {
          little: { zh: '大人通常有 206 塊骨頭。', en: 'Grown-ups usually have 206 bones.' },
          middle: { zh: '大人的骨架通常有 206 塊有名字的骨頭。', en: 'An adult skeleton usually has 206 bones, and each one has a name.' },
          big: {
            zh: '大人的骨架通常有 206 塊有名字的骨頭。頭、脊椎、肋骨和胸骨共 80 塊；手腳和連接它們的骨頭共 126 塊。',
            en: 'An adult skeleton usually has 206 named bones. The head, backbone, ribs and breastbone have 80. The arms, legs and the bones that join them to the body have 126.',
          },
        },
      },
      {
        focus: 'protect',
        source: BONES,
        text: {
          little: { zh: '肋骨保護心臟和肺。', en: 'Your ribs keep your heart and lungs safe.' },
          middle: {
            zh: '骨頭會保護身體裡的器官。頭骨保護大腦，肋骨保護心臟和肺。',
            en: 'Bones protect the organs inside you. The skull protects the brain, and the ribs protect the heart and lungs.',
          },
          big: {
            zh: '骨頭撐起身體的形狀，也保護器官。頭骨保護大腦；肋骨像籠子，圍住心臟和肺；脊椎保護脊髓。',
            en: 'Bones give your body its shape and protect your organs. The skull guards the brain, the ribs form a cage around the heart and lungs, and the backbone protects the spinal cord.',
          },
        },
      },
      {
        focus: 'marrow',
        source: BONES,
        text: {
          little: { zh: '骨頭裡面會製造血球。', en: 'Your bones make blood cells inside.' },
          middle: {
            zh: '很多骨頭裡有軟軟的骨髓。身體大部分的血球，都是骨髓做出來的。',
            en: "Many bones have soft marrow inside. Bone marrow makes most of the body's blood cells.",
          },
          big: {
            zh: '很多骨頭裡有柔軟的骨髓。骨髓會做出身體大部分的紅血球、白血球和血小板。紅血球送氧氣，白血球幫身體對抗感染。',
            en: "Many bones have soft marrow inside. Marrow makes most of the body's red blood cells, white blood cells and platelets. Red cells carry oxygen, and white cells help fight infection.",
          },
        },
      },
    ],
    deeper: {
      focus: 'protect',
      source: BONES,
      text: {
        zh: '骨頭很輕，卻撐得起全身的重量。它的骨架是一種叫膠原蛋白的蛋白質，再由含鈣的礦物質變得又硬又強壯。骨頭還會存鈣，身體別的地方需要時再放出來。',
        en: 'Bones are light, yet strong enough to hold up your whole weight. A framework of a protein called collagen is made hard by a calcium mineral. Bones also store calcium and release it when other parts of the body need it.',
      },
    },
    quiz: {
      question: { zh: '大人通常有幾塊骨頭？', en: 'How many bones does a grown-up usually have?' },
      answers: [
        { zh: '26 塊', en: '26' },
        { zh: '206 塊', en: '206' },
      ],
      correct: 1,
    },
  },
  {
    id: 'teeth',
    category: 'body',
    title: { zh: '牙齒', en: 'Teeth' },
    scene: 'teeth',
    facts: [
      {
        focus: 'baby-teeth',
        source: TEETH,
        text: {
          little: { zh: '小朋友先長 20 顆乳牙。', en: 'Kids first grow 20 baby teeth.' },
          middle: { zh: '我們先長 20 顆乳牙。乳牙換掉以後，會長出 32 顆恆牙。', en: 'First we get 20 baby teeth. Later, 32 adult teeth take their place.' },
          big: {
            zh: '人的第一組牙齒是 20 顆乳牙。之後，它們會換成 32 顆恆牙。最後面的第三大臼齒，就是智齒。',
            en: 'Our first set of teeth is 20 baby teeth. Later, 32 permanent teeth replace them. The third molars at the very back are called wisdom teeth.',
          },
        },
      },
      {
        focus: 'enamel',
        source: TEETH,
        text: {
          little: { zh: '牙齒最外面那層，是身體最硬的地方。', en: "A tooth's outside is the hardest part of you." },
          middle: {
            zh: '牙齒外層叫琺瑯質，是身體最硬的組織。它讓牙齒能用力咬東西。',
            en: 'The outer layer of a tooth is enamel, the hardest tissue in the body. It helps teeth handle strong chewing.',
          },
          big: {
            zh: '琺瑯質是身體最硬的組織，包在牙齒最外層。它讓牙齒承受咀嚼的力量，也擋住病菌和冷熱的變化。',
            en: 'Enamel, the hardest tissue in the body, covers the outside of each tooth. It lets teeth stand the pressure of chewing and protects them from germs and from hot and cold foods.',
          },
        },
      },
      {
        focus: 'brushing',
        source: TEETH,
        text: {
          little: { zh: '每天刷牙兩次喔！', en: 'Brush your teeth twice a day!' },
          middle: { zh: '每天刷牙兩次，每次刷兩分鐘。', en: 'Brush your teeth twice a day, for two minutes each time.' },
          big: {
            zh: '每天刷牙兩次，每次大約兩分鐘。每天也要用牙線清一次牙縫。',
            en: 'Brush your teeth twice a day for two minutes each time. Floss between your teeth once a day, too.',
          },
        },
      },
    ],
    deeper: {
      focus: 'enamel',
      source: TEETH,
      text: {
        zh: '琺瑯質下面是象牙質，它占了牙齒的大部分，和骨頭一樣硬。牙齒看起來有一點黃，就是象牙質的顏色。',
        en: 'Under the enamel is dentin, which makes up most of the tooth and is as hard as bone. Dentin is what gives teeth their slightly yellow colour.',
      },
    },
    quiz: {
      question: { zh: '小朋友一開始會長幾顆乳牙？', en: 'How many baby teeth do kids grow first?' },
      answers: [
        { zh: '20 顆', en: '20' },
        { zh: '32 顆', en: '32' },
      ],
      correct: 0,
    },
  },
  {
    id: 'brain',
    category: 'body',
    title: { zh: '大腦', en: 'The brain' },
    scene: 'brain',
    facts: [
      {
        focus: 'messages',
        source: BRAIN,
        text: {
          little: { zh: '大腦是身體的老大。', en: 'Your brain is the boss of your body.' },
          middle: {
            zh: '大腦像電腦，控制整個身體。神經把訊息在大腦和身體之間傳來傳去。',
            en: 'Your brain is like a computer that runs your whole body. Nerves carry messages between the brain and the body.',
          },
          big: {
            zh: '大腦像中央電腦，控制身體的各種工作。訊息經過脊髓和神經，在大腦和身體各處來回傳送。大腦裡有數十億個神經元。',
            en: 'The brain is like a central computer that controls the body. Messages travel between the brain and the body through the spinal cord and nerves. The brain has billions of nerve cells called neurons.',
          },
        },
      },
      {
        focus: 'cerebellum',
        source: BRAIN,
        text: {
          little: { zh: '小腦幫你保持平衡。', en: 'Your cerebellum helps you keep your balance.' },
          middle: { zh: '小腦在腦的後下方，它管平衡和動作。', en: 'The cerebellum sits low at the back of the brain. It helps with balance and movement.' },
          big: {
            zh: '小腦在腦的後下方，看起來像小一號的大腦。它負責平衡、動作和協調。',
            en: 'The cerebellum sits low at the back of the brain and looks like a small copy of the cerebrum. It is in charge of balance, movement and coordination.',
          },
        },
      },
      {
        focus: 'skull',
        source: BRAIN,
        text: {
          little: { zh: '硬硬的頭骨保護著大腦。', en: 'Your hard skull keeps your brain safe.' },
          middle: { zh: '頭骨保護大腦。大腦四周有一種液體，像軟軟的墊子。', en: 'Your skull protects your brain. A special fluid around it works like a soft cushion.' },
          big: {
            zh: '大腦有頭骨保護，脊髓有一節一節的脊椎骨保護。它們還有幾層膜和腦脊髓液當軟墊，液體也幫神經保持健康。',
            en: 'The skull protects the brain, and ring-shaped bones called vertebrae protect the spinal cord. Layers of membranes and a special fluid cushion them, and the fluid helps keep nerve tissue healthy.',
          },
        },
      },
    ],
    deeper: {
      focus: 'messages',
      source: BRAIN,
      text: {
        zh: '你學東西時，訊息會一次又一次走同一條路，在神經元之間連成通道。所以新技能一開始要很專心，練熟以後就變得很自然。',
        en: 'As you learn, messages travel from neuron to neuron over and over, building pathways in the brain. That is why a new skill takes lots of concentration at first but later feels natural.',
      },
    },
    quiz: {
      question: { zh: '哪個部分幫你保持平衡？', en: 'Which part helps you keep your balance?' },
      answers: [
        { zh: '小腦', en: 'The cerebellum' },
        { zh: '肺', en: 'The lungs' },
      ],
      correct: 0,
    },
  },
  {
    id: 'lungs',
    category: 'body',
    title: { zh: '肺和呼吸', en: 'Lungs and breathing' },
    scene: 'lungs',
    facts: [
      {
        focus: 'oxygen',
        source: LUNGS,
        text: {
          little: { zh: '我們吸進氧氣，吐出二氧化碳。', en: 'We breathe in oxygen and breathe out carbon dioxide.' },
          middle: {
            zh: '我們吸氣時吸進氧氣，呼氣時送出二氧化碳。身體的細胞需要氧氣。',
            en: 'When we breathe, we take in oxygen and let out carbon dioxide. The cells in our body need oxygen.',
          },
          big: {
            zh: '吸氣時，空氣從鼻子或嘴巴，經過氣管進到肺。氧氣進到血液，再送到全身的細胞。細胞工作時產生的二氧化碳，會在呼氣時排出去。',
            en: 'When you breathe in, air goes through your nose or mouth and down the windpipe into your lungs. Oxygen moves into your blood and travels to your cells. The carbon dioxide your cells make leaves when you breathe out.',
          },
        },
      },
      {
        focus: 'diaphragm',
        source: LUNGS,
        text: {
          little: { zh: '肺下面有一塊幫忙呼吸的肌肉。', en: 'A muscle under your lungs helps you breathe.' },
          middle: {
            zh: '肺下面的肌肉叫橫膈膜。吸氣時，它往下移，空氣就跑進肺裡。',
            en: 'The muscle under your lungs is the diaphragm. When you breathe in, it moves down and air comes into your lungs.',
          },
          big: {
            zh: '吸氣時，橫膈膜往下移，肋骨往上、往外拉，胸腔變大，空氣就被吸進肺。呼氣時，橫膈膜往上移，胸腔變小，空氣被推出去。',
            en: 'When you breathe in, the diaphragm moves down and the ribs move up and out. The chest gets bigger and pulls air in. When you breathe out, the diaphragm moves up and air is pushed out.',
          },
        },
      },
      {
        focus: 'alveoli',
        source: LUNGS,
        text: {
          little: { zh: '肺裡有很多很多小氣囊。', en: 'Your lungs have lots of tiny air sacs.' },
          middle: {
            zh: '肺裡的小管子越分越細，像樹枝一樣。最末端是很小的氣囊，叫肺泡。',
            en: 'The tubes in your lungs branch like a tree. At the very ends are tiny air sacs called alveoli.',
          },
          big: {
            zh: '每個人的肺裡有好幾億個肺泡。肺泡周圍有很細的血管，氧氣在這裡進入血液，二氧化碳在這裡離開血液。',
            en: 'Each person has hundreds of millions of alveoli. Tiny blood vessels wrap around them. There, oxygen goes into the blood and carbon dioxide comes out.',
          },
        },
      },
    ],
    deeper: {
      focus: 'oxygen',
      source: LUNGS,
      text: {
        zh: '喉嚨底部分成兩條管子，一條給空氣走，一條給食物走。吞東西時，一片叫「會厭」的小蓋子會蓋住空氣的管子。這樣食物和水就不會跑進肺裡。',
        en: 'At the bottom of your throat, the path splits into one pipe for air and one for food. When you swallow, a small flap called the epiglottis covers the air pipe. This keeps food and drink out of your lungs.',
      },
    },
    quiz: {
      question: { zh: '身體的細胞需要哪一種氣體？', en: 'Which gas do the cells in your body need?' },
      answers: [
        { zh: '氧氣', en: 'Oxygen' },
        { zh: '二氧化碳', en: 'Carbon dioxide' },
      ],
      correct: 0,
    },
  },
  {
    id: 'sleep',
    category: 'body',
    title: { zh: '我們為什麼要睡覺？', en: 'Why do we need sleep?' },
    scene: 'sleep',
    facts: [
      {
        focus: 'hours',
        source: SLEEP_NHLBI_HOURS,
        text: {
          little: { zh: '小朋友要睡得比大人更久。', en: 'Kids need more sleep than grown-ups do.' },
          middle: {
            zh: '6 到 12 歲的小朋友，每天要睡 9 到 12 小時。',
            en: 'Children aged 6 to 12 should sleep 9 to 12 hours a day.',
          },
          big: {
            zh: '3 到 5 歲的小朋友，每天要睡 10 到 13 小時。6 到 12 歲要睡 9 到 12 小時，大人要睡 7 到 9 小時。小小孩的時間包括午睡。',
            en: 'Children aged 3 to 5 should sleep 10 to 13 hours a day, including naps. Children aged 6 to 12 need 9 to 12 hours. Adults need 7 to 9 hours.',
          },
        },
      },
      {
        focus: 'memory',
        source: SLEEP_NHLBI_WHY,
        text: {
          little: { zh: '睡覺幫你記住學過的東西。', en: 'Sleep helps you remember what you learned.' },
          middle: {
            zh: '睡覺時，身體還在幫大腦工作。睡眠幫你把學過的東西記牢。',
            en: 'While you sleep, your body keeps working for your brain. Sleep helps you hold on to what you learned.',
          },
          big: {
            zh: '睡覺的時候，身體還在努力工作，幫大腦保持健康。睡眠也幫助你學習，形成長久的記憶。',
            en: 'During sleep, your body works to keep your brain healthy. Sleep also helps you learn and form long-term memories.',
          },
        },
      },
      {
        focus: 'grow',
        source: SLEEP_NEMOURS,
        text: {
          little: { zh: '睡得很熟時，身體會幫你長大。', en: 'Deep sleep helps your body grow.' },
          middle: {
            zh: '睡得很熟的時候，叫做深層睡眠。這時身體會放出幫你長大的荷爾蒙。',
            en: 'The part of sleep when you sleep most soundly is deep sleep. Then your body releases hormones that help you grow.',
          },
          big: {
            zh: '一個晚上的睡眠會經過好幾個階段。深層睡眠最能讓人恢復精神，也最難被叫醒。這時身體會放出生長和發育需要的荷爾蒙。',
            en: 'Each night, sleep goes through several stages. Deep sleep is the most refreshing stage, and it is the hardest to wake up from. During it, your body releases hormones needed for growth.',
          },
        },
      },
    ],
    deeper: {
      focus: 'grow',
      source: SLEEP_NEMOURS,
      text: {
        zh: '一整晚的睡眠由好幾個睡眠週期組成。到了上學的年紀，一個週期大約 90 分鐘。在「快速動眼期」，眼睛在眼皮下快速轉動，手腳卻動不了。',
        en: 'A night\'s sleep is made of several sleep cycles. By school age, one cycle lasts about 90 minutes. In REM sleep, your eyes move quickly under your eyelids, but your arms and legs can\'t move.',
      },
    },
    quiz: {
      question: { zh: '睡眠怎麼幫助大腦？', en: 'How does sleep help your brain?' },
      answers: [
        { zh: '幫你記住學過的東西', en: 'It helps you remember what you learned' },
        { zh: '讓你忘掉所有東西', en: 'It makes you forget everything' },
      ],
      correct: 0,
    },
  },
  {
    id: 'blinking',
    category: 'body',
    title: { zh: '我們為什麼會眨眼？', en: 'Why do we blink?' },
    scene: 'blinking',
    facts: [
      {
        focus: 'tears',
        source: BLINKING_AAO_TEARS,
        text: {
          little: { zh: '眨眼會把眼淚抹在眼睛上。', en: 'Each blink spreads tears over your eye.' },
          middle: {
            zh: '每次眨眼，眼淚就鋪滿眼睛表面。眼淚讓眼睛保持濕潤，也擋住灰塵。',
            en: 'Each time you blink, tears spread across your eye. Tears keep your eye wet and keep dirt away.',
          },
          big: {
            zh: '眼睛上方的淚腺一直在做眼淚。每次眨眼，眼淚就鋪滿眼睛表面，保持濕潤、擋住灰塵。然後，眼淚從眼皮角落的小洞流走，最後流進鼻子。',
            en: 'Glands above each eye make tears all the time. Each blink spreads them across the eye to keep it wet and keep dirt away. Then the tears drain through tiny holes in the corners of your eyelids into your nose.',
          },
        },
      },
      {
        focus: 'count',
        source: BLINKING_AAO_SCREENS,
        text: {
          little: { zh: '我們每分鐘大約眨眼 15 次。', en: 'We blink about 15 times every minute.' },
          middle: {
            zh: '人通常每分鐘眨眼大約 15 次。每眨一次，眼睛就得到需要的水分。',
            en: 'People usually blink about 15 times a minute. Blinking gives the eye the moisture it needs.',
          },
          big: {
            zh: '人通常每分鐘眨眼大約 15 次，讓眼睛表面得到水分。看電腦或平板時，我們每分鐘只眨大約 5 到 7 次。所以看螢幕時，記得常常眨眼。',
            en: "People usually blink about 15 times a minute to keep the eye's surface moist. When we look at a computer or tablet, we blink only about 5 to 7 times a minute. So remember to blink often when you use a screen.",
          },
        },
      },
      {
        focus: 'auto',
        source: BLINKING_NEMOURS,
        text: {
          little: { zh: '不用想，眼睛就會自己眨。', en: 'Your eyes blink without you even thinking.' },
          middle: {
            zh: '眨眼不用想就會發生。不過，你也可以故意眨眼。',
            en: 'Blinking happens without you thinking about it. But you can also blink whenever you want.',
          },
          big: {
            zh: '眨眼可以自己發生，也可以故意做。眼皮也有反射動作，會自動保護眼睛。走到很亮的地方，眼皮會緊緊閉起來，等眼睛適應光線。',
            en: 'Blinking can happen by itself, or you can do it on purpose. Your eyelids also have reflexes that protect your eyes automatically. In bright light, they squeeze shut until your eyes adjust.',
          },
        },
      },
    ],
    deeper: {
      focus: 'tears',
      source: BLINKING_AAO_TEARS,
      text: {
        zh: '哭的時候，眼睛一下子做出很多眼淚，眼角的小孔來不及排走。所以眼淚會流下臉頰，有時還會從鼻子流出來。',
        en: 'When you cry, your eyes make so many tears that the tiny drain holes can\'t keep up. So tears spill down your cheeks and sometimes run out of your nose.',
      },
    },
    quiz: {
      question: { zh: '人通常每分鐘眨眼大約幾次？', en: 'About how many times a minute do people usually blink?' },
      answers: [
        { zh: '大約 15 次', en: 'About 15' },
        { zh: '大約 1 次', en: 'About 1' },
      ],
      correct: 0,
    },
  },
  {
    id: 'stomach',
    category: 'body',
    title: { zh: '胃和消化', en: 'Your stomach and digestion' },
    scene: 'stomach',
    facts: [
      {
        focus: 'chew',
        source: DIGESTION,
        text: {
          little: { zh: '吃東西時，消化從嘴巴開始。', en: 'Digestion starts in your mouth.' },
          middle: {
            zh: '牙齒把食物切碎咬小。口水讓食物變濕，比較好吞。',
            en: 'Your teeth chop food into small bits. Spit makes the food wet, so it is easy to swallow.',
          },
          big: {
            zh: '聞到或想到好吃的東西，嘴巴就開始做口水。牙齒把食物切碎，口水讓它變濕好吞。口水裡的酵素，還會先分解一些澱粉。',
            en: 'Just smelling or thinking about tasty food makes your mouth make spit. Your teeth chop the food, and spit wets it for swallowing. Spit also starts to break down some starches.',
          },
        },
      },
      {
        focus: 'churn',
        source: DIGESTION,
        text: {
          little: { zh: '胃會擠一擠，把食物攪碎。', en: 'Your stomach squeezes and mixes your food.' },
          middle: {
            zh: '胃的肌肉一直攪動，把食物和胃液混在一起。食物會變成小小的碎塊。',
            en: 'Stomach muscles churn the food and mix it with digestive juices. This breaks it into much smaller pieces.',
          },
          big: {
            zh: '食物通過食道，進到胃裡。胃的肌肉攪動食物，和含有酸的胃液混在一起。食物離開胃時，已經變成濃濃的糊狀。',
            en: 'Food slides down a tube called the esophagus into the stomach. Stomach muscles churn it with acidic digestive juices. By the time it leaves, the food is a thick liquid.',
          },
        },
      },
      {
        focus: 'gut',
        source: DIGESTION,
        text: {
          little: { zh: '長長的腸子，把養分送進血裡。', en: 'Your long gut sends food goodness into your blood.' },
          middle: {
            zh: '糊狀的食物進到小腸。小腸把養分吸收到血液裡，送去全身。',
            en: 'The mushy food moves into the small intestine. There, the body takes the nutrients into the blood.',
          },
          big: {
            zh: '小腸叫「小」，是因為它很細，不是因為它短。其實小腸比大腸長很多。大人整條消化道，大約有 9 公尺長。',
            en: 'The small intestine is called small because it is thin, not short. It is actually much longer than the large intestine. In an adult, the whole digestive tract is about 9 metres long.',
          },
        },
      },
    ],
    deeper: {
      focus: 'gut',
      source: DIGESTION,
      text: {
        zh: '小腸內壁長滿了好幾百萬個像小手指的突起，叫做絨毛。食物裡的養分穿過絨毛進到血液裡，再被送到全身。',
        en: 'The inside wall of the small intestine is covered with millions of tiny, finger-like bumps called villi. Nutrients pass through the villi into your blood, which carries them all over the body.',
      },
    },
    quiz: {
      question: { zh: '消化是從哪裡開始的？', en: 'Where does digestion start?' },
      answers: [
        { zh: '嘴巴', en: 'In your mouth' },
        { zh: '腳', en: 'In your feet' },
      ],
      correct: 0,
    },
  },
  {
    id: 'muscles',
    category: 'body',
    title: { zh: '肌肉', en: 'Muscles' },
    scene: 'muscles',
    facts: [
      {
        focus: 'pull',
        source: MUSCLES,
        text: {
          little: { zh: '肌肉只會拉，不會推。', en: 'Muscles can pull, but they cannot push.' },
          middle: {
            zh: '肌肉縮短變緊，就能拉動骨頭。可是肌肉不能把骨頭推回去。',
            en: 'A muscle gets shorter and tighter to pull a bone. But it cannot push the bone back.',
          },
          big: {
            zh: '肌肉會收縮，拉動骨頭，然後放鬆。它不能把骨頭推回原位，所以肌肉兩個兩個一起合作。彎手臂時前面的二頭肌收縮，伸直時後面的三頭肌收縮。',
            en: 'Muscles contract to pull bones, then relax. They cannot push bones back, so muscles work in pairs. The biceps bends your elbow, and the triceps straightens it.',
          },
        },
      },
      {
        focus: 'tendon',
        source: MUSCLES,
        text: {
          little: { zh: '肌肉讓你跑、跳，還有笑。', en: 'Muscles help you run, jump, and smile.' },
          middle: {
            zh: '手、腳和臉上的肌肉，用肌腱連在骨頭上。你想動，它們就動。',
            en: 'Muscles in your arms, legs, and face are tied to bones by tendons. They move when you want.',
          },
          big: {
            zh: '骨骼肌用像繩子一樣的肌腱，連在骨頭上。你可以控制它們，所以叫隨意肌。它們能很快、很用力地收縮，但是比較容易累。',
            en: 'Skeletal muscles are tied to bones by cord-like tendons. You control them, so they are called voluntary muscles. They can tighten fast and hard, but they tire easily.',
          },
        },
      },
      {
        focus: 'kinds',
        source: MUSCLES,
        text: {
          little: { zh: '心臟也是肌肉，會自己跳。', en: 'Your heart is a muscle that works by itself.' },
          middle: {
            zh: '人有三種肌肉。胃和心臟的肌肉，不用你想就會自己工作。',
            en: 'People have three kinds of muscle. Muscles in your stomach and heart work without you thinking.',
          },
          big: {
            zh: '人有三種肌肉：骨骼肌、平滑肌和心肌。胃、腸和血管壁上的平滑肌，會自動工作。心肌組成心臟，有節奏地用力收縮，把血推出去。',
            en: 'People have three kinds of muscle: skeletal, smooth, and cardiac. Smooth muscle in the stomach, gut, and blood vessels works by itself. Cardiac muscle makes up the heart and squeezes blood out with each beat.',
          },
        },
      },
    ],
    deeper: {
      focus: 'tendon',
      source: MUSCLES,
      text: {
        zh: '你決定要動的時候，大腦會送出電訊號，經過脊髓和神經傳到肌肉。右半邊的大腦管左半邊身體的肌肉，左半邊的大腦管右半邊。',
        en: 'When you decide to move, your brain sends an electrical signal through your spinal cord and nerves to your muscles. The right side of your brain controls the muscles on the left side of your body, and the left side controls the right.',
      },
    },
    quiz: {
      question: { zh: '肌肉怎麼讓骨頭動？', en: 'How do muscles move bones?' },
      answers: [
        { zh: '用拉的', en: 'They pull' },
        { zh: '用推的', en: 'They push' },
      ],
      correct: 0,
    },
  },
  {
    id: 'ears',
    category: 'body',
    title: { zh: '耳朵和聽', en: 'Ears and hearing' },
    scene: 'ears',
    facts: [
      {
        focus: 'drum',
        source: EARS,
        text: {
          little: { zh: '聲音進到耳朵，讓耳膜動。', en: 'Sound goes into your ear and moves your eardrum.' },
          middle: {
            zh: '外耳把聲音送進耳道。聲音打到耳膜，耳膜就會振動。',
            en: 'Your outer ear sends sound down the ear canal. The sound hits the eardrum and makes it move.',
          },
          big: {
            zh: '外耳的形狀，像漏斗一樣把聲音收進耳道。耳道盡頭有一片薄薄的耳膜，繃得緊緊的。聲音打到耳膜，耳膜就跟著振動。',
            en: 'Your outer ear is shaped to send sound into the ear canal. At the end is the eardrum, a thin piece of tissue stretched tight. Sounds hit the eardrum and make it move.',
          },
        },
      },
      {
        focus: 'bones',
        source: EARS,
        text: {
          little: { zh: '耳朵裡有三塊小小的骨頭。', en: 'Your ear has three tiny bones inside.' },
          middle: {
            zh: '耳膜振動，會讓三塊小骨頭跟著動。最小的那塊叫鐙骨。',
            en: 'The eardrum shakes three tiny bones. The smallest one is called the stirrup.',
          },
          big: {
            zh: '中耳有三塊小骨頭：錘骨、砧骨和鐙骨。耳膜振動，三塊骨頭就一個推一個地動。鐙骨是全身最小的骨頭。',
            en: 'The middle ear has three tiny bones: the hammer, the anvil, and the stirrup. When the eardrum moves, they shake one after another. The stirrup is the smallest bone in your body.',
          },
        },
      },
      {
        focus: 'cochlea',
        source: HEARING_NIDCD,
        text: {
          little: { zh: '像蝸牛的耳蝸，把聲音告訴大腦。', en: 'A snail-shaped part tells your brain about sounds.' },
          middle: {
            zh: '耳朵深處有一個像蝸牛殼的耳蝸。它把振動變成訊號，送到大腦。',
            en: 'Deep inside is a snail-shaped part called the cochlea. It turns shakes into signals for the brain.',
          },
          big: {
            zh: '耳蝸像蝸牛殼，裡面裝滿液體。振動讓液體起波浪，上面的毛細胞跟著上下動。毛細胞把動作變成電訊號，經過聽神經送到大腦。',
            en: 'The cochlea is shaped like a snail shell and filled with fluid. Vibrations make waves in the fluid, and tiny hair cells ride them. The hair cells turn this into signals that travel to the brain.',
          },
        },
      },
    ],
    deeper: {
      focus: 'cochlea',
      source: EARS,
      text: {
        zh: '內耳還有三條相連的小管子，叫半規管，裡面有液體和小毛，幫你保持平衡。轉圈後停下來，管子裡的液體還在晃，大腦以為你還在轉。所以你會頭暈，等液體停下來才會好。',
        en: 'Your inner ear also has three tiny tubes full of fluid and hairs, called semicircular canals, that help you balance. When you spin and stop, the fluid keeps sloshing, so your brain thinks you are still spinning. That is why you feel dizzy until the fluid settles.',
      },
    },
    quiz: {
      question: { zh: '全身最小的骨頭在哪裡？', en: 'Where is the smallest bone in your body?' },
      answers: [
        { zh: '耳朵裡', en: 'Inside your ear' },
        { zh: '腳趾裡', en: 'Inside your toe' },
      ],
      correct: 0,
    },
  },
  {
    id: 'blood',
    category: 'body',
    title: { zh: '血液', en: 'Blood' },
    scene: 'blood',
    facts: [
      {
        focus: 'red',
        source: BLOOD,
        text: {
          little: { zh: '紅血球把氧氣送到全身。', en: 'Red blood cells carry oxygen all around you.' },
          middle: {
            zh: '紅血球在肺裡接到氧氣。然後，它們把氧氣送給身體每個地方。',
            en: 'Red blood cells pick up oxygen in your lungs. Then they bring it to every part of your body.',
          },
          big: {
            zh: '紅血球像扁扁的小圓盤，裡面有一種會抓住氧氣的蛋白質。每個紅血球大約活四個月。骨頭裡的骨髓，每天都在做新的紅血球。',
            en: 'Red blood cells are flat disks with a protein that holds oxygen. Each one lives for about four months. Every day, the bone marrow inside your bones makes new ones.',
          },
        },
      },
      {
        focus: 'white',
        source: BLOOD,
        text: {
          little: { zh: '白血球會打敗病菌。', en: 'White blood cells fight germs.' },
          middle: {
            zh: '白血球是身體的守衛。它們會找到細菌和病毒，把它們打敗。',
            en: 'White blood cells guard your body. They find germs like bacteria and viruses and fight them.',
          },
          big: {
            zh: '白血球是免疫系統很重要的一部分。不同種的白血球，用不同的方法對付細菌和病毒。生病的時候，身體會做出更多白血球來幫忙。',
            en: 'White blood cells are a key part of your immune system. Different kinds fight germs like bacteria and viruses in different ways. When you are sick, your body makes more of them.',
          },
        },
      },
      {
        focus: 'platelets',
        source: BLOOD,
        text: {
          little: { zh: '血小板幫忙把小傷口補好。', en: 'Platelets help close up a small cut.' },
          middle: {
            zh: '血管破了一個小洞，血小板就會聚過來。它們一起把洞補起來。',
            en: 'When a blood vessel gets a small hole, platelets gather there. Together they seal up the leak.',
          },
          big: {
            zh: '血液裡有血球，也有淡黃色的血漿。血小板是很小的細胞，血管破了，它們就聚到那裡。它們和凝血蛋白一起合作，把破洞補起來。',
            en: 'Blood is made of cells and a yellowish liquid called plasma. Platelets are tiny cells that gather where a blood vessel breaks. They work with clotting proteins to seal the leak.',
          },
        },
      },
    ],
    deeper: {
      focus: 'red',
      source: BLOOD,
      text: {
        zh: '紅血球裡的血紅素在肺裡接到氧氣時，血就變成鮮紅色。血流到全身各處時，血紅素再把氧氣交給身體。',
        en: 'Blood turns bright red when the haemoglobin in red blood cells picks up oxygen in the lungs. As blood travels round the body, the haemoglobin hands the oxygen over.',
      },
    },
    quiz: {
      question: { zh: '哪一種血球會打敗病菌？', en: 'Which blood cells fight germs?' },
      answers: [
        { zh: '白血球', en: 'White blood cells' },
        { zh: '紅血球', en: 'Red blood cells' },
      ],
      correct: 0,
    },
  },
  {
    id: 'skin',
    category: 'body',
    title: { zh: '皮膚', en: 'Skin' },
    scene: 'skin',
    facts: [
      {
        focus: 'shield',
        source: SKIN,
        text: {
          little: { zh: '皮膚是身體最大的器官。', en: 'Skin is your body\'s biggest organ.' },
          middle: {
            zh: '皮膚包住整個身體。它像一面盾牌，把病菌擋在外面。',
            en: 'Skin covers your whole body. It works like a shield and keeps germs out.',
          },
          big: {
            zh: '皮膚是身體最大的器官，保護身體裡面的一切。它擋住病菌和有害的東西。它也把水留在身體裡，洗澡時也不會像海綿一樣吸水。',
            en: 'Skin is your body\'s biggest organ, and it protects everything inside. It keeps germs and harmful things out. It also keeps water in, so you don\'t soak up bath water like a sponge.',
          },
        },
      },
      {
        focus: 'layers',
        source: HAIR_SKIN_NAILS,
        text: {
          little: { zh: '皮膚有三層。', en: 'Skin has three layers.' },
          middle: {
            zh: '最外面一層一直在做新的細胞，舊的會慢慢掉下來。這一層也有黑色素，讓皮膚有顏色。',
            en: 'The outer layer keeps making new cells as old ones flake off. It also holds melanin, which gives skin its colour.',
          },
          big: {
            zh: '最外層叫表皮，大約每 28 天全部換新，也有讓皮膚有顏色的黑色素。中間的真皮有血管、神經和毛囊。最下面一層存著脂肪，幫身體保暖。',
            en: 'The outer layer, the epidermis, is replaced about every 28 days and holds melanin, which gives skin its colour. The middle layer, the dermis, has blood vessels, nerves and hair roots. The bottom layer stores fat and keeps you warm.',
          },
        },
      },
      {
        focus: 'sweat',
        source: SKIN,
        text: {
          little: { zh: '流汗會讓身體涼下來。', en: 'Sweat helps your body cool down.' },
          middle: {
            zh: '皮膚裡有很多汗腺。身體太熱的時候，汗腺就會做出汗水。',
            en: 'Your skin has lots of sweat glands. When you get too hot, they make sweat.',
          },
          big: {
            zh: '汗腺在真皮裡，熱的時候做出汗，幫身體降溫。冷的時候，皮膚幫忙把熱留在身體裡。皮膚裡的神經，讓你感覺到冷、熱和痛。',
            en: 'Sweat glands in the dermis make sweat to cool you when you are hot. When you are cold, skin helps keep heat in. Nerves in your skin let you feel cold, heat and pain.',
          },
        },
      },
    ],
    deeper: {
      focus: 'layers',
      source: SKIN,
      text: {
        zh: '表皮在不同地方厚薄不一樣。眼皮上的表皮很薄，腳底的表皮比較厚，因為腳底需要更多保護。',
        en: 'The epidermis is not the same thickness everywhere. It is thin on your eyelids and thicker on the soles of your feet, which need more protection.',
      },
    },
    quiz: {
      question: { zh: '皮膚會幫身體做什麼？', en: 'What does your skin do?' },
      answers: [
        { zh: '把病菌擋在外面', en: 'Keeps germs out' },
        { zh: '幫你消化食物', en: 'Digests your food' },
      ],
      correct: 0,
    },
  },
  {
    id: 'hair',
    category: 'body',
    title: { zh: '頭髮', en: 'Hair' },
    scene: 'hair',
    facts: [
      {
        focus: 'root',
        source: HAIR_SKIN_NAILS,
        text: {
          little: { zh: '頭髮從皮膚裡的毛囊長出來。', en: 'Hair grows from tiny pits in your skin.' },
          middle: {
            zh: '每根頭髮都從毛囊長出來。毛囊底部的細胞一直做新的頭髮。',
            en: 'Each hair grows from a pit called a follicle. Cells at the bottom keep making new hair.',
          },
          big: {
            zh: '毛囊是皮膚裡像小袋子的洞。最底部有血管送養分，新的細胞在那裡一直長出來。毛囊的形狀，決定頭髮是捲的還是直的。',
            en: 'A follicle is a small pit in your skin. At its bottom, a blood vessel feeds the cells that make new hair. The shape of the follicle makes hair curly or straight.',
          },
        },
      },
      {
        focus: 'cut',
        source: HAIR_SKIN_NAILS,
        text: {
          little: { zh: '剪頭髮不會痛。', en: 'A haircut doesn\'t hurt.' },
          middle: {
            zh: '頭髮沒有神經，也沒有血管。所以剪頭髮的時候不會痛。',
            en: 'Hair has no nerves and no blood. That\'s why cutting it doesn\'t hurt.',
          },
          big: {
            zh: '頭髮主要是一種很硬的蛋白質，叫角蛋白，指甲裡也有。細胞往上推的時候，會變成角蛋白，然後死掉。我們看到的頭髮，已經不是活的了。',
            en: 'Hair is made mostly of a hard protein called keratin, like your nails. As hair cells move up, they turn into keratin and die. The hair you can see is not alive.',
          },
        },
      },
      {
        focus: 'guard',
        source: HAIR_SKIN_NAILS,
        text: {
          little: { zh: '眉毛和睫毛保護眼睛。', en: 'Eyebrows and eyelashes protect your eyes.' },
          middle: {
            zh: '睫毛和眉毛擋住灰塵和強光。鼻子裡的毛也會擋住灰塵。',
            en: 'Eyelashes and eyebrows block dust and bright light. Hairs in your nose catch dust too.',
          },
          big: {
            zh: '頭上的頭髮擋太陽，也幫頭保暖。身體上細細的毛也能保暖。頭髮在夏天長得比冬天快。',
            en: 'Hair on your head blocks the sun and keeps your head warm. Fine hair on your body keeps you warm too. Hair grows faster in summer than in winter.',
          },
        },
      },
    ],
    deeper: {
      focus: 'guard',
      source: HAIR_SKIN_NAILS,
      text: {
        zh: '除了手掌、腳底和嘴唇，身上幾乎到處都長毛髮。鼻子、耳朵和眼睛周圍的毛，能擋住灰塵和小顆粒。眉毛和睫毛還能幫眼睛擋住強光。',
        en: 'Hair grows almost everywhere on your body, except your palms, the soles of your feet and your lips. Hair in your nose and ears and around your eyes keeps out dust. Eyebrows and eyelashes also shield your eyes from bright light.',
      },
    },
    quiz: {
      question: { zh: '剪頭髮為什麼不會痛？', en: 'Why doesn\'t a haircut hurt?' },
      answers: [
        { zh: '頭髮沒有神經', en: 'Hair has no nerves' },
        { zh: '頭髮很軟', en: 'Hair is soft' },
      ],
      correct: 0,
    },
  },
  {
    id: 'nails',
    category: 'body',
    title: { zh: '指甲', en: 'Nails' },
    scene: 'nails',
    facts: [
      {
        focus: 'plate',
        source: HAIR_SKIN_NAILS,
        text: {
          little: { zh: '指甲保護手指尖。', en: 'Nails protect the tips of your fingers.' },
          middle: {
            zh: '指甲是很硬的角蛋白做的，跟頭髮一樣。它保護敏感的手指尖。',
            en: 'Nails are made of a hard protein called keratin, like hair. They protect your soft fingertips.',
          },
          big: {
            zh: '指甲主要是角蛋白，一層一層緊緊疊在一起，所以很硬。它保護手指尖和腳趾尖。指甲也幫我們撿起小東西。',
            en: 'Nails are mostly keratin, packed tightly in layers, so they are tough. They protect the tips of your fingers and toes. Nails also help you pick up small things.',
          },
        },
      },
      {
        focus: 'grow',
        source: NAIL_GROWTH,
        text: {
          little: { zh: '指甲一直慢慢地長。', en: 'Your nails keep growing, slowly.' },
          middle: {
            zh: '指甲的根藏在皮膚下面，一直做出新的指甲。新的指甲把舊的往前推。',
            en: 'The nail root hides under your skin and keeps making new nail. The new nail pushes the old nail forward.',
          },
          big: {
            zh: '指甲根部有一塊白白的半月形，叫甲半月。根部一直做出新的角蛋白，把指甲往前推。手指甲一個月大約長 3 毫米，腳趾甲長得慢一點。',
            en: 'The pale half-moon at the base of a nail is called the lunula. The root keeps making new keratin that pushes the nail forward. Fingernails grow about 3 mm a month, and toenails a little slower.',
          },
        },
      },
      {
        focus: 'care',
        source: HAND_WASHING,
        text: {
          little: { zh: '洗手時，也要洗指甲下面。', en: 'Wash under your nails when you wash your hands.' },
          middle: {
            zh: '病菌喜歡躲在指甲下面。洗手時，用肥皂刷一刷指甲縫。',
            en: 'Germs like to hide under your nails. Scrub under them with soap when you wash.',
          },
          big: {
            zh: '病菌喜歡躲在手指縫和指甲下面。用肥皂搓大約 20 秒，連指甲下面也要洗到。把手洗乾淨，比較不容易生病。',
            en: 'Germs like to hide between your fingers and under your nails. Lather with soap for about 20 seconds, and clean under your nails too. Clean hands help keep you from getting sick.',
          },
        },
      },
    ],
    // Hank, 2026-12-29: the deeper fact is about nail polish now (it was pink nails and summer growth).
    deeper: {
      focus: 'care',
      source: NAIL_POLISH_AAD,
      text: {
        zh: '指甲油可能讓指甲變黃。不再擦以後，過幾個星期，顏色就會恢復。大部分去光水會讓指甲變乾，所以請大人幫忙卸指甲油，卸完再擦一點乳液。',
        en: 'Nail polish can turn nails yellow. Once you stop wearing it, their colour comes back over a few weeks. Most polish removers dry out nails, so ask a grown-up to help take polish off, then rub on some moisturiser.',
      },
    },
    quiz: {
      question: { zh: '指甲是從哪裡長出來的？', en: 'Where does a nail grow from?' },
      answers: [
        { zh: '皮膚下面的指甲根', en: 'The root under the skin' },
        { zh: '指甲的尖端', en: 'The tip of the nail' },
      ],
      correct: 0,
    },
  },
  {
    id: 'skin-color',
    category: 'body',
    title: { zh: '膚色', en: 'Skin colour' },
    scene: 'skin-color',
    facts: [
      {
        focus: 'melanin',
        source: SKIN,
        text: {
          little: { zh: '黑色素讓皮膚有顏色。', en: 'Melanin gives skin its colour.' },
          middle: {
            zh: '皮膚裡有細胞會做黑色素。黑色素多，皮膚就深；黑色素少，皮膚就淺。',
            en: 'Some skin cells make melanin. More melanin makes darker skin, and less makes lighter skin.',
          },
          big: {
            zh: '表皮裡的黑色素細胞會做出黑色素。黑色素越多，皮膚顏色越深。頭髮的顏色，也是黑色素給的。',
            en: 'Cells called melanocytes in the outer skin make melanin. The more melanin they make, the darker the skin. Melanin gives hair its colour too.',
          },
        },
      },
      {
        focus: 'same',
        source: HAIR_SKIN_NAILS,
        text: {
          little: { zh: '每個人都有做黑色素的細胞。', en: 'Everyone has cells that make melanin.' },
          middle: {
            zh: '每個人的黑色素細胞差不多一樣多。不一樣的是，它們做了多少黑色素。',
            en: 'Everyone has about the same number of melanin cells. The difference is how much melanin they make.',
          },
          big: {
            zh: '每個人的黑色素細胞，數量差不多一樣。有些人的細胞做比較多黑色素，有些人做比較少。所以世界上有好多好多種膚色。',
            en: 'All people have about the same number of melanin cells. Some make more melanin, and some make less. That is why people have so many different skin colours.',
          },
        },
      },
      {
        focus: 'sun',
        source: SUN_SAFETY,
        text: {
          little: { zh: '每種膚色都要防曬。', en: 'Every skin colour needs sun protection.' },
          middle: {
            zh: '膚色越深，黑色素越多，能吸收一些紫外線。可是每種膚色都要防曬。',
            en: 'Darker skin has more melanin, which soaks up some UV rays. But every skin colour needs sun protection.',
          },
          big: {
            zh: '黑色素越多，能吸收的紫外線越多。可是曬黑代表皮膚已經受傷了。不管什麼膚色，出門都要擦防曬、戴帽子。',
            en: 'More melanin can soak up more UV rays. But a tan means the skin is already hurt. Every child, with any skin colour, needs sunscreen and a hat.',
          },
        },
      },
    ],
    deeper: {
      focus: 'sun',
      source: SUN_SAFETY,
      text: {
        zh: '紫外線通常在早上 10 點到下午 4 點最強，這段時間最好待在陰涼處。紫外線也會從水面和雪地反射，所以在水邊更容易曬傷。',
        en: 'UV rays are usually strongest between 10 in the morning and 4 in the afternoon, so try to stay in the shade then. UV also bounces off water and snow, so you burn more easily near water.',
      },
    },
    quiz: {
      question: { zh: '皮膚的顏色是哪一種東西給的？', en: 'What gives skin its colour?' },
      answers: [
        { zh: '黑色素', en: 'Melanin' },
        { zh: '血液', en: 'Blood' },
      ],
      correct: 0,
    },
  },
  {
    id: 'stronger',
    category: 'body',
    title: { zh: '怎樣讓身體變強壯', en: 'How to grow strong' },
    scene: 'stronger',
    facts: [
      {
        focus: 'play',
        source: EXERCISE,
        text: {
          little: { zh: '每天跑跑跳跳，身體會變強壯。', en: 'Play hard every day to grow strong.' },
          middle: {
            zh: '小朋友每天最好動一個小時以上。跑步、跳躍、爬攀爬架都算。',
            en: 'Kids should move for at least an hour a day. Running, jumping and climbing all count.',
          },
          big: {
            zh: '攀爬、倒立和伏地挺身讓肌肉變強壯。跑、跳和單腳跳讓骨頭變強壯。變強壯不一定要舉重，玩耍就是很好的運動。',
            en: 'Climbing, handstands and push-ups make muscles stronger. Running, jumping and hopping build strong bones. Getting strong doesn\'t have to mean lifting weights, because play counts.',
          },
        },
      },
      {
        focus: 'food',
        source: HEALTHY_EATING,
        text: {
          little: { zh: '吃很多種食物，身體才會強壯。', en: 'Eat lots of different foods to grow strong.' },
          middle: {
            zh: '每一餐都吃一些水果或蔬菜。吃很多種不同的食物最好。',
            en: 'Eat some fruit or vegetables at every meal. A mix of many foods is best.',
          },
          big: {
            zh: '蛋、魚、豆子和堅果都有蛋白質。每一餐都吃水果或蔬菜，一天至少五份。少喝汽水和含糖飲料。',
            en: 'Eggs, fish, beans and nuts give you protein. Eat fruit or vegetables at every meal, at least five servings a day. Drink fewer sodas and sugary drinks.',
          },
        },
      },
      {
        focus: 'rest',
        source: SLEEP_NHLBI_WHY,
        text: {
          little: { zh: '睡飽覺，身體才會長大。', en: 'A good sleep helps your body grow.' },
          middle: {
            zh: '睡覺的時候，身體還在努力工作。它幫你長大，也讓你保持健康。',
            en: 'While you sleep, your body keeps working. It helps you grow and stay healthy.',
          },
          big: {
            zh: '小朋友睡覺時，身體會幫忙長大和發育。睡覺時，大腦和身體也在保持健康。運動、吃得好、睡得飽，三件事一起做，身體就會越來越強壯。',
            en: 'In children, sleep helps the body grow and develop. During sleep, your brain and body keep themselves healthy. Play, good food and good sleep together make you stronger.',
          },
        },
      },
    ],
    deeper: {
      focus: 'play',
      source: EXERCISE,
      text: {
        zh: '專家建議 6 到 17 歲的孩子，每天至少活動 60 分鐘，動到心跳變快。每週至少有 3 天，要做讓肌肉和骨頭變強壯的運動。',
        en: 'Experts suggest that children aged 6 to 17 are active for at least 60 minutes every day, enough to speed up their heartbeat. On at least 3 days a week, this should include activities that strengthen muscles and bones.',
      },
    },
    quiz: {
      question: { zh: '哪一種方法能讓骨頭變強壯？', en: 'Which helps build strong bones?' },
      answers: [
        { zh: '跑跑跳跳', en: 'Running and jumping' },
        { zh: '一直坐著看電視', en: 'Sitting and watching TV' },
      ],
      correct: 0,
    },
  },
  {
    id: 'eyes',
    category: 'body',
    title: { zh: '眼睛和看', en: 'Eyes and seeing' },
    scene: 'eyes',
    facts: [
      {
        focus: 'light',
        source: EYES_NEMOURS,
        text: {
          little: { zh: '光進到眼睛，我們就看得見。', en: 'Light goes into your eyes, so you can see.' },
          middle: {
            zh: '光從黑黑的瞳孔進到眼睛裡。眼睛把光變成訊息，送到大腦。',
            en: 'Light goes into your eye through the dark pupil. Your eye turns the light into messages for your brain.',
          },
          big: {
            zh: '光穿過瞳孔和水晶體，照到眼睛後面的視網膜。視網膜上有三種視錐細胞，分別感覺紅、綠、藍光，讓我們看見好幾百萬種顏色。視神經再把訊息送到大腦。',
            en: 'Light passes through the pupil and the lens onto the retina at the back of the eye. The retina has three kinds of cone cells, for red, green and blue light, so we can see millions of colours. The optic nerve carries the messages to the brain.',
          },
        },
      },
      {
        focus: 'two',
        source: DEPTH_AAO,
        text: {
          little: { zh: '兩隻眼睛幫你知道東西多遠。', en: 'Two eyes help you tell how far away things are.' },
          middle: {
            zh: '兩隻眼睛看同一個東西，角度有一點不一樣。大腦把兩個畫面合起來，就知道它有多遠。',
            en: 'Your two eyes see a thing from slightly different angles. Your brain puts the two pictures together to tell how far away it is.',
          },
          big: {
            zh: '兩隻眼睛從稍微不同的角度看東西。大腦比較這兩個畫面，合成一個立體的影像。判斷東西有多遠的能力，叫做深度知覺。',
            en: 'Your two eyes see an object from slightly different angles. Your brain compares the two views and makes one picture with depth. The ability to judge how far away things are is called depth perception.',
          },
        },
      },
      {
        focus: 'protect',
        source: SUN_AAO,
        text: {
          little: { zh: '千萬不要直接看太陽。', en: 'Never look straight at the sun.' },
          middle: {
            zh: '直接看太陽，會傷到眼睛。到外面玩時，可以戴帽子和太陽眼鏡。',
            en: 'Looking straight at the sun can hurt your eyes. When you play outside, wear a hat and sunglasses.',
          },
          big: {
            zh: '不要直接看太陽，日食時也不行，不然會傷到眼睛後面的視網膜。紫外線是看不見的陽光，陰天也會穿過雲層。所以出門時，戴上能擋紫外線的太陽眼鏡和寬邊帽子。',
            en: 'Never look straight at the sun, even during an eclipse, or it can hurt the retina at the back of your eye. UV is sunlight you cannot see, and it passes through clouds. So outside, wear sunglasses that block UV and a wide hat.',
          },
        },
      },
    ],
    deeper: {
      focus: 'light',
      source: EYES_NEMOURS,
      text: {
        zh: '眼睛裡的水晶體會改變形狀。看近的東西時，它會變厚；看遠的東西時，它會變薄。這樣影像才能清楚地落在視網膜上。',
        en: 'The lens inside your eye changes its shape. It gets thicker when you look at things close up, and thinner for things far away. That keeps the picture focused on the retina.',
      },
    },
    quiz: {
      question: { zh: '兩隻眼睛一起看，可以幫我們知道什麼？', en: 'What do your two eyes together help you tell?' },
      answers: [
        { zh: '東西有多遠', en: 'How far away things are' },
        { zh: '東西有多重', en: 'How heavy things are' },
      ],
      correct: 0,
    },
  },
  {
    id: 'nose',
    category: 'body',
    title: { zh: '鼻子和聞', en: 'Nose and smell' },
    scene: 'nose',
    facts: [
      {
        focus: 'air',
        source: NOSE_NEMOURS,
        text: {
          little: { zh: '氣味跟著空氣飄進鼻子。', en: 'Smells float on the air into your nose.' },
          middle: {
            zh: '氣味是很小很小的分子，在空氣裡飄。你吸氣時，它們就跟著空氣進到鼻子。',
            en: 'Smells are made of tiny bits called odour molecules that float in the air. When you breathe in, they go into your nose.',
          },
          big: {
            zh: '氣味分子很小，在空氣中飄來飄去。吸氣時，它們跟著空氣進到鼻孔，往上到鼻子後面空間的頂端。聞到煙味或壞掉的食物，鼻子會提醒你要小心。',
            en: 'Odour molecules are tiny and travel through the air. When you breathe in, they ride the air into your nostrils and up to the roof of the space behind your nose. Smelling smoke or rotten food warns you to be careful.',
          },
        },
      },
      {
        focus: 'brain',
        source: NOSE_NEMOURS,
        text: {
          little: { zh: '鼻子把氣味告訴大腦。', en: 'Your nose tells your brain about smells.' },
          middle: {
            zh: '鼻子深處有很多聞氣味的小感應器。它們把訊息送到大腦，大腦就知道那是什麼味道。',
            en: 'Deep in your nose are lots of tiny smell sensors. They send messages to your brain, and your brain works out what the smell is.',
          },
          big: {
            zh: '鼻子深處大約有 1000 萬個嗅覺受器，也就是感覺氣味的小感應器。它們把訊號送到大腦前方下面的嗅球，再送到大腦其他地方。大腦認得出大約 1 萬種氣味。',
            en: 'Deep in your nose are about 10 million smell receptors, tiny sensors for odours. They send signals to the olfactory bulb under the front of the brain, then on to other parts of the brain. Your brain can recognise about 10,000 different smells.',
          },
        },
      },
      {
        focus: 'taste',
        source: SMELL_NIDCD,
        text: {
          little: { zh: '鼻子塞住，食物就沒什麼味道。', en: 'With a blocked nose, food tastes flat.' },
          middle: {
            zh: '嚼東西時，食物的香味從喉嚨後面跑到鼻子。感冒鼻塞時，香味過不去，食物吃起來就淡淡的。',
            en: 'When you chew, food smells go from the back of your throat up to your nose. With a stuffy nose from a cold, they cannot get through, so food tastes bland.',
          },
          big: {
            zh: '氣味有兩條路到鼻子：一條從鼻孔，一條從喉嚨頂端通到鼻子的通道。嚼東西時放出的香味，走第二條路。感冒鼻塞擋住這條路，食物的風味就少了很多。',
            en: 'Smells reach your nose two ways: through your nostrils, and through a channel from the roof of your throat. Smells from chewed food take the second way. When a cold blocks it, food loses much of its flavour.',
          },
        },
      },
    ],
    deeper: {
      focus: 'brain',
      source: NOSE_NEMOURS,
      text: {
        zh: '鼻子裡有幾百種不同的嗅覺受器，每一種只認得某些氣味分子。一種氣味常會同時啟動好幾種受器。大腦看是哪幾種一起作用，就認出那是什麼味道。',
        en: 'Your nose has hundreds of kinds of smell receptors, and each kind senses only certain odour molecules. One smell can switch on several kinds at once. Your brain reads that mix to recognise the smell.',
      },
    },
    quiz: {
      question: { zh: '鼻子塞住時，食物吃起來會怎樣？', en: 'When your nose is blocked, how does food taste?' },
      answers: [
        { zh: '淡淡的，沒什麼味道', en: 'Bland, with little flavour' },
        { zh: '比平常更香', en: 'Tastier than usual' },
      ],
      correct: 0,
    },
  },
  {
    id: 'tongue',
    category: 'body',
    title: { zh: '舌頭和味道', en: 'Tongue and taste' },
    scene: 'tongue',
    facts: [
      {
        focus: 'buds',
        source: TASTE_NIDCD,
        text: {
          little: { zh: '舌頭上的小點點會嘗味道。', en: 'Tiny bumps on your tongue help you taste.' },
          middle: {
            zh: '舌頭上有很多小突起，裡面藏著味蕾。味蕾嘗到味道，就送訊息給大腦。',
            en: 'Your tongue has lots of small bumps, and many hold taste buds. Taste buds send messages to your brain about what you taste.',
          },
          big: {
            zh: '舌頭上很多小突起裡，藏著一群群的味覺細胞，叫做味蕾。剛出生時，我們大約有 1 萬個味蕾。食物在嘴裡放出很小的分子，味蕾感覺到，就經過神經告訴大腦。',
            en: 'Many small bumps on your tongue hold groups of taste cells called taste buds. A newborn baby has about 10,000 taste buds. Food gives off tiny molecules in your mouth, and taste buds send messages through nerves to your brain.',
          },
        },
      },
      {
        focus: 'five',
        source: TASTE_NIDCD,
        text: {
          little: { zh: '舌頭嘗得出甜、酸、鹹、苦。', en: 'Your tongue can taste sweet, sour, salty and bitter.' },
          middle: {
            zh: '基本味道有五種：甜、酸、鹹、苦和鮮味。整個舌頭都嘗得到這五種味道。',
            en: 'There are five basic tastes: sweet, sour, salty, bitter and umami. Your whole tongue can taste all five.',
          },
          big: {
            zh: '五種基本味道是甜、酸、鹹、苦和鮮味。鮮味是雞湯和肉裡濃濃的好味道。舌頭不同地方嘗不同味道，這是錯的，每種味覺細胞都散布在整個舌頭上。',
            en: 'The five basic tastes are sweet, sour, salty, bitter and umami. Umami is the savoury taste in chicken broth and meat. It is a myth that parts of the tongue taste different things, because each kind of taste cell is spread all over the tongue.',
          },
        },
      },
      {
        focus: 'muscle',
        source: MOUTH_NEMOURS,
        text: {
          little: { zh: '舌頭幫你說話，也幫你吃東西。', en: 'Your tongue helps you talk and eat.' },
          middle: {
            zh: '舌頭是一束肌肉，會把食物推到牙齒那邊。說話時，舌頭也幫忙發出很多聲音。',
            en: 'Your tongue is a bundle of muscles that pushes food to your teeth. When you talk, it helps make many sounds.',
          },
          big: {
            zh: '舌頭是從嘴巴底部長出來的一束肌肉。吃東西時，它把食物推到牙齒那邊；食物變軟了，就被推到嘴巴後面吞下去。說某些音時，舌頭會碰到牙齒或上顎，也就是嘴巴的頂部。',
            en: 'Your tongue is a bundle of muscles that rises from the floor of your mouth. When you eat, it pushes food to your teeth, and soft food is pushed to the back of your mouth to swallow. For some sounds, your tongue touches your teeth or the roof of your mouth.',
          },
        },
      },
    ],
    deeper: {
      focus: 'five',
      source: TASTE_NIDCD,
      text: {
        zh: '薄荷的涼和辣椒的辣，其實不是味覺。它們來自嘴巴、鼻子和眼睛表面成千上萬的神經末梢。還有別的神經負責感覺冷、熱和口感。',
        en: 'The coolness of mint and the burn of chilli are not tastes. They come from thousands of nerve endings, especially in your mouth, nose and eyes. Other nerves sense heat, cold and texture.',
      },
    },
    quiz: {
      question: { zh: '舌頭上不同的地方，會嘗不同的味道嗎？', en: 'Does each part of your tongue taste something different?' },
      answers: [
        { zh: '不會，整個舌頭都嘗得到每種味道', en: 'No, your whole tongue tastes every kind' },
        { zh: '會，只有舌尖嘗得到甜', en: 'Yes, only the tip tastes sweet' },
      ],
      correct: 0,
    },
  },
  {
    id: 'voice',
    category: 'body',
    title: { zh: '我們怎麼發出聲音？', en: 'How do we make sounds?' },
    scene: 'voice',
    facts: [
      {
        focus: 'folds',
        source: VOCAL_FOLDS_CC,
        text: {
          little: { zh: '喉嚨裡有兩條小帶子，會抖出聲音。', en: 'Two little bands in your throat shake to make sounds.' },
          middle: {
            zh: '喉嚨的喉頭裡，有兩條肌肉做的聲帶。說話時，從肺出來的空氣讓聲帶抖動，就發出了聲音。',
            en: 'Your voice box holds two bands of muscle called vocal folds. When you talk, air from your lungs makes them shake, and that makes sound.',
          },
          big: {
            zh: '呼吸時，兩條聲帶打開，讓空氣自由進出。說話時，聲帶在中間靠攏，吐出的空氣讓它們振動，每秒可以振動好幾百次。聲帶比較厚，聲音就比較低。',
            en: 'When you breathe, your two vocal folds open so air can flow freely. When you speak, they close together, and the air you breathe out makes them vibrate, up to hundreds of times a second. Thicker vocal folds make a deeper voice.',
          },
        },
      },
      {
        focus: 'buzz',
        source: VOICE_AHS,
        text: {
          little: { zh: '摸著喉嚨哼歌，會覺得抖抖的。', en: 'Hum with fingers on your neck to feel a buzz.' },
          middle: {
            zh: '把手指輕輕放在下巴下面的脖子上。哼一哼，就會感覺喉頭在抖。',
            en: 'Put your fingers gently on your neck, under your chin. Hum, and you can feel your voice box buzz.',
          },
          big: {
            zh: '把手指放在下巴下面的脖子上，吞一口口水，會摸到喉頭上下動。接著哼一哼，喉頭就在手指下面抖動。這是因為肺吐出的空氣，讓聲帶像波浪一樣振動。',
            en: 'Put your fingers on your neck under your chin and swallow: you can feel your voice box move up and down. Now hum, and it buzzes under your fingers. Air from your lungs makes your vocal folds vibrate in a wave.',
          },
        },
      },
      {
        focus: 'shape',
        source: MOUTH_NEMOURS,
        text: {
          little: { zh: '嘴唇和舌頭，把聲音變成字。', en: 'Your lips and tongue turn sounds into words.' },
          middle: {
            zh: '說話時，嘴唇、舌頭和牙齒一起合作。它們控制空氣怎麼離開嘴巴，做出一個個的字。',
            en: 'When you talk, your lips, tongue and teeth work together. They control how air leaves your mouth to shape words.',
          },
          big: {
            zh: '嘴唇、舌頭和牙齒控制空氣怎麼離開嘴巴，把聲音變成一個個的字。說某些音時，舌頭會碰到牙齒或上顎，也就是嘴巴的頂部。',
            en: 'Your lips, tongue and teeth control how air leaves your mouth, and this shapes sounds into words. For some sounds, your tongue taps your teeth or the roof of your mouth.',
          },
        },
      },
    ],
    deeper: {
      focus: 'folds',
      source: VOCAL_FOLDS_CC,
      text: {
        zh: '剛出生的寶寶，聲帶只有大約 6 到 8 毫米長。聲帶會跟著你一起長大。聲帶的長度和厚度，會影響聲音是高還是低。',
        en: 'A newborn baby\'s vocal folds are only about 6 to 8 millimetres long. They grow as you grow up. Their length and thickness help decide how high or low your voice is.',
      },
    },
    quiz: {
      question: { zh: '說話時，是什麼在抖動發出聲音？', en: 'What shakes to make the sound of your voice?' },
      answers: [
        { zh: '喉嚨裡的聲帶', en: 'The vocal folds in your throat' },
        { zh: '肚子裡的胃', en: 'The stomach in your belly' },
      ],
      correct: 0,
    },
  },
  {
    id: 'yawn',
    category: 'body',
    title: { zh: '我們為什麼打哈欠？', en: 'Why do we yawn?' },
    scene: 'yawn',
    facts: [
      {
        focus: 'stretch',
        source: YAWN_CC,
        text: {
          little: { zh: '打哈欠時，嘴巴張大吸一口氣。', en: 'When you yawn, you open wide and breathe in.' },
          middle: {
            zh: '打哈欠時，你張大嘴巴，深深吸一口長長的氣。臉和喉嚨的肌肉伸展一下，再很快把氣吐出來。',
            en: 'When you yawn, you open your mouth wide and take a long, deep breath. Muscles in your face and throat stretch, then you breathe out quickly.',
          },
          big: {
            zh: '一個哈欠通常持續 4 到 7 秒。先長長吸一口氣，嘴巴和喉嚨周圍的肌肉用力伸展。最後肌肉放鬆，很快把氣吐出來。',
            en: 'A yawn usually lasts four to seven seconds. You take a long breath in, and the muscles around your mouth and throat stretch hard. Then the muscles relax and you breathe out fast.',
          },
        },
      },
      {
        focus: 'catch',
        source: YAWN_CC,
        text: {
          little: { zh: '看到別人打哈欠，你也會想打。', en: 'When you see someone yawn, you may yawn too.' },
          middle: {
            zh: '看到或聽到別人打哈欠，你常常也會跟著打。哈欠會傳染，而且很難忍住。',
            en: 'Seeing or hearing someone yawn often makes you yawn too. Yawns are catching, and they are hard to stop.',
          },
          big: {
            zh: '看到或聽到別人打哈欠，就容易跟著打，這叫做傳染性哈欠。打哈欠的如果是很親近的家人，就更容易被傳染。科學家認為，這可能跟同理心有關，也就是能感受別人感覺的能力。',
            en: 'Seeing or hearing someone yawn can set off your own yawn. This is called contagious yawning, and it happens more with people you are close to. Scientists think it may be linked to empathy, our ability to share how others feel.',
          },
        },
      },
      {
        focus: 'why',
        source: YAWN_CC,
        text: {
          little: { zh: '累了或無聊時，常常會打哈欠。', en: 'You often yawn when you are tired or bored.' },
          middle: {
            zh: '累了、無聊或剛睡醒時，我們常常打哈欠。為什麼呢，科學家還在研究。',
            en: 'We often yawn when we are tired, bored or just awake. Scientists are still finding out why.',
          },
          big: {
            zh: '科學家還不確定我們為什麼打哈欠，但有幾個想法。一個想法是打哈欠幫我們保持清醒，另一個想法是它可能讓大腦涼一點。以前很多人以為打哈欠是為了吸更多氧氣，但研究發現不是這樣。',
            en: 'Scientists are not sure why we yawn, but they have some ideas. One idea is that yawning helps us stay awake, and another is that it may cool the brain a little. People once thought yawns were for getting more oxygen, but studies found that is not the reason.',
          },
        },
      },
    ],
    deeper: {
      focus: 'stretch',
      source: YAWN_CC,
      text: {
        zh: '打哈欠最用力的時候，喉嚨會撐開到平常的三到四倍寬。大人平均一天打大約 9 次哈欠。貓、狗、鳥，甚至魚也會打哈欠。',
        en: 'At the peak of a yawn, your throat opens to three or four times its usual width. Grown-ups yawn about nine times a day on average. Cats, dogs, birds and even fish yawn too.',
      },
    },
    quiz: {
      question: { zh: '看到別人打哈欠，常常會怎樣？', en: 'What often happens when you see someone yawn?' },
      answers: [
        { zh: '你也會想打哈欠', en: 'You yawn too' },
        { zh: '你會打噴嚏', en: 'You sneeze' },
      ],
      correct: 0,
    },
  },
  {
    id: 'germs',
    category: 'body',
    title: { zh: '病菌和洗手', en: 'Germs and washing hands' },
    scene: 'germs',
    facts: [
      {
        focus: 'tiny',
        source: GERMS_WHAT,
        text: {
          little: { zh: '病菌小到眼睛看不見。', en: 'Germs are too small to see.' },
          middle: {
            zh: '病菌非常小，只用眼睛看不到。有些病菌會讓人生病。',
            en: "Germs are so tiny that you can't see them with just your eyes. Some germs can make you ill.",
          },
          big: {
            zh: '會讓人生病的小東西，有細菌，也有病毒。它們小到要用顯微鏡才看得到。它們跑進身體，可能讓人咳嗽、打噴嚏或發燒。',
            en: 'Germs include bacteria and viruses. They are so small that you need a microscope to see them. Inside the body, germs can cause coughs, sneezes or a fever.',
          },
        },
      },
      {
        focus: 'spread',
        source: GERMS_SPREAD,
        text: {
          little: { zh: '病菌會跟著手到處跑。', en: 'Germs ride around on your hands.' },
          middle: {
            zh: '摸過的東西上，可能有病菌。用髒手摸眼睛、鼻子和嘴巴，病菌就會跑進身體。',
            en: 'Things you touch can have germs on them. If you touch your eyes, nose or mouth with dirty hands, germs can get inside you.',
          },
          big: {
            zh: '用手擋噴嚏，再去摸門把或別人的手，病菌就傳出去了。用沒洗的手拿東西吃，病菌也會跟著進到嘴巴。',
            en: "If you sneeze into your hands and then touch a door handle or a friend's hand, you pass germs on. Eating with unwashed hands lets germs into your mouth too.",
          },
        },
      },
      {
        focus: 'wash',
        source: HAND_WASHING,
        text: {
          little: { zh: '用肥皂洗手，把病菌洗掉。', en: 'Wash with soap to get germs off.' },
          middle: {
            zh: '先把手弄濕，抹上肥皂。搓大約 20 秒，再沖乾淨、擦乾。',
            en: 'Wet your hands and add soap. Scrub for about 20 seconds, then rinse and dry.',
          },
          big: {
            zh: '用肥皂搓大約 20 秒，剛好唱兩次〈生日快樂歌〉。手指縫、手背、指甲下面和手腕都要搓到。吃東西前和上完廁所後，都要洗手。',
            en: 'Lather with soap for about 20 seconds, the time it takes to sing "Happy Birthday" twice. Scrub between your fingers, the backs of your hands, under your nails and your wrists. Wash before you eat and after you use the toilet.',
          },
        },
      },
    ],
    deeper: {
      focus: 'tiny',
      source: GERMS_WHAT,
      text: {
        zh: '生病時流鼻水、打噴嚏和咳嗽，不只是病菌造成的。身體會派出白血球和抗體去對付病菌，這場戰鬥也會帶來這些症狀。',
        en: 'Sniffles, sneezes and coughs are not caused by germs alone. Your body sends out white blood cells and antibodies to fight the germs, and that fight causes symptoms too.',
      },
    },
    quiz: {
      question: { zh: '用肥皂洗手，要搓大約多久？', en: 'How long should you scrub with soap?' },
      answers: [
        { zh: '大約 20 秒', en: 'About 20 seconds' },
        { zh: '大約 2 秒', en: 'About 2 seconds' },
      ],
      correct: 0,
    },
  },
  {
    id: 'immune',
    category: 'body',
    title: { zh: '身體的保衛隊', en: "Your body's fighters" },
    scene: 'immune',
    facts: [
      {
        focus: 'white-cells',
        source: IMMUNE,
        text: {
          little: { zh: '有些白血球會把病菌吃掉。', en: 'Some white blood cells gobble up germs.' },
          middle: {
            zh: '免疫系統是身體的保衛隊。有些白血球會吞掉病菌，有些會記住病菌的樣子。',
            en: "Your immune system is your body's defence team. Some white blood cells swallow germs, and others remember what the germs look like.",
          },
          big: {
            zh: '會吞掉病菌的白血球，叫吞噬細胞。另一種叫淋巴球，B 細胞負責找到目標。T 細胞像士兵，負責消滅入侵者。',
            en: 'White blood cells that eat germs are called phagocytes. Others, called lymphocytes, work as a team. B cells find the targets, and T cells, like soldiers, destroy the invaders.',
          },
        },
      },
      {
        focus: 'fever',
        source: FEVER,
        text: {
          little: { zh: '發燒是身體在努力打病菌。', en: 'A fever helps your body fight germs.' },
          middle: {
            zh: '生病時，身體可能會發燒，幫免疫系統對抗病菌。覺得很熱、不舒服，要告訴大人。',
            en: 'When you are ill, a fever may help your immune system fight germs. If you feel hot and unwell, tell a grown-up.',
          },
          big: {
            zh: '體溫到攝氏 38 度或更高，就叫發燒。大部分的發燒，是因為細菌或病毒跑進身體，也就是感染。發燒讓免疫系統開始工作，對抗這些病菌。',
            en: 'A fever means your body temperature is 38 °C or higher. Most fevers come from an infection, which means germs have got into the body. A fever helps the immune system kick into action against them.',
          },
        },
      },
      {
        focus: 'vaccine',
        source: IMMUNE,
        text: {
          little: { zh: '疫苗讓身體先學會打病菌。', en: 'Vaccines teach your body to fight germs.' },
          middle: {
            zh: '疫苗讓身體先認識一種病菌，但不會讓你生病。以後真的遇到它，身體就知道怎麼打敗它。',
            en: "A vaccine shows your body a germ in a way that doesn't make you ill. Later, if that germ comes, your body already knows how to fight it.",
          },
          big: {
            zh: 'B 細胞會做出抗體，抗體是一種會牢牢抓住特定病菌的蛋白質。抗體通常會留在身體裡，所以疫苗能讓身體先做好準備。',
            en: 'B cells make antibodies, proteins that lock onto one particular germ. Antibodies usually stay in the body afterwards, so a vaccine lets the body get ready before the real germ arrives.',
          },
        },
      },
    ],
    deeper: {
      focus: 'white-cells',
      source: IMMUNE,
      text: {
        zh: '抗體能抓住病菌，卻沒辦法自己把它消滅。T 細胞會找到被抗體做了記號的病菌，把它們消滅掉。有些 T 細胞甚至叫做「殺手細胞」。',
        en: 'Antibodies can lock onto a germ, but they can\'t destroy it without help. T cells destroy the germs that antibodies have tagged. Some T cells are even called killer cells.',
      },
    },
    quiz: {
      question: { zh: '發燒對身體有什麼幫助？', en: 'How does a fever help your body?' },
      answers: [
        { zh: '幫身體對抗病菌', en: 'It helps the body fight germs' },
        { zh: '讓頭髮長得更快', en: 'It makes your hair grow faster' },
      ],
      correct: 0,
    },
  },
  {
    id: 'scab',
    category: 'body',
    title: { zh: '傷口和結痂', en: 'Cuts and scabs' },
    scene: 'scab',
    facts: [
      {
        focus: 'clot',
        source: SCAB,
        text: {
          little: { zh: '血小板會把小傷口堵起來。', en: 'Platelets plug up a small cut.' },
          middle: {
            zh: '皮膚破了，血小板會幫忙做出血塊，止住流血。血塊乾了以後，就變成痂。',
            en: 'When your skin breaks, platelets help make a clot that stops the bleeding. When the clot dries, it becomes a scab.',
          },
          big: {
            zh: '痂是乾掉的血塊，裡面有血小板、紅血球、白血球和纖維蛋白。纖維蛋白是黏黏的長絲，會織成一張網，擋住血不再流出來。',
            en: 'A scab is a dried blood clot made of platelets, red and white blood cells and fibrin. Fibrin is a sticky blood protein shaped like long strings, and it forms a net that stops the bleeding.',
          },
        },
      },
      {
        focus: 'heal',
        source: SCAB,
        text: {
          little: { zh: '痂下面，新的皮膚在長。', en: 'New skin grows under a scab.' },
          middle: {
            zh: '痂像一面小盾牌，把病菌擋在外面。不要摳它，摳了會把下面的新皮膚一起拉掉。',
            en: "A scab is like a little shield that keeps germs out. Don't pick it, because that pulls off the new skin underneath.",
          },
          big: {
            zh: '痂會一直留著，等下面長好新的皮膚，通常至少要一個星期，然後自己掉下來。太早把它撕掉，傷口會好得比較慢，也比較容易留疤。',
            en: 'A scab stays until new skin has grown underneath, usually at least a week, and then it falls off by itself. Peeling it off too soon slows healing and makes a scar more likely.',
          },
        },
      },
      {
        focus: 'care',
        source: CUTS,
        text: {
          little: { zh: '受傷了，要告訴大人。', en: 'Tell a grown-up when you get a cut.' },
          middle: {
            zh: '大人會先洗手，再用清水沖傷口。然後，貼上一片乾淨的 OK 繃。',
            en: 'A grown-up washes their hands, then rinses the cut with water. Then they cover it with a clean plaster.',
          },
          big: {
            zh: '小傷口用清水沖乾淨，旁邊的皮膚用溫和的肥皂洗。再貼上乾淨的 OK 繃，每天換一次。傷口變紅、腫起來或很痛，就要去看醫生。',
            en: 'Rinse a small cut with water and wash the skin around it with mild soap. Cover it with a clean plaster, and change it each day. If it gets red, swollen or sore, see a doctor.',
          },
        },
      },
    ],
    deeper: {
      focus: 'heal',
      source: SCAB,
      text: {
        zh: '痂通常是深紅色或咖啡色，底下的皮膚慢慢長好時，顏色會變淡。洗澡後痂可能會變白，因為它吸了水。',
        en: 'A scab is usually dark red or brown, and it gets lighter as the skin underneath heals. After a bath, it may turn white because it has soaked up water.',
      },
    },
    quiz: {
      question: { zh: '痂的下面，正在做什麼？', en: 'What is happening under a scab?' },
      answers: [
        { zh: '長出新的皮膚', en: 'New skin is growing' },
        { zh: '長出新的指甲', en: 'A new nail is growing' },
      ],
      correct: 0,
    },
  },
  {
    id: 'sneeze',
    category: 'body',
    title: { zh: '打噴嚏和鼻涕', en: 'Sneezes and snot' },
    scene: 'sneeze',
    facts: [
      {
        focus: 'mucus',
        source: NOSE,
        text: {
          little: { zh: '鼻涕會黏住灰塵和病菌。', en: 'Snot traps dust and germs.' },
          middle: {
            zh: '鼻子裡面會做出黏黏的鼻涕。鼻涕黏住灰塵和病菌，不讓它們跑進肺。',
            en: "The inside of your nose makes sticky snot. Snot traps dust and germs, so they don't get into your lungs.",
          },
          big: {
            zh: '鼻子裡有一層濕濕的黏膜，會做出黏液，也就是鼻涕。鼻毛擋住比較大的灰塵和花粉；更裡面還有很小的纖毛，會把黏液送走。',
            en: 'The inside of your nose has a moist lining called a mucous membrane, which makes mucus, or snot. Nose hairs catch bigger bits like dirt and pollen, and tiny hairs called cilia move the mucus along.',
          },
        },
      },
      {
        focus: 'sneeze',
        source: NOSE,
        text: {
          little: { zh: '打噴嚏把灰塵噴出鼻子。', en: 'A sneeze blows dust out of your nose.' },
          middle: {
            zh: '有東西卡在鼻子裡，你就會打噴嚏。噴嚏很快，把東西噴出鼻子。',
            en: 'When something gets stuck in your nose, you sneeze. A sneeze shoots it out of your nose very fast.',
          },
          big: {
            zh: '鼻子裡卡住東西時，身體會打噴嚏，把它趕出去。噴嚏又快又有力，把這些小顆粒衝出鼻子。',
            en: 'When something gets trapped in your nose, your body sneezes to push it out. A sneeze is fast and strong, and it blasts those bits out of your nose.',
          },
        },
      },
      {
        focus: 'elbow',
        source: GERMS,
        text: {
          little: { zh: '打噴嚏時，用手肘擋住。', en: 'Sneeze into your elbow.' },
          middle: {
            zh: '打噴嚏時，用衛生紙蓋住嘴巴和鼻子，再丟掉。沒有衛生紙，就用手肘擋，不要用手。',
            en: 'When you sneeze, cover your mouth and nose with a tissue, then throw it away. With no tissue, use your elbow, not your hands.',
          },
          big: {
            zh: '很多病菌是跟著噴嚏和咳嗽，飛到空氣裡傳開的。用衛生紙或手肘擋住噴嚏，手上就不會沾滿病菌，也比較不會傳給別人。',
            en: 'Most germs spread through the air in sneezes and coughs. Catching a sneeze in a tissue or your elbow keeps germs off your hands, so you are less likely to pass them on.',
          },
        },
      },
    ],
    deeper: {
      focus: 'sneeze',
      source: NOSE,
      text: {
        zh: '鼻子裡濕濕的黏膜，會把吸進來的空氣變暖，也變濕。所以空氣到了肺，就不會又冷又乾。',
        en: 'The thin, wet lining inside your nose warms the air you breathe in and makes it damp. So the air is not cold and dry when it reaches your lungs.',
      },
    },
    quiz: {
      question: { zh: '沒有衛生紙時，打噴嚏要用哪裡擋？', en: "If you don't have a tissue, what should you sneeze into?" },
      answers: [
        { zh: '手肘', en: 'Your elbow' },
        { zh: '手掌', en: 'Your hands' },
      ],
      correct: 0,
    },
  },
  {
    id: 'fart',
    category: 'body',
    title: { zh: '放屁', en: 'Farts' },
    scene: 'fart',
    facts: [
      {
        focus: 'air',
        source: GAS_CAUSES,
        text: {
          little: { zh: '吃東西時，會吞下一點空氣。', en: 'You swallow a little air when you eat.' },
          middle: {
            zh: '吃東西和喝水時，每個人都會吞下一點空氣。有些空氣會跑到腸子，最後變成屁排出來。',
            en: 'Everyone swallows a little air when they eat and drink. Some of that air moves into the gut and comes out as a fart.',
          },
          big: {
            zh: '嚼口香糖、喝汽水、吃得太快，都會吞下更多空氣。沒有從嘴巴打飽嗝出來的空氣，會跑進腸子，最後從屁股排出去。',
            en: "Chewing gum, drinking fizzy drinks and eating too fast all make you swallow more air. Air that you don't burp up moves into your intestines and comes out of your bottom.",
          },
        },
      },
      {
        focus: 'bacteria',
        source: GAS_FOOD,
        text: {
          little: { zh: '腸子裡的細菌也會做出氣體。', en: 'Tiny bacteria in your gut make gas too.' },
          middle: {
            zh: '有些食物沒有完全消化，會跑到大腸。大腸裡的細菌分解它們，同時做出氣體。',
            en: "Some food isn't fully digested and reaches the large intestine. Bacteria there break it down and make gas.",
          },
          big: {
            zh: '有些食物胃和小腸消化不完，就送到大腸，讓細菌分解，同時做出氣體。豆子、青花菜、蘋果和牛奶，都可能讓人放比較多屁。',
            en: "Your stomach and small intestine can't fully digest some foods, so bacteria in the large intestine break them down and make gas. Beans, broccoli, apples and milk can all make people fart more.",
          },
        },
      },
      {
        focus: 'normal',
        source: GAS_CAUSES,
        text: {
          little: { zh: '放屁很正常，大家都會。', en: 'Farting is normal, and everybody does it.' },
          middle: {
            zh: '屁就是腸子裡的氣體，從屁股跑出來。放一些屁是很正常的事。',
            en: 'A fart is gas from your gut coming out of your bottom. Passing some gas is a normal thing for bodies to do.',
          },
          big: {
            zh: '研究發現，人平均一天放屁大約 8 到 14 次。專家說，一天放到 25 次，也還算正常。',
            en: 'Studies suggest that people pass gas about 8 to 14 times a day on average. Experts say up to 25 times a day is still normal.',
          },
        },
      },
    ],
    deeper: {
      focus: 'normal',
      source: GAS_CAUSES,
      text: {
        zh: '有一點脹氣和放屁是正常的，特別是在吃飯時或剛吃完飯。屁的臭味，可能來自氣體裡的硫。',
        en: 'Having some gas is normal, especially during or after meals. The smell of a fart may come from sulphur in the gas.',
      },
    },
    quiz: {
      question: { zh: '放屁的氣體，有一部分是從哪裡來的？', en: 'Where does some of the gas in a fart come from?' },
      answers: [
        { zh: '吃東西時吞下的空氣', en: 'Air you swallow when you eat' },
        { zh: '耳朵吸進去的空氣', en: 'Air that goes in through your ears' },
      ],
      correct: 0,
    },
  },
  {
    id: 'water-body',
    category: 'body',
    title: { zh: '身體裡的水', en: 'Water in your body' },
    scene: 'water-body',
    facts: [
      {
        focus: 'body',
        source: BODY_WATER,
        text: {
          little: { zh: '身體裡一半以上是水。', en: 'More than half of your body is water.' },
          middle: {
            zh: '你的身體一半以上是水。細胞裡、細胞旁邊和血液裡，都有水。',
            en: 'More than half of your body is water. There is water inside your cells, around them and in your blood.',
          },
          big: {
            zh: '大人的體重，大約一半到三分之二是水。剛出生的寶寶和小小孩更多，大約是 70%。大部分的水，都在細胞裡面。',
            en: 'About half to two-thirds of a grown-up\'s weight is water. Babies and young children have even more, about 70%. Most of that water is inside the cells.',
          },
        },
      },
      {
        focus: 'lose',
        source: BODY_WATER,
        text: {
          little: { zh: '尿尿、流汗和呼氣都會用掉水。', en: 'You lose water when you pee, sweat and breathe out.' },
          middle: {
            zh: '身體每天都會失去水。大部分變成尿，有些從皮膚跑掉，有些在呼氣時跑出去。',
            en: 'Your body loses water every day. Most leaves as pee, and some through your skin and breath.',
          },
          big: {
            zh: '身體失去的水，大部分變成尿。大人每天還有將近 1 公升的水，從皮膚蒸發或從肺呼出去。運動或天氣熱時流很多汗，失去的水會多很多。',
            en: 'Most of the water your body loses leaves as pee. A grown-up also loses almost 1 litre a day from the skin and from the lungs. Lots of sweat, from exercise or hot weather, loses much more.',
          },
        },
      },
      {
        focus: 'drink',
        source: WATER_DIET,
        text: {
          little: { zh: '覺得口渴的時候，就喝水。', en: 'When you feel thirsty, drink water.' },
          middle: {
            zh: '口渴的時候就喝水，吃飯時也喝一點。這樣通常就有足夠的水。',
            en: 'Drink when you feel thirsty, and have a drink with meals. That usually gives you enough water.',
          },
          big: {
            zh: '沒有一定要喝多少水的規定，口渴就喝，吃飯時也喝。選水，不要選含糖飲料，因為含糖飲料熱量太多。湯和牛奶裡也有水。',
            en: 'There is no set amount to drink, so drink when thirsty and with meals. Choose water over sugary drinks, which have too many calories. Soup and milk give you water too.',
          },
        },
      },
    ],
    deeper: {
      focus: 'drink',
      source: BODY_WATER,
      text: {
        zh: '身體需要水的時候，大腦深處的神經中樞會讓你覺得口渴。身體越缺水，口渴的感覺就越強。水夠了，口渴的感覺就會消失。',
        en: 'When your body needs water, nerve centres deep in your brain make you feel thirsty. The more water your body needs, the stronger the feeling gets. When you have enough water, the thirst goes away.',
      },
    },
    quiz: {
      question: { zh: '身體一天裡的水，大部分是怎麼離開的？', en: 'How does most of the water leave your body?' },
      answers: [
        { zh: '變成尿尿', en: 'As pee' },
        { zh: '從頭髮跑掉', en: 'Through your hair' },
      ],
      correct: 0,
    },
  },
  {
    id: 'sweat',
    category: 'body',
    title: { zh: '我們為什麼流汗？', en: 'Why do we sweat?' },
    scene: 'sweat',
    facts: [
      {
        focus: 'glands',
        source: SWEAT,
        text: {
          little: { zh: '汗水從皮膚的小洞跑出來。', en: 'Sweat comes out of tiny holes in your skin.' },
          middle: {
            zh: '汗腺藏在皮膚裡面，像一條捲起來的小管子。汗水沿著管子，跑到皮膚表面。',
            en: 'Sweat glands sit inside your skin, like tiny coiled tubes. Sweat travels up the tube to the top of your skin.',
          },
          big: {
            zh: '大部分的汗腺遍布全身。它們做的汗大約 99% 是水，剩下的大多是鹽。所以舔到汗水，會覺得鹹鹹的。',
            en: 'Most sweat glands are spread all over your body. Their sweat is about 99% water, and most of the rest is salt. That is why sweat tastes salty.',
          },
        },
      },
      {
        focus: 'cool',
        source: SWEAT,
        text: {
          little: { zh: '汗水乾掉時，身體就涼了。', en: 'When sweat dries, your body cools down.' },
          middle: {
            zh: '汗水到了皮膚上，會慢慢變乾。汗水變乾的時候，皮膚就變涼了。',
            en: 'Sweat sits on your skin and slowly dries up. As it dries, your skin cools down.',
          },
          big: {
            zh: '汗水在皮膚上蒸發，也就是從液體變成氣體。蒸發會讓皮膚和下面的身體變涼。流汗幫身體保持在大約 37°C，不太熱也不太冷。',
            en: 'Sweat evaporates on your skin, which means it turns from a liquid into a gas. This cools your skin and the body underneath. Sweating keeps you near 37 °C, not too hot and not too cold.',
          },
        },
      },
      {
        focus: 'drink',
        source: DEHYDRATION,
        text: {
          little: { zh: '天氣熱或運動時，要多喝水。', en: 'Drink more water when it is hot or you run.' },
          middle: {
            zh: '天氣熱或一直跑跑跳跳，身體很容易缺水。所以要常常喝水。',
            en: 'In hot weather or when you are very active, your body can run low on water. So drink often.',
          },
          big: {
            zh: '天氣熱的時候，要常常喝水。運動前先喝水，運動時大約每 20 分鐘休息一下，喝點水。',
            en: 'Drink often in hot weather. Before sport, have a drink. During sport, take a drink break about every 20 minutes.',
          },
        },
      },
    ],
    deeper: {
      focus: 'glands',
      source: SWEAT,
      text: {
        zh: '汗水本身其實沒有味道。皮膚上本來就住著一些細菌，它們分解汗水時，才會產生汗臭味。',
        en: 'Sweat itself has no smell at all. The smell comes when bacteria that normally live on your skin break the sweat down.',
      },
    },
    quiz: {
      question: { zh: '汗水怎麼讓身體涼下來？', en: 'How does sweat cool you down?' },
      answers: [
        { zh: '汗水在皮膚上變乾', en: 'It dries up on your skin' },
        { zh: '汗水把皮膚變黏', en: 'It makes your skin sticky' },
      ],
      correct: 0,
    },
  },
  {
    id: 'goosebumps',
    category: 'body',
    title: { zh: '雞皮疙瘩', en: 'Goosebumps' },
    scene: 'goosebumps',
    facts: [
      {
        focus: 'muscle',
        source: GOOSEBUMPS,
        text: {
          little: { zh: '小小的肌肉把汗毛拉起來。', en: 'Tiny muscles pull your little hairs up.' },
          middle: {
            zh: '皮膚裡有很小的肌肉。肌肉一縮，汗毛就站起來，皮膚上冒出小疙瘩。',
            en: 'Your skin has very tiny muscles. When they squeeze, your hairs stand up and little bumps pop up.',
          },
          big: {
            zh: '這些小肌肉叫豎毛肌。你不能叫它們動或停，因為它們由管「戰鬥或逃跑」反應的神經控制。',
            en: 'These tiny muscles are called arrector pili muscles. You cannot make them move or stop, because nerves for the "fight or flight" reaction control them.',
          },
        },
      },
      {
        focus: 'cold',
        source: GOOSEBUMPS,
        text: {
          little: { zh: '覺得冷，就會起雞皮疙瘩。', en: 'You get goosebumps when you feel cold.' },
          middle: {
            zh: '冷的時候最常起雞皮疙瘩。害怕或很興奮的時候，也會起。',
            en: 'You get goosebumps most often when you are cold. You can also get them when you are scared or excited.',
          },
          big: {
            zh: '聽到很感動的音樂、看到很棒的畫，或覺得很驕傲，也可能起雞皮疙瘩。因為這些神經，也和大腦管心情的地方連在一起。',
            en: 'Moving music, amazing art or feeling proud can give you goosebumps too. That is because these nerves link to the parts of the brain that handle feelings.',
          },
        },
      },
      {
        focus: 'fur',
        source: GOOSEBUMPS,
        text: {
          little: { zh: '動物的毛豎起來，可以保暖。', en: 'Fluffed-up fur helps animals stay warm.' },
          middle: {
            zh: '豎起來的毛會留住一層暖暖的空氣。這對毛很多的動物比較有用，對人的幫助比較小。',
            en: 'Hairs that stand up trap a layer of warm air. This helps furry animals more than it helps people.',
          },
          big: {
            zh: '動物害怕時，毛會蓬起來，看起來更大、更兇，像豪豬會豎起刺。對人來說，雞皮疙瘩可能是祖先留下來的，現在沒那麼重要了。',
            en: 'A scared animal puffs out its fur to look bigger, like a porcupine raising its quills. In people, goosebumps may be a leftover from our ancestors that no longer matters much.',
          },
        },
      },
    ],
    deeper: {
      focus: 'muscle',
      source: GOOSEBUMPS,
      text: {
        zh: '這些小肌肉收縮時，會產生一點熱。科學家還發現，同一條神經也會叫醒負責長出新毛髮的細胞。',
        en: 'When these tiny muscles squeeze, they make a little heat. Scientists have also found that the same nerves wake up the cells that grow new hair.',
      },
    },
    quiz: {
      question: { zh: '起雞皮疙瘩時，是什麼把汗毛拉起來？', en: 'What pulls your hairs up when you get goosebumps?' },
      answers: [
        { zh: '皮膚裡的小肌肉', en: 'Tiny muscles in your skin' },
        { zh: '吹來的風', en: 'The wind' },
      ],
      correct: 0,
    },
  },
  {
    id: 'hiccups',
    category: 'body',
    title: { zh: '我們為什麼打嗝？', en: 'Why do we hiccup?' },
    scene: 'hiccups',
    facts: [
      {
        focus: 'diaphragm',
        source: HICCUPS,
        text: {
          little: { zh: '肺下面的肌肉突然抽一下。', en: 'A muscle under your lungs suddenly jumps.' },
          middle: {
            zh: '肺下面的肌肉叫橫膈膜。它被刺激時，會突然用力往下拉，空氣就一下子衝進喉嚨。',
            en: 'The muscle under your lungs is the diaphragm. When it gets bothered, it suddenly pulls down, and air rushes into your throat.',
          },
          big: {
            zh: '平常吸氣時，圓頂形的橫膈膜會平順地往下拉。被刺激時，它會突然抽一下，叫做痙攣，空氣就被猛吸進喉嚨。',
            en: 'Each time you breathe in, the dome-shaped diaphragm pulls down smoothly. When it is bothered, it has a spasm, a sudden squeeze, and air is sucked into your throat.',
          },
        },
      },
      {
        focus: 'hic',
        source: HICCUPS,
        text: {
          little: { zh: '喉嚨一關，就發出「嗝」！', en: 'Your throat snaps shut and goes "hic"!' },
          middle: {
            zh: '空氣衝到喉嚨裡的聲帶。聲帶突然關起來，就發出「嗝」的一聲。',
            en: 'The air rushes up to the vocal cords in your throat. They snap shut, and out comes a "hic".',
          },
          big: {
            zh: '聲帶長在喉嚨裡的喉頭。空氣猛衝進來撞到喉頭，聲帶突然關上，就發出「嗝、嗝」的聲音。',
            en: 'Your vocal cords sit in the voice box in your throat. When the rushing air hits the voice box, the vocal cords close suddenly, and you go "hic, hic".',
          },
        },
      },
      {
        focus: 'fast',
        source: HICCUPS,
        text: {
          little: { zh: '吃太快，可能會打嗝。', en: 'Eating too fast can give you hiccups.' },
          middle: {
            zh: '吃太快或吃太多，都可能打嗝。慢慢吃、好好咬，吃飽就停。',
            en: 'Eating too fast or too much can give you hiccups. Eat slowly, chew well and stop when you are full.',
          },
          big: {
            zh: '吃太快、吃太多，或是很緊張、很興奮，都可能刺激橫膈膜。幾乎所有的打嗝，幾分鐘就會自己停。',
            en: 'Eating too fast or too much, or feeling nervous or excited, can bother the diaphragm. Almost all hiccups stop by themselves in a few minutes.',
          },
        },
      },
    ],
    deeper: {
      focus: 'fast',
      source: HICCUPS,
      text: {
        zh: '有人說憋氣數到 10，或在舌頭下放一點糖，就能止住打嗝。可是到現在，還沒有一種方法被證明有效。',
        en: 'Some people say that holding your breath and counting to 10, or putting sugar under your tongue, stops hiccups. But no way of stopping hiccups has been proven to work.',
      },
    },
    quiz: {
      question: { zh: '打嗝的時候，是哪一塊肌肉突然抽一下？', en: 'Which muscle suddenly jumps when you hiccup?' },
      answers: [
        { zh: '肺下面的橫膈膜', en: 'The diaphragm under your lungs' },
        { zh: '手臂上的肌肉', en: 'A muscle in your arm' },
      ],
      correct: 0,
    },
  },
  {
    id: 'kidneys',
    category: 'body',
    title: { zh: '腎臟和尿尿', en: 'Kidneys and pee' },
    scene: 'kidneys',
    facts: [
      {
        focus: 'filter',
        source: URINARY,
        text: {
          little: { zh: '兩個腎臟幫忙把血洗乾淨。', en: 'Your two kidneys clean your blood.' },
          middle: {
            zh: '腎臟長得像兩顆豆子，在背後、肋骨的下面。它們把血裡的廢物濾出來，做成尿。',
            en: 'Your two kidneys are shaped like beans and sit in your back, under your ribs. They filter waste out of your blood and make pee.',
          },
          big: {
            zh: '每個腎臟裡，大約有一百萬個很小的過濾器，叫腎元。有用的東西回到血裡，廢物和多的水留下來，就變成尿。',
            en: 'Each kidney has about one million tiny filters called nephrons. Useful things go back into the blood. Waste and extra water are left behind, and they become pee.',
          },
        },
      },
      {
        focus: 'bladder',
        source: URINARY,
        text: {
          little: { zh: '尿尿先裝在膀胱裡。', en: 'Pee waits in your bladder.' },
          middle: {
            zh: '尿從腎臟沿著兩條細細的管子，流到膀胱。膀胱像一個會撐大的袋子。',
            en: 'Pee flows from your kidneys down two thin tubes to your bladder. The bladder is like a bag that stretches.',
          },
          big: {
            zh: '尿經過兩條輸尿管，流進膀胱。膀胱裝滿時，膀胱壁上的神經會傳訊息給大腦，你就知道該去上廁所了。',
            en: 'Pee travels down two tubes called ureters into the bladder. When the bladder is full, nerves in its wall send a message to your brain. Then you know it is time for the toilet.',
          },
        },
      },
      {
        focus: 'water',
        source: URINARY,
        text: {
          little: { zh: '多喝水，尿的顏色會變淡。', en: 'Drink lots of water and your pee gets paler.' },
          middle: {
            zh: '喝很多水，就會尿比較多，顏色也比較淡。這是身體在把多的水排出去。',
            en: 'When you drink a lot, you pee more and it looks paler. Your body is getting rid of extra water.',
          },
          big: {
            zh: '尿裡有一種叫尿色素的色素，所以尿是黃色的。多喝水、多運動，吃得營養，都能幫腎臟保持健康。',
            en: 'Pee is yellow because of a pigment called urochrome. Drinking enough water, being active and eating healthy food all help keep your kidneys healthy.',
          },
        },
      },
    ],
    deeper: {
      focus: 'filter',
      source: URINARY,
      text: {
        zh: '大人的每個腎臟，大約和一個拳頭一樣大。大多數人有兩個腎臟，但只有一個也能健康地生活。',
        en: 'Each of a grown-up\'s kidneys is about the size of a fist. Most people have two kidneys, but a person can live a healthy life with just one.',
      },
    },
    quiz: {
      question: { zh: '腎臟把血裡的廢物變成什麼？', en: 'What do your kidneys turn waste from your blood into?' },
      answers: [
        { zh: '尿', en: 'Pee' },
        { zh: '口水', en: 'Spit' },
      ],
      correct: 0,
    },
  },
  {
    id: 'nerves',
    category: 'body',
    title: { zh: '神經和反射', en: 'Nerves and reflexes' },
    scene: 'nerves',
    facts: [
      {
        focus: 'messages',
        source: BRAIN,
        text: {
          little: { zh: '神經在大腦和身體間傳訊息。', en: 'Nerves carry messages to and from your brain.' },
          middle: {
            zh: '神經像細細的電線，通到全身。它們把眼睛、耳朵和皮膚的訊息送到大腦，再送回命令。',
            en: 'Nerves are like thin wires that reach all over your body. They carry messages from your eyes, ears and skin to your brain, and orders back.',
          },
          big: {
            zh: '感覺神經元把眼睛、耳朵、鼻子、舌頭和皮膚的訊息送到大腦。運動神經元把大腦的命令送到身體。很多訊息經過沿著背往下走的脊髓，大人的脊髓大約 45 公分長。',
            en: 'Sensory neurons carry news from your eyes, ears, nose, tongue and skin to the brain. Motor neurons carry orders from the brain out to the body. Many messages travel through the spinal cord, which runs down your back and is about 45 centimetres long in a grown-up.',
          },
        },
      },
      {
        focus: 'reflex',
        source: REFLEXES,
        text: {
          little: { zh: '摸到燙的東西，手會馬上縮回。', en: 'If you touch something hot, your hand jumps back fast.' },
          middle: {
            zh: '這叫做反射，你不用想就會做。訊息先跑到脊髓，脊髓馬上叫手縮回來。',
            en: 'This is called a reflex, and you do it without thinking. The message goes to your spinal cord, which tells your hand to move away.',
          },
          big: {
            zh: '反射是又快又自動的動作。感覺神經元把「好燙」的訊息送到脊髓，在那裡接上運動神經元，叫肌肉把手拉開。訊息不用先等大腦想，手動了以後大腦才知道，所以反射很快。',
            en: 'A reflex is a quick, automatic movement. A sensory neuron carries a "hot!" message to the spinal cord, where a motor neuron makes your muscles pull your hand away. The message does not wait for your brain to think, so your brain finds out after your hand has moved.',
          },
        },
      },
      {
        focus: 'knee',
        source: REFLEXES,
        text: {
          little: { zh: '醫生輕敲膝蓋，腳就會踢起來。', en: 'When a doctor taps your knee, your leg kicks.' },
          middle: {
            zh: '醫生會輕輕敲你膝蓋下面，你的腳馬上往前踢。這個小檢查幫醫生看神經工作得好不好。',
            en: 'A doctor may gently tap just below your knee, and your leg kicks out at once. This quick check helps show how well your nerves are working.',
          },
          big: {
            zh: '在膝反射檢查裡，醫生輕敲膝蓋骨下面的肌腱，腳就會立刻踢出去。眨眼保護眼睛，作嘔防止噎到，它們也都是反射。',
            en: 'In the knee-jerk test, a doctor gently taps a tendon just below the kneecap, and the leg kicks out straight away. Blinking to protect your eyes and gagging to stop choking are reflexes too.',
          },
        },
      },
    ],
    deeper: {
      focus: 'knee',
      source: REFLEXES,
      text: {
        zh: '冷的時候發抖，也是一種反射，能幫身體調節溫度。還有一些反射幫你保持平衡和姿勢，讓你坐著、站著都不會跌倒。',
        en: 'Shivering when you are cold is a reflex too, and it helps control your body temperature. Other reflexes help you balance, so you can sit and stand without falling over.',
      },
    },
    quiz: {
      question: { zh: '摸到燙的東西時，訊息先跑到哪裡？', en: 'When you touch something hot, where does the message go first?' },
      answers: [
        { zh: '脊髓', en: 'The spinal cord' },
        { zh: '胃', en: 'The stomach' },
      ],
      correct: 0,
    },
  },
  {
    id: 'joints',
    category: 'body',
    title: { zh: '關節', en: 'Joints' },
    scene: 'joints',
    facts: [
      {
        focus: 'meet',
        source: BONES,
        text: {
          little: { zh: '兩塊骨頭相接的地方是關節。', en: 'A joint is where two bones meet.' },
          middle: {
            zh: '關節是兩塊骨頭相接的地方。有了關節，身體才能彎和動。',
            en: 'Joints are where two bones meet. They let your body bend and move.',
          },
          big: {
            zh: '關節讓骨架可以活動，沒有關節，我們就不能動。頭骨的關節不會動。髖部、膝蓋和手腕的關節裡有滑液，像潤滑油一樣，讓關節動得很順。',
            en: 'Joints make your skeleton flexible, and without them you could not move. The joints in your skull don\'t move at all. Joints such as hips, knees and wrists are filled with a slippery liquid called synovial fluid, which helps them move easily.',
          },
        },
      },
      {
        focus: 'kinds',
        source: BONES,
        text: {
          little: { zh: '膝蓋像門一樣，可以彎起來。', en: 'Your knee bends like a door opening.' },
          middle: {
            zh: '膝蓋和手肘像門一樣，只能往一個方向彎。肩膀和髖部可以往很多方向轉。',
            en: 'Knees and elbows bend one way, like a door. Shoulders and hips can move in many directions.',
          },
          big: {
            zh: '膝蓋和手肘是樞紐關節，只能往一個方向動。肩膀和髖部是球窩關節，一根長骨圓圓的頭，剛好放進另一塊骨頭的凹洞裡。所以它們能往前、往後、往旁邊動，也能轉圈。',
            en: 'Knees and elbows are hinge joints, which move in one direction. Shoulders and hips are ball-and-socket joints, where the round end of a long bone fits into a hollow in another bone. That lets them move forwards, backwards, sideways and round.',
          },
        },
      },
      {
        focus: 'cushion',
        source: BONES,
        text: {
          little: { zh: '關節裡有軟墊，保護骨頭。', en: 'Soft pads in your joints protect your bones.' },
          middle: {
            zh: '骨頭互相碰到的地方有軟骨，它軟軟的，有彈性。韌帶像堅固的帶子，把骨頭綁在一起。',
            en: 'Bendy cartilage protects your bones where they rub together. Strong straps called ligaments hold one bone to another.',
          },
          big: {
            zh: '軟骨有彈性，像橡皮一樣，在骨頭互相摩擦的地方保護骨頭。韌帶是又長又強韌的帶子，把骨頭連在另一塊骨頭上。肌肉拉動關節，你就能動了。',
            en: 'Cartilage is a flexible, rubbery material that protects bones where they rub against each other. Ligaments are long, tough straps that fasten one bone to another. Muscles pull on joints so that you can move.',
          },
        },
      },
    ],
    deeper: {
      focus: 'kinds',
      source: BONES,
      text: {
        zh: '車軸關節能讓骨頭轉動，像是頭向左右轉。脊椎的骨頭之間由軟骨連著，每一節只能動一點點。這些小動作加起來，背就能彎得很靈活。',
        en: 'Pivot joints allow turning, like when your head turns from side to side. The bones of your spine are linked by cartilage, so each one moves only a little. Together, those small movements make your back flexible.',
      },
    },
    quiz: {
      question: { zh: '哪個關節像門一樣，只往一個方向彎？', en: 'Which joint bends one way, like a door?' },
      answers: [
        { zh: '膝蓋', en: 'Your knee' },
        { zh: '肩膀', en: 'Your shoulder' },
      ],
      correct: 0,
    },
  },
  {
    id: 'growing',
    category: 'body',
    title: { zh: '我們怎麼長高？', en: 'How do we grow taller?' },
    scene: 'growing',
    facts: [
      {
        focus: 'plates',
        source: GROWTH_PLATES,
        text: {
          little: { zh: '骨頭從靠近兩頭的地方變長。', en: 'Your bones grow near their ends.' },
          middle: {
            zh: '骨頭兩頭附近有生長板，它是軟軟的軟骨。新的骨頭從這裡長出來，你就慢慢長高了。',
            en: 'Near the ends of your bones are growth plates, made of soft, bendy cartilage. New bone grows there, so you slowly get taller.',
          },
          big: {
            zh: '生長板是骨頭兩頭附近一直在長新骨頭的地方，由有彈性的軟骨組成。長大以後，生長板會變成硬硬的骨頭。女生大約在 13 到 15 歲，男生大約在 15 到 17 歲。',
            en: 'Growth plates are areas near the ends of bones where new bone keeps growing. They are made of cartilage, a rubbery, flexible material. When kids finish growing, the plates harden into solid bone, at about 13 to 15 in girls and 15 to 17 in boys.',
          },
        },
      },
      {
        focus: 'hormone',
        source: GROWTH_HORMONE,
        text: {
          little: { zh: '晚上好好睡，幫身體長高。', en: 'A good night\'s sleep helps you grow tall.' },
          middle: {
            zh: '大腦下面有一個小腺體，會放出生長激素，幫小朋友長高。睡覺會讓它放出更多，最多的時候大多在晚上。',
            en: 'A tiny gland under your brain makes growth hormone, which helps children grow taller. Sleep helps it send out more, and the biggest bursts come mostly at night.',
          },
          big: {
            zh: '腦下垂體在大腦下方，只有豌豆那麼大。它一陣一陣放出生長激素，最多的時候大多在晚上。生長板變成硬骨頭以後，生長激素就不能再讓人長高了。',
            en: 'The pituitary gland, a pea-sized gland at the base of the brain, releases growth hormone in bursts, with the biggest bursts mostly at night. Once the growth plates have turned into solid bone, growth hormone can no longer make you taller.',
          },
        },
      },
      {
        focus: 'pace',
        source: GROWTH_CHARTS,
        text: {
          little: { zh: '每個人長高的速度都不一樣。', en: 'Everyone grows at their own speed.' },
          middle: {
            zh: '每個小朋友都用自己的速度長大，高矮都可以很健康。家人的基因、吃的食物和多常運動，都會影響你怎麼長大。',
            en: 'Kids grow at their own pace, and tall and short can both be healthy. Your family\'s genes, your food and how much you move all play a part.',
          },
          big: {
            zh: '醫生在健康檢查時，用生長曲線圖看小朋友一年一年怎麼長大。女生和男生用不同的圖，因為他們長大的方式和速度不一樣。2 到 20 歲的小朋友和青少年用同一套圖。',
            en: 'At checkups, doctors use growth charts to see how a child grows over time. Girls and boys have different charts, because they grow in different patterns and at different rates. One set of charts covers children and teens aged 2 to 20.',
          },
        },
      },
    ],
    deeper: {
      focus: 'hormone',
      source: GROWTH_HORMONE,
      text: {
        zh: '腦下垂體不是自己決定什麼時候放出生長激素。大腦裡有個地方叫下視丘，會送出訊號叫它放出，或叫它停下來。',
        en: 'The pituitary gland doesn\'t decide by itself when to release growth hormone. A part of the brain called the hypothalamus sends signals that tell it to release the hormone or to stop.',
      },
    },
    quiz: {
      question: { zh: '每個小朋友長高的速度都一樣嗎？', en: 'Do all kids grow at the same speed?' },
      answers: [
        { zh: '不一樣，每個人都有自己的速度', en: 'No, everyone grows at their own speed' },
        { zh: '一樣，大家都一樣快', en: 'Yes, everyone grows just as fast' },
      ],
      correct: 0,
    },
  },
  {
    id: 'fingerprints',
    category: 'body',
    title: { zh: '指紋', en: 'Fingerprints' },
    scene: 'fingerprints',
    facts: [
      {
        focus: 'ridges',
        source: FINGERPRINTS,
        text: {
          little: { zh: '手指尖有細細彎彎的線條。', en: 'Your fingertips have tiny curvy lines.' },
          middle: {
            zh: '指紋是手指尖上一條條凸起的紋路。它們可能讓手指更能感覺到東西。',
            en: 'Fingerprints are patterns of raised lines, called ridges, on your fingertips. They probably help your fingers feel things.',
          },
          big: {
            zh: '指紋有三種主要的樣子：箕形紋、斗形紋和弧形紋。手掌和腳底也有這種紋路。科學家還不確定它們的用處，但它們可能讓皮膚對觸摸更敏感。',
            en: 'Fingerprint ridges make three main patterns: loops, whorls and arches. Your palms and the soles of your feet have ridges too. Scientists are not sure what they are for, but they probably make skin more sensitive to touch.',
          },
        },
      },
      {
        focus: 'unique',
        source: FINGERPRINTS,
        text: {
          little: { zh: '每個人的指紋都不一樣。', en: 'Everyone has different fingerprints.' },
          middle: {
            zh: '世界上每個人的指紋都和別人不一樣。連長得一模一樣的雙胞胎，指紋也不一樣。',
            en: 'Your fingerprints are different from everyone else\'s. Even twins who look exactly alike have different fingerprints.',
          },
          big: {
            zh: '同卵雙胞胎有一樣的 DNA，就是細胞裡的說明書，可是指紋還是不一樣。因為每個人的指紋都獨一無二，很久以來，人們就用指紋來認人。',
            en: 'Identical twins have the same DNA, the instructions inside their cells, but they still have different fingerprints. Because each person\'s prints are unique, people have long used them to tell who is who.',
          },
        },
      },
      {
        focus: 'before',
        source: FINGERPRINTS,
        text: {
          little: { zh: '你出生前就有指紋了。', en: 'You had fingerprints before you were born.' },
          middle: {
            zh: '寶寶出生前，指紋就長好了。你的指紋一輩子都不會變。',
            en: 'Fingerprints form before a baby is born. Yours will stay the same your whole life.',
          },
          big: {
            zh: '寶寶在媽媽肚子裡第三個月，指紋就開始長，到第六個月就長好了。之後，指紋的樣子一輩子都不會變。',
            en: 'Fingerprint ridges start to form in the third month before a baby is born, and they are finished by the sixth month. After that, the pattern stays the same for life.',
          },
        },
      },
    ],
    deeper: {
      focus: 'unique',
      source: FINGERPRINTS,
      text: {
        zh: '指紋紋路的大小、形狀和間距，似乎受到好幾個基因影響。負責長出皮膚各層和下面肌肉、脂肪、血管的基因，也可能有關係。科學家對指紋怎麼形成，知道的還很少。',
        en: 'Several genes seem to shape the size, shape and spacing of fingerprint ridges. Genes that build the layers of skin, and the muscles, fat and blood vessels beneath, may play a part. Scientists still know surprisingly little about it.',
      },
    },
    quiz: {
      question: { zh: '雙胞胎的指紋一樣嗎？', en: 'Do twins have the same fingerprints?' },
      answers: [
        { zh: '不一樣', en: 'No, they are different' },
        { zh: '一模一樣', en: 'Yes, exactly the same' },
      ],
      correct: 0,
    },
  },
  {
    id: 'belly-button',
    category: 'body',
    title: { zh: '肚臍', en: 'Belly button' },
    scene: 'belly-button',
    facts: [
      {
        focus: 'cord',
        source: UMBILICAL_CORD,
        text: {
          little: { zh: '出生前，有條管子送食物給你。', en: 'Before you were born, a cord brought you food.' },
          middle: {
            zh: '你出生前，肚子上連著一條管子，叫做臍帶。它把氧氣和養分送給你。',
            en: 'Before you were born, a tube called the umbilical cord was joined to your tummy. It brought you oxygen and food.',
          },
          big: {
            zh: '出生前，臍帶是一條軟軟的管子，像寶寶的生命線。它把氧氣和養分送給寶寶，也把廢物帶走。臍帶連著的地方，就是以後的肚臍。',
            en: 'Before birth, the umbilical cord is a bendy, tube-like lifeline. It lets oxygen and nutrients flow to the baby and carries waste away. The spot where it joins the baby later becomes the belly button.',
          },
        },
      },
      {
        focus: 'cut',
        source: UMBILICAL_CORD,
        text: {
          little: { zh: '剪臍帶一點也不痛。', en: 'Cutting the cord does not hurt.' },
          middle: {
            zh: '寶寶出生後，臍帶會被剪掉。臍帶裡沒有神經，所以不會痛。',
            en: 'After a baby is born, the cord is cut. The cord has no nerves, so it does not hurt.',
          },
          big: {
            zh: '剪掉臍帶以後，會留下一小段。它會慢慢變乾，通常在出生後一到三週自己掉下來。留下來的，就是你的肚臍。',
            en: 'After the cord is cut, a small stump is left. It dries up and usually falls off by itself one to three weeks after birth. What is left is your belly button.',
          },
        },
      },
      {
        focus: 'shape',
        source: NAVEL,
        text: {
          little: { zh: '有的肚臍凹進去，有的凸出來。', en: 'Some belly buttons go in, and some poke out.' },
          middle: {
            zh: '肚臍是臍帶留下的疤。有的人的肚臍凹進去，有的人的凸出來。',
            en: 'Your belly button is a scar left by the umbilical cord. Some people have an "innie" and some have an "outie".',
          },
          big: {
            zh: '肚臍是臍帶留下的疤，有凹的，也有凸的。洗澡時，用肥皂和水輕輕洗肚臍，再沖乾淨、擦乾，病菌就不容易住進去。',
            en: 'Your belly button, or navel, is a scar left by the umbilical cord, and it can be an "innie" or an "outie". At bath time, wash it gently with soap and water, then rinse and dry it well to keep germs out.',
          },
        },
      },
    ],
    deeper: {
      focus: 'cord',
      source: UMBILICAL_CORD,
      text: {
        zh: '臍帶看起來像一條有螺旋的粗繩子，會長到大約 50 到 60 公分長。這些螺旋讓臍帶更強壯，寶寶長大時也不容易被壓扁。',
        en: 'The umbilical cord looks like a thick, coiled rope, and it grows to about 50 to 60 centimetres long. The coils make it stronger and help stop it getting squashed as the baby grows.',
      },
    },
    quiz: {
      question: { zh: '出生前，臍帶送什麼給寶寶？', en: 'What did the umbilical cord bring a baby before birth?' },
      answers: [
        { zh: '氧氣和養分', en: 'Oxygen and food' },
        { zh: '玩具和音樂', en: 'Toys and music' },
      ],
      correct: 0,
    },
  },
  {
    id: 'numb',
    category: 'body',
    title: { zh: '手腳為什麼會麻？', en: 'Why do your hands and feet go numb?' },
    scene: 'numb',
    facts: [
      {
        focus: 'squeeze',
        source: FOOT_ASLEEP,
        text: {
          little: { zh: '壓著腳，神經就傳不出訊息。', en: 'Sitting on your foot squashes its nerves.' },
          middle: {
            zh: '坐在腳上，會壓扁腳裡的神經。神經沒辦法把訊息傳給大腦，所以腳感覺不到東西。',
            en: 'Sitting on your foot squashes the nerves inside it. They cannot send messages to your brain, so your foot feels nothing.',
          },
          big: {
            zh: '坐著壓住腳時，腳裡的神經暫時被壓扁。神經就沒辦法正常把訊息送回大腦。就像電話那頭掛斷了，大腦說「喂」，腳卻沒辦法回答。',
            en: 'When you sit on your foot, the nerves inside are squashed for a while. They cannot send messages back to your brain normally. It is like a phone call where your brain says hello, but your foot cannot answer.',
          },
        },
      },
      {
        focus: 'tingle',
        source: FOOT_ASLEEP,
        text: {
          little: { zh: '站起來以後，腳會刺刺麻麻。', en: 'When you stand up, your foot feels tingly.' },
          middle: {
            zh: '不再壓著腳，感覺很快就回來了。回來的時候會刺刺麻麻，像很多小針在扎。',
            en: 'When the squeezing stops, the feeling soon comes back. It may feel tingly, like pins and needles.',
          },
          big: {
            zh: '神經不再被壓住，就能重新和大腦連上線。連線恢復時會刺刺的，甚至有點痛，叫做「針刺感」。這種感覺很快就會消失，也不會傷害身體。',
            en: 'Once the nerves are not squashed, they connect with your brain again. That can feel tingly or even a little painful, like pins and needles. It goes away quickly and will not hurt your body.',
          },
        },
      },
      {
        focus: 'move',
        source: PARESTHESIA,
        text: {
          little: { zh: '手腳麻了，就換個姿勢動一動。', en: 'When a hand or foot falls asleep, move around.' },
          middle: {
            zh: '手腳發麻通常沒關係，只是在提醒你換個姿勢。動一動、伸一伸，麻麻的感覺就會過去。',
            en: 'A numb hand or foot is usually harmless, a sign to change position. Stretch and move, and the feeling returns to normal.',
          },
          big: {
            zh: '這種刺刺麻麻的感覺，醫生叫它「感覺異常」。大多是姿勢壓到神經或血管，例如坐著壓住腳，或壓著手睡覺。如果常常沒原因就發麻，或者一直不消失，要告訴大人並看醫生。',
            en: 'Doctors call this tingly, numb feeling paresthesia. It usually comes from a position that presses on a nerve or blood vessel, like sitting on your foot or sleeping on your hand. If it happens often for no reason, or will not go away, tell a grown-up and see a doctor.',
          },
        },
      },
    ],
    deeper: {
      focus: 'move',
      source: PARESTHESIA,
      text: {
        zh: '手肘撞到東西時，可能會有像觸電一樣的刺麻感。大家說這是撞到「麻筋」，其實是撞到經過手肘的尺神經。',
        en: 'Bumping your elbow can give you a sharp, tingly, shock-like feeling. People call this hitting your funny bone, but it is really your ulnar nerve.',
      },
    },
    quiz: {
      question: { zh: '坐在腳上以後，腳為什麼會麻？', en: 'Why does your foot go numb after you sit on it?' },
      answers: [
        { zh: '腳裡的神經被壓住了', en: 'Its nerves get squashed' },
        { zh: '腳睡著了在做夢', en: 'Your foot is dreaming' },
        { zh: '腳變得太冷了', en: 'Your foot gets too cold' },
      ],
      correct: 0,
    },
  },
  {
    id: 'fruit-veg',
    category: 'body',
    title: { zh: '為什麼要吃蔬菜水果？', en: 'Why eat vegetables and fruit?' },
    scene: 'fruit-veg',
    facts: [
      {
        focus: 'colours',
        source: FRUITVEG_HPA_COLOURS,
        text: {
          little: { zh: '不同顏色的蔬果，有不同的好東西。', en: 'Different coloured fruit and veg give different good things.' },
          middle: {
            zh: '蔬菜水果有很多維生素和礦物質。不同顏色的蔬果，有不同的好東西。',
            en: 'Vegetables and fruit have lots of vitamins and minerals. Different colours give you different good things.',
          },
          big: {
            zh: '蔬菜水果有維生素、礦物質，還有叫做植化素的好東西。不同顏色的蔬果，植化素也不一樣。它們能幫身體提升抵抗力。',
            en: 'Vegetables and fruit have vitamins, minerals and good things called phytochemicals. Fruit and veg of different colours have different ones. They help your body fight off germs.',
          },
        },
      },
      {
        focus: 'gut',
        source: FRUITVEG_FIBRE_MEDLINE,
        text: {
          little: { zh: '蔬果的纖維，幫你順利便便。', en: 'Fibre in fruit and veg helps you poop.' },
          middle: {
            zh: '蔬菜水果裡有纖維。纖維幫食物在肚子裡往前走，便便比較順。',
            en: 'Vegetables and fruit have fibre. Fibre helps food move along inside you, so pooping is easier.',
          },
          big: {
            zh: '蔬菜、水果和穀類裡都有膳食纖維，能幫助消化，比較不容易便祕。有一種纖維會讓便便變多，也幫食物更快通過胃和腸子。',
            en: 'Vegetables, fruit and grains have fibre, which helps digestion and helps stop constipation. One kind of fibre adds bulk to your poop and helps food move faster through your stomach and gut.',
          },
        },
      },
      {
        focus: 'plate',
        source: FRUITVEG_HPA_PLATE,
        text: {
          little: { zh: '每一餐都吃一點蔬菜和水果。', en: 'Have some vegetables and fruit at every meal.' },
          middle: {
            zh: '「我的餐盤」說：每餐水果拳頭大。菜要比水果多一點。',
            en: 'My Plate says: at every meal, have fruit as big as your fist. Have a bit more veg than fruit.',
          },
          big: {
            zh: '國民健康署的「我的餐盤」，用口訣教我們每餐怎麼吃。每餐水果拳頭大，菜比水果多一點。飯跟蔬菜一樣多，各種食物都吃一些。',
            en: "Taiwan's Health Promotion Administration made My Plate, with short rhymes for every meal. Have fruit as big as your fist, and a bit more veg than fruit. Have as much veg as rice, and some of each kind of food.",
          },
        },
      },
    ],
    deeper: {
      focus: 'colours',
      source: FRUITVEG_HPA_COLOURS,
      text: {
        zh: '植化素是植物天然的顏色和氣味的主要來源。我們的身體不會自己做植化素，所以要從各種食物裡吃到。',
        en: 'Phytochemicals give plants most of their natural colours and smells. Our bodies cannot make them, so we get them from many kinds of food.',
      },
    },
    quiz: {
      question: { zh: '蔬果裡的什麼，幫你順利便便？', en: 'What in fruit and veg helps you poop?' },
      answers: [
        { zh: '纖維', en: 'Fibre' },
        { zh: '鹽', en: 'Salt' },
        { zh: '冰塊', en: 'Ice' },
      ],
      correct: 0,
    },
  },
]
