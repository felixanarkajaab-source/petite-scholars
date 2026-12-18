// =========================================================================
    // 100% EXACT ORIGINAL WEBSITE MEDIA & CONTENT MAPPING
    // =========================================================================
    const SITE_ORIGIN = "https://deeppink-sheep-779741.hostingersite.com";

    const MEDIA = {
      hero: {
        webm: `${SITE_ORIGIN}/media/hero.webm`,
        mp4: `${SITE_ORIGIN}/media/hero.mp4`,
        poster: `${SITE_ORIGIN}/media/hero-poster.jpg`
      },
      logos: {
        primarySvg: `${SITE_ORIGIN}/logos/primary-school-logo.svg`,
        mainSvg: `${SITE_ORIGIN}/logos/main-logo.svg`,
        earlyYears: `${SITE_ORIGIN}/logos/early-years.webp`,
        primarySchool: `${SITE_ORIGIN}/logos/primary-school.webp`,
        redwood: `${SITE_ORIGIN}/brand/the-redwood-connection.svg`
      },
      mascot: {
        graduate: `${SITE_ORIGIN}/mascot/bear-graduate.webp`,
        lean: `${SITE_ORIGIN}/mascot/bear-lean.webp`,
        pencil: `${SITE_ORIGIN}/mascot/bear-pencil.webp`,
        point: `${SITE_ORIGIN}/mascot/bear-point.webp`,
        shrug: `${SITE_ORIGIN}/mascot/bear-shrug.webp`,
        think: `${SITE_ORIGIN}/mascot/bear-think.webp`,
        thumbs: `${SITE_ORIGIN}/mascot/bear-thumbs.webp`,
        walkCycle: `${SITE_ORIGIN}/mascot/bear-walk-cycle.webp`,
        walkLoop: `${SITE_ORIGIN}/mascot/bear-walk-loop.webp`
      },
      graduation: [
        {
          title: "Year 6 Graduation Highlight Film",
          mp4: `${SITE_ORIGIN}/media/parents/graduation-highlight.mp4`,
          poster: `${SITE_ORIGIN}/media/parents/graduation-highlight.jpg`
        },
        {
          title: "Graduation Behind-the-Scenes",
          mp4: `${SITE_ORIGIN}/media/parents/graduation-bts.mp4`,
          poster: `${SITE_ORIGIN}/media/parents/graduation-bts.jpg`
        }
      ]
    };

    const pUrl = (file) => `${SITE_ORIGIN}/photos/${file}`;

    const FAMLY_TOUR_URL = "https://app.famly.co/#/inquiry?institutionId=f98f8e82-262a-47cd-b53c-1354543bec1a&hmac=0cb772b28951d381a9e65ffee498d1de4511284268b7cb7cc8716a7aafd4d8c9&locale=en_GB";
    const WHATSAPP_URL = "https://wa.me/233201896017?text=Hello%20Petits%20Scholars%20admissions%2C%20I%27d%20like%20to%20ask%20about%20a%20place%20for%20my%20child.";

    // All 6 Inside Petits chapters with their exact 3 original photographs per chapter (18 photos total)
    const GALLERY_CHAPTERS = [
      {
        num: "01",
        time: "7:45 · Chapter 1",
        title: "Every morning starts with a name",
        copy: "Children arrive to a campus small enough that every adult in it knows who they are. It is a small thing, and it decides how the rest of the day goes.",
        photos: [pUrl("gallery-arrival.jpg"), pUrl("gallery-arrival-clap.jpg"), pUrl("gallery-arrival-walk.jpg")],
        caption: "Morning arrival at our Airport Residential Area campus gate"
      },
      {
        num: "02",
        time: "9:00 · Chapter 2",
        title: "Where learning still looks like play",
        copy: "In Early Years the floor is the classroom. Sand, water and blocks are how young children meet volume, balance and negotiation.",
        photos: [pUrl("gallery-sand.jpg"), pUrl("gallery-ball-pit.jpg"), pUrl("gallery-toy-boxes.jpg")],
        caption: "Sand, sensory play and Practical Life discovery in Early Years"
      },
      {
        num: "03",
        time: "10:30 · Chapter 3",
        title: "Small classes where every child is seen",
        copy: "Cambridge Primary, taught in groups small enough that every child is asked something every lesson.",
        photos: [pUrl("gallery-classroom.jpg"), pUrl("gallery-hands-up.jpg"), pUrl("gallery-group-talk.jpg")],
        caption: "Focused small-group discussion and active participation in Cambridge Primary"
      },
      {
        num: "04",
        time: "13:15 · Chapter 4",
        title: "Hands on, sleeves up",
        copy: "Science you can spill, food you can burn, robots that do not work the first time. The lessons that stay are the ones that went wrong once.",
        photos: [pUrl("gallery-science.jpg"), pUrl("gallery-model.jpg"), pUrl("gallery-anatomy.jpg")],
        caption: "Hands-on science experiments, models and anatomy discovery"
      },
      {
        num: "05",
        time: "14:30 · Chapter 5",
        title: "An afternoon of other languages",
        copy: "Music, ballet, textiles and paint. Not enrichment bolted on at the end, but timetabled hours with specialist teachers.",
        photos: [pUrl("ballet-group.jpg"), pUrl("gallery-easels.jpg"), pUrl("gallery-textiles.jpg")],
        caption: "Ballet, painting easels and textiles with specialist teachers"
      },
      {
        num: "06",
        time: "15:45 · Chapter 6",
        title: "Then, properly outside",
        copy: "Sport, clubs and the climbing frame. Children leave tired in the way children are supposed to be tired.",
        photos: [pUrl("gallery-football.jpg"), pUrl("gallery-climbing.jpg"), pUrl("gallery-ropes.jpg")],
        caption: "Football, climbing frames and outdoor ropes at the end of the day"
      }
    ];

    // All 4 Parent Voices films with exact original preview .mp4, full .mp4, poster .jpg, chapters & verbatim timestamped transcripts
    const PARENT_VOICES = [
      {
        num: "01",
        title: "The first week, and every day since",
        duration: "2:25",
        quote: "“I'll never forget the first week of school.”",
        parent: "Lady Julia Konadu Osam, mother of Charles (CJ), Class 2",
        poster: `${SITE_ORIGIN}/media/parents/osam-first-days.jpg`,
        previewVideo: `${SITE_ORIGIN}/media/parents/osam-first-days-preview.mp4`,
        fullVideo: `${SITE_ORIGIN}/media/parents/osam-first-days.mp4`,
        chapters: [
          { time: "0:03", sec: 3, label: "Meet the Osams" },
          { time: "0:21", sec: 21, label: "Amelia Earhart" },
          { time: "0:51", sec: 51, label: "Starting at two" },
          { time: "1:44", sec: 104, label: "A typical day" }
        ],
        lines: [
          { time: "0:03", sec: 3, text: "Hello, I am Lady Julia Konadu Osam. I am a parent of Petits Scholars and my son is Charles, CJ Osam." },
          { time: "0:12", sec: 12, text: "My son is in Class 2, and I'll never forget the first week of school." },
          { time: "0:21", sec: 21, text: "He came home so excited and told me about a story he read about Amelia Earhart." },
          { time: "0:27", sec: 27, text: "And I was so surprised about what he was able to tell me from start to finish." },
          { time: "0:32", sec: 32, text: "Quite honestly, I couldn't believe. I thought maybe he was joking." },
          { time: "0:36", sec: 36, text: "And actually, probably about a couple weeks ago, they did a project on Amelia Earhart." },
          { time: "0:41", sec: 41, text: "And he was quite excited, but that was very surprising for me." },
          { time: "0:44", sec: 44, text: "He was able to come home within the first week and recite what he had learned about Amelia Earhart." },
          { time: "0:51", sec: 51, text: "I have so many fond memories, but I'll start with when I brought my son at the age of two." },
          { time: "1:02", sec: 62, text: "You know, as a parent, it's always bittersweet to see your child go through certain phases." },
          { time: "1:08", sec: 68, text: "So it was a big deal to us for him to start school. I believe it was Tweenie or Tiny, at the age of two." },
          { time: "1:15", sec: 75, text: "I was nervous, I was a bit emotional, but as soon as we walked through the gates of Petits Scholars," },
          { time: "1:21", sec: 81, text: "the way they welcomed me, the teachers, I'll never forget Miss Monica, they were just so nurturing." },
          { time: "1:28", sec: 88, text: "They made my child feel like he was their own. So many different memories." },
          { time: "1:36", sec: 96, text: "I mean, even at Reception, Miss Jenny. It's an experience, I must say." },
          { time: "1:44", sec: 104, text: "A typical day at Petits: on our way to school, we're saying our words of affirmation." },
          { time: "1:51", sec: 111, text: "I'm a child of God. I am confident. I am smart. I am kind. I can do great things." },
          { time: "1:58", sec: 118, text: "He loves his snack time. He loves his play time after lunch time." },
          { time: "2:06", sec: 126, text: "And then, of course, doing after-school activities too, as well." },
          { time: "2:09", sec: 129, text: "And picking him up, it's a joy to be able to find out how his day was," },
          { time: "2:13", sec: 133, text: "and he's able to recite everything for me, from morning to the time school closes." }
        ]
      },
      {
        num: "02",
        title: "Now they wake us up for school",
        duration: "1:05",
        quote: "“Now the children were waking us up and pushing us that it's time for school.”",
        parent: "Calista Darko O'Kell and Liam O'Kell, parents of four",
        poster: `${SITE_ORIGIN}/media/parents/okell-family.jpg`,
        previewVideo: `${SITE_ORIGIN}/media/parents/okell-family-preview.mp4`,
        fullVideo: `${SITE_ORIGIN}/media/parents/okell-family.mp4`,
        chapters: [
          { time: "0:07", sec: 7, label: "Meet the O'Kells" },
          { time: "0:16", sec: 16, label: "The biggest shift" },
          { time: "0:47", sec: 47, label: "Confidence" }
        ],
        lines: [
          { time: "0:07", sec: 7, text: "My name is Calista Darko O'Kell." },
          { time: "0:10", sec: 10, text: "My name is Liam O'Kell." },
          { time: "0:12", sec: 12, text: "And we have four children here at Petits Scholars." },
          { time: "0:16", sec: 16, text: "I think the biggest difference for us was a transition from we having to wake the children up in the morning, and prompting them and urging them and encouraging them to come to school," },
          { time: "0:32", sec: 32, text: "to reversing, and now the children were waking us up and pushing us that it's time for school. Come on Mommy and Daddy, we don't want to be late, we want to get to school." },
          { time: "0:40", sec: 40, text: "So it went away from being a hindrance to something that they were looking forward to. So I think that was the biggest shift for us." },
          { time: "0:47", sec: 47, text: "Yeah, I would say confidence and independence." },
          { time: "0:56", sec: 56, text: "Yeah, 100%. Much more confident in what they're doing, and happiness as well." }
        ]
      },
      {
        num: "03",
        title: "We were looking for a school. We found a community.",
        duration: "4:20",
        quote: "“We were looking for a school, but we found a community.”",
        parent: "Magarita and her two children, a Petits family for almost ten years",
        poster: `${SITE_ORIGIN}/media/parents/magarita-family.jpg`,
        previewVideo: `${SITE_ORIGIN}/media/parents/magarita-family-preview.mp4`,
        fullVideo: `${SITE_ORIGIN}/media/parents/magarita-family.mp4`,
        chapters: [
          { time: "0:03", sec: 3, label: "Ten years ago" },
          { time: "0:43", sec: 43, label: "Small classes" },
          { time: "0:57", sec: 57, label: "Confidence" },
          { time: "1:43", sec: 103, label: "Beyond textbooks" },
          { time: "2:12", sec: 132, label: "Entrepreneur skills" },
          { time: "2:38", sec: 158, label: "The internship" },
          { time: "3:13", sec: 193, label: "Thank you" }
        ],
        lines: [
          { time: "0:03", sec: 3, text: "Almost ten years ago, this story began when we enrolled our son at Petits Scholars." },
          { time: "0:10", sec: 10, text: "We were looking for a school, but we found a community." },
          { time: "0:16", sec: 16, text: "In fact, this is not a marketing video. In fact, Petits Scholars has no idea we're making this." },
          { time: "0:29", sec: 29, text: "This is a surprise video from a grateful parent and two grateful students, with so much to say, and only a few minutes to say it." },
          { time: "0:43", sec: 43, text: "First, small class sizes. Because the school is small, we are all known, we are all encouraged, we are all loved, we are all given the opportunity to contribute and shine." },
          { time: "0:57", sec: 57, text: "Secondly, building confidence in students. Here, the school organised several events during the year, where the students have countless opportunities to perform and speak in front of the audience." },
          { time: "1:22", sec: 82, text: "One of these is that I was MC. These activities increased my confidence in and outside the school." },
          { time: "1:43", sec: 103, text: "Three: learning here goes far beyond textbooks." },
          { time: "1:53", sec: 113, text: "Yes, I've been training for first aid, and it's really nice to know that one day I'm going to be saving a lot of lives. That is education with purpose." },
          { time: "2:12", sec: 132, text: "Number four: entrepreneur skills." },
          { time: "2:16", sec: 136, text: "What I've been learning is business, and right now I have a business called Coconut Life. I learnt about investment, marketing, production, budgeting, and what it takes to turn an idea into reality." },
          { time: "2:38", sec: 158, text: "I really want to tell you about where I went for my internship programme. I went to PassionAir, where I learned all about tech logs and brief pilots, and all those things." },
          { time: "3:13", sec: 193, text: "Now, the big question: who made this possible? The answer is, drum roll please: Miss Elaine, the principal." },
          { time: "3:27", sec: 207, text: "With kindness, honesty, perseverance, creativity, passion, and so much love. All for believing in our children." },
          { time: "3:43", sec: 223, text: "Thank you for all the love, support, encouragement, and everything that you did during these almost ten years. We will be always grateful with you all. Thanks." }
        ]
      },
      {
        num: "04",
        title: "What lights him up",
        duration: "1:09",
        quote: "“I would highly recommend to any parent to bring their child to Petits Scholars. It's done wonders for my child.”",
        parent: "Lady Julia Konadu Osam, mother of Charles (CJ), Class 2",
        poster: `${SITE_ORIGIN}/media/parents/osam-what-lights-him-up.jpg`,
        previewVideo: `${SITE_ORIGIN}/media/parents/osam-what-lights-him-up-preview.mp4`,
        fullVideo: `${SITE_ORIGIN}/media/parents/osam-what-lights-him-up.mp4`,
        chapters: [
          { time: "0:08", sec: 8, label: "His friends" },
          { time: "0:31", sec: 31, label: "Understanding your child" },
          { time: "0:50", sec: 50, label: "Her recommendation" }
        ],
        lines: [
          { time: "0:08", sec: 8, text: "When my child talks about school, what lights him up? His friends. You know, my son is one that's very caring." },
          { time: "0:15", sec: 15, text: "So he lets me know if someone was not able to come to school because they're not feeling well, or he did something that he was able to achieve, Dojo points." },
          { time: "0:24", sec: 24, text: "He gets so happy when he's able to achieve something in class." },
          { time: "0:31", sec: 31, text: "And love the fact how the principal, the owners of the school, they take time to not only understand you, but your child, any issues that you may have." },
          { time: "0:42", sec: 42, text: "They want to know, they want to help resolve it. The teachers too, as well." },
          { time: "0:46", sec: 46, text: "So it's an experience that's definitely worthwhile, that you'd want to be a part of." },
          { time: "0:50", sec: 50, text: "I would highly recommend to any parent to bring their child to Petits Scholars. It's done wonders for me." },
          { time: "0:57", sec: 57, text: "So I'd want anyone else to have that same experience as well. And more importantly, wonders for my child." }
        ]
      }
    ];

    // All 9 Verbatim Pull-Quotes on /parents/ wired to exact film & timestamp
    const PARENT_QUOTES_9 = [
      { heading: "It feels like a community.", quote: "“We were looking for a school, but we found a community.”", author: "MAGARITA, A PETITS PARENT FOR ALMOST TEN YEARS", timeLabel: "0:10", filmIdx: 2, sec: 10 },
      { heading: "My child is known here.", quote: "“The principal, the owners of the school, they take time to not only understand you, but your child, any issues that you may have. They want to know, they want to help resolve it.”", author: "LADY JULIA KONADU OSAM, MOTHER OF CJ, CLASS 2", timeLabel: "0:31", filmIdx: 3, sec: 31 },
      { heading: "They can't wait to get to school.", quote: "“Now the children were waking us up and pushing us that it's time for school. Come on Mommy and Daddy, we don't want to be late, we want to get to school.”", author: "CALISTA DARKO O'KELL AND LIAM O'KELL, PARENTS OF FOUR", timeLabel: "0:32", filmIdx: 1, sec: 32 },
      { heading: "He came home with the whole story.", quote: "“He came home so excited and told me about a story he read about Amelia Earhart. And I was so surprised about what he was able to tell me from start to finish.”", author: "LADY JULIA KONADU OSAM, MOTHER OF CJ, CLASS 2", timeLabel: "0:21", filmIdx: 0, sec: 21 },
      { heading: "They found their voice.", quote: "“Here, the school organised several events during the year, where the students have countless opportunities to perform and speak in front of the audience.”", author: "MAGARITA, A PETITS PARENT FOR ALMOST TEN YEARS", timeLabel: "0:57", filmIdx: 2, sec: 57 },
      { heading: "They prepare them for more than exams.", quote: "“Right now I have a business called Coconut Life. I learnt about investment, marketing, production, budgeting, and what it takes to turn an idea into reality.”", author: "MAGARITA'S DAUGHTER, A PETITS PUPIL", timeLabel: "2:16", filmIdx: 2, sec: 136 },
      { heading: "They made him feel like their own.", quote: "“As soon as we walked through the gates of Petits Scholars, the way they welcomed me, the teachers, I'll never forget Miss Monica, they were just so nurturing. They made my child feel like he was their own.”", author: "LADY JULIA KONADU OSAM, MOTHER OF CJ, CLASS 2", timeLabel: "1:15", filmIdx: 0, sec: 75 },
      { heading: "Confidence and independence.", quote: "“I would say confidence and independence. Much more confident in what they're doing, and happiness as well.”", author: "CALISTA DARKO O'KELL AND LIAM O'KELL, PARENTS OF FOUR", timeLabel: "0:47", filmIdx: 1, sec: 47 },
      { heading: "I know what happens during my child's day.", quote: "“Picking him up, it's a joy to be able to find out how his day was, and he's able to recite everything for me, from morning to the time school closes.”", author: "LADY JULIA KONADU OSAM, MOTHER OF CJ, CLASS 2", timeLabel: "2:09", filmIdx: 0, sec: 129 }
    ];

    // All 9 Family Portraits on /parents/ with exact captions and Watch links
    const FAMILY_PORTRAITS = [
      { name: "The Osam family", alt: "The Osam family seated together on a yellow sofa", img: `${SITE_ORIGIN}/media/parents/families/osam.jpg`, filmIdx: 0 },
      { name: "The O'Kell family", alt: "The O'Kell family, parents and four children together beside sunflowers", img: `${SITE_ORIGIN}/media/parents/families/okell.jpg`, filmIdx: 1 },
      { name: "The Ankomah family", alt: "The Ankomah family seated together on a wooden staircase", img: `${SITE_ORIGIN}/media/parents/families/ankomah.jpg` },
      { name: "The Boateng family", alt: "The Boateng family together in the school playground", img: `${SITE_ORIGIN}/media/parents/families/boateng.jpg` },
      { name: "The Faria family", alt: "The Faria family seated on the grass in front of the playground", img: `${SITE_ORIGIN}/media/parents/families/faria.jpg` },
      { name: "The Ufot family", alt: "The Ufot family portrait in the studio", img: `${SITE_ORIGIN}/media/parents/families/ufot.jpg` },
      { name: "The Lobo family", alt: "The Lobo family standing in front of a carved wooden door", img: `${SITE_ORIGIN}/media/parents/families/lobo.jpg` },
      { name: "Mr Aaron Boateng", alt: "Mr Aaron Boateng with his daughter in the school playground", img: `${SITE_ORIGIN}/media/parents/families/aaron-boateng.jpg` },
      { name: "Maame", alt: "Maame standing with her son in front of a red door", img: `${SITE_ORIGIN}/media/parents/families/maame.jpg` }
    ];

    const SAFEGUARDING_FRAMEWORKS_13 = [
      "Child Protection & Safeguarding",
      "Safer Recruitment & Staff Suitability",
      "Staff Code of Conduct",
      "Visitor & Campus Security",
      "First Aid & Medical Care",
      "Allergy Management",
      "Accident & Incident Reporting",
      "Online Safety & Digital Citizenship",
      "Behaviour & Anti-bullying",
      "Guidance & Counselling",
      "SEN & Additional Learning Needs",
      "Emergency & Evacuation Procedures",
      "Parent Permissions & Consent"
    ];

    const SKILLS_12 = [
      { num: "01", title: "Young First Aid & Emergency Awareness", desc: "Recognising an emergency, calling for help properly and giving basic assistance, including CPR, so a child knows what to do when it matters." },
      { num: "02", title: "Financial Literacy", desc: "What things cost, budgeting, saving and responsible decisions, practised on real projects rather than worksheets." },
      { num: "03", title: "Public Speaking & Confident Communication", desc: "Standing up, being heard and listening well, to audiences that grow from the class to the whole school." },
      { num: "04", title: "Entrepreneurship through Petits-preneur", desc: "From idea to enterprise: a product, a price, a customer, then the revenue and the profit." },
      { num: "05", title: "Etiquette & Personal Responsibility", desc: "Courtesy, good manners and owning your conduct, so children are comfortable and considerate in any company." },
      { num: "06", title: "Digital Citizenship", desc: "Using technology thoughtfully, safely and kindly, and knowing what to do when something online feels wrong." },
      { num: "07", title: "Leadership, Teamwork & Collaboration", desc: "Taking responsibility for a group, and working with others towards something none could reach alone." },
      { num: "08", title: "Independence & Practical Capability", desc: "Doing things for yourself, properly, and the confidence that grows from being trusted to." },
      { num: "09", title: "Problem-Solving & Critical Thinking", desc: "Breaking something difficult into steps, weighing evidence and reaching a reasoned conclusion." },
      { num: "10", title: "Global Citizenship", desc: "Understanding other places and perspectives, and each child's part in a better world." },
      { num: "11", title: "Cycling & Road-Safety Awareness", desc: "Riding confidently and understanding the road, where it is scheduled in the year." },
      { num: "12", title: "Practical Life Skills", desc: "Age-appropriate cooking, cleaning and organisation: the everyday competence adult life quietly depends on." }
    ];

    const FAQS_20 = [
      { id: 1, cat: "Curriculum & Learning", q: "What curriculum does Petits Scholars follow?", a: "Our Early Years children, from Bambino to Reception, learn through purposeful play and Practical Life within the EYFS Framework. From Year 1, pupils follow Cambridge Primary, enriched by the Scholars Skills for Life Curriculum." },
      { id: 2, cat: "Curriculum & Learning", q: "What is the difference between the Early Years and Primary programmes?", a: "Early Years follows the EYFS Framework, with learning through play and Practical Life. Primary follows Cambridge Primary, enriched by the Scholars Skills for Life Curriculum. The two are deliberately distinct. What they share is our whole-school promise: Preparing Children for Life." },
      { id: 3, cat: "Curriculum & Learning", q: "What is the Scholars Skills for Life Curriculum?", a: "Our distinctive Primary programme for developing practical, personal and real-world capabilities alongside strong academics. It includes Young First Aid and emergency awareness, financial literacy, public speaking, entrepreneurship through Petits-preneur, etiquette and personal responsibility, digital citizenship, leadership and teamwork, independence, problem-solving, global citizenship, cycling and road-safety awareness where scheduled, and practical life skills such as cooking, cleaning and organisation." },
      { id: 4, cat: "Curriculum & Learning", q: "How is reading taught?", a: "In Early Years, our Early Readers Programme introduces books, language, phonological awareness and early reading through storytelling, rhyme, phonics, carefully selected books and reading packets. In Primary, Literacy Plus continues it through phonics, DEAR, guided reading, literature, vocabulary development, modelled and shared writing, discussion and public speaking." },
      { id: 5, cat: "Curriculum & Learning", q: "How is pupil progress assessed?", a: "In Early Years, teachers carefully observe each child and understand where they are developmentally. In Primary, assessment is used to improve learning, identify strengths and gaps and set each child's next steps. Academic tracking supports teacher planning, and Personal Success Plans in Upper Primary help pupils and families understand individual priorities and progress." },
      { id: 6, cat: "Admissions", q: "What ages do you accept?", a: "From six months to Year 6 (age 11). Early Years runs from Bambino (6 to 14 months) through Tiny, Tweenie and Preschool to Reception (4 to 5 years). Primary runs from Year 1 to Year 6." },
      { id: 7, cat: "Admissions", q: "How do I book a school tour?", a: "Choose Book a Tour anywhere on this site to open our enquiry form, or message our admissions team on WhatsApp." },
      { id: 8, cat: "Early Years", q: "What is the youngest age Petits accepts?", a: "Six months. Our youngest class, Bambino, is for children from 6 to 14 months." },
      { id: 9, cat: "Early Years", q: "How do children learn in Early Years?", a: "Through purposeful play, exploration, conversation and carefully planned experiences within the EYFS Framework. Play is not a break from learning in Early Years: it is one of the most powerful ways young children learn." },
      { id: 10, cat: "Early Years", q: "What is Practical Life?", a: "Everyday experiences that encourage children to begin doing things for themselves: caring for their belongings, tidying their environment, serving and eating appropriately, dressing, preparing simple foods and taking age-appropriate responsibility. They build coordination, concentration, confidence and independence." },
      { id: 11, cat: "Early Years", q: "How do parents receive updates during the day?", a: "Through our communications app." },
      { id: 12, cat: "School Life", q: "How do parents communicate with the school?", a: "Through our communications app, and by phone or email to the school office." },
      { id: 13, cat: "School Life", q: "Do you provide meals?", a: "Yes. Our menu runs on a two-week cycle of breakfast, morning snack, lunch and afternoon snack: child-friendly, nutritious food with variety across the fortnight, limited fried foods and no processed meats." },
      { id: 14, cat: "School Life", q: "How are food allergies managed?", a: "Every child with a known food allergy has an individual laminated mealtime placemat showing their photograph and relevant allergy information. It is an additional visible safeguard for staff during meals, alongside the school's recorded medical information." },
      { id: 15, cat: "Health, Safeguarding & Wellbeing", q: "Who is the Designated Safeguarding Lead?", a: "The Principal. Safeguarding leadership is supported by the Nursery Academic Coordinator in Early Years and the Primary Supervisor in Primary." },
      { id: 16, cat: "Health, Safeguarding & Wellbeing", q: "What happens if my child becomes unwell at school?", a: "Our teaching staff are trained in basic First Aid, supported by two school nurses working on rotation. Minor injuries and illnesses are assessed and managed at school. Where emergency medical treatment is required, the school activates its emergency medical arrangements and contacts parents as quickly as possible." },
      { id: 17, cat: "Health, Safeguarding & Wellbeing", q: "Can the school administer medication?", a: "We do not routinely administer medication. A limited range of approved basic medication may be given for minor illness, pain or temperature spikes, only where the required parental consent is held and in accordance with school procedure." },
      { id: 18, cat: "Health, Safeguarding & Wellbeing", q: "How are accidents and incidents reported?", a: "Through Famly, with the appropriate details and photographs where relevant, giving parents a clear record and supporting the school's own monitoring and follow-up." },
      { id: 19, cat: "Health, Safeguarding & Wellbeing", q: "Is counselling available?", a: "Yes. The school provides access to guidance and counselling in line with parental permissions and school procedures, alongside pastoral support from teaching and leadership teams." },
      { id: 20, cat: "Health, Safeguarding & Wellbeing", q: "How do I raise a safeguarding concern?", a: "Contact the Principal, our Designated Safeguarding Lead, through the school office by phone or email. If a child is in immediate danger, contact the police or emergency services first." }
    ];

    const STORIES = [
      {
        slug: "from-reluctant-reader-to-bookworm",
        cat: "IN THE CLASSROOM",
        eyebrow: "REAL STORIES · IN THE CLASSROOM",
        title: "From Reluctant Reader to Bookworm",
        subtitle: "Reading is not simply taught here—it is celebrated.",
        meta: "Petits Scholars International · 8 October 2026 · 1 min read",
        img: pUrl("library-browse.jpg"),
        gallery: [pUrl("reading-nook.jpg"), pUrl("facility-library-2.jpg"), pUrl("phonics-carpet.jpg")],
        relatedLabel: "Read more: Literacy Plus",
        relatedRoute: "primary",
        relatedAnchor: "literacy-plus",
        summary: "How small-group guided reading, DEAR time and the right book turned hesitation into pure reading joy.",
        paragraphs: [
          "Reading at Petits Scholars International is never reduced to decoding syllables on a worksheet. Through Literacy Plus, every child meets stories in warm, unhurried reading corners, daily DEAR (Drop Everything and Read) sessions, and small-group guided reading where teachers match books to what genuinely sparks a child's curiosity.",
          "When a child begins the term reluctant to pick up a chapter book, specialist teachers look closely: is it confidence with phonics, stamina, or simply not having met the right author yet? Within weeks of paired discussion, expressive read-alouds and choosing books from our library shelves, reluctant readers start carrying books out to break time.",
          "Reading is not simply taught here—it is celebrated across every year group from Early Readers in Bambino and Preschool to literature circles and public speaking in Year 6."
        ]
      },
      {
        slug: "the-day-year-4-learned-cpr",
        cat: "SCHOLARS SKILLS FOR LIFE",
        eyebrow: "REAL STORIES · SCHOLARS SKILLS FOR LIFE",
        title: "The Day Year 4 Learned CPR",
        subtitle: "Even a child can know what to do when it matters.",
        meta: "Petits Scholars International · 1 October 2026 · 1 min read",
        img: pUrl("cpr-story.jpg"),
        gallery: [pUrl("first-aid.jpg"), pUrl("first-aid-pairs.jpg"), pUrl("first-aid-bandage.jpg")],
        relatedLabel: "Read more: The Scholars Skills for Life Curriculum",
        relatedRoute: "extended",
        relatedAnchor: "skills",
        summary: "Even a child can know what to do when it matters—inside Year 4 Young First Aid and CPR.",
        paragraphs: [
          "A training mannequin rested on the classroom mat. The pupils knew it was a lesson, yet suddenly the question felt very real: what would you actually do if someone needed urgent help?",
          "They learned how to recognise an emergency, call for help clearly and perform basic CPR compressions. There were hesitant first attempts, quiet encouragement and then deep concentration.",
          "Working in pairs with an instructor close by, by the end of the session they had learned something bigger than another classroom topic: even a child can know what to do when it matters.",
          "That is the Scholars Skills for Life Curriculum."
        ]
      },
      {
        slug: "when-mathematics-became-a-business",
        cat: "SCHOLARS SKILLS FOR LIFE",
        eyebrow: "REAL STORIES · SCHOLARS SKILLS FOR LIFE",
        title: "When Mathematics Became a Business",
        subtitle: "Through Petits-preneur, pupils move from idea to enterprise.",
        meta: "Petits Scholars International · 24 September 2026 · 1 min read",
        img: pUrl("financial-literacy.jpg"),
        gallery: [pUrl("pupils-table.jpg"), pUrl("cooking-class.jpg"), pUrl("role-play-shop.jpg")],
        relatedLabel: "Read more: Petits-preneur",
        relatedRoute: "primary",
        relatedAnchor: "petits-preneur",
        summary: "Through Petits-preneur, pupils move from idea to enterprise—where percentages become real decisions.",
        paragraphs: [
          "Through Petits-preneur, pupils move from idea to enterprise. They develop a product or service, consider cost, decide on a price, think about customers, market what they have created and then work out revenue and profit.",
          "Suddenly percentages are not questions in a textbook. They are decisions.",
          "Mathematics, communication, creativity and financial literacy meet in one practical experience—working it out together."
        ]
      }
    ];

    const BEAR_BUILT_IN = {
      "book a tour": {
        answer: "Choose Book a Tour anywhere on this site to open our enquiry form, or message our admissions team on WhatsApp.",
        links: [
          { label: "Book a school tour", tag: "Admissions", route: "admissions", anchor: "book" },
          { label: "How do I book a school tour?", tag: "FAQs", route: "faqs" },
          { label: "Enrol your child — 5-step process", tag: "Admissions", route: "admissions", anchor: "process" }
        ]
      },
      "fees": {
        answer: "Ask admissions for the full fee structure and they will send it over. Payments are arranged directly with the school office, and an online portal is on the way.",
        links: [
          { label: "Fees and making a payment — Request Fee Structure", tag: "Admissions", route: "admissions", anchor: "resources" },
          { label: "Contact Admissions Office", tag: "Contact", route: "contact" }
        ]
      },
      "term dates": {
        answer: "Ask admissions for the term dates and calendar and they will send the whole academic year over.",
        links: [
          { label: "Term dates and calendar", tag: "School life", route: "admissions", anchor: "calendar" },
          { label: "Real Stories: news from school", tag: "Resources", route: "stories" },
          { label: "Clubs and activities", tag: "School life", route: "extended", anchor: "clubs" }
        ]
      },
      "where are you?": {
        answer: "We're on Odoi Kwao Street, Airport Residential Area, Accra. The map on our contact page will open directions for you.",
        links: [
          { label: "Find us on the map", tag: "Visit", route: "contact" },
          { label: "Age and year groups", tag: "Admissions", route: "admissions", anchor: "year-groups" },
          { label: "Where our graduates go", tag: "Learning", route: "alumni" }
        ]
      },
      "clubs": {
        answer: "A full clubs programme each term: robotics, orchestra, gardening, first aid and plenty more.",
        links: [
          { label: "Clubs and activities (13 clubs)", tag: "School life", route: "extended", anchor: "clubs" },
          { label: "Scholars Skills for Life Curriculum", tag: "Extended", route: "extended", anchor: "skills" },
          { label: "Wrap-around care & Student Services", tag: "Services", route: "services" }
        ]
      },
      "careers": {
        answer: "Open posts are listed on our careers page. If nothing is open, you can still register your interest there.",
        links: [
          { label: "Careers at Petits — Register your interest", tag: "Resources", route: "careers" },
          { label: "About Our Educators", tag: "About", route: "about", anchor: "welcome" }
        ]
      }
    };

    // 8-Stage Developmental Narrative Arc (6 Months to 11 Years)
    const JOURNEY_STAGES_8 = [
      {
        age: "6–14 Months",
        stageName: "Bambino",
        framework: "EYFS · Early Years & Nursery",
        headline: "Safe attachment, sensory wonder and unhurried care.",
        narrative: "A child’s very first experience beyond home should feel calm, unhurried and deeply personal. In Bambino, high adult-to-child ratios allow specialist practitioners to mirror your baby’s feeding, sleep and sensory rhythm while introducing song, warmth and gentle discovery.",
        pillars: ["Responsive individual routines", "Sensory floor exploration & music", "Live daily updates & photos on Famly"],
        touchpoint: "Daily parent diary in our communications app",
        img: pUrl("early-years-hero.jpg"),
        route: "early-years",
        placementIdx: 0
      },
      {
        age: "14m–2 Years",
        stageName: "Tiny",
        framework: "EYFS · Purposeful Play",
        headline: "First words, steady footsteps and joyful curiosity.",
        narrative: "As toddlers begin moving and naming their world, Tiny turns physical curiosity into confidence. Low wooden shelves, water trays, rhythm, picture books and warm conversation build early language and balance.",
        pillars: ["Communication & early vocabulary", "Balance, movement & tactile messy play", "Warm social routines alongside peers"],
        touchpoint: "Daily observations & direct teacher messaging",
        img: pUrl("water-tray.jpg"),
        route: "early-years",
        placementIdx: 1
      },
      {
        age: "2–3 Years",
        stageName: "Tweenie",
        framework: "EYFS · Practical Life",
        headline: "The quiet pride of ‘I can do it myself.’",
        narrative: "Practical Life takes centre stage: pouring, tidying belongings, preparing simple foods, serving appropriately and learning to negotiate turns with friends—building coordination, concentration and genuine self-reliance.",
        pillars: ["Practical Life self-care & food prep", "Early Readers storytelling & rhyme", "Emotional vocabulary in calm rooms"],
        touchpoint: "Daily progress notes & developmental observations",
        img: pUrl("practical-life.jpg"),
        route: "early-years",
        placementIdx: 2
      },
      {
        age: "3–4 Years",
        stageName: "Preschool",
        framework: "EYFS · Early Readers",
        headline: "Stories, phonics and imaginative investigation.",
        narrative: "In Preschool, play grows richer and more collaborative. Through our Early Readers Programme, children meet phonological awareness, phonics, curated books and reading packets alongside sand, block engineering and outdoor gardening.",
        pillars: ["Early Readers phonics & reading packets", "Number sense, volume & construction play", "Expressive arts, role-play & outdoor beds"],
        touchpoint: "Observational tracking across all 7 EYFS areas",
        img: pUrl("early-readers.jpg"),
        route: "early-years",
        placementIdx: 3
      },
      {
        age: "4–5 Years",
        stageName: "Reception",
        framework: "EYFS · Primary Readiness",
        headline: "Fluent curiosity, ready for Cambridge Primary.",
        narrative: "Reception bridges the wonder of play-based EYFS and the structure of Primary school. Children read early books with growing independence, reason mathematically, care for their classroom and speak with warmth in front of classmates.",
        pillars: ["Phonetic reading & expressive talk", "Foundational mathematical reasoning", "Social confidence & classroom ownership"],
        touchpoint: "Transition partnership into Year 1",
        img: pUrl("phonics-carpet.jpg"),
        route: "early-years",
        placementIdx: 4
      },
      {
        age: "5–7 Years",
        stageName: "Years 1 & 2",
        framework: "Cambridge Primary · Skills for Life",
        headline: "Strong academic roots and a love of reading.",
        narrative: "From Year 1, pupils begin Cambridge Primary in classes small enough that every child contributes every lesson. Literacy Plus introduces daily DEAR time and guided reading, while the 12-strand Scholars Skills for Life Curriculum begins.",
        pillars: ["Cambridge English, Maths & Science", "Literacy Plus, DEAR & guided reading", "Etiquette, Digital Citizenship & teamwork"],
        touchpoint: "Termly academic & pastoral reviews",
        img: pUrl("literacy-plus.jpg"),
        route: "primary",
        placementIdx: 5
      },
      {
        age: "7–9 Years",
        stageName: "Years 3 & 4",
        framework: "Cambridge Primary · Skills for Life",
        headline: "Sleeves-up enquiry, calm courage and articulate voice.",
        narrative: "Learning stretches beyond textbooks into the science lab, robotics studio, French, Twi and real-world capability: nine-year-olds practise CPR in Young First Aid, run real budgets in Financial Literacy and find their voice in Public Speaking.",
        pillars: ["Hands-on STEAM, Computing & Languages", "Young First Aid, CPR & emergency calm", "Public Speaking & 13 after-school clubs"],
        touchpoint: "Strengths-and-next-steps tracking with families",
        img: pUrl("first-aid-pairs.jpg"),
        route: "primary",
        placementIdx: 7
      },
      {
        age: "9–11 Years",
        stageName: "Years 5 & 6",
        framework: "Cambridge Primary Checkpoint · Graduate Profile",
        headline: "Principled leaders prepared for secondary school and life.",
        narrative: "In Upper Primary, pupils turn original ideas into working ventures through Petits-preneur, co-own their Personal Success Plans, complete Cambridge Primary Checkpoint, and prepare confidently from Year 5 for leading secondary schools in Ghana and abroad.",
        pillars: ["Cambridge Primary Checkpoint mastery", "Petits-preneur enterprise & leadership", "Personal Success Plans & secondary prep"],
        touchpoint: "Individual Personal Success Plans & secondary guidance",
        img: pUrl("robotics-team.jpg"),
        route: "alumni",
        placementIdx: 9
      }
    ];

    // Dual-Lens Interdisciplinary Matrix on /learning/
    const DUAL_LENS_4 = [
      {
        id: "math-enterprise",
        academic: "Cambridge Mathematics",
        lifeSkill: "Financial Literacy & Petits-preneur",
        headline: "When percentages become real business decisions.",
        desc: "Instead of stopping at textbook exercises, pupils apply cost calculation, margins, budgeting and data analysis to design a product, price it fairly, serve real customers and calculate revenue and profit.",
        img: pUrl("financial-literacy.jpg"),
        route: "primary",
        anchor: "petits-preneur"
      },
      {
        id: "english-oracy",
        academic: "Cambridge English & Literature",
        lifeSkill: "Literacy Plus & Public Speaking",
        headline: "Readers who think deeply and speakers who command a room.",
        desc: "Systematic phonics, daily DEAR, small-group guided reading and modelled writing flow directly into debates, assemblies and MC roles—nurturing articulate communicators who listen generously and speak clearly.",
        img: pUrl("reading-nook.jpg"),
        route: "primary",
        anchor: "literacy-plus"
      },
      {
        id: "science-steam",
        academic: "Cambridge Science & Computing",
        lifeSkill: "Problem-Solving, STEAM & Digital Citizenship",
        headline: "Experiments that fail once—and teach resilience for life.",
        desc: "Across our Science Laboratory, STEAM Lab and ICT Suite, children prototype robotics, test hypotheses, weigh evidence and learn thoughtful, ethical technology habits.",
        img: pUrl("robotics.jpg"),
        route: "extended",
        anchor: "project-based-learning"
      },
      {
        id: "humanities-character",
        academic: "Global Perspectives, French & Twi",
        lifeSkill: "Young First Aid, Etiquette & Global Citizenship",
        headline: "Rooted proudly in Accra, fluent across cultures and crises.",
        desc: "Multilingual confidence in English, French and Twi meets calm emergency capability in Young First Aid, road-safety awareness and everyday practical competence.",
        img: pUrl("first-aid-bandage.jpg"),
        route: "extended",
        anchor: "skills"
      }
    ];

    const PAGE_SUBNAVS = {
      "about": [
        ["welcome", "Welcome"], ["guiding-statements", "Vision & Mission"], ["values", "8 Core Values"],
        ["pillars", "4 Pillars"], ["facilities", "15 Facilities"], ["dining", "Dining & App"], ["advisory-board", "People & Network"]
      ],
      "learning": [
        ["schools", "Two Schools"], ["dual-lens", "Academics × Life Skills"], ["enrichment", "Enrichment & SEND"],
        ["approach", "How We Teach"], ["secondary", "Secondary Prep"]
      ],
      "early-years": [
        ["how-we-learn", "Play & Practical Life"], ["words-and-stories", "Early Readers"], ["growing-up", "Primary Readiness"]
      ],
      "primary": [
        ["core", "Cambridge Core"], ["literacy-plus", "Literacy Plus"], ["broad-curriculum", "Specialist Subjects"],
        ["skills-for-life", "Skills for Life"], ["learning-and-progress", "Personal Success Plans"]
      ],
      "admissions": [
        ["process", "5-Step Process"], ["year-groups", "Class Placement Finder"], ["book", "90-Min Tours"],
        ["standard-day", "Standard Day"], ["resources", "Fees & Calendar"]
      ],
      "extended": [
        ["skills", "12 Skills for Life"], ["signature", "Signature Programmes"], ["excursions", "Excursions"],
        ["swimming", "Swimming"], ["clubs", "13 Termly Clubs"]
      ],
      "services": [
        ["counselling", "Counselling"], ["wellness", "Wellness Centre"], ["ride-a-bike", "Ride a Bike"], ["services", "Daily Services"]
      ],
      "alumni": [
        ["profile", "Graduate Profile"], ["preparation", "Secondary Prep"], ["community", "Alumni Community"]
      ]
    };

    const YEAR_GROUPS = [
      { age: "6–14 months", group: "Bambino", stage: "Early Years (EYFS · Practical Life)" },
      { age: "14 months–2 years", group: "Tiny", stage: "Early Years (EYFS · Practical Life)" },
      { age: "2–3 years", group: "Tweenie", stage: "Early Years (EYFS · Practical Life)" },
      { age: "3–4 years", group: "Preschool", stage: "Early Years (EYFS · Practical Life)" },
      { age: "4–5 years", group: "Reception", stage: "Early Years (EYFS · Practical Life)" },
      { age: "5–6 years", group: "Year 1", stage: "Cambridge Primary · Skills for Life" },
      { age: "6–7 years", group: "Year 2", stage: "Cambridge Primary · Skills for Life" },
      { age: "7–8 years", group: "Year 3", stage: "Cambridge Primary · Skills for Life" },
      { age: "8–9 years", group: "Year 4", stage: "Cambridge Primary · Skills for Life" },
      { age: "9–10 years", group: "Year 5", stage: "Cambridge Primary · Skills for Life" },
      { age: "10–11 years", group: "Year 6", stage: "Cambridge Primary · Skills for Life" }
    ];

    // =========================================================================
    // APPLICATION STATE
    // =========================================================================
    const state = {
      route: "home",
      activeStorySlug: "from-reluctant-reader-to-bookworm",
      journeyIdx: 2,
      lensIdx: 0,
      placementIdx: 3,
      galleryIdx: 0,
      galleryMode: "stage",
      voiceIdx: 0,
      skillIdx: 0,
      faqCategory: "All",
      openFaqs: { 1: true },
      heroVideoPaused: false,
      bearActiveIdx: 0,
      lightboxList: [],
      lightboxIdx: 0,
      a11y: {
        fontSize: "16px",
        contrast: false,
        reduceMotion: false,
        underline: false
      }
    };

    const ROUTE_META = {
      "home": { title: "Home", parent: null },
      "about": { title: "About Us", parent: null },
      "learning": { title: "Curriculum & Learning", parent: null },
      "early-years": { title: "Early Years (6m – 5y)", parent: { route: "learning", label: "Learning" } },
      "primary": { title: "Cambridge Primary (Years 1 – 6)", parent: { route: "learning", label: "Learning" } },
      "send-inclusion": { title: "SEND & Inclusion", parent: { route: "learning", label: "Learning" } },
      "admissions": { title: "Admissions & Tours", parent: null },
      "extended": { title: "Extended Learning & Clubs", parent: null },
      "services": { title: "Student Services", parent: null },
      "alumni": { title: "Alumni & Secondary Prep", parent: null },
      "faqs": { title: "FAQs for Parents", parent: null },
      "contact": { title: "Contact & Visit Us", parent: null },
      "safeguarding": { title: "Safeguarding & Wellbeing", parent: { route: "about", label: "About" } },
      "careers": { title: "Careers at Petits", parent: { route: "about", label: "About" } },
      "business-network": { title: "Parent Business Network", parent: { route: "about", label: "About" } },
      "menu": { title: "School Meals", parent: { route: "services", label: "Services" } },
      "parents": { title: "Why Parents Choose Petits", parent: { route: "admissions", label: "Admissions" } },
      "stories": { title: "Real Stories", parent: null },
      "story-detail": { title: "Story", parent: { route: "stories", label: "Real Stories" } }
    };

    // =========================================================================
    // SHARED UI PARTIALS
    // =========================================================================
    function renderBreadcrumbBar() {
      const meta = ROUTE_META[state.route];
      if (!meta || state.route === "home") return "";
      const subnav = PAGE_SUBNAVS[state.route] || [];
      return `
        <nav aria-label="Breadcrumb and Page Sections" class="bg-[#FBFAF7]/95 backdrop-blur-md border-b border-[#EDEBE3] px-4 sm:px-6 lg:px-8 py-2.5 sticky top-[82px] z-30 shadow-sm">
          <div class="max-w-7xl mx-auto flex items-center justify-between gap-4 text-xs text-[#5A2A2D]">
            <div class="flex items-center gap-2 shrink-0">
              <a href="#/" data-route="home" class="nav-link hover:text-[#6A0C15] font-medium">Home</a>
              <span class="opacity-50">/</span>
              ${meta.parent ? `
                <a href="#/${meta.parent.route}" data-route="${meta.parent.route}" class="nav-link hover:text-[#6A0C15] font-medium">${meta.parent.label}</a>
                <span class="opacity-50">/</span>
              ` : ""}
              <span class="text-[#6A0C15] font-semibold">${meta.title}</span>
            </div>
            ${subnav.length ? `
              <div class="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
                ${subnav.map(([anc, lbl]) => `
                  <a href="#/${state.route}#${anc}" data-route="${state.route}" data-anchor="${anc}" class="nav-link px-3.5 py-1.5 rounded-full bg-[#F5F4EF] hover:bg-[#F8EDDD] border border-[#DFDCD2] text-xs font-semibold text-[#6A0C15] whitespace-nowrap transition-colors">${lbl}</a>
                `).join("")}
              </div>
            ` : `<span class="hidden sm:inline text-xs text-[#9C6126] font-medium shrink-0">Odoi Kwao St, Airport Residential Area, Accra</span>`}
          </div>
        </nav>
      `;
    }

    function renderPageHero(kicker, heading, subtitle, heroPhoto, mascotUrl = null, logoUrl = null) {
      return `
        <section class="relative bg-[#3D060B] text-[#FDFCFA] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-white/10">
          <img src="${heroPhoto}" alt="${heading}" class="absolute inset-0 w-full h-full object-cover opacity-35 max-w-full" />
          <div class="absolute inset-0 bg-gradient-to-r from-[#3D060B]/95 via-[#6A0C15]/85 to-[#3D060B]/68"></div>
          <div class="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div class="max-w-3xl">
              ${logoUrl ? `<div class="inline-flex bg-[#FDFCFA] px-4 py-2.5 rounded-2xl mb-5 shadow-md"><img src="${logoUrl}" alt="${kicker}" class="h-12 w-auto object-contain max-w-full" /></div>` : ""}
              <p class="text-xs uppercase tracking-[0.22em] text-[#F0CFA0] font-semibold mb-3">${kicker}</p>
              <h1 class="font-display display-section font-medium text-white mb-4">${heading}</h1>
              <p class="text-base sm:text-lg text-[#F7EFEA] leading-relaxed max-w-2xl">${subtitle}</p>
            </div>
            ${mascotUrl ? `
              <div class="w-28 h-28 sm:w-36 sm:h-36 rounded-3xl bg-[#FBFAF7] p-3.5 shadow-2xl shrink-0 flex items-center justify-center ring-4 ring-white/15">
                <img src="${mascotUrl}" alt="Petits Bear Mascot" class="w-full h-full object-contain max-w-full h-auto" />
              </div>
            ` : ""}
          </div>
        </section>
        ${renderBreadcrumbBar()}
      `;
    }

    function renderVisitCta(kicker = "VISIT US", heading = "Come and See For Yourself.", copy = "The best way to understand a Petits education is to experience it. Book a private, personalised tour with our admissions team.", bgPhoto = null, mascotUrl = MEDIA.mascot.graduate) {
      return `
        <section class="bg-[#6A0C15] burgundy-ambient text-[#FDFCFA] py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          ${bgPhoto ? `
            <img src="${bgPhoto}" alt="${heading}" class="absolute inset-0 w-full h-full object-cover opacity-25 max-w-full" />
            <div class="absolute inset-0 bg-[#3D060B]/75"></div>
          ` : ""}
          <div class="max-w-4xl mx-auto text-center relative z-10">
            <div class="w-24 h-24 mx-auto mb-6 rounded-full bg-[#FBFAF7] p-2 shadow-xl ring-4 ring-white/15">
              <img src="${mascotUrl}" alt="Petits Bear Mascot" class="w-full h-full object-contain rounded-full max-w-full h-auto" />
            </div>
            <p class="text-xs uppercase tracking-[0.24em] text-[#E5C194] font-semibold mb-3">${kicker}</p>
            <h2 class="font-display display-section font-medium mb-5">${heading}</h2>
            <p class="text-base sm:text-lg text-[#F7EFEA] max-w-2xl mx-auto mb-8 leading-relaxed">${copy}</p>
            <div class="flex flex-wrap items-center justify-center gap-3.5">
              <a href="${FAMLY_TOUR_URL}" target="_blank" rel="noopener noreferrer" class="btn-gold px-7 py-3.5 text-sm font-semibold inline-flex items-center gap-2">
                Book a Tour <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
              </a>
              <button type="button" class="open-tour-preview-btn px-6 py-3.5 rounded-full bg-white/12 hover:bg-white/22 border border-[#DAA565]/45 text-[#FDFCFA] text-sm font-semibold inline-flex items-center gap-2 transition-colors">
                <i data-lucide="compass" class="w-4 h-4 text-[#E5C194]"></i> Inside a 90-Min Tour
              </button>
              <a href="${WHATSAPP_URL}" target="_blank" rel="noopener noreferrer" class="px-7 py-3.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-[#FDFCFA] text-sm font-semibold inline-flex items-center gap-2 transition-colors">
                <i data-lucide="message-circle" class="w-4 h-4"></i> WhatsApp Admissions
              </a>
            </div>
          </div>
        </section>
      `;
    }

    // =========================================================================
    // PAGE TEMPLATES (ALL 17 ROUTES WITH 100% ORIGINAL VIDEOS & PHOTOS)
    // =========================================================================
    function renderHome() {
      const ch = GALLERY_CHAPTERS[state.galleryIdx];
      const pv = PARENT_VOICES[state.voiceIdx];
      const jr = JOURNEY_STAGES_8[state.journeyIdx];
      const autoAttr = state.a11y.reduceMotion ? "" : "autoplay";

      return `
        <!-- SECTION 0: HERO WITH ORIGINAL FULL-BLEED BACKGROUND VIDEO -->
        <section class="relative min-h-[92svh] bg-[#6A0C15] flex items-center overflow-hidden">
          <div class="absolute inset-0">
            <video
              id="hero-bg-video"
              ${autoAttr}
              muted
              loop
              playsinline
              poster="${MEDIA.hero.poster}"
              class="w-full h-full object-cover opacity-70">
              <source src="${MEDIA.hero.webm}" type="video/webm" />
              <source src="${MEDIA.hero.mp4}" type="video/mp4" />
            </video>
            <div class="absolute inset-0 bg-gradient-to-r from-[#3D060B]/80 via-[#6A0C15]/45 to-[#3D060B]/30"></div>
          </div>

          <!-- Top-right Cambridge Badge -->
          <div class="absolute top-6 right-4 sm:right-8 z-20">
            <span class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FDFCFA] text-[#6A0C15] text-xs font-semibold shadow-lg">
              <span class="w-2 h-2 rounded-full bg-[#CD8537]"></span> A Cambridge International School
            </span>
          </div>

          <!-- Bottom-right Hero Video Play/Pause Control -->
          <button id="hero-video-toggle" type="button" aria-label="Pause or play hero background video" class="absolute bottom-6 right-4 sm:right-8 z-20 px-4 py-2 rounded-full bg-[#3D060B]/75 hover:bg-[#3D060B] border border-white/25 text-[#FDFCFA] text-xs font-medium inline-flex items-center gap-2 backdrop-blur-md">
            <i data-lucide="${state.heroVideoPaused || state.a11y.reduceMotion ? 'play' : 'pause'}" class="w-3.5 h-3.5"></i>
            <span>${state.heroVideoPaused || state.a11y.reduceMotion ? 'Play campus film' : 'Pause campus film'}</span>
          </button>

          <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-16 pb-24 w-full">
            <!-- Top Frosted Tag -->
            <div class="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md text-[11px] font-semibold tracking-[0.14em] text-[#6A0C15] mb-5 shadow-sm">
              <span>INTERNATIONAL NURSERY &amp; PRIMARY SCHOOL</span>
              <span class="px-2.5 py-0.5 rounded-full bg-[#6A0C15] text-[#FDFCFA] tracking-normal font-medium">for children aged 6 months – 11 years</span>
            </div>

            <!-- Frosted Glass Hero Card -->
            <div class="glass-card rounded-[2rem] p-7 sm:p-10 max-w-[45rem]">
              <p class="text-xs uppercase tracking-[0.22em] text-[#855121] font-semibold mb-3">NURTURING YOUNG MINDS AND DEVELOPING TALENTS</p>
              <h1 class="font-display text-4xl sm:text-5xl lg:text-[50px] leading-[1.06] font-medium text-[#6A0C15] mb-5">
                Future-Ready Education <span class="italic text-[#9C6126]">Starts Here.</span>
              </h1>
              <p class="text-base sm:text-lg text-[#3B1719] leading-relaxed mb-8">
                From six months to 11 years, purposeful play and Practical Life in Early Years, then Cambridge Primary, enriched by the Petits Scholars Skills for Life Curriculum.
              </p>
              <div class="flex flex-wrap items-center gap-3">
                <a href="${FAMLY_TOUR_URL}" target="_blank" rel="noopener noreferrer" class="btn-gold px-6 py-3.5 text-sm font-semibold inline-flex items-center gap-2">
                  Book a Tour <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
                </a>
                <a href="${WHATSAPP_URL}" target="_blank" rel="noopener noreferrer" class="btn-burgundy px-6 py-3.5 text-sm font-semibold inline-flex items-center gap-2">
                  <i data-lucide="message-circle" class="w-4 h-4"></i> WhatsApp Admissions
                </a>
                <button type="button" id="hero-journey-scroll" class="px-5 py-3.5 rounded-full bg-[#F5F4EF]/95 hover:bg-[#F8EDDD] border border-[#EDEBE3] text-xs font-semibold text-[#6A0C15] inline-flex items-center gap-1.5 transition-colors">
                  6m – 11y Journey <i data-lucide="arrow-down" class="w-3.5 h-3.5 text-[#9C6126]"></i>
                </button>
              </div>
            </div>

            <!-- Frosted At-a-Glance Heritage & Promise Strip -->
            <div class="mt-7 sm:ml-6 lg:ml-0 grid grid-cols-2 lg:grid-cols-4 gap-3.5 max-w-4xl">
              ${[
                ["EST. 2016 · ACCRA", "Airport Residential Area"],
                ["AGES 6M – 11Y", "Bambino to Year 6"],
                ["DUAL FRAMEWORK", "EYFS & Cambridge Primary"],
                ["BEYOND EXAMS", "12 Scholars Skills for Life"]
              ].map(([k, v]) => `
                <div class="px-4 py-3.5 rounded-2xl bg-[#3D060B]/80 backdrop-blur-md border border-white/20 text-[#FDFCFA] flex flex-col justify-between min-h-[76px]">
                  <span class="text-[11px] uppercase tracking-[0.14em] text-[#F0CFA0] font-semibold leading-tight">${k}</span>
                  <span class="text-[13px] font-medium text-white mt-1 leading-snug">${v}</span>
                </div>
              `).join("")}
            </div>
          </div>
        </section>

        <!-- SECTION 1: ASK THE BEAR INTERACTIVE SEARCH (bear-lean.webp) -->
        <section class="bg-[#F5F4EF] py-16 px-4 sm:px-6 lg:px-8 border-b border-[#EDEBE3]">
          <div class="max-w-4xl mx-auto">
            <div class="bg-[#FBFAF7] rounded-3xl p-6 sm:p-10 border border-[#EDEBE3] shadow-sm flex flex-col md:flex-row items-center gap-7">
              <div class="w-32 h-32 shrink-0 rounded-2xl bg-[#F8EDDD]/60 border border-[#EDEBE3] p-2 flex items-center justify-center">
                <img src="${MEDIA.mascot.lean}" alt="Ask the Bear Mascot" class="w-full h-full object-contain max-w-full h-auto" />
              </div>
              <div class="flex-1 w-full text-center md:text-left">
                <p class="text-xs uppercase tracking-[0.22em] text-[#9C6126] font-semibold mb-1.5">ASK THE BEAR</p>
                <h2 class="font-display text-2xl sm:text-3xl text-[#6A0C15] font-medium mb-2">Looking for something in particular?</h2>
                <p class="text-[15.5px] text-[#3B1719] text-muted-taupe mb-4">Fees, term dates, uniform, clubs, how to enrol. Ask in your own words and I’ll answer here, then take you to the page.</p>

                <button type="button" id="home-bear-trigger" class="w-full flex items-center justify-between px-5 py-3.5 rounded-full bg-white border border-[#EDEBE3] hover:border-[#CD8537] text-left text-sm text-[#5A2A2D] shadow-sm transition-colors mb-3.5">
                  <span class="inline-flex items-center gap-2.5">
                    <i data-lucide="search" class="w-4 h-4 text-[#CD8537]"></i>
                    Ask me anything about Petits…
                  </span>
                  <kbd class="text-xs px-2 py-0.5 rounded bg-[#F5F4EF] border border-[#EDEBE3] text-[#6A0C15]">⌘ K</kbd>
                </button>

                <div class="flex flex-wrap justify-center md:justify-start gap-2">
                  ${["Book a tour", "Fees", "Term dates", "Where are you?", "Clubs", "Careers"].map(chip => `
                    <button type="button" data-bear-open="${chip}" class="px-3.5 py-1.5 rounded-full bg-[#F5F4EF] hover:bg-[#F8EDDD] border border-[#EDEBE3] text-xs font-medium text-[#6A0C15] transition-colors">${chip}</button>
                  `).join("")}
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- SECTION 2: WELCOME (home-welcome.jpg) -->
        <section class="bg-[#FBFAF7] py-20 px-4 sm:px-6 lg:px-8">
          <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div class="lg:col-span-6 space-y-5">
              <p class="text-xs uppercase tracking-[0.22em] text-[#9C6126] font-semibold">WELCOME</p>
              <h2 class="font-display text-4xl sm:text-5xl text-[#6A0C15] font-medium">More Than A School</h2>
              <p class="text-[#3B1719] text-muted-taupe leading-relaxed editorial-dropcap">
                At Petits Scholars International, academic achievement matters, but it is only part of the education we provide. We believe children should develop the knowledge, confidence, independence and character to thrive at school and beyond it.
              </p>
              <p class="text-[#3B1719] text-muted-taupe leading-relaxed">
                Our Early Years children learn through purposeful play and Practical Life within the EYFS Framework. From Year 1, our pupils follow Cambridge Primary, enriched by the Scholars Skills for Life Curriculum: our distinctive approach to developing practical, personal and real-world capabilities alongside strong academics.
              </p>
              <p class="text-[#3B1719] text-muted-taupe leading-relaxed">
                The result is an education designed not simply around the next test or the next school, but around the person each child is becoming.
              </p>
              <div class="pt-2">
                <a href="#/about" data-route="about" class="nav-link btn-outline-burgundy px-6 py-3 text-sm font-semibold inline-flex items-center gap-2">
                  Discover our story <i data-lucide="arrow-right" class="w-4 h-4"></i>
                </a>
              </div>
            </div>
            <div class="lg:col-span-6">
              <div class="rounded-[2rem] overflow-hidden shadow-xl border border-[#EDEBE3] bg-white">
                <img src="${pUrl('home-welcome.jpg')}" alt="Two young pupils in chef's hats cooking at the play kitchen" class="w-full h-[440px] object-cover max-w-full cursor-pointer lightbox-img" />
              </div>
            </div>
          </div>
        </section>

        <div class="max-w-5xl mx-auto px-6"><div class="editorial-divider"></div></div>

        <!-- INTERACTIVE EDUCATIONAL NARRATIVE ARC: ONE CHILD, ONE JOURNEY (6 MONTHS TO 11 YEARS) -->
        <section id="journey-explorer" class="bg-[#FBFAF7] py-20 px-4 sm:px-6 lg:px-8">
          <div class="max-w-7xl mx-auto">
            <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div class="max-w-2xl">
                <p class="text-xs uppercase tracking-[0.22em] text-[#9C6126] font-semibold mb-2">ONE SCHOOL · ONE CONTINUOUS NARRATIVE</p>
                <h2 class="font-display display-section text-[#6A0C15] font-medium">Who your child is becoming, from 6 months to 11 years.</h2>
                <p class="text-sm sm:text-base text-[#3B1719] mt-2">Slide or select an age below to follow how purposeful play, Cambridge academics and twelve capabilities for life unfold year by year.</p>
              </div>
              <div class="w-full lg:w-72 bg-[#F5F4EF] px-5 py-3.5 rounded-2xl border border-[#EDEBE3]">
                <div class="flex items-center justify-between text-xs font-semibold text-[#6A0C15] mb-2">
                  <span>Child’s Stage</span>
                  <span class="text-[#9C6126]">${jr.age} · ${jr.stageName}</span>
                </div>
                <input id="journey-range-slider" type="range" min="0" max="${JOURNEY_STAGES_8.length - 1}" value="${state.journeyIdx}" aria-label="Select child age stage" class="journey-slider w-full" />
              </div>
            </div>

            <!-- 8 Stage Selector Pills -->
            <div class="flex flex-wrap gap-2 mb-8">
              ${JOURNEY_STAGES_8.map((st, idx) => `
                <button type="button" data-journey-idx="${idx}" class="px-4 py-2 rounded-full text-xs font-semibold transition-all ${idx === state.journeyIdx ? 'bg-[#6A0C15] text-[#FDFCFA] shadow-md' : 'bg-[#F5F4EF] text-[#6A0C15] hover:bg-[#F8EDDD] border border-[#EDEBE3]'}">
                  <span class="opacity-75 mr-1">${st.age}</span> · ${st.stageName}
                </button>
              `).join("")}
            </div>

            <!-- Active Developmental Stage Editorial Spread -->
            <div class="rounded-[2.25rem] bg-[#F5F4EF] border border-[#EDEBE3] p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div class="lg:col-span-5 rounded-3xl overflow-hidden shadow-lg border border-[#EDEBE3] bg-white relative">
                <img src="${jr.img}" alt="${jr.stageName} (${jr.age})" class="w-full h-80 sm:h-[400px] object-cover max-w-full cursor-pointer lightbox-img" />
                <div class="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-[#3D060B]/85 backdrop-blur-md text-[#FDFCFA] text-xs font-semibold">
                  ${jr.age} · ${jr.stageName}
                </div>
              </div>
              <div class="lg:col-span-7 space-y-5">
                <span class="inline-block px-3.5 py-1 rounded-full bg-[#F8EDDD] text-[#855121] text-xs font-semibold tracking-wide">${jr.framework}</span>
                <h3 class="font-display text-3xl sm:text-4xl text-[#6A0C15] font-medium leading-tight">${jr.headline}</h3>
                <p class="text-sm sm:text-base text-[#3B1719] leading-relaxed">${jr.narrative}</p>

                <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  ${jr.pillars.map(pil => `
                    <div class="p-4 rounded-2xl bg-[#FBFAF7] border border-[#EDEBE3]">
                      <span class="w-2 h-2 rounded-full bg-[#CD8537] inline-block mb-2"></span>
                      <p class="text-sm font-semibold text-[#6A0C15] leading-snug">${pil}</p>
                    </div>
                  `).join("")}
                </div>

                <div class="pt-3 border-t border-[#EDEBE3] flex flex-wrap items-center justify-between gap-4">
                  <p class="text-[15px] text-[#5A2A2D]"><strong class="text-[#6A0C15]">Family partnership:</strong> ${jr.touchpoint}</p>
                  <div class="flex flex-wrap gap-2.5">
                    <a href="#/${jr.route}" data-route="${jr.route}" class="nav-link btn-burgundy px-5 py-2.5 text-xs font-semibold inline-flex items-center gap-1.5">
                      Explore ${jr.stageName} <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                    </a>
                    <button type="button" data-jump-placement="${jr.placementIdx}" class="jump-placement-btn btn-outline-burgundy px-5 py-2.5 text-xs font-semibold">
                      Check placement &amp; tour
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- SECTION 3: THE PETITS DIFFERENCE (4 ORIGINAL PILLAR PHOTOS) -->
        <section id="difference" class="bg-[#F5F4EF] py-20 px-4 sm:px-6 lg:px-8">
          <div class="max-w-7xl mx-auto">
            <div class="max-w-2xl mb-12">
              <p class="text-xs uppercase tracking-[0.22em] text-[#9C6126] font-semibold mb-2">WHY FAMILIES CHOOSE PETITS</p>
              <h2 class="font-display text-4xl sm:text-5xl text-[#6A0C15] font-medium">The Petits Difference.</h2>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              ${[
                { num: "01", title: "Award-Winning Educators", desc: "Specialist teachers recognised for their practice, not just their results, who know every child in their care by name, need and ambition.", route: "about", anchor: "welcome", img: pUrl("staff-team.jpg"), accent: "#CD8537" },
                { num: "02", title: "Therapeutic Classrooms", desc: "Emotionally intelligent spaces designed for calm, focused learning, so a child arrives ready to think rather than ready to cope.", route: "safeguarding", anchor: "wellbeing", img: pUrl("facility-early-years.jpg"), accent: "#7DA838" },
                { num: "03", title: "Skills for Life School", desc: "The Scholars Skills for Life Curriculum: twelve practical, personal and real-world capabilities, taught deliberately alongside Cambridge Primary from Year 1 to Year 6.", route: "extended", anchor: "skills", img: pUrl("first-aid-pairs.jpg"), accent: "#39A5CA" },
                { num: "04", title: "Literacy Plus", desc: "Beyond phonics, to fluent readers, articulate speakers and confident writers. Reading is not simply taught here, it is celebrated.", route: "primary", anchor: "literacy-plus", img: pUrl("reading-nook.jpg"), accent: "#9D499C" }
              ].map(p => `
                <a href="#/${p.route}#${p.anchor}" data-route="${p.route}" data-anchor="${p.anchor}" class="nav-link group bg-[#FBFAF7] rounded-3xl overflow-hidden border border-[#EDEBE3] shadow-sm hover:shadow-xl transition-all flex flex-col">
                  <div class="h-48 overflow-hidden relative">
                    <img src="${p.img}" alt="${p.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 max-w-full" />
                    <span class="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold text-white" style="background:${p.accent}">${p.num}</span>
                  </div>
                  <div class="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 class="font-display text-xl text-[#6A0C15] font-medium mb-2 group-hover:text-[#9C6126] transition-colors">${p.title}</h3>
                      <p class="text-[15.5px] text-[#3B1719] text-muted-taupe leading-relaxed">${p.desc}</p>
                    </div>
                    <span class="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#9C6126]">Explore <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i></span>
                  </div>
                </a>
              `).join("")}
            </div>

            <!-- BEYOND THE CLASSROOM SUB-BLOCK -->
            <div class="bg-[#FBFAF7] rounded-[2rem] p-7 sm:p-10 border border-[#EDEBE3]">
              <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                  <p class="text-xs uppercase tracking-[0.22em] text-[#9C6126] font-semibold mb-2">BEYOND THE CLASSROOM</p>
                  <h3 class="font-display text-3xl sm:text-4xl text-[#6A0C15] font-medium">Skills they will use for the rest of their lives.</h3>
                  <p class="text-[15.5px] text-[#3B1719] mt-1">Part of the Scholars Skills for Life Curriculum, from Year 1 to Year 6.</p>
                </div>
                <a href="#/extended" data-route="extended" class="nav-link btn-outline-burgundy px-5 py-2.5 text-xs font-semibold inline-flex items-center gap-1.5 shrink-0">
                  All extended learning <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                </a>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
                ${[
                  { title: "Financial Literacy", desc: "Budgeting, saving and responsible decisions, learned by running real projects.", route: "primary", anchor: "financial-literacy", icon: "coins" },
                  { title: "First Aid", desc: "Age-appropriate emergency skills, so a child knows what to do and stays calm.", route: "primary", anchor: "first-aid", icon: "heart-pulse" },
                  { title: "Public Speaking", desc: "Confident, articulate voices, nurtured from the earliest years.", route: "primary", anchor: "public-speaking", icon: "mic" },
                  { title: "STEAM", desc: "Science, technology, engineering, arts and mathematics, taught as one way of thinking.", route: "extended", anchor: "signature", icon: "cpu" },
                  { title: "Petits-preneur", desc: "Our enterprise initiative: children turn an idea of their own into something real.", route: "primary", anchor: "petits-preneur", icon: "lightbulb" }
                ].map(f => `
                  <a href="#/${f.route}#${f.anchor}" data-route="${f.route}" data-anchor="${f.anchor}" class="nav-link p-5 rounded-2xl bg-[#F5F4EF] hover:bg-[#F8EDDD] border border-[#EDEBE3] transition-colors flex flex-col justify-between">
                    <div>
                      <div class="w-9 h-9 rounded-xl bg-[#6A0C15] text-[#FDFCFA] flex items-center justify-center mb-3.5">
                        <i data-lucide="${f.icon}" class="w-4 h-4"></i>
                      </div>
                      <h4 class="font-display text-lg text-[#6A0C15] font-semibold mb-1.5">${f.title}</h4>
                      <p class="text-[15px] text-[#3B1719] leading-relaxed">${f.desc}</p>
                    </div>
                    <span class="text-[11px] font-semibold text-[#9C6126] mt-4 inline-flex items-center gap-1">Learn more <i data-lucide="chevron-right" class="w-3 h-3"></i></span>
                  </a>
                `).join("")}
              </div>
            </div>
          </div>
        </section>

        <!-- SECTION 4: PHILOSOPHY BANNER (banner-court.jpg) -->
        <section class="relative bg-[#6A0C15] text-[#FDFCFA] py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <img src="${pUrl('banner-court.jpg')}" alt="Wide view across the school sports court" class="absolute inset-0 w-full h-full object-cover opacity-35 max-w-full" />
          <div class="absolute inset-0 bg-gradient-to-r from-[#3D060B]/90 via-[#6A0C15]/75 to-[#3D060B]/70"></div>
          <div class="relative z-10 max-w-4xl mx-auto text-center space-y-5">
            <p class="text-xs uppercase tracking-[0.24em] text-[#E5C194] font-semibold">OUR PHILOSOPHY</p>
            <h2 class="font-display text-4xl sm:text-6xl font-medium">Preparing Children For Life.</h2>
            <p class="text-base sm:text-lg text-[#F7EFEA] leading-relaxed">
              The world our children will inherit looks very different from the one we grew up in. Success now demands creativity, emotional intelligence, adaptability, collaboration and critical thinking.
            </p>
            <p class="text-base sm:text-lg text-[#F7EFEA] leading-relaxed">
              So we teach those things deliberately, alongside academic work, and our children leave prepared not only for examinations but for life.
            </p>
          </div>
        </section>

        <!-- SECTION 5: INSIDE PETITS — 6-CHAPTER GALLERY (DUAL STAGE & FULL-SCROLL ESSAY · ALL 18 ORIGINAL PHOTOS) -->
        <section id="gallery" class="bg-[#FBFAF7] py-20 px-4 sm:px-6 lg:px-8">
          <div class="max-w-7xl mx-auto">
            <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
              <div>
                <p class="text-xs uppercase tracking-[0.22em] text-[#9C6126] font-semibold mb-2">INSIDE PETITS</p>
                <h2 class="font-display display-section text-[#6A0C15] font-medium">A day here, from the gate to the field</h2>
                <p class="text-[15.5px] text-[#3B1719] mt-1.5">Six chapters, one scroll. Take your time—or click any photograph to inspect full-screen.</p>
              </div>
              <div class="flex flex-wrap items-center gap-3">
                <div class="inline-flex p-1 rounded-full bg-[#F5F4EF] border border-[#EDEBE3]">
                  <button type="button" data-gallery-mode="stage" class="px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${state.galleryMode === 'stage' ? 'bg-[#6A0C15] text-white shadow-sm' : 'text-[#6A0C15] hover:bg-[#F8EDDD]'}">Chapter Stage</button>
                  <button type="button" data-gallery-mode="scroll" class="px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${state.galleryMode === 'scroll' ? 'bg-[#6A0C15] text-white shadow-sm' : 'text-[#6A0C15] hover:bg-[#F8EDDD]'}">All 6 Chapters</button>
                </div>
                <span class="font-display text-2xl text-[#6A0C15] font-semibold">${ch.num} <span class="text-[#5A2A2D] text-lg">/ 06</span></span>
                <button type="button" id="gallery-prev" aria-label="Previous chapter" class="w-10 h-10 rounded-full border border-[#EDEBE3] bg-white hover:bg-[#F8EDDD] flex items-center justify-center text-[#6A0C15]">
                  <i data-lucide="arrow-left" class="w-4 h-4"></i>
                </button>
                <button type="button" id="gallery-next" aria-label="Next chapter" class="w-10 h-10 rounded-full bg-[#6A0C15] hover:bg-[#3D060B] flex items-center justify-center text-white">
                  <i data-lucide="arrow-right" class="w-4 h-4"></i>
                </button>
              </div>
            </div>

            <!-- Timeline Progress Bar + Chapter Pills -->
            <div class="w-full h-1 bg-[#EDEBE3] rounded-full overflow-hidden mb-5">
              <div class="h-full bg-[#CD8537] transition-all duration-300" style="width: ${((state.galleryIdx + 1) / GALLERY_CHAPTERS.length) * 100}%"></div>
            </div>
            <div class="flex flex-wrap items-center justify-between gap-2 mb-8">
              <div class="flex flex-wrap gap-2">
                ${GALLERY_CHAPTERS.map((item, idx) => `
                  <button type="button" data-gallery-idx="${idx}" class="px-4 py-2 rounded-full text-xs font-semibold transition-all ${idx === state.galleryIdx ? 'bg-[#6A0C15] text-[#FDFCFA] shadow' : 'bg-[#F5F4EF] text-[#6A0C15] hover:bg-[#F8EDDD] border border-[#EDEBE3]'}">
                    ${item.time}
                  </button>
                `).join("")}
              </div>
              <span class="text-[11px] uppercase tracking-[0.2em] text-[#9C6126] font-semibold">KEEP SCROLLING</span>
            </div>

            ${state.galleryMode === "stage" ? `
              <!-- Active Chapter 3-Photo Editorial Bento -->
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#F5F4EF] rounded-[2rem] p-6 sm:p-10 border border-[#EDEBE3] mb-10 shadow-sm">
                <div class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <div class="sm:col-span-7 rounded-2xl overflow-hidden shadow-md bg-white">
                    <img src="${ch.photos[0]}" alt="${ch.title} — Photograph 1" class="w-full h-72 sm:h-[380px] object-cover max-w-full cursor-pointer lightbox-img hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div class="sm:col-span-5 grid grid-cols-2 sm:grid-cols-1 gap-3">
                    <div class="rounded-2xl overflow-hidden shadow-md bg-white">
                      <img src="${ch.photos[1]}" alt="${ch.title} — Photograph 2" class="w-full h-40 sm:h-[184px] object-cover max-w-full cursor-pointer lightbox-img hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div class="rounded-2xl overflow-hidden shadow-md bg-white">
                      <img src="${ch.photos[2]}" alt="${ch.title} — Photograph 3" class="w-full h-40 sm:h-[184px] object-cover max-w-full cursor-pointer lightbox-img hover:scale-105 transition-transform duration-500" />
                    </div>
                  </div>
                </div>
                <div class="lg:col-span-5 space-y-4">
                  <span class="inline-block px-3.5 py-1 rounded-full bg-[#F8EDDD] text-[#855121] text-xs font-semibold">${ch.time}</span>
                  <h3 class="font-display text-3xl sm:text-4xl text-[#6A0C15] font-medium">${ch.title}</h3>
                  <p class="text-base text-[#3B1719] leading-relaxed">${ch.copy}</p>
                  <p class="text-[15px] text-[#5A2A2D] italic">${ch.caption}</p>
                </div>
              </div>
            ` : `
              <!-- Continuous 6-Chapter Editorial Photo-Essay (All 18 Original Photographs) -->
              <div class="space-y-8 mb-10">
                ${GALLERY_CHAPTERS.map(item => `
                  <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#F5F4EF] rounded-[2rem] p-6 sm:p-9 border border-[#EDEBE3]">
                    <div class="lg:col-span-4 space-y-3">
                      <div class="flex items-center gap-2.5">
                        <span class="font-display text-2xl text-[#CD8537] font-semibold">${item.num}</span>
                        <span class="px-3 py-1 rounded-full bg-[#F8EDDD] text-[#855121] text-xs font-semibold">${item.time}</span>
                      </div>
                      <h3 class="font-display text-2xl sm:text-3xl text-[#6A0C15] font-medium">${item.title}</h3>
                      <p class="text-[15.5px] text-[#3B1719] leading-relaxed">${item.copy}</p>
                    </div>
                    <div class="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
                      ${item.photos.map((ph, pIdx) => `
                        <div class="rounded-2xl overflow-hidden shadow-sm bg-white h-56">
                          <img src="${ph}" alt="${item.title} — Photograph ${pIdx + 1}" class="w-full h-full object-cover max-w-full cursor-pointer lightbox-img hover:scale-105 transition-transform duration-500" />
                        </div>
                      `).join("")}
                    </div>
                  </div>
                `).join("")}
              </div>
            `}

            <!-- Closing Card (campus-courtyard.jpg + bear-graduate.webp) -->
            <div class="rounded-[2rem] bg-[#F8EDDD]/75 border border-[#DAA565]/35 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
              <div class="lg:col-span-4 h-56 lg:h-full">
                <img src="${pUrl('campus-courtyard.jpg')}" alt="Petits Scholars Campus Courtyard" class="w-full h-full object-cover max-w-full cursor-pointer lightbox-img" />
              </div>
              <div class="lg:col-span-8 p-7 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div class="flex items-center gap-5">
                  <img src="${MEDIA.mascot.graduate}" alt="Bear Graduate" class="w-20 h-20 rounded-2xl object-contain bg-white p-1.5 border border-[#EDEBE3] shrink-0 max-w-full h-auto" />
                  <div>
                    <p class="text-xs uppercase tracking-[0.2em] text-[#855121] font-semibold">THAT WAS ONE DAY</p>
                    <h3 class="font-display text-2xl sm:text-3xl text-[#6A0C15] font-medium">The next one could have your child in it.</h3>
                    <p class="text-[15.5px] text-[#3B1719] mt-1">Photographs only go so far. Come and stand in it. Tours run through the year and take about ninety minutes.</p>
                  </div>
                </div>
                <div class="flex flex-wrap gap-3 shrink-0">
                  <a href="${FAMLY_TOUR_URL}" target="_blank" rel="noopener noreferrer" class="btn-gold px-6 py-3 text-sm font-semibold inline-flex items-center gap-1.5">Book a Tour <i data-lucide="arrow-up-right" class="w-4 h-4"></i></a>
                  <a href="#/admissions" data-route="admissions" class="nav-link btn-outline-burgundy px-6 py-3 text-sm font-semibold">How Admissions Works</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- SECTION 6: OUR COMMUNITY (group-table.jpg) -->
        <section class="bg-[#F5F4EF] py-20 px-4 sm:px-6 lg:px-8">
          <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div class="lg:col-span-5">
              <div class="rounded-[2rem] overflow-hidden shadow-xl border border-[#EDEBE3]">
                <img src="${pUrl('group-table.jpg')}" alt="Petits Scholars Parent and School Community" class="w-full h-[440px] object-cover max-w-full cursor-pointer lightbox-img" />
              </div>
            </div>
            <div class="lg:col-span-7 space-y-6">
              <div>
                <p class="text-xs uppercase tracking-[0.22em] text-[#9C6126] font-semibold mb-2">OUR COMMUNITY</p>
                <h2 class="font-display text-4xl sm:text-5xl text-[#6A0C15] font-medium mb-3">A School Community Like No Other</h2>
                <p class="text-base text-[#3B1719] leading-relaxed">
                  Education works best when schools and families work together. Parents here are partners at every stage of a child’s journey, not an audience for it.
                </p>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="p-5 rounded-2xl bg-[#FBFAF7] border border-[#EDEBE3]">
                  <h3 class="font-display text-lg text-[#6A0C15] font-semibold mb-1.5">Regular communication</h3>
                  <p class="text-[15px] text-[#3B1719] leading-relaxed">Daily reports for the youngest children, termly reviews for the rest, and a teacher who answers.</p>
                </div>
                <a href="#/about#workshops" data-route="about" data-anchor="workshops" class="nav-link p-5 rounded-2xl bg-[#FBFAF7] hover:bg-[#F8EDDD]/60 border border-[#EDEBE3] transition-colors">
                  <div class="flex items-center justify-between mb-1.5">
                    <h3 class="font-display text-lg text-[#6A0C15] font-semibold">Parent workshops</h3>
                    <span class="text-[10px] px-2 py-0.5 rounded-full bg-[#F8EDDD] text-[#855121] font-semibold">Members’ area</span>
                  </div>
                  <p class="text-[15px] text-[#3B1719] leading-relaxed">A programme of online workshops for parents, being finalised now.</p>
                </a>
                <a href="#/business-network" data-route="business-network" class="nav-link p-5 rounded-2xl bg-[#FBFAF7] hover:bg-[#F8EDDD]/60 border border-[#EDEBE3] transition-colors">
                  <div class="flex items-center justify-between mb-1.5">
                    <h3 class="font-display text-lg text-[#6A0C15] font-semibold">Parent Business Network</h3>
                    <span class="text-[10px] px-2 py-0.5 rounded-full bg-[#F8EDDD] text-[#855121] font-semibold">Members’ area</span>
                  </div>
                  <p class="text-[15px] text-[#3B1719] leading-relaxed">Professional networking, mentoring and partnerships between the families who make up the school.</p>
                </a>
                <div class="p-5 rounded-2xl bg-[#FBFAF7] border border-[#EDEBE3]">
                  <h3 class="font-display text-lg text-[#6A0C15] font-semibold mb-1.5">Community events</h3>
                  <p class="text-[15px] text-[#3B1719] leading-relaxed">Assemblies, sports days, concerts and the ordinary Friday mornings that hold a school together.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- SECTION 7: REAL STORIES (library-browse.jpg, cpr-story.jpg, financial-literacy.jpg) -->
        <section id="stories" class="bg-[#3D060B] text-[#FDFCFA] py-20 px-4 sm:px-6 lg:px-8">
          <div class="max-w-7xl mx-auto">
            <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <p class="text-xs uppercase tracking-[0.22em] text-[#E5C194] font-semibold mb-2">REAL STORIES</p>
                <h2 class="font-display text-4xl sm:text-5xl font-medium">Real children. Real days.</h2>
                <p class="text-[15.5px] text-[#F7EFEA] mt-2">What actually happens here, told in our own photographs and film.</p>
              </div>
              <a href="#/stories" data-route="stories" class="nav-link px-5 py-2.5 rounded-full border border-white/25 hover:bg-white/10 text-xs font-semibold inline-flex items-center gap-1.5 shrink-0">
                All stories <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
              </a>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              ${STORIES.map((st, i) => `
                <article class="rounded-3xl bg-[#6A0C15]/55 border border-white/10 overflow-hidden flex flex-col justify-between group">
                  <div>
                    <div class="h-56 overflow-hidden">
                      <img src="${st.img}" alt="${st.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 max-w-full" />
                    </div>
                    <div class="p-6">
                      <p class="text-[11px] uppercase tracking-[0.18em] text-[#E5C194] font-semibold mb-2">${st.cat}</p>
                      <h3 class="font-display text-2xl text-[#FDFCFA] font-medium mb-2">${st.title}</h3>
                      <p class="text-xs text-[#EAD8D5] mb-3">${st.meta}</p>
                      <p class="text-[15.5px] text-[#F7EFEA] leading-relaxed">${st.summary}</p>
                    </div>
                  </div>
                  <div class="px-6 pb-6 flex items-center justify-between gap-3">
                    <button type="button" data-story-idx="${i}" class="open-story-btn text-xs font-semibold text-[#DAA565] hover:text-white inline-flex items-center gap-1.5">
                      Read story <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                    </button>
                    <a href="#/stories/${st.slug}" data-story-page="${st.slug}" class="story-page-link text-xs text-[#F7EFEA] hover:text-white underline-offset-4 hover:underline">Full article</a>
                  </div>
                </article>
              `).join("")}
            </div>
          </div>
        </section>

        <!-- SECTION 8: PARENT VOICES VIDEO CAROUSEL (ORIGINAL PREVIEW LOOP MP4s + FULL FILM PLAYER) -->
        <section id="parent-voices" class="bg-[#3D060B] text-[#FDFCFA] py-20 px-4 sm:px-6 lg:px-8 border-t border-white/10">
          <div class="max-w-7xl mx-auto">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
              <div class="lg:col-span-5 space-y-4">
                <p class="text-xs uppercase tracking-[0.22em] text-[#E5C194] font-semibold">FROM OUR COMMUNITY</p>
                <h2 class="font-display text-4xl sm:text-5xl font-medium">Loved by Parents &amp; Pupils.</h2>
                <p class="text-[15.5px] text-[#F7EFEA]">Hear from the families who make Petits Scholars International their home. Unscripted, in their own words.</p>
                <blockquote class="p-6 rounded-2xl bg-[#6A0C15]/60 border border-white/10 my-4">
                  <p class="font-display text-xl sm:text-2xl italic text-[#FDFCFA] mb-2">${pv.quote}</p>
                  <footer class="text-xs text-[#E5C194]">— ${pv.parent}</footer>
                </blockquote>
                <div class="flex flex-wrap items-center gap-3">
                  <button type="button" data-film-idx="${state.voiceIdx}" class="open-film-btn btn-gold px-6 py-3 text-xs font-semibold inline-flex items-center gap-2">
                    <i data-lucide="play" class="w-4 h-4"></i> Watch their film (${pv.duration})
                  </button>
                  <a href="#/parents" data-route="parents" class="nav-link px-5 py-3 rounded-full border border-white/25 hover:bg-white/10 text-xs font-semibold">
                    Why parents choose Petits
                  </a>
                </div>
              </div>

              <div class="lg:col-span-7">
                <div class="flex items-center justify-between mb-4">
                  <span class="text-xs text-[#E5C194] font-semibold">${pv.num} / 04 · Drag, flick or use the arrow keys</span>
                  <div class="flex items-center gap-2">
                    <button type="button" id="voice-prev" aria-label="Previous family film" class="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center">
                      <i data-lucide="arrow-left" class="w-4 h-4"></i>
                    </button>
                    <button type="button" id="voice-next" aria-label="Next family film" class="w-9 h-9 rounded-full bg-[#CD8537] hover:bg-[#b7732b] flex items-center justify-center">
                      <i data-lucide="arrow-right" class="w-4 h-4"></i>
                    </button>
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  ${PARENT_VOICES.map((item, idx) => `
                    <div data-voice-select="${idx}" class="cursor-pointer rounded-2xl overflow-hidden border transition-all group ${idx === state.voiceIdx ? 'border-[#DAA565] ring-2 ring-[#DAA565]/40 bg-[#6A0C15]' : 'border-white/10 bg-[#6A0C15]/40 opacity-85 hover:opacity-100'}">
                      <div class="h-40 relative bg-[#3D060B]">
                        <video
                          ${autoAttr}
                          muted
                          loop
                          playsinline
                          poster="${item.poster}"
                          src="${item.previewVideo}"
                          class="w-full h-full object-cover"></video>
                        <button type="button" data-film-idx="${idx}" aria-label="Play ${item.title}" class="open-film-btn absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/35 transition-colors">
                          <span class="w-11 h-11 rounded-full bg-[#FDFCFA]/90 text-[#6A0C15] flex items-center justify-center shadow-lg">
                            <i data-lucide="play" class="w-4 h-4 ml-0.5"></i>
                          </span>
                        </button>
                        <span class="absolute bottom-2 right-2 px-2.5 py-0.5 rounded-full bg-[#3D060B]/85 text-[11px] font-semibold pointer-events-none">${item.duration}</span>
                      </div>
                      <div class="p-4">
                        <p class="text-[11px] text-[#E5C194] font-semibold mb-1">Film ${item.num}</p>
                        <h3 class="font-display text-base font-medium leading-snug">${item.title}</h3>
                      </div>
                    </div>
                  `).join("")}
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- SECTION 9: FINAL VISIT US CTA (bear-graduate.webp) -->
        ${renderVisitCta()}
      `;
    }

    function renderAbout() {
      const values = [
        ["VALUE 01", "Excellence", "We set a high bar, then give every child the scaffolding to clear it."],
        ["VALUE 02", "Integrity", "Doing the right thing, especially when it is inconvenient."],
        ["VALUE 03", "Respect", "Every child, every family and every member of staff is owed it by default."],
        ["VALUE 04", "Curiosity", "Questions are welcomed more loudly than answers."],
        ["VALUE 05", "Kindness", "How we hold high expectations without hardening the room."],
        ["VALUE 06", "Responsibility", "Children learn to own the outcome, not only the effort."],
        ["VALUE 07", "Innovation", "We change what is not working, including when we designed it ourselves."],
        ["VALUE 08", "Community", "Families, staff and children who genuinely know one another."]
      ];
      const facilities15 = [
        { name: "MODERN CLASSROOMS", alt: "A teacher leading a lesson at the interactive whiteboard", img: pUrl("smartboard.jpg") },
        { name: "THERAPEUTIC LEARNING SPACES", alt: "A calm classroom with soft seating, trailing plants and an interactive display", img: pUrl("facility-therapeutic.jpg") },
        { name: "STEAM LABORATORY", alt: "Older pupils collaborating on a robotics build", img: pUrl("robotics-team.jpg") },
        { name: "SCIENCE LABORATORY", alt: "The science laboratory prepared for a lesson", img: pUrl("facility-science.jpg") },
        { name: "ICT SUITE", alt: "A Primary class working at laptops in the ICT suite while their teacher stands at the board", img: pUrl("ict-suite.jpg") },
        { name: "DESIGN & TECHNOLOGY STUDIO", alt: "A pupil working at the sewing machine", img: pUrl("textiles.jpg") },
        { name: "LIBRARY", alt: "The school library, shelved by reading level", img: pUrl("facility-library.jpg") },
        { name: "MUSIC STUDIO", alt: "Pupils at the keyboards in a music lesson", img: pUrl("keyboard.jpg") },
        { name: "COOKERY SUITE", alt: "The food technology kitchen", img: pUrl("facility-food-tech.jpg") },
        { name: "FOOTBALL PITCH", alt: "A football session in the sports hall", img: pUrl("football-pitch.jpg") },
        { name: "ADVENTURE PLAYGROUND", alt: "The Early Years outdoor play structure", img: pUrl("facility-playground.jpg") },
        { name: "BASKETBALL COURT", alt: "The outdoor basketball court", img: pUrl("facility-court.jpg") },
        { name: "MULTIPURPOSE SPORTS COURT", alt: "Wide view across the school sports court", img: pUrl("banner-court.jpg") },
        { name: "DINING HALL", alt: "Kitchen staff serving lunch to pupils", img: pUrl("dining-service.jpg") },
        { name: "PLANTING GARDENS", alt: "Pupils watering the planting beds", img: pUrl("gardening.jpg") }
      ];

      return `
        ${renderPageHero(
          "ABOUT PETITS SCHOLARS INTERNATIONAL",
          "A School With Heart & Heritage",
          "Rooted in the best of British education, reimagined for a changing world.",
          pUrl("facility-campus.jpg")
        )}

        <section id="welcome" class="py-20 px-4 sm:px-6 lg:px-8 bg-[#FBFAF7]">
          <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div class="lg:col-span-7 space-y-5">
              <p class="text-xs uppercase tracking-[0.22em] text-[#9C6126] font-semibold">WELCOME · EST. 2016</p>
              <h2 class="font-display text-3xl sm:text-5xl text-[#6A0C15] font-medium">One school and one journey.</h2>
              <p class="text-[#3B1719] leading-relaxed">
                Since opening our doors in 2016, Petits Scholars International has grown into one of Ghana's most progressive Early Years and Primary schools, founded on the belief that education should prepare children not only for examinations but for life itself.
              </p>
              <p class="text-[#3B1719] leading-relaxed">
                What began as a small Early Years setting has evolved into a full international school offering a complete journey from six months through Cambridge Primary. Outstanding teaching, personalised care and a willingness to keep changing have earned the trust of families looking for more than a traditional classroom.
              </p>
              <p class="text-[#3B1719] leading-relaxed">
                It is one school and one journey. As our community grows, so does the ambition behind it: to become one of Africa's leading future-focused schools.
              </p>
            </div>
            <div class="lg:col-span-5 rounded-[2rem] overflow-hidden border border-[#EDEBE3] shadow-xl bg-white">
              <img src="${pUrl('principal.jpg')}" alt="The Principal of Petits Scholars International" class="w-full h-[440px] object-cover max-w-full cursor-pointer lightbox-img" />
            </div>
          </div>
        </section>

        <section id="guiding-statements" class="py-16 px-4 sm:px-6 lg:px-8 bg-[#F5F4EF]">
          <div class="max-w-7xl mx-auto">
            <p class="text-xs uppercase tracking-[0.22em] text-[#9C6126] font-semibold mb-2">PSI GUIDING STATEMENTS</p>
            <h2 class="font-display text-3xl sm:text-4xl text-[#6A0C15] font-medium mb-8">Our Vision &amp; Mission</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="p-8 sm:p-10 rounded-3xl bg-[#FBFAF7] border border-[#EDEBE3] card-elevate">
                <p class="text-xs uppercase tracking-[0.2em] text-[#9C6126] font-semibold mb-3">OUR VISION</p>
                <h3 class="font-display text-2xl sm:text-3xl text-[#6A0C15] mb-3">Students first: Inspire, Educate, Celebrate.</h3>
                <p class="text-[15.5px] text-[#3B1719] leading-relaxed">An exceptional learning environment that empowers every student to succeed in life, through project-based, exploratory learning, critical thinking, a modern enriched curriculum and usable life skills that nurture global citizens.</p>
              </div>
              <div class="p-8 sm:p-10 rounded-3xl bg-[#FBFAF7] border border-[#EDEBE3] card-elevate">
                <p class="text-xs uppercase tracking-[0.2em] text-[#9C6126] font-semibold mb-3">OUR MISSION</p>
                <h3 class="font-display text-2xl sm:text-3xl text-[#6A0C15] mb-3">Inspiring minds, building character, shaping futures.</h3>
                <p class="text-[15.5px] text-[#3B1719] leading-relaxed">Creating lifelong learners. Cultivating curiosity, character and community. Empowering students to excel. Nurturing potential, inspiring success. Nurturing young minds and developing talents.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="values" class="py-16 px-4 sm:px-6 lg:px-8 bg-[#FBFAF7]">
          <div class="max-w-7xl mx-auto">
            <p class="text-xs uppercase tracking-[0.22em] text-[#9C6126] font-semibold mb-2">WHAT WE STAND FOR</p>
            <h2 class="font-display text-3xl sm:text-4xl text-[#6A0C15] font-medium mb-2">Eight Core Values</h2>
            <p class="text-[15.5px] text-[#3B1719] mb-8">What each one actually means inside a Petits classroom.</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              ${values.map(([num, name, desc]) => `
                <div class="p-6 rounded-2xl bg-[#F5F4EF] border border-[#EDEBE3] card-elevate">
                  <span class="text-[11px] uppercase tracking-[0.16em] font-bold text-[#CD8537]">${num}</span>
                  <h3 class="font-display text-xl text-[#6A0C15] font-semibold mt-1.5 mb-2">${name}</h3>
                  <p class="text-[15px] text-[#3B1719] leading-relaxed">${desc}</p>
                </div>
              `).join("")}
            </div>
          </div>
        </section>

        <!-- WHY CHOOSE PETITS & FOUR PILLARS -->
        <section id="pillars" class="py-16 px-4 sm:px-6 lg:px-8 bg-[#6A0C15] text-[#FDFCFA]">
          <div class="max-w-7xl mx-auto">
            <div class="max-w-2xl mb-10">
              <p class="text-xs uppercase tracking-[0.22em] text-[#E5C194] font-semibold mb-2">WHY CHOOSE PETITS</p>
              <h2 class="font-display text-3xl sm:text-5xl font-medium">Four Pillars of a Petits Education</h2>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              ${[
                { title: "Award Winning Educators", desc: "Specialist teachers recognised for their classroom craft who know every child personally.", img: pUrl("staff-team.jpg") },
                { title: "Therapeutic Classroom", desc: "Calm, emotionally intelligent spaces designed for focus, safety and curiosity.", img: pUrl("facility-therapeutic.jpg") },
                { title: "Life Skills School", desc: "Twelve real-world capabilities taught deliberately from Year 1 to Year 6.", img: pUrl("first-aid-pairs.jpg") },
                { title: "Literacy Plus Programme", desc: "Fluent reading, rich vocabulary, expressive writing and confident public speaking.", img: pUrl("reading-nook.jpg") }
              ].map(pil => `
                <div class="rounded-3xl bg-[#3D060B]/60 border border-white/10 overflow-hidden">
                  <img src="${pil.img}" alt="${pil.title}" class="w-full h-44 object-cover max-w-full cursor-pointer lightbox-img" />
                  <div class="p-6">
                    <h3 class="font-display text-xl text-[#FDFCFA] mb-2">${pil.title}</h3>
                    <p class="text-[15px] text-[#F7EFEA] leading-relaxed">${pil.desc}</p>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        </section>

        <!-- ALL 15 FACILITIES WITH EXACT 15 ORIGINAL TITLES & PHOTOGRAPHS -->
        <section id="facilities" class="py-16 px-4 sm:px-6 lg:px-8 bg-[#F5F4EF]">
          <div class="max-w-7xl mx-auto">
            <p class="text-xs uppercase tracking-[0.22em] text-[#9C6126] font-semibold mb-2">OUR CAMPUS</p>
            <h2 class="font-display text-3xl sm:text-5xl text-[#6A0C15] font-medium mb-8">World-Class Facilities</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              ${facilities15.map((fac, idx) => `
                <div class="rounded-3xl bg-[#FBFAF7] border border-[#EDEBE3] overflow-hidden shadow-sm group card-elevate">
                  <div class="h-52 overflow-hidden relative">
                    <img src="${fac.img}" alt="${fac.alt}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 max-w-full cursor-pointer lightbox-img" />
                    <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#3D060B]/80 text-[#FDFCFA] text-xs font-bold">${String(idx + 1).padStart(2, "0")}</span>
                  </div>
                  <div class="p-5">
                    <p class="text-sm font-bold tracking-[0.12em] text-[#6A0C15]">${fac.name}</p>
                    <p class="text-[15px] text-[#5A2A2D] mt-1">${fac.alt}</p>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        </section>

        <section id="dining" class="py-16 px-4 sm:px-6 lg:px-8 bg-[#FBFAF7]">
          <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="rounded-3xl bg-[#F5F4EF] border border-[#EDEBE3] overflow-hidden card-elevate">
              <img src="${pUrl('dining-table.jpg')}" alt="Dining at Petits" class="w-full h-56 object-cover max-w-full cursor-pointer lightbox-img" />
              <div class="p-8 space-y-3">
                <p class="text-xs uppercase tracking-[0.2em] text-[#9C6126] font-semibold">DINING AT PETITS</p>
                <h3 class="font-display text-2xl text-[#6A0C15]">Fresh, nutritious two-week meal cycle</h3>
                <p class="text-[15.5px] text-[#3B1719]">Breakfast, morning snack, lunch and afternoon snack prepared fresh with limited fried foods, zero processed meats, and individual photo allergy placemats.</p>
                <a href="#/menu" data-route="menu" class="nav-link inline-flex items-center gap-1.5 text-xs font-semibold text-[#6A0C15] pt-2">View School Meals <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i></a>
              </div>
            </div>
            <div id="parent-app" class="rounded-3xl bg-[#F5F4EF] border border-[#EDEBE3] overflow-hidden card-elevate">
              <img src="${pUrl('parent-app.jpg')}" alt="Parent Communication App" class="w-full h-56 object-cover max-w-full cursor-pointer lightbox-img" />
              <div class="p-8 space-y-3">
                <p class="text-xs uppercase tracking-[0.2em] text-[#9C6126] font-semibold">PARENT COMMUNICATION APP</p>
                <h3 class="font-display text-2xl text-[#6A0C15]">Connected throughout the school day</h3>
                <p class="text-[15.5px] text-[#3B1719]">Powered by Famly: daily updates for Early Years, learning observations, termly notices, accident/incident logs and direct messaging with staff.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="advisory-board" class="py-16 px-4 sm:px-6 lg:px-8 bg-[#F5F4EF]">
          <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="p-7 rounded-3xl bg-[#FBFAF7] border border-[#EDEBE3] flex flex-col justify-between">
              <div>
                <p class="text-xs uppercase tracking-[0.2em] text-[#9C6126] font-semibold mb-2">GOVERNANCE</p>
                <h3 class="font-display text-2xl text-[#6A0C15] mb-2">Advisory Board</h3>
                <p class="text-[15.5px] text-[#3B1719]">Introductions to our Advisory Board members are on their way.</p>
              </div>
            </div>
            <div class="rounded-3xl bg-[#FBFAF7] border border-[#EDEBE3] overflow-hidden card-elevate">
              <img src="${pUrl('art-palette.jpg')}" alt="Join the Team" class="w-full h-40 object-cover max-w-full" />
              <div class="p-6">
                <p class="text-xs uppercase tracking-[0.2em] text-[#9C6126] font-semibold mb-1">CAREERS</p>
                <h3 class="font-display text-2xl text-[#6A0C15] mb-2">Join the Team</h3>
                <p class="text-[15.5px] text-[#3B1719] mb-3">Passionate educators and support staff can register speculative interest year-round.</p>
                <a href="#/careers" data-route="careers" class="nav-link text-xs font-semibold text-[#9C6126] inline-flex items-center gap-1">Work at Petits <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i></a>
              </div>
            </div>
            <div id="workshops" class="rounded-3xl bg-[#FBFAF7] border border-[#EDEBE3] overflow-hidden card-elevate">
              <img src="${pUrl('parent-network.jpg')}" alt="Parent Business Network & Workshops" class="w-full h-40 object-cover max-w-full" />
              <div class="p-6">
                <p class="text-xs uppercase tracking-[0.2em] text-[#9C6126] font-semibold mb-1">FAMILIES</p>
                <h3 class="font-display text-2xl text-[#6A0C15] mb-2">Parent Workshops &amp; Network</h3>
                <p class="text-[15.5px] text-[#3B1719] mb-3">Our upcoming series of online parent workshops and Parent Business Network directory.</p>
                <a href="#/business-network" data-route="business-network" class="nav-link text-xs font-semibold text-[#9C6126] inline-flex items-center gap-1">Parent Business Network <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i></a>
              </div>
            </div>
          </div>
        </section>
        ${renderVisitCta("VISIT US", "Come and See For Yourself.", "Book a private tour of our classrooms, sports hall and facilities.", pUrl("facility-sports-hall.jpg"))}
      `;
    }

    function renderLearning() {
      const eyfs7 = ["Communication & Language", "Personal, Social & Emotional Development", "Physical Development", "Literacy", "Mathematics", "Understanding the World", "Expressive Arts & Design"];
      const primary11 = ["English", "Mathematics", "Science", "Computing", "Global Perspectives", "Humanities", "Art & Design", "Music", "Physical Education", "French", "Twi"];
      const eyPhotos = [
        { file: "water-wall.jpg", label: "THE WATER WALL" },
        { file: "water-tray.jpg", label: "MESSY PLAY" },
        { file: "sand-play.jpg", label: "GROWING BEDS" },
        { file: "phonics-carpet.jpg", label: "OUR ROOMS" },
        { file: "role-play-shop.jpg", label: "MAKING FRIENDS" }
      ];
      const priPhotos = [
        { file: "facility-science-2.jpg", label: "THE LABORATORY" },
        { file: "robotics.jpg", label: "ROBOTICS CLUB" },
        { file: "facility-library-2.jpg", label: "THE LIBRARY" },
        { file: "smartboard.jpg", label: "LESSONS" },
        { file: "science-lab-work.jpg", label: "THE ART STUDIO" }
      ];

      return `
        ${renderPageHero(
          "CURRICULUM · 6 MONTHS TO 11 YEARS",
          "Inspiring a Lifelong Love of Learning.",
          "Early Years follows the EYFS Framework with Practical Life; Primary follows Cambridge Primary enriched by the Scholars Skills for Life Curriculum.",
          pUrl("learning-hero.jpg")
        )}

        <section id="schools" class="py-16 px-4 sm:px-6 lg:px-8 bg-[#FBFAF7]">
          <div class="max-w-7xl mx-auto">
            <div class="max-w-3xl mb-12">
              <p class="text-xs uppercase tracking-[0.22em] text-[#9C6126] font-semibold mb-2">ACADEMIC FRAMEWORK</p>
              <h2 class="font-display text-3xl sm:text-5xl text-[#6A0C15] font-medium mb-3">Two schools, one journey.</h2>
              <p class="text-base text-[#3B1719] leading-relaxed">Early Years and Primary have their own marks, their own colour and their own way of spending a day. Scroll on to follow a child from one to the next.</p>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <!-- Early Years Card (early-years.webp logo + 5 labeled photos) -->
              <div class="rounded-3xl bg-[#F5F4EF] border border-[#EDEBE3] overflow-hidden flex flex-col justify-between card-elevate">
                <div>
                  <div class="relative">
                    <img src="${pUrl(eyPhotos[0].file)}" alt="${eyPhotos[0].label}" class="w-full h-60 object-cover max-w-full cursor-pointer lightbox-img" />
                    <span class="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-[#3D060B]/80 text-white text-[10px] font-semibold tracking-wider">${eyPhotos[0].label}</span>
                  </div>
                  <div class="grid grid-cols-2 gap-2.5 p-3 bg-white border-b border-[#EDEBE3]">
                    ${eyPhotos.slice(1).map(ph => `
                      <div class="relative rounded-xl overflow-hidden group">
                        <img src="${pUrl(ph.file)}" alt="${ph.label}" class="h-28 w-full object-cover cursor-pointer lightbox-img max-w-full group-hover:scale-105 transition-transform duration-300" />
                        <span class="absolute bottom-2 left-2 px-2.5 py-1 rounded-full bg-[#3D060B]/85 text-white text-xs font-semibold tracking-wide pointer-events-none">${ph.label}</span>
                      </div>
                    `).join("")}
                  </div>
                  <div class="p-8">
                    <img src="${MEDIA.logos.earlyYears}" alt="Petits Early Years Logo" class="h-12 w-auto object-contain mb-4 max-w-full" />
                    <span class="px-3 py-1 rounded-full bg-[#F8EDDD] text-[#855121] text-xs font-semibold">BAMBINO TO RECEPTION · 6 MONTHS TO 5 YEARS</span>
                    <h3 class="font-display text-3xl text-[#6A0C15] mt-3 mb-3">Where a Love of Learning Begins.</h3>
                    <p class="text-[15.5px] text-[#3B1719] mb-5 leading-relaxed">The first years of a child's education should feel like discovery. Within the EYFS Framework, children learn through purposeful play, exploration, conversation and Practical Life, because that is how young children actually learn.</p>
                    <p class="text-[11px] uppercase tracking-[0.18em] text-[#9C6126] font-semibold mb-2.5">SEVEN AREAS OF LEARNING</p>
                    <ul class="space-y-2 text-sm text-[#3B1719] font-medium mb-6">
                      ${eyfs7.map(item => `<li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-[#CD8537]"></span>${item}</li>`).join("")}
                    </ul>
                  </div>
                </div>
                <div class="px-8 pb-8">
                  <a href="#/early-years" data-route="early-years" class="nav-link btn-burgundy px-6 py-3 text-xs font-semibold inline-flex items-center gap-2">Explore Early Years <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i></a>
                </div>
              </div>

              <!-- Primary Card (primary-school.webp logo + 5 labeled photos) -->
              <div class="rounded-3xl bg-[#F5F4EF] border border-[#EDEBE3] overflow-hidden flex flex-col justify-between card-elevate">
                <div>
                  <div class="relative">
                    <img src="${pUrl(priPhotos[0].file)}" alt="${priPhotos[0].label}" class="w-full h-60 object-cover max-w-full cursor-pointer lightbox-img" />
                    <span class="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-[#3D060B]/80 text-white text-[10px] font-semibold tracking-wider">${priPhotos[0].label}</span>
                  </div>
                  <div class="grid grid-cols-2 gap-2.5 p-3 bg-white border-b border-[#EDEBE3]">
                    ${priPhotos.slice(1).map(ph => `
                      <div class="relative rounded-xl overflow-hidden group">
                        <img src="${pUrl(ph.file)}" alt="${ph.label}" class="h-28 w-full object-cover cursor-pointer lightbox-img max-w-full group-hover:scale-105 transition-transform duration-300" />
                        <span class="absolute bottom-2 left-2 px-2.5 py-1 rounded-full bg-[#3D060B]/85 text-white text-xs font-semibold tracking-wide pointer-events-none">${ph.label}</span>
                      </div>
                    `).join("")}
                  </div>
                  <div class="p-8">
                    <img src="${MEDIA.logos.primarySchool}" alt="Petits Primary School Logo" class="h-12 w-auto object-contain mb-4 max-w-full" />
                    <span class="px-3 py-1 rounded-full bg-[#F8EDDD] text-[#855121] text-xs font-semibold">YEARS 1–6 · AGES 5–11</span>
                    <h3 class="font-display text-3xl text-[#6A0C15] mt-3 mb-3">Strong Academics. Bigger Thinking.</h3>
                    <p class="text-[15.5px] text-[#3B1719] mb-5 leading-relaxed">Cambridge Primary, enriched by the Scholars Skills for Life Curriculum. Lessons ask children to question, collaborate and investigate rather than memorise, so they leave each year not only knowing more but thinking better.</p>
                    <p class="text-[11px] uppercase tracking-[0.18em] text-[#9C6126] font-semibold mb-2.5">ELEVEN SUBJECTS &amp; SPECIALISMS</p>
                    <div class="flex flex-wrap gap-1.5 mb-6">
                      ${primary11.map(sub => `<span class="px-3.5 py-1.5 rounded-full bg-white border border-[#DFDCD2] text-sm text-[#6A0C15] font-medium">${sub}</span>`).join("")}
                    </div>
                  </div>
                </div>
                <div class="px-8 pb-8">
                  <a href="#/primary" data-route="primary" class="nav-link btn-burgundy px-6 py-3 text-xs font-semibold inline-flex items-center gap-2">Explore Cambridge Primary <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i></a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- INTERACTIVE DUAL-LENS CURRICULUM MATRIX: ACADEMICS × SKILLS FOR LIFE -->
        <section id="dual-lens" class="py-16 px-4 sm:px-6 lg:px-8 bg-[#3D060B] burgundy-ambient text-[#FDFCFA]">
          <div class="max-w-7xl mx-auto">
            <div class="max-w-3xl mb-8">
              <p class="text-xs uppercase tracking-[0.22em] text-[#E5C194] font-semibold mb-2">THE PETITS EDUCATIONAL NARRATIVE</p>
              <h2 class="font-display text-3xl sm:text-5xl font-medium mb-3">Where Rigorous Academics Meet Usable Life Capability.</h2>
              <p class="text-sm sm:text-base text-[#F7EFEA]">Select an interdisciplinary pairing below to see how classroom knowledge turns into real-world judgment.</p>
            </div>

            <div class="flex flex-wrap gap-2 mb-8">
              ${DUAL_LENS_4.map((dl, idx) => `
                <button type="button" data-lens-idx="${idx}" class="px-4 py-2.5 rounded-full text-xs font-semibold transition-all ${idx === state.lensIdx ? 'bg-[#CD8537] text-white shadow-lg' : 'bg-white/10 text-[#F7EFEA] hover:bg-white/20 border border-white/15'}">
                  ${dl.academic} × ${dl.lifeSkill}
                </button>
              `).join("")}
            </div>

            ${(() => {
              const dl = DUAL_LENS_4[state.lensIdx];
              return `
                <div class="rounded-[2rem] bg-[#6A0C15]/55 border border-white/15 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div class="lg:col-span-5 rounded-2xl overflow-hidden border border-white/15 h-72">
                    <img src="${dl.img}" alt="${dl.headline}" class="w-full h-full object-cover max-w-full cursor-pointer lightbox-img" />
                  </div>
                  <div class="lg:col-span-7 space-y-4">
                    <div class="flex flex-wrap items-center gap-2 text-xs">
                      <span class="px-3 py-1 rounded-full bg-white/15 text-[#E5C194] font-semibold">${dl.academic}</span>
                      <span class="text-[#DAA565] font-bold">×</span>
                      <span class="px-3 py-1 rounded-full bg-[#CD8537]/30 border border-[#DAA565]/40 text-white font-semibold">${dl.lifeSkill}</span>
                    </div>
                    <h3 class="font-display text-2xl sm:text-4xl font-medium text-white">${dl.headline}</h3>
                    <p class="text-sm sm:text-base text-[#F7EFEA] leading-relaxed">${dl.desc}</p>
                    <div class="pt-2">
                      <a href="#/${dl.route}#${dl.anchor}" data-route="${dl.route}" data-anchor="${dl.anchor}" class="nav-link btn-gold px-6 py-3 text-xs font-semibold inline-flex items-center gap-1.5">
                        Explore inside curriculum <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                      </a>
                    </div>
                  </div>
                </div>
              `;
            })()}
          </div>
        </section>

        <section id="enrichment" class="py-16 px-4 sm:px-6 lg:px-8 bg-[#F5F4EF]">
          <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="p-8 rounded-3xl bg-[#FBFAF7] border border-[#EDEBE3] card-elevate">
              <p class="text-xs uppercase tracking-[0.2em] text-[#9C6126] font-semibold mb-2">STRETCH &amp; CHALLENGE</p>
              <h3 class="font-display text-2xl text-[#6A0C15] mb-3">Enrichment Programmes</h3>
              <p class="text-[15.5px] text-[#3B1719] mb-4">Project-based learning, STEAM challenges, excursions, 13 after-school clubs and leadership opportunities extending able and curious learners.</p>
              <a href="#/extended" data-route="extended" class="nav-link text-xs font-semibold text-[#9C6126] inline-flex items-center gap-1">Explore Extended Learning <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i></a>
            </div>
            <div class="p-8 rounded-3xl bg-[#FBFAF7] border border-[#EDEBE3] card-elevate">
              <p class="text-xs uppercase tracking-[0.2em] text-[#9C6126] font-semibold mb-2">EVERY LEARNER</p>
              <h3 class="font-display text-2xl text-[#6A0C15] mb-3">SEND &amp; Inclusion</h3>
              <p class="text-[15.5px] text-[#3B1719] mb-4">Our semi-inclusive mainstream approach supports mild to moderate learning needs, EAL pupils and tailored classroom adjustments.</p>
              <a href="#/learning/send-inclusion" data-route="send-inclusion" class="nav-link text-xs font-semibold text-[#9C6126] inline-flex items-center gap-1">Read SEND &amp; Inclusion Policy <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i></a>
            </div>
          </div>
        </section>

        <section id="approach" class="py-16 px-4 sm:px-6 lg:px-8 bg-[#FBFAF7]">
          <div class="max-w-7xl mx-auto">
            <p class="text-xs uppercase tracking-[0.22em] text-[#9C6126] font-semibold mb-2">APPROACHES TO LEARNING</p>
            <h2 class="font-display text-3xl sm:text-4xl text-[#6A0C15] mb-8">How We Teach</h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div class="rounded-3xl bg-[#F5F4EF] border border-[#EDEBE3] overflow-hidden card-elevate">
                <img src="${pUrl('phonics-carpet.jpg')}" alt="Every Child Learns Differently" class="w-full h-44 object-cover max-w-full cursor-pointer lightbox-img" />
                <div class="p-6">
                  <h3 class="font-display text-xl text-[#6A0C15] mb-2">Every Child Learns Differently</h3>
                  <p class="text-[15.5px] text-[#3B1719]">Small classes allow teachers to adapt questioning, pacing and support to each pupil’s developmental stage.</p>
                </div>
              </div>
              <div class="rounded-3xl bg-[#F5F4EF] border border-[#EDEBE3] overflow-hidden card-elevate">
                <img src="${pUrl('role-play-shop.jpg')}" alt="Literacy Plus Programme" class="w-full h-44 object-cover max-w-full cursor-pointer lightbox-img" />
                <div class="p-6">
                  <h3 class="font-display text-xl text-[#6A0C15] mb-2">Literacy Plus Programme</h3>
                  <p class="text-[15.5px] text-[#3B1719]">From Early Readers storytelling and phonics to DEAR, guided reading, rich vocabulary and public speaking.</p>
                </div>
              </div>
              <div class="rounded-3xl bg-[#F5F4EF] border border-[#EDEBE3] overflow-hidden card-elevate">
                <img src="${pUrl('science-lab-work.jpg')}" alt="Measuring Progress, Not Pressure" class="w-full h-44 object-cover max-w-full cursor-pointer lightbox-img" />
                <div class="p-6">
                  <h3 class="font-display text-xl text-[#6A0C15] mb-2">Measuring Progress, Not Pressure</h3>
                  <p class="text-[15.5px] text-[#3B1719]">Observational tracking in Early Years, Personal Success Plans in Upper Primary and Cambridge Primary Checkpoint readiness.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="secondary" class="py-14 px-4 sm:px-6 lg:px-8 bg-[#F8EDDD]/60 border-y border-[#EDEBE3]">
          <div class="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p class="text-xs uppercase tracking-[0.2em] text-[#855121] font-semibold mb-1">FROM YEAR 5 ONWARDS</p>
              <h3 class="font-display text-2xl sm:text-3xl text-[#6A0C15]">Secondary School Preparation &amp; Acceptance</h3>
              <p class="text-[15.5px] text-[#3B1719] mt-1">Structured academic preparation, interview confidence and family guidance for leading secondary schools in Ghana and abroad.</p>
            </div>
            <a href="#/alumni#preparation" data-route="alumni" data-anchor="preparation" class="nav-link btn-burgundy px-6 py-3 text-xs font-semibold shrink-0">Graduate Pathways</a>
          </div>
        </section>
        ${renderVisitCta("SEE LEARNING LIVE", "Walk Our Classrooms.", "Book a tour to see EYFS and Cambridge Primary in session.", pUrl("learning-tour.jpg"))}
      `;
    }

    function renderEarlyYears() {
      const diffs = [
        ["Small Class Sizes", "High adult-to-child ratios so every baby, toddler and preschooler receives attentive care."],
        ["Personalised Care", "Routines adapted to your child's feeding, sleep and developmental rhythm from 6 months."],
        ["Early Readers", "Daily storytelling, rhyme, phonological awareness, phonics and take-home reading packets."],
        ["Practical Life", "Dressing, tidying, pouring, preparing simple foods and caring for one's own belongings."],
        ["Learning Through Play", "Sand, water, construction and role-play designed around EYFS milestones."],
        ["Nurturing Spaces", "Calm, sunlit therapeutic classrooms furnished at a young child's height."],
        ["Inspiring Educators", "Specialist Early Years practitioners trained in child observation and First Aid."],
        ["Strong Parent Communication", "Daily updates, photos and notes sent directly through our Famly parent app."]
      ];
      return `
        ${renderPageHero(
          "EARLY YEARS & NURSERY · 6 MONTHS TO 5 YEARS",
          "Where Wonder Meets Independence.",
          "Bambino, Tiny, Tweenie, Preschool and Reception—purposeful play and Practical Life within the British EYFS Framework.",
          pUrl("early-years-hero.jpg"),
          MEDIA.mascot.pencil,
          MEDIA.logos.earlyYears
        )}

        <section class="py-16 px-4 sm:px-6 lg:px-8 bg-[#FBFAF7]">
          <div class="max-w-7xl mx-auto">
            <h2 class="font-display text-3xl sm:text-4xl text-[#6A0C15] mb-8">Eight Early Years Differentiators</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              ${diffs.map(([t, d]) => `
                <div class="p-6 rounded-2xl bg-[#F5F4EF] border border-[#EDEBE3]">
                  <h3 class="font-display text-lg text-[#6A0C15] font-semibold mb-2">${t}</h3>
                  <p class="text-[15px] text-[#3B1719] leading-relaxed">${d}</p>
                </div>
              `).join("")}
            </div>
          </div>
        </section>

        <section id="how-we-learn" class="py-16 px-4 sm:px-6 lg:px-8 bg-[#F5F4EF]">
          <div class="max-w-7xl mx-auto space-y-8">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div class="lg:col-span-6">
                <img src="${pUrl('practical-life.jpg')}" alt="Practical Life in Early Years" class="w-full h-96 object-cover rounded-3xl border border-[#EDEBE3] shadow-md max-w-full cursor-pointer lightbox-img" />
              </div>
              <div class="lg:col-span-6 space-y-4">
                <div class="flex items-center gap-3">
                  <img src="${MEDIA.mascot.point}" alt="Bear Pointing" class="w-14 h-14 object-contain max-w-full h-auto" />
                  <p class="text-xs uppercase tracking-[0.2em] text-[#9C6126] font-semibold">HOW WE LEARN</p>
                </div>
                <h2 class="font-display text-3xl sm:text-4xl text-[#6A0C15]">Play is how young children think.</h2>
                <p class="text-[15.5px] text-[#3B1719] leading-relaxed">Play is not a break from learning in Early Years: it is one of the most powerful ways young children explore volume, balance, empathy and language.</p>
                <p class="text-[15.5px] text-[#3B1719] leading-relaxed">Alongside all seven EYFS areas and shaded outdoor play, Practical Life builds coordination, concentration and quiet pride in doing things independently.</p>
              </div>
            </div>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
              ${["block-play.jpg", "water-tray.jpg", "facility-early-years.jpg", "sand-play.jpg"].map(img => `
                <img src="${pUrl(img)}" alt="Early Years Play" class="h-44 w-full object-cover rounded-2xl border border-[#EDEBE3] cursor-pointer lightbox-img max-w-full" />
              `).join("")}
            </div>
          </div>
        </section>

        <section id="words-and-stories" class="py-16 px-4 sm:px-6 lg:px-8 bg-[#FBFAF7]">
          <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="rounded-3xl bg-[#F5F4EF] border border-[#EDEBE3] overflow-hidden">
              <div class="grid grid-cols-3 gap-1 bg-white p-1.5 border-b border-[#EDEBE3]">
                <img src="${pUrl('early-readers.jpg')}" alt="Early Readers" class="h-36 w-full object-cover rounded-xl cursor-pointer lightbox-img max-w-full" />
                <img src="${pUrl('phonics-carpet.jpg')}" alt="Phonics Carpet" class="h-36 w-full object-cover rounded-xl cursor-pointer lightbox-img max-w-full" />
                <img src="${pUrl('activity-table.jpg')}" alt="Activity Table" class="h-36 w-full object-cover rounded-xl cursor-pointer lightbox-img max-w-full" />
              </div>
              <div class="p-8">
                <div class="flex items-center justify-between mb-2">
                  <p class="text-xs uppercase tracking-[0.2em] text-[#9C6126] font-semibold">WORDS &amp; STORIES</p>
                  <img src="${MEDIA.mascot.think}" alt="Bear Thinking" class="w-12 h-12 object-contain max-w-full h-auto" />
                </div>
                <h3 class="font-display text-2xl text-[#6A0C15] mb-3">Early Readers &amp; Phonics</h3>
                <p class="text-[15.5px] text-[#3B1719]">Structured phonics, rich picture books, rhyme, conversation and curated reading packets foster a natural love of books before Year 1.</p>
              </div>
            </div>
            <div id="growing-up" class="p-8 rounded-3xl bg-[#F5F4EF] border border-[#EDEBE3] flex flex-col justify-between">
              <div>
                <p class="text-xs uppercase tracking-[0.2em] text-[#9C6126] font-semibold mb-2">GROWING UP</p>
                <h3 class="font-display text-2xl text-[#6A0C15] mb-3">Primary School Readiness</h3>
                <p class="text-[15.5px] text-[#3B1719] leading-relaxed">By Reception, children transition smoothly into Cambridge Primary with social confidence, early numeracy, phonetic fluency and self-care skills.</p>
              </div>
              <div class="flex items-center gap-4 pt-6">
                <img src="${MEDIA.mascot.thumbs}" alt="Bear Thumbs Up" class="w-20 h-20 object-contain bg-white rounded-2xl p-2 border border-[#EDEBE3] max-w-full h-auto" />
                <img src="${MEDIA.mascot.graduate}" alt="Bear Graduate" class="w-20 h-20 object-contain bg-white rounded-2xl p-2 border border-[#EDEBE3] max-w-full h-auto" />
              </div>
            </div>
          </div>
        </section>
        ${renderVisitCta("COME AND PLAY", "See Early Years in Action.", "Book a personalised 90-minute tour to visit our Bambino through Reception classrooms.")}
      `;
    }

    function renderPrimary() {
      return `
        ${renderPageHero(
          "CAMBRIDGE PRIMARY · YEARS 1 TO 6",
          "Strong Academics. Bigger Thinking.",
          "Cambridge Primary core rigour paired with Literacy Plus and all twelve strands of the Scholars Skills for Life Curriculum.",
          pUrl("primary-hero.jpg"),
          MEDIA.mascot.graduate,
          MEDIA.logos.primarySchool
        )}

        <section id="core" class="py-16 px-4 sm:px-6 lg:px-8 bg-[#FBFAF7]">
          <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div class="lg:col-span-6 space-y-4">
              <p class="text-xs uppercase tracking-[0.2em] text-[#9C6126] font-semibold">CAMBRIDGE INTERNATIONAL</p>
              <h2 class="font-display text-3xl sm:text-4xl text-[#6A0C15]">Core Subjects &amp; Checkpoint Readiness</h2>
              <p class="text-[15.5px] text-[#3B1719] leading-relaxed">In English, Mathematics and Science, pupils build deep conceptual understanding, analytical reasoning and scientific enquiry—culminating in Cambridge Primary Checkpoint in Year 6.</p>
              <p class="text-[15.5px] text-[#3B1719] leading-relaxed">Our broad curriculum spans Computing, Design &amp; Technology, Music &amp; Arts, Physical Education &amp; Sport, Global Perspectives, Humanities, French and Twi.</p>
            </div>
            <div class="lg:col-span-6 grid grid-cols-2 gap-4">
              <img src="${pUrl('smartboard.jpg')}" alt="Smartboard Lesson" class="w-full h-64 object-cover rounded-3xl border border-[#EDEBE3] shadow-md max-w-full cursor-pointer lightbox-img" />
              <img src="${pUrl('science-pour.jpg')}" alt="Primary Science Experiment" class="w-full h-64 object-cover rounded-3xl border border-[#EDEBE3] shadow-md max-w-full cursor-pointer lightbox-img" />
            </div>
          </div>
        </section>

        <section id="literacy-plus" class="py-16 px-4 sm:px-6 lg:px-8 bg-[#F5F4EF]">
          <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div class="lg:col-span-6 grid grid-cols-2 gap-4">
              <img src="${pUrl('literacy-plus.jpg')}" alt="Literacy Plus" class="w-full h-64 object-cover rounded-3xl border border-[#EDEBE3] shadow-md max-w-full cursor-pointer lightbox-img" />
              <img src="${pUrl('library-browse.jpg')}" alt="Library Browsing" class="w-full h-64 object-cover rounded-3xl border border-[#EDEBE3] shadow-md max-w-full cursor-pointer lightbox-img" />
            </div>
            <div class="lg:col-span-6 space-y-4">
              <p class="text-xs uppercase tracking-[0.2em] text-[#9C6126] font-semibold">SIGNATURE READING &amp; ORACY</p>
              <h2 class="font-display text-3xl sm:text-4xl text-[#6A0C15]">Literacy Plus, DEAR &amp; Guided Reading</h2>
              <p class="text-[15.5px] text-[#3B1719] leading-relaxed">Continuing from Early Readers, Literacy Plus weaves together systematic phonics, daily DEAR (Drop Everything and Read), small-group guided reading, vocabulary development, modelled writing and articulate public speaking.</p>
            </div>
          </div>
        </section>

        <!-- Broad Curriculum 4-Photo Strip -->
        <section id="broad-curriculum" class="py-16 px-4 sm:px-6 lg:px-8 bg-[#FBFAF7]">
          <div class="max-w-7xl mx-auto">
            <p class="text-xs uppercase tracking-[0.22em] text-[#9C6126] font-semibold mb-2">SPECIALIST SUBJECTS</p>
            <h2 class="font-display text-3xl sm:text-4xl text-[#6A0C15] mb-8">Broad &amp; Balanced Primary Curriculum</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              ${[
                { title: "Computing & Robotics", img: pUrl("robotics.jpg") },
                { title: "Design & Textiles", img: pUrl("textiles.jpg") },
                { title: "Music & Performance", img: pUrl("keyboard.jpg") },
                { title: "Physical Education & Sport", img: pUrl("football.jpg") }
              ].map(item => `
                <div class="rounded-3xl bg-[#F5F4EF] border border-[#EDEBE3] overflow-hidden">
                  <img src="${item.img}" alt="${item.title}" class="w-full h-48 object-cover max-w-full cursor-pointer lightbox-img" />
                  <div class="p-5"><h3 class="font-display text-lg text-[#6A0C15] font-semibold">${item.title}</h3></div>
                </div>
              `).join("")}
            </div>
          </div>
        </section>

        <section id="skills-for-life" class="py-16 px-4 sm:px-6 lg:px-8 bg-[#F5F4EF]">
          <div class="max-w-7xl mx-auto">
            <p class="text-xs uppercase tracking-[0.22em] text-[#9C6126] font-semibold mb-2">YEARS 1 – 6 SPOTLIGHTS</p>
            <h2 class="font-display text-3xl sm:text-4xl text-[#6A0C15] mb-8">Scholars Skills for Life in Primary</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div id="financial-literacy" class="rounded-3xl bg-[#FBFAF7] border border-[#EDEBE3] overflow-hidden">
                <img src="${pUrl('financial-literacy.jpg')}" alt="Financial Literacy" class="w-full h-48 object-cover max-w-full cursor-pointer lightbox-img" />
                <div class="p-7">
                  <h3 class="font-display text-2xl text-[#6A0C15] mb-2">Financial Literacy</h3>
                  <p class="text-[15.5px] text-[#3B1719]">What things cost, budgeting, saving and responsible financial decisions practised through real classroom projects.</p>
                </div>
              </div>
              <div id="first-aid" class="rounded-3xl bg-[#FBFAF7] border border-[#EDEBE3] overflow-hidden">
                <img src="${pUrl('first-aid-bandage.jpg')}" alt="Young First Aid" class="w-full h-48 object-cover max-w-full cursor-pointer lightbox-img" />
                <div class="p-7">
                  <h3 class="font-display text-2xl text-[#6A0C15] mb-2">Young First Aid</h3>
                  <p class="text-[15.5px] text-[#3B1719]">Recognising emergencies, calling for help properly and basic life-saving assistance including CPR.</p>
                </div>
              </div>
              <div id="public-speaking" class="rounded-3xl bg-[#FBFAF7] border border-[#EDEBE3] overflow-hidden">
                <img src="${pUrl('gallery-hands-up.jpg')}" alt="Public Speaking" class="w-full h-48 object-cover max-w-full cursor-pointer lightbox-img" />
                <div class="p-7">
                  <h3 class="font-display text-2xl text-[#6A0C15] mb-2">Public Speaking</h3>
                  <p class="text-[15.5px] text-[#3B1719]">Standing up, structuring an argument, speaking clearly and listening well to audiences from class debates to whole-school assemblies.</p>
                </div>
              </div>
              <div id="petits-preneur" class="rounded-3xl bg-[#FBFAF7] border border-[#EDEBE3] overflow-hidden">
                <img src="${pUrl('cooking-class.jpg')}" alt="Petits-preneur & Practical Life" class="w-full h-48 object-cover max-w-full cursor-pointer lightbox-img" />
                <div class="p-7">
                  <h3 class="font-display text-2xl text-[#6A0C15] mb-2">Petits-preneur &amp; Practical Skills</h3>
                  <p class="text-[15.5px] text-[#3B1719]">From original idea to enterprise: designing a product, cooking, organising, serving customers and calculating profit.</p>
                </div>
              </div>
            </div>
            <div id="learning-and-progress" class="mt-8 rounded-3xl bg-[#F8EDDD]/70 border border-[#EDEBE3] overflow-hidden grid grid-cols-1 md:grid-cols-12 items-center">
              <div class="md:col-span-4 h-52 md:h-full">
                <img src="${pUrl('robotics-team.jpg')}" alt="Robotics Team" class="w-full h-full object-cover max-w-full cursor-pointer lightbox-img" />
              </div>
              <div class="md:col-span-8 p-7 sm:p-9">
                <h3 class="font-display text-2xl text-[#6A0C15] mb-2">Personalised Progress &amp; Personal Success Plans</h3>
                <p class="text-[15.5px] text-[#3B1719]">In Upper Primary, Personal Success Plans bring pupils, teachers and parents together around clear individual academic and personal priorities.</p>
              </div>
            </div>
          </div>
        </section>
        ${renderVisitCta("VISIT PRIMARY", "See an ordinary Tuesday.", "Walk through Years 1 to 6 during a normal learning morning with our Principal and Admissions team.")}
      `;
    }

    function renderSendInclusion() {
      const sendAreas = [
        { title: "Cognition & Learning", desc: "Targeted differentiation, scaffolded tasks and small-group literacy or numeracy reinforcement.", img: pUrl("send-play-pods.jpg") },
        { title: "Communication & Interaction", desc: "Structured language routines, visual cues, social communication support and EAL scaffolding.", img: pUrl("send-clap.jpg") },
        { title: "Social, Emotional & Mental Health", desc: "Therapeutic classrooms, pastoral check-ins and access to school guidance counselling.", img: pUrl("send-friends.jpg") },
        { title: "Sensory & Physical", desc: "Thoughtful classroom adjustments and collaboration with external specialists where agreed.", img: pUrl("send-lab-coats.jpg") }
      ];
      return `
        ${renderPageHero(
          "LEARNING SUPPORT & EAL",
          "SEND & Inclusion Support",
          "A thoughtful, semi-inclusive mainstream environment where children with mild to moderate additional needs are supported with dignity and honesty.",
          pUrl("joy-friends.jpg")
        )}

        <section class="py-16 px-4 sm:px-6 lg:px-8 bg-[#FBFAF7]">
          <div class="max-w-7xl mx-auto space-y-12">
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              ${sendAreas.map(area => `
                <div class="rounded-3xl bg-[#F5F4EF] border border-[#EDEBE3] overflow-hidden">
                  <img src="${area.img}" alt="${area.title}" class="w-full h-48 object-cover max-w-full cursor-pointer lightbox-img" />
                  <div class="p-6">
                    <h3 class="font-display text-xl text-[#6A0C15] mb-2">${area.title}</h3>
                    <p class="text-[15px] text-[#3B1719] leading-relaxed">${area.desc}</p>
                  </div>
                </div>
              `).join("")}
            </div>

            <div class="p-8 rounded-3xl bg-[#F5F4EF] border border-[#EDEBE3]">
              <h2 class="font-display text-2xl sm:text-3xl text-[#6A0C15] mb-4">5-Step SEND Admissions Journey (Up to 6 Weeks)</h2>
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 text-sm">
                ${[
                  "1. Open Disclosure & Reports Shared at Enquiry",
                  "2. Family Meeting & Needs Review",
                  "3. Classroom Observation / Trial Assessment",
                  "4. Provision & Reasonable Adjustment Check",
                  "5. Shared Support Plan & Placement Decision"
                ].map(step => `<div class="p-4 rounded-2xl bg-white border border-[#EDEBE3] font-semibold text-[#6A0C15]">${step}</div>`).join("")}
              </div>
              <p class="text-[15px] text-[#3B1719] mt-5">Aligned with Ghana’s Inclusive Education Policy, Persons with Disability Act, Children’s Act, Data Protection Act, NaSIA standards and Cambridge International access arrangements.</p>
            </div>
          </div>
        </section>
        ${renderVisitCta()}
      `;
    }

    function renderAdmissions() {
      const steps = [
        ["1", "Submit Inquiry", "Complete our online Famly enquiry form or message admissions on WhatsApp."],
        ["2", "Book a Tour", "Enjoy a private 90-minute campus tour and meet our Principal and Director of Admissions."],
        ["3", "Submit Application", "Return the formal application pack along with previous school reports and records."],
        ["4", "Assessment Day", "An age-appropriate play session or academic readiness visit in a calm setting."],
        ["5", "Offer & Acceptance", "Receive a formal offer letter and confirm your child’s place in the Petits family."]
      ];

      return `
        ${renderPageHero(
          "ADMISSIONS & SCHOOL TOURS",
          "Join the Petits Family",
          "Welcoming children from six months (Bambino) through Year 6 (age 11), with rolling tours throughout the academic year.",
          pUrl("joy-pair.jpg"),
          MEDIA.mascot.walkCycle
        )}

        <!-- 5-Step Process -->
        <section id="process" class="py-16 px-4 sm:px-6 lg:px-8 bg-[#FBFAF7]">
          <div class="max-w-7xl mx-auto">
            <p class="text-xs uppercase tracking-[0.22em] text-[#9C6126] font-semibold mb-2">HOW TO APPLY</p>
            <h2 class="font-display text-3xl sm:text-4xl text-[#6A0C15] mb-8">Five Steps to Enrolment</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
              ${steps.map(([n, t, d]) => `
                <div class="p-6 rounded-3xl bg-[#F5F4EF] border border-[#EDEBE3] flex flex-col justify-between">
                  <div>
                    <span class="w-9 h-9 rounded-full bg-[#6A0C15] text-white text-sm font-bold flex items-center justify-center mb-4">${n}</span>
                    <h3 class="font-display text-xl text-[#6A0C15] mb-2">${t}</h3>
                    <p class="text-[15px] text-[#3B1719] leading-relaxed">${d}</p>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        </section>

        <!-- Interactive Class Placement Finder + Year Groups Table -->
        <section id="year-groups" class="py-16 px-4 sm:px-6 lg:px-8 bg-[#F5F4EF]">
          <div class="max-w-5xl mx-auto space-y-8">
            <div>
              <p class="text-xs uppercase tracking-[0.22em] text-[#9C6126] font-semibold mb-2">STUDENT CLASS PLACEMENT CONCIERGE</p>
              <h2 class="font-display text-3xl sm:text-4xl text-[#6A0C15] mb-2">Age &amp; Year Group Equivalency</h2>
              <p class="text-[15.5px] text-[#3B1719]">Select your child’s age range to highlight their recommended class placement and prepare a tailored enquiry.</p>
            </div>

            <!-- Interactive Placement Selector Card -->
            ${(() => {
              const sel = YEAR_GROUPS[state.placementIdx] || YEAR_GROUPS[0];
              const isEy = state.placementIdx <= 4;
              const waPlacement = `https://wa.me/233201896017?text=${encodeURIComponent('Hello Petits Scholars admissions, I would like to enquire about a place in ' + sel.group + ' (' + sel.age + ') for my child.')}`;
              return `
                <div class="p-6 sm:p-8 rounded-3xl bg-[#FBFAF7] border border-[#DAA565]/45 shadow-sm space-y-5">
                  <div class="flex flex-wrap gap-1.5">
                    ${YEAR_GROUPS.map((row, idx) => `
                      <button type="button" data-placement-idx="${idx}" class="px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${idx === state.placementIdx ? 'bg-[#6A0C15] text-white shadow' : 'bg-[#F5F4EF] text-[#6A0C15] hover:bg-[#F8EDDD] border border-[#EDEBE3]'}">
                        ${row.age}
                      </button>
                    `).join("")}
                  </div>
                  <div class="p-5 rounded-2xl bg-[#F8EDDD]/70 border border-[#DAA565]/35 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <span class="text-[11px] uppercase tracking-[0.18em] text-[#855121] font-semibold">RECOMMENDED PLACEMENT · ${sel.age}</span>
                      <h3 class="font-display text-2xl sm:text-3xl text-[#6A0C15] mt-0.5">${sel.group} <span class="text-lg font-normal text-[#5A2A2D]">— ${sel.stage}</span></h3>
                      <p class="text-[15px] text-[#3B1719] mt-1">${isEy ? 'Settling-in play visit & developmental conversation within our EYFS Nursery & Early Years rooms.' : 'Calm academic readiness day & pastoral welcome within small-group Cambridge Primary classes.'}</p>
                    </div>
                    <div class="flex flex-wrap gap-2.5 shrink-0">
                      <a href="${FAMLY_TOUR_URL}" target="_blank" rel="noopener noreferrer" class="btn-gold px-5 py-2.5 text-xs font-semibold inline-flex items-center gap-1.5">Book ${sel.group} Tour <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i></a>
                      <a href="${waPlacement}" target="_blank" rel="noopener noreferrer" class="btn-burgundy px-5 py-2.5 text-xs font-semibold inline-flex items-center gap-1.5"><i data-lucide="message-circle" class="w-3.5 h-3.5"></i> Ask about ${sel.group}</a>
                    </div>
                  </div>
                </div>
              `;
            })()}

            <div class="bg-[#FBFAF7] rounded-3xl border border-[#EDEBE3] overflow-hidden shadow-sm">
              <div class="overflow-x-auto">
                <table class="w-full text-left text-[15px]">
                  <thead class="bg-[#6A0C15] text-[#FDFCFA] text-xs uppercase tracking-wider">
                    <tr>
                      <th class="py-4 px-6">Age Range</th>
                      <th class="py-4 px-6">Class / Year Group</th>
                      <th class="py-4 px-6">Curriculum Stage</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-[#EDEBE3]">
                    ${YEAR_GROUPS.map((row, idx) => `
                      <tr data-placement-idx="${idx}" class="cursor-pointer transition-colors ${idx === state.placementIdx ? 'bg-[#F8EDDD] font-semibold' : 'hover:bg-[#F8EDDD]/40'}">
                        <td class="py-3.5 px-6 font-medium text-[#6A0C15]">${row.age}</td>
                        <td class="py-3.5 px-6 font-display font-semibold text-base text-[#855121]">${row.group}</td>
                        <td class="py-3.5 px-6 text-[#3B1719]">${row.stage}</td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        <!-- Book a Personalised Tour (admissions-tour.jpg + bear-point.webp) -->
        <section id="book" class="py-16 px-4 sm:px-6 lg:px-8 bg-[#FBFAF7]">
          <div class="max-w-7xl mx-auto rounded-[2rem] bg-[#F8EDDD]/75 border border-[#DAA565]/40 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
            <div class="lg:col-span-5 h-64 lg:h-full">
              <img src="${pUrl('admissions-tour.jpg')}" alt="Book a Personalised Tour" class="w-full h-full object-cover max-w-full cursor-pointer lightbox-img" />
            </div>
            <div class="lg:col-span-7 p-8 sm:p-12 space-y-4">
              <div class="flex items-center gap-3">
                <img src="${MEDIA.mascot.point}" alt="Bear Pointing" class="w-14 h-14 object-contain max-w-full h-auto" />
                <p class="text-xs uppercase tracking-[0.2em] text-[#855121] font-semibold">PRIVATE CAMPUS TOURS</p>
              </div>
              <h2 class="font-display text-3xl sm:text-4xl text-[#6A0C15]">Book a Personalised Tour (90 Minutes)</h2>
              <p class="text-[15.5px] text-[#3B1719] leading-relaxed">Walk through live classrooms, see our therapeutic spaces and outdoor facilities, and meet our Principal and Director of Admissions in person.</p>
              <div class="pt-2 flex flex-wrap gap-3">
                <a href="${FAMLY_TOUR_URL}" target="_blank" rel="noopener noreferrer" class="btn-gold px-7 py-3.5 text-sm font-semibold inline-flex items-center gap-2">Book via Famly <i data-lucide="arrow-up-right" class="w-4 h-4"></i></a>
                <button type="button" class="open-tour-preview-btn btn-outline-burgundy px-6 py-3.5 text-sm font-semibold inline-flex items-center gap-2"><i data-lucide="compass" class="w-4 h-4"></i> What happens on a 90-min tour?</button>
              </div>
            </div>
          </div>
        </section>

        <!-- Good to Know & Resource Requests -->
        <section id="resources" class="py-16 px-4 sm:px-6 lg:px-8 bg-[#F5F4EF]">
          <div class="max-w-7xl mx-auto space-y-8">
            <div>
              <p class="text-xs uppercase tracking-[0.22em] text-[#9C6126] font-semibold mb-2">GOOD TO KNOW &amp; RESOURCES</p>
              <h2 class="font-display text-3xl sm:text-4xl text-[#6A0C15]">Before You Apply — Ask Us for the Details</h2>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div id="standard-day" class="p-7 rounded-3xl bg-[#FBFAF7] border border-[#EDEBE3] flex flex-col justify-between">
                <div>
                  <p class="text-[11px] uppercase tracking-[0.18em] text-[#9C6126] font-semibold mb-1.5">STANDARD DAY</p>
                  <h3 class="font-display text-2xl text-[#6A0C15] mb-2">A day at Petits</h3>
                  <p class="text-[15.5px] text-[#3B1719] mb-5">Early Years and Primary each spend the day their own way. See how a day unfolds in each school.</p>
                </div>
                <a href="#/learning#schools" data-route="learning" data-anchor="schools" class="nav-link btn-outline-burgundy px-5 py-2.5 text-xs font-semibold text-center">See a day in each school</a>
              </div>

              <div id="calendar" class="p-7 rounded-3xl bg-[#FBFAF7] border border-[#EDEBE3] flex flex-col justify-between">
                <div>
                  <p class="text-[11px] uppercase tracking-[0.18em] text-[#9C6126] font-semibold mb-1.5">ACADEMIC CALENDAR</p>
                  <h3 class="font-display text-2xl text-[#6A0C15] mb-2">Term dates for the year</h3>
                  <p class="text-[15.5px] text-[#3B1719] mb-5">Term dates are published in our communications app. Families applying can ask admissions for this year's calendar.</p>
                </div>
                <button type="button" data-request-doc="Term Dates & Academic Calendar" class="open-request-btn btn-burgundy px-5 py-2.5 text-xs font-semibold">Ask for the calendar</button>
              </div>

              <div id="policy" class="p-7 rounded-3xl bg-[#FBFAF7] border border-[#EDEBE3] flex flex-col justify-between">
                <div>
                  <p class="text-[11px] uppercase tracking-[0.18em] text-[#9C6126] font-semibold mb-1.5">ADMISSIONS POLICY</p>
                  <h3 class="font-display text-2xl text-[#6A0C15] mb-2">Our Admissions Policy</h3>
                  <p class="text-[15.5px] text-[#3B1719] mb-5">How we consider applications, allocate places and support in-year entry. Ask admissions and we will send you the full policy.</p>
                </div>
                <button type="button" data-request-doc="Full Admissions Policy" class="open-request-btn btn-burgundy px-5 py-2.5 text-xs font-semibold">Request the policy</button>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="p-7 rounded-3xl bg-white border border-[#EDEBE3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 class="font-display text-2xl text-[#6A0C15]">Fee Structure</h3>
                  <p class="text-[15px] text-[#3B1719] mt-1">Full breakdown of tuition, fees and payment options for the current academic year.</p>
                </div>
                <button type="button" data-request-doc="Current Fee Structure" class="open-request-btn btn-gold px-5 py-3 text-xs font-semibold shrink-0">Request the Fee Structure</button>
              </div>
              <div class="p-7 rounded-3xl bg-white border border-[#EDEBE3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 class="font-display text-2xl text-[#6A0C15]">Term Dates &amp; Calendar</h3>
                  <p class="text-[15px] text-[#3B1719] mt-1">Key dates, holidays and events across the full academic year.</p>
                </div>
                <button type="button" data-request-doc="Academic Year Term Dates" class="open-request-btn btn-gold px-5 py-3 text-xs font-semibold shrink-0">Request Term Dates</button>
              </div>
            </div>
          </div>
        </section>
      `;
    }

    function renderExtended() {
      const sk = SKILLS_12[state.skillIdx];
      const clubs13 = ["Robotics", "Coding", "Chess", "Football", "Basketball", "Music", "Dance", "Drama", "Art", "Cooking", "Gardening", "Debate", "STEM Club"];
      const clubPhotos = ["clubs-ballet.jpg", "clubs-taekwondo.jpg", "clubs-science.jpg", "clubs-model.jpg", "clubs-ropes.jpg"];

      return `
        ${renderPageHero(
          "EXTENDED LEARNING, CLUBS & EXCURSIONS",
          "Learning Beyond the Classroom",
          "Twelve deliberate Skills for Life, signature practical programmes, educational visits and thirteen after-school clubs.",
          pUrl("climbing-frame.jpg")
        )}

        <!-- Interactive 12 Skills Selector (bear-think.webp) -->
        <section id="skills" class="py-16 px-4 sm:px-6 lg:px-8 bg-[#FBFAF7]">
          <div class="max-w-7xl mx-auto">
            <p class="text-xs uppercase tracking-[0.22em] text-[#9C6126] font-semibold mb-2">YEARS 1 – 6</p>
            <h2 class="font-display text-3xl sm:text-4xl text-[#6A0C15] mb-8">The Scholars Skills for Life Curriculum</h2>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div class="lg:col-span-5 p-8 rounded-3xl bg-[#6A0C15] text-[#FDFCFA] shadow-xl lg:sticky lg:top-36">
                <div class="flex items-center justify-between mb-5">
                  <span class="px-3.5 py-1 rounded-full bg-white/15 text-[#E5C194] text-xs font-semibold tracking-wider">SKILL ${sk.num} OF 12</span>
                  <img src="${MEDIA.mascot.think}" alt="Bear Thinking" class="w-14 h-14 rounded-full bg-[#FBFAF7] p-1.5 object-contain max-w-full h-auto" />
                </div>
                <h3 class="font-display text-3xl font-medium mb-4">${sk.title}</h3>
                <p class="text-base text-[#F7EFEA] leading-relaxed mb-6">${sk.desc}</p>
                <p class="text-xs text-[#E5C194]">Select any skill card to inspect all 12 capabilities.</p>
              </div>

              <div class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                ${SKILLS_12.map((item, idx) => `
                  <button type="button" data-skill-idx="${idx}" class="text-left p-5 rounded-2xl border transition-all ${idx === state.skillIdx ? 'bg-[#F8EDDD] border-[#CD8537] shadow-md' : 'bg-[#F5F4EF] hover:bg-white border-[#EDEBE3]'}">
                    <span class="text-xs font-bold text-[#9C6126]">${item.num}</span>
                    <h4 class="font-display text-lg text-[#6A0C15] font-semibold mt-0.5">${item.title}</h4>
                  </button>
                `).join("")}
              </div>
            </div>
          </div>
        </section>

        <!-- Signature Experiences (4 original photos) -->
        <section id="signature" class="py-16 px-4 sm:px-6 lg:px-8 bg-[#F5F4EF]">
          <div class="max-w-7xl mx-auto">
            <h2 class="font-display text-3xl sm:text-4xl text-[#6A0C15] mb-8">Signature Experiences</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div class="rounded-3xl bg-[#FBFAF7] border border-[#EDEBE3] overflow-hidden">
                <img src="${pUrl('first-aid-bandage.jpg')}" alt="Young First Aid Programme" class="w-full h-52 object-cover max-w-full cursor-pointer lightbox-img" />
                <div class="p-7">
                  <h3 class="font-display text-2xl text-[#6A0C15] mb-2">Young First Aid Programme</h3>
                  <p class="text-[15.5px] text-[#3B1719]">Hands-on emergency response, recovery position, bandaging and CPR confidence across Primary year groups.</p>
                </div>
              </div>
              <div class="rounded-3xl bg-[#FBFAF7] border border-[#EDEBE3] overflow-hidden">
                <img src="${pUrl('financial-literacy.jpg')}" alt="Financial Literacy" class="w-full h-52 object-cover max-w-full cursor-pointer lightbox-img" />
                <div class="p-7">
                  <h3 class="font-display text-2xl text-[#6A0C15] mb-2">Financial Literacy &amp; Enterprise</h3>
                  <p class="text-[15.5px] text-[#3B1719]">Real budgets, saving goals and student-run enterprises connecting classroom mathematics with everyday judgment.</p>
                </div>
              </div>
              <div id="excursions" class="rounded-3xl bg-[#FBFAF7] border border-[#EDEBE3] overflow-hidden">
                <img src="${pUrl('educational-visits.jpg')}" alt="Educational Visits & Excursions" class="w-full h-52 object-cover max-w-full cursor-pointer lightbox-img" />
                <div class="p-7">
                  <h3 class="font-display text-2xl text-[#6A0C15] mb-2">Educational Visits &amp; Excursions</h3>
                  <p class="text-[15.5px] text-[#3B1719]">Termly field trips across Accra and Ghana linking humanities, science and art directly to real institutions and landscapes.</p>
                </div>
              </div>
              <div id="project-based-learning" class="rounded-3xl bg-[#FBFAF7] border border-[#EDEBE3] overflow-hidden">
                <img src="${pUrl('project-based-learning.jpg')}" alt="Project-Based Learning" class="w-full h-52 object-cover max-w-full cursor-pointer lightbox-img" />
                <div class="p-7">
                  <h3 class="font-display text-2xl text-[#6A0C15] mb-2">Project-Based Learning &amp; STEAM</h3>
                  <p class="text-[15.5px] text-[#3B1719]">Collaborative interdisciplinary builds where children research, prototype, test and present working solutions.</p>
                </div>
              </div>
            </div>
            <div id="swimming" class="p-7 rounded-3xl bg-[#F8EDDD]/75 border border-[#DAA565]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span class="px-3 py-0.5 rounded-full bg-[#6A0C15] text-white text-[11px] font-semibold">COMING SOON</span>
                <h3 class="font-display text-2xl text-[#6A0C15] mt-2">Swimming Programme</h3>
                <p class="text-[15.5px] text-[#3B1719]">Water confidence, stroke development and water safety instruction being introduced to our extended timetable.</p>
              </div>
            </div>
          </div>
        </section>

        <!-- 13 After-School Clubs Marquee + 5 Original Club Strip Photos -->
        <section id="clubs" class="py-16 bg-[#FBFAF7] overflow-hidden">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
            <p class="text-xs uppercase tracking-[0.22em] text-[#9C6126] font-semibold mb-2">AFTER-SCHOOL PROGRAMME</p>
            <h2 class="font-display text-3xl sm:text-4xl text-[#6A0C15]">13 Termly Clubs</h2>
          </div>
          <div class="py-4 bg-[#F5F4EF] border-y border-[#EDEBE3] overflow-hidden mb-10">
            <div class="marquee-track gap-3 px-3">
              ${[...clubs13, ...clubs13].map(club => `
                <span class="mx-2 px-6 py-3 rounded-full bg-white border border-[#EDEBE3] font-display text-lg text-[#6A0C15] shadow-sm whitespace-nowrap">${club}</span>
              `).join("")}
            </div>
          </div>
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            ${clubPhotos.map(ph => `
              <img src="${pUrl(ph)}" alt="After-school club at Petits" class="h-48 w-full object-cover rounded-2xl border border-[#EDEBE3] shadow-sm cursor-pointer lightbox-img max-w-full" />
            `).join("")}
          </div>
        </section>
        ${renderVisitCta("ASK ABOUT CLUBS", "Discover Your Child’s Talents.", "Talk with admissions about our current term clubs timetable and extended learning options.", pUrl("drums.jpg"))}
      `;
    }

    function renderServices() {
      return `
        ${renderPageHero(
          "PASTORAL & DAILY SUPPORT",
          "Student Services & Wrap-Around Care",
          "Every practical and pastoral detail designed to support thriving children and working families.",
          pUrl("services-hero.jpg"),
          MEDIA.mascot.think
        )}

        <section class="py-16 px-4 sm:px-6 lg:px-8 bg-[#FBFAF7]">
          <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div id="counselling" class="p-7 rounded-3xl bg-[#F5F4EF] border border-[#EDEBE3]">
              <h3 class="font-display text-2xl text-[#6A0C15] mb-2">Guidance Counselling</h3>
              <p class="text-[15.5px] text-[#3B1719]">Access to professional school guidance and counselling in line with parental permissions, alongside daily pastoral care.</p>
            </div>
            <div id="wellness" class="p-7 rounded-3xl bg-[#F5F4EF] border border-[#EDEBE3]">
              <h3 class="font-display text-2xl text-[#6A0C15] mb-2">Wellness Centre</h3>
              <p class="text-[15.5px] text-[#3B1719]">Staffed by two school nurses working on rotation, alongside First Aid trained teaching staff and clear Famly health logs.</p>
            </div>
            <div id="ride-a-bike" class="rounded-3xl bg-[#F5F4EF] border border-[#EDEBE3] overflow-hidden">
              <img src="${pUrl('ride-a-bike.jpg')}" alt="Ride a Bike Programme" class="w-full h-44 object-cover max-w-full cursor-pointer lightbox-img" />
              <div class="p-7">
                <h3 class="font-display text-2xl text-[#6A0C15] mb-2">Ride a Bike Programme</h3>
                <p class="text-[15.5px] text-[#3B1719]">Balance, cycling confidence and road-safety awareness scheduled within our Skills for Life programme.</p>
              </div>
            </div>
          </div>

          <div id="services" class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div class="lg:col-span-5 rounded-3xl overflow-hidden border border-[#EDEBE3] shadow-md">
              <img src="${pUrl('facility-kitchen.jpg')}" alt="School Kitchen & Services" class="w-full h-80 object-cover max-w-full cursor-pointer lightbox-img" />
            </div>
            <div class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a href="#/menu" data-route="menu" class="nav-link p-6 rounded-2xl bg-[#F5F4EF] border border-[#EDEBE3] hover:border-[#CD8537]">
                <h4 class="font-display text-xl text-[#6A0C15] mb-1.5">School Meals &amp; Catering</h4>
                <p class="text-[15px] text-[#3B1719]">Two-week fresh menu cycle of breakfast, snacks and lunch. Click to view food principles.</p>
              </a>
              <div class="p-6 rounded-2xl bg-[#F5F4EF] border border-[#EDEBE3]">
                <h4 class="font-display text-xl text-[#6A0C15] mb-1.5">Uniform Guidelines</h4>
                <p class="text-[15px] text-[#3B1719]">Smart, comfortable burgundy school and sports uniforms available through the school office upon enrolment.</p>
              </div>
              <div class="p-6 rounded-2xl bg-[#F5F4EF] border border-[#EDEBE3]">
                <h4 class="font-display text-xl text-[#6A0C15] mb-1.5">Our Communications App</h4>
                <p class="text-[15px] text-[#3B1719]">Daily Early Years diaries, notices, photos and instant messages via Famly.</p>
              </div>
              <a href="#/business-network" data-route="business-network" class="nav-link p-6 rounded-2xl bg-[#F5F4EF] border border-[#EDEBE3] hover:border-[#CD8537]">
                <h4 class="font-display text-xl text-[#6A0C15] mb-1.5">Parent Business Network</h4>
                <p class="text-[15px] text-[#3B1719]">Connecting parent-owned enterprises and professionals across the Petits community.</p>
              </a>
              <div class="p-6 rounded-2xl bg-[#F5F4EF] border border-[#EDEBE3] sm:col-span-2">
                <h4 class="font-display text-xl text-[#6A0C15] mb-1.5">Wrap-Around Care</h4>
                <p class="text-[15px] text-[#3B1719]">Supervised before- and after-school care supporting busy family schedules.</p>
              </div>
            </div>
          </div>
        </section>
        ${renderVisitCta("HERE TO HELP", "Questions About Daily Life?", "Speak with our school office or read our 20 parent FAQs.", pUrl("court-play.jpg"))}
      `;
    }

    function renderAlumni() {
      const traits = [
        ["Curious Learner", "Loves asking questions and exploring ideas independently."],
        ["Confident Communicator", "Speaks articulately, listens generously and writes with clarity."],
        ["Compassionate Citizen", "Leads with empathy, courtesy and kindness."],
        ["Critical Thinker", "Weighs evidence and breaks complex problems into clear steps."],
        ["Independent Learner", "Organises self, time and responsibilities with quiet competence."],
        ["Responsible Leader", "Brings out the best in a team and owns outcomes."],
        ["Global Citizen", "Respects diverse cultures while rooted proudly in Ghana and the world."],
        ["Future Ready", "Equipped academically and practically for secondary school and life."]
      ];
      return `
        ${renderPageHero(
          "ALUMNI & SECONDARY PREPARATION",
          "Ready For What Comes Next.",
          "When pupils graduate from Year 6, they carry Cambridge academic strength and six years of Skills for Life.",
          pUrl("robotics-team.jpg"),
          MEDIA.mascot.graduate
        )}

        <section id="profile" class="py-16 px-4 sm:px-6 lg:px-8 bg-[#FBFAF7]">
          <div class="max-w-7xl mx-auto">
            <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <p class="text-xs uppercase tracking-[0.22em] text-[#9C6126] font-semibold mb-2">THE PETITS GRADUATE</p>
                <h2 class="font-display text-3xl sm:text-4xl text-[#6A0C15]">Eight Graduate Profile Traits</h2>
              </div>
              <img src="${pUrl('library-browse.jpg')}" alt="Petits Graduate Reading" class="h-24 w-44 object-cover rounded-2xl border border-[#EDEBE3] cursor-pointer lightbox-img max-w-full" />
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              ${traits.map(([t, d]) => `
                <div class="p-6 rounded-2xl bg-[#F5F4EF] border border-[#EDEBE3]">
                  <h3 class="font-display text-xl text-[#6A0C15] mb-1.5">${t}</h3>
                  <p class="text-[15px] text-[#3B1719] leading-relaxed">${d}</p>
                </div>
              `).join("")}
            </div>
          </div>
        </section>

        <section id="preparation" class="py-16 px-4 sm:px-6 lg:px-8 bg-[#F5F4EF]">
          <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="rounded-3xl bg-[#FBFAF7] border border-[#EDEBE3] overflow-hidden">
              <img src="${pUrl('science-lab-work.jpg')}" alt="Secondary Preparation" class="w-full h-44 object-cover max-w-full cursor-pointer lightbox-img" />
              <div class="p-7">
                <h3 class="font-display text-2xl text-[#6A0C15] mb-2">Secondary School Preparation</h3>
                <p class="text-[15.5px] text-[#3B1719]">Beginning in Year 5, pupils receive Cambridge Checkpoint preparation, interview practice and family guidance on leading local and international secondary schools.</p>
              </div>
            </div>
            <div id="community" class="rounded-3xl bg-[#FBFAF7] border border-[#EDEBE3] overflow-hidden">
              <img src="${pUrl('gallery-group-talk.jpg')}" alt="Alumni Community" class="w-full h-44 object-cover max-w-full cursor-pointer lightbox-img" />
              <div class="p-7">
                <h3 class="font-display text-2xl text-[#6A0C15] mb-2">Alumni Community &amp; Giving Back</h3>
                <p class="text-[15.5px] text-[#3B1719]">Former pupils remain part of the Petits family, returning for assemblies, mentoring and school celebrations.</p>
              </div>
            </div>
            <div id="alumni" class="rounded-3xl bg-[#FBFAF7] border border-[#EDEBE3] overflow-hidden">
              <img src="${pUrl('group-table.jpg')}" alt="Graduate Success Stories" class="w-full h-44 object-cover max-w-full cursor-pointer lightbox-img" />
              <div class="p-7">
                <h3 class="font-display text-2xl text-[#6A0C15] mb-2">Graduate Success Stories</h3>
                <p class="text-[15.5px] text-[#3B1719]">Profiles of our Year 6 graduates and their secondary destinations are being compiled for publication.</p>
              </div>
            </div>
          </div>
        </section>
        ${renderVisitCta()}
      `;
    }

    function renderFaqs() {
      const categories = [
        { name: "All", count: 20 },
        { name: "Curriculum & Learning", count: 5 },
        { name: "Admissions", count: 2 },
        { name: "Early Years", count: 4 },
        { name: "School Life", count: 3 },
        { name: "Health, Safeguarding & Wellbeing", count: 6 }
      ];
      const filtered = state.faqCategory === "All"
        ? FAQS_20
        : FAQS_20.filter(f => f.cat === state.faqCategory);

      return `
        ${renderPageHero(
          "FREQUENTLY ASKED QUESTIONS",
          "FAQs for Parents",
          "Clear, direct answers across curriculum, Early Years, admissions, daily school life and safeguarding.",
          pUrl("faqs-hero.jpg")
        )}

        <section class="py-16 px-4 sm:px-6 lg:px-8 bg-[#FBFAF7]">
          <div class="max-w-4xl mx-auto">
            <div class="flex flex-wrap gap-2 mb-10">
              ${categories.map(c => `
                <button type="button" data-faq-cat="${c.name}" class="px-4 py-2 rounded-full text-xs font-semibold transition-all ${state.faqCategory === c.name ? 'bg-[#6A0C15] text-white shadow' : 'bg-[#F5F4EF] text-[#6A0C15] hover:bg-[#F8EDDD] border border-[#EDEBE3]'}">
                  ${c.name} (${c.count})
                </button>
              `).join("")}
            </div>

            <div class="space-y-3">
              ${filtered.map(item => {
                const isOpen = !!state.openFaqs[item.id];
                return `
                  <div class="rounded-2xl bg-[#F5F4EF] border border-[#EDEBE3] overflow-hidden">
                    <button type="button" data-faq-toggle="${item.id}" aria-expanded="${isOpen}" class="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#F8EDDD]/50 transition-colors">
                      <div>
                        <span class="block text-[10px] uppercase tracking-[0.18em] text-[#9C6126] font-semibold mb-1">${item.cat}</span>
                        <span class="font-display text-lg sm:text-xl text-[#6A0C15] font-medium">${item.q}</span>
                      </div>
                      <span class="w-8 h-8 rounded-full bg-white border border-[#EDEBE3] flex items-center justify-center shrink-0 text-[#6A0C15] font-bold">
                        ${isOpen ? "−" : "+"}
                      </span>
                    </button>
                    ${isOpen ? `
                      <div class="px-6 sm:px-7 pb-6 pt-4 text-base text-[#3B1719] leading-relaxed border-t border-[#EDEBE3] bg-white">
                        ${item.a}
                      </div>
                    ` : ""}
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        </section>
        ${renderVisitCta("STILL CURIOUS?", "Come and Ask in Person.", "Book a 90-minute personalised tour with our admissions team.", pUrl("joy-gardening.jpg"))}
      `;
    }

    function renderContact() {
      return `
        ${renderPageHero(
          "CONTACT & VISIT US",
          "Visit Us in Airport Residential Area, Accra",
          "Odoi Kwao St, Airport Residential Area, Accra, Ghana · Monday–Friday, 8:00am – 4:00pm.",
          pUrl("campus-courtyard.jpg"),
          MEDIA.mascot.pencil
        )}

        <section class="py-16 px-4 sm:px-6 lg:px-8 bg-[#FBFAF7]">
          <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div class="lg:col-span-5 space-y-5">
              <div class="p-7 rounded-3xl bg-[#F5F4EF] border border-[#EDEBE3] space-y-4">
                <h2 class="font-display text-2xl text-[#6A0C15]">Admissions &amp; School Office</h2>
                <div class="text-[15.5px] text-[#3B1719] space-y-3">
                  <p><strong class="text-[#6A0C15]">Address:</strong> Odoi Kwao St, Airport Residential Area, Accra, Ghana</p>
                  <p><strong class="text-[#6A0C15]">Phone:</strong> <a href="tel:+233201896017" class="underline">+233 20 189 6017</a></p>
                  <p><strong class="text-[#6A0C15]">Admissions Email:</strong> <a href="mailto:admissions@petits-scholars.com" class="underline">admissions@petits-scholars.com</a></p>
                  <p><strong class="text-[#6A0C15]">Office Hours:</strong> Monday–Friday, 8:00am – 4:00pm · Weekends closed</p>
                </div>
                <div class="pt-3 flex flex-wrap gap-3">
                  <a href="${FAMLY_TOUR_URL}" target="_blank" rel="noopener noreferrer" class="btn-gold px-6 py-3 text-xs font-semibold inline-flex items-center gap-1.5">Book a Tour <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i></a>
                  <a href="${WHATSAPP_URL}" target="_blank" rel="noopener noreferrer" class="btn-burgundy px-6 py-3 text-xs font-semibold inline-flex items-center gap-1.5">WhatsApp Admissions</a>
                </div>
              </div>
              <div class="rounded-3xl overflow-hidden border border-[#EDEBE3] shadow-sm">
                <img src="${pUrl('facility-campus.jpg')}" alt="Petits Scholars Campus" class="w-full h-56 object-cover max-w-full cursor-pointer lightbox-img" />
              </div>
            </div>

            <div class="lg:col-span-7">
              <div class="rounded-3xl overflow-hidden border border-[#EDEBE3] shadow-md bg-[#F5F4EF] h-[460px]">
                <iframe
                  title="Petits Scholars International Map — Odoi Kwao St, Airport Residential Area, Accra"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.7468968685234!2d-0.18609842420885925!3d5.604356733159875!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf9b1f7e0d0001%3A0x1!2sOdoi%20Kwao%20St%2C%20Accra%2C%20Ghana!5e0!3m2!1sen!2sgh!4v1700000000000"
                  class="w-full h-full border-0"
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"></iframe>
              </div>
            </div>
          </div>
        </section>
      `;
    }

    function renderSafeguarding() {
      const sections = [
        ["designated-leads", "Designated Safeguarding Leads", "The Principal serves as Designated Safeguarding Lead (DSL), supported by the Nursery Academic Coordinator in Early Years and the Primary Supervisor in Primary."],
        ["child-protection", "Safeguarding Commitment", "Every member of staff on campus shares responsibility for pupil welfare, trained across all thirteen Ghanaian and international safeguarding frameworks."],
        ["first-aid", "First Aid & Medical Rotation", "Teaching staff are trained in basic First Aid and supported by two qualified school nurses working on rotation."],
        ["medication", "Administration of Medication", "Medication is not routinely administered; a limited range of approved basic medication may be given for minor illness, pain or temperature spikes only with signed parental consent."],
        ["allergies", "Food Allergy Placemats", "Every pupil with a known food allergy dines with an individual laminated mealtime placemat displaying their photograph and allergy details."],
        ["incident-reporting", "Accident & Incident Reporting", "Logged promptly via Famly with clear details and relevant photographs so families have an immediate record."],
        ["safer-recruitment", "Safer Recruitment", "Rigorous background, reference and suitability checks are completed prior to any staff appointment."],
        ["visitor-management", "Visitor Management", "Controlled gate access, visitor sign-in, visible identification badges and supervision across our Airport Residential campus."],
        ["wellbeing", "Therapeutic Classrooms & Quiet Room", "Calm, emotionally intelligent spaces designed so pupils arrive ready to think rather than ready to cope, supported by guidance counselling."],
        ["anti-bullying", "Positive Behaviour & Kindness", "Proactive kindness, restorative conversations and swift partnership with parents whenever peer friction arises."],
        ["online-safety", "Online Safety & Digital Citizenship", "Filtered age-appropriate device use paired with Digital Citizenship lessons teaching pupils how to speak up when something online feels wrong."]
      ];
      return `
        ${renderPageHero(
          "SAFEGUARDING & WELLBEING",
          "Keeping Every Child Safe, Known & Heard.",
          "Raise a concern directly with our Principal (Designated Safeguarding Lead): +233 20 189 6017 or admin@petits-scholars.com.",
          pUrl("safeguarding-feature.jpg"),
          MEDIA.mascot.point
        )}

        <section class="py-14 px-4 sm:px-6 lg:px-8 bg-[#FBFAF7]">
          <div class="max-w-7xl mx-auto space-y-12">
            <!-- Jump-Link Pills -->
            <div class="flex flex-wrap gap-2">
              ${sections.map(([id, title]) => `
                <a href="#/safeguarding#${id}" data-route="safeguarding" data-anchor="${id}" class="nav-link px-3.5 py-1.5 rounded-full bg-[#F5F4EF] hover:bg-[#F8EDDD] border border-[#EDEBE3] text-xs font-medium text-[#6A0C15] transition-colors">${title}</a>
              `).join("")}
            </div>

            <!-- Designated Safeguarding Leadership Trio -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
              ${[
                ["Designated Safeguarding Lead (DSL)", "The Principal", "Whole-School Safeguarding Oversight"],
                ["Deputy Lead — Early Years", "Nursery Academic Coordinator", "Bambino through Reception (EYFS)"],
                ["Deputy Lead — Primary", "Primary Supervisor", "Years 1 to 6 (Cambridge Primary)"]
              ].map(([role, title, scope]) => `
                <div class="p-6 rounded-3xl bg-[#F8EDDD]/65 border border-[#DAA565]/40">
                  <p class="text-[11px] uppercase tracking-[0.18em] text-[#855121] font-semibold mb-1">${role}</p>
                  <h3 class="font-display text-2xl text-[#6A0C15] mb-1">${title}</h3>
                  <p class="text-[15px] text-[#3B1719]">${scope}</p>
                </div>
              `).join("")}
            </div>

            <!-- Quiet Room Feature -->
            <div class="rounded-3xl overflow-hidden border border-[#EDEBE3] grid grid-cols-1 md:grid-cols-12 bg-[#F5F4EF] items-center">
              <div class="md:col-span-5 h-60 md:h-full">
                <img src="${pUrl('facility-quiet-room.jpg')}" alt="Therapeutic Quiet Room" class="w-full h-full object-cover max-w-full cursor-pointer lightbox-img" />
              </div>
              <div class="md:col-span-7 p-8 space-y-3">
                <p class="text-xs uppercase tracking-[0.2em] text-[#9C6126] font-semibold">EMOTIONAL WELLBEING</p>
                <h2 class="font-display text-2xl sm:text-3xl text-[#6A0C15]">Calm spaces &amp; immediate pastoral care</h2>
                <p class="text-[15.5px] text-[#3B1719] leading-relaxed">Our quiet room, wellness centre with two rotating school nurses, and therapeutic classrooms ensure every pupil feels physically and emotionally secure throughout the school day.</p>
                <div class="flex flex-wrap gap-3 pt-2">
                  <a href="tel:+233201896017" class="btn-burgundy px-5 py-2.5 text-xs font-semibold inline-flex items-center gap-1.5"><i data-lucide="phone" class="w-3.5 h-3.5"></i> +233 20 189 6017</a>
                  <a href="mailto:admin@petits-scholars.com?subject=Safeguarding%20concern" class="btn-outline-burgundy px-5 py-2.5 text-xs font-semibold inline-flex items-center gap-1.5"><i data-lucide="mail" class="w-3.5 h-3.5"></i> Email Safeguarding Lead</a>
                </div>
              </div>
            </div>

            <!-- 11 Anchor Sections -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              ${sections.map(([id, title, body]) => `
                <div id="${id}" class="p-7 rounded-3xl bg-[#F5F4EF] border border-[#EDEBE3] card-elevate">
                  <h2 class="font-display text-2xl text-[#6A0C15] mb-2">${title}</h2>
                  <p class="text-[15.5px] text-[#3B1719] leading-relaxed">${body}</p>
                </div>
              `).join("")}
            </div>

            <!-- 13 Verbatim Safeguarding Frameworks -->
            <div class="p-8 sm:p-10 rounded-[2rem] bg-[#3D060B] text-[#FDFCFA]">
              <p class="text-xs uppercase tracking-[0.22em] text-[#E5C194] font-semibold mb-2">GOVERNANCE &amp; COMPLIANCE</p>
              <h2 class="font-display text-3xl sm:text-4xl font-medium mb-6">The 13 Frameworks That Keep Children Safe</h2>
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                ${SAFEGUARDING_FRAMEWORKS_13.map((fw, idx) => `
                  <div class="p-4 rounded-2xl bg-[#6A0C15]/65 border border-white/10 flex items-center gap-3">
                    <span class="w-7 h-7 rounded-full bg-[#CD8537] text-white text-xs font-bold flex items-center justify-center shrink-0">${String(idx + 1).padStart(2, "0")}</span>
                    <span class="text-xs sm:text-sm font-medium text-[#FDFCFA]">${fw}</span>
                  </div>
                `).join("")}
              </div>
            </div>
          </div>
        </section>
      `;
    }

    function renderCareers() {
      return `
        ${renderPageHero(
          "JOIN THE TEAM",
          "Work at Petits",
          "No roles are open at the moment—register your speculative interest below. We keep speculative applications on file for twelve months.",
          pUrl("block-play.jpg"),
          MEDIA.mascot.shrug
        )}

        <section class="py-16 px-4 sm:px-6 lg:px-8 bg-[#FBFAF7]">
          <div class="max-w-2xl mx-auto p-8 sm:p-10 rounded-3xl bg-[#F5F4EF] border border-[#EDEBE3]">
            <h2 class="font-display text-3xl text-[#6A0C15] mb-2">Register your interest</h2>
            <p class="text-[15.5px] text-[#3B1719] mb-6">Tell us about your practice and the kind of role you are looking for.</p>

            <form id="careers-form" class="space-y-4">
              <div>
                <label class="block text-sm font-semibold text-[#6A0C15] mb-1.5">Your name *</label>
                <input type="text" required name="name" class="w-full px-4 py-3 rounded-xl bg-white border border-[#D5CFC4] text-base text-[#3B1719] focus:outline-none focus:border-[#6A0C15]" />
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-semibold text-[#6A0C15] mb-1.5">Email *</label>
                  <input type="email" required name="email" class="w-full px-4 py-3 rounded-xl bg-white border border-[#D5CFC4] text-base text-[#3B1719] focus:outline-none focus:border-[#6A0C15]" />
                </div>
                <div>
                  <label class="block text-sm font-semibold text-[#6A0C15] mb-1.5">Phone (Optional)</label>
                  <input type="tel" name="phone" class="w-full px-4 py-3 rounded-xl bg-white border border-[#D5CFC4] text-base text-[#3B1719] focus:outline-none focus:border-[#6A0C15]" />
                </div>
              </div>
              <div>
                <label class="block text-sm font-semibold text-[#6A0C15] mb-1.5">The kind of role *</label>
                <select required name="role" class="w-full px-4 py-3 rounded-xl bg-white border border-[#D5CFC4] text-base text-[#3B1719] focus:outline-none focus:border-[#6A0C15]">
                  <option value="">Select a role area…</option>
                  <option>Early Years teaching</option>
                  <option>Primary teaching</option>
                  <option>Specialist teaching</option>
                  <option>Teaching assistant</option>
                  <option>SEND and learning support</option>
                  <option>Administration and operations</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-semibold text-[#6A0C15] mb-1.5">Link to your CV or profile (Optional)</label>
                <input type="url" name="cv" placeholder="https://..." class="w-full px-4 py-3 rounded-xl bg-white border border-[#D5CFC4] text-base text-[#3B1719] focus:outline-none focus:border-[#6A0C15]" />
              </div>
              <div>
                <label class="block text-sm font-semibold text-[#6A0C15] mb-1.5">About you (Optional)</label>
                <textarea rows="4" name="about" class="w-full px-4 py-3 rounded-xl bg-white border border-[#D5CFC4] text-base text-[#3B1719] focus:outline-none focus:border-[#6A0C15]"></textarea>
              </div>
              <input type="text" name="website_hp" class="hidden" tabindex="-1" autocomplete="off" />
              <button type="submit" class="btn-burgundy px-8 py-3.5 text-sm font-semibold">Submit speculative application</button>
            </form>
          </div>
        </section>
      `;
    }

    function renderBusinessNetwork() {
      return `
        ${renderPageHero(
          "COMING SOON · MEMBERS’ DIRECTORY",
          "Parent Business Network",
          "Professional networking, mentoring and trusted partnerships between the families who make up Petits Scholars International.",
          pUrl("parent-network.jpg")
        )}

        <section class="py-16 px-4 sm:px-6 lg:px-8 bg-[#FBFAF7]">
          <div class="max-w-5xl mx-auto space-y-10">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div class="p-7 rounded-3xl bg-[#F5F4EF] border border-[#EDEBE3]">
                <span class="text-xs font-bold text-[#CD8537]">STEP 1</span>
                <h3 class="font-display text-2xl text-[#6A0C15] mt-1 mb-2">Sign up</h3>
                <p class="text-[15.5px] text-[#3B1719]">Current Petits parents submit their business or professional profile.</p>
              </div>
              <div class="p-7 rounded-3xl bg-[#F5F4EF] border border-[#EDEBE3]">
                <span class="text-xs font-bold text-[#CD8537]">STEP 2</span>
                <h3 class="font-display text-2xl text-[#6A0C15] mt-1 mb-2">Review</h3>
                <p class="text-[15.5px] text-[#3B1719]">Our school office verifies family membership and directory details.</p>
              </div>
              <div class="p-7 rounded-3xl bg-[#F5F4EF] border border-[#EDEBE3]">
                <span class="text-xs font-bold text-[#CD8537]">STEP 3</span>
                <h3 class="font-display text-2xl text-[#6A0C15] mt-1 mb-2">Listed</h3>
                <p class="text-[15.5px] text-[#3B1719]">Connect, mentor and collaborate within the members’ directory.</p>
              </div>
            </div>

            <div class="text-center">
              <button type="button" data-request-doc="Parent Business Network Launch Alert" class="open-request-btn btn-gold px-8 py-3.5 text-sm font-semibold">Tell me when it opens</button>
            </div>
          </div>
        </section>
      `;
    }

    function renderMenu() {
      const principles = [
        ["01", "Child-friendly and nutritious", "Balanced meals designed so young children genuinely enjoy eating wholesome food together."],
        ["02", "Variety across two weeks", "A rotating fortnightly menu covering breakfast, morning snack, cooked lunch and afternoon snack."],
        ["03", "Limited fried foods, no processed meats", "Fresh ingredients cooked cleanly in our school kitchen without processed meats."],
        ["04", "Realistic for the Ghana context", "Celebrating nourishing local and international dishes suited to active days in Accra."],
        ["05", "Laminated allergy placemats with photo", "Every child with a recorded food allergy dines with an individual photo allergy placemat for visible mealtime safeguarding."]
      ];
      return `
        ${renderPageHero(
          "DINING & NUTRITION",
          "School Meals at Petits",
          "Breakfast, morning snack, lunch and afternoon snack prepared fresh on a two-week cycle.",
          pUrl("dining-service.jpg")
        )}

        <section class="py-16 px-4 sm:px-6 lg:px-8 bg-[#FBFAF7]">
          <div class="max-w-6xl mx-auto space-y-10">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
              ${["kitchen-pupils.jpg", "cooking-class.jpg", "dining-table.jpg"].map(ph => `
                <img src="${pUrl(ph)}" alt="Dining and nutrition at Petits" class="h-60 w-full object-cover rounded-3xl border border-[#EDEBE3] shadow-sm cursor-pointer lightbox-img max-w-full" />
              `).join("")}
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              ${principles.map(([num, title, desc]) => `
                <div class="p-7 rounded-3xl bg-[#F5F4EF] border border-[#EDEBE3]">
                  <span class="text-xs font-bold text-[#CD8537]">PRINCIPLE ${num}</span>
                  <h3 class="font-display text-2xl text-[#6A0C15] mt-1 mb-2">${title}</h3>
                  <p class="text-[15.5px] text-[#3B1719] leading-relaxed">${desc}</p>
                </div>
              `).join("")}
            </div>
          </div>
        </section>
        ${renderVisitCta("HEALTHY DAYS", "Come and Experience a School Day.", "Book a tour to visit our dining pavilion, classrooms and outdoor courts.", pUrl("banner-sports.jpg"))}
      `;
    }

    function renderParents() {
      const autoAttr = state.a11y.reduceMotion ? "" : "autoplay";
      return `
        ${renderPageHero(
          "PARENT TESTIMONIALS & FILMS",
          "Why Our Parents Choose Petits",
          "Unscripted family films with interactive chapters and live transcripts, timestamped pull-quotes, graduation highlights and portraits from our school community.",
          pUrl("group-table.jpg"),
          MEDIA.mascot.graduate
        )}

        <section class="py-16 px-4 sm:px-6 lg:px-8 bg-[#FBFAF7]">
          <div class="max-w-7xl mx-auto space-y-16">
            <!-- 4 Family Films with Chapter Count, Live Preview Loops & Interactive Cinema Transcript Modal -->
            <div>
              <p class="text-xs uppercase tracking-[0.22em] text-[#9C6126] font-semibold mb-2">UNSCRIPTED FILMS</p>
              <h2 class="font-display text-3xl sm:text-4xl text-[#6A0C15] mb-6">Four Family Stories</h2>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-7">
                ${PARENT_VOICES.map((item, idx) => `
                  <div class="rounded-3xl bg-[#F5F4EF] border border-[#EDEBE3] overflow-hidden flex flex-col justify-between shadow-sm card-elevate">
                    <div>
                      <div class="relative h-64 bg-[#3D060B] group cursor-pointer open-film-btn" data-film-idx="${idx}">
                        <video
                          ${autoAttr}
                          muted
                          loop
                          playsinline
                          poster="${item.poster}"
                          src="${item.previewVideo}"
                          class="w-full h-full object-cover"></video>
                        <div class="absolute inset-0 bg-black/20 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                          <span class="w-14 h-14 rounded-full bg-[#FDFCFA]/95 text-[#6A0C15] flex items-center justify-center shadow-xl group-hover:scale-105 transition-transform">
                            <i data-lucide="play" class="w-5 h-5 ml-0.5"></i>
                          </span>
                        </div>
                        <span class="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#3D060B]/85 text-white text-xs font-semibold">${item.duration}</span>
                      </div>
                      <div class="p-7">
                        <span class="text-xs font-semibold text-[#9C6126]">FILM ${item.num} · ${item.duration} · ${item.chapters.length} CHAPTERS</span>
                        <h3 class="font-display text-2xl text-[#6A0C15] mt-1 mb-2">${item.title}</h3>
                        <p class="italic text-sm text-[#6A0C15] mb-2">${item.quote}</p>
                        <p class="text-[15px] text-[#5A2A2D] mb-4">${item.parent}</p>
                        <div class="flex flex-wrap gap-1.5">
                          ${item.chapters.map(ch => `
                            <button type="button" data-film-idx="${idx}" data-film-sec="${ch.sec}" class="open-film-btn px-2.5 py-1 rounded-full bg-white hover:bg-[#F8EDDD] border border-[#EDEBE3] text-[11px] font-medium text-[#6A0C15] transition-colors">
                              ${ch.time} ${ch.label}
                            </button>
                          `).join("")}
                        </div>
                      </div>
                    </div>
                    <div class="px-7 pb-7">
                      <button type="button" data-film-idx="${idx}" class="open-film-btn btn-burgundy px-5 py-2.5 text-xs font-semibold inline-flex items-center gap-1.5">
                        <i data-lucide="play" class="w-3.5 h-3.5"></i> Watch &amp; Read Transcript
                      </button>
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>

            <!-- 9 Verbatim Pull-Quotes Wired to Exact Video Timestamps -->
            <div>
              <p class="text-xs uppercase tracking-[0.22em] text-[#9C6126] font-semibold mb-2">WHY PARENTS CHOOSE PETITS</p>
              <h2 class="font-display text-3xl sm:text-4xl text-[#6A0C15] mb-2">What they told us, in their words.</h2>
              <p class="text-[15.5px] text-[#3B1719] mb-8">Tap any timestamp to hear that exact moment inside the family’s film.</p>
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                ${PARENT_QUOTES_9.map(pq => `
                  <div class="p-7 rounded-3xl bg-[#F5F4EF] border border-[#EDEBE3] flex flex-col justify-between card-elevate">
                    <div>
                      <h3 class="font-display text-xl text-[#6A0C15] font-semibold mb-3">${pq.heading}</h3>
                      <p class="text-[15.5px] text-[#3B1719] italic leading-relaxed mb-4">${pq.quote}</p>
                    </div>
                    <div class="pt-3 border-t border-[#EDEBE3] flex items-center justify-between gap-3">
                      <span class="text-[10px] uppercase tracking-[0.14em] text-[#5A2A2D] font-semibold">${pq.author}</span>
                      <button type="button" data-film-idx="${pq.filmIdx}" data-film-sec="${pq.sec}" class="open-film-btn shrink-0 px-3 py-1.5 rounded-full bg-[#F8EDDD] hover:bg-[#CD8537] text-[#6A0C15] hover:text-white text-xs font-semibold inline-flex items-center gap-1 transition-colors">
                        <i data-lucide="volume-2" class="w-3.5 h-3.5"></i> Hear it at ${pq.timeLabel}
                      </button>
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>

            <!-- 2 Original Graduation Films -->
            <div>
              <p class="text-xs uppercase tracking-[0.22em] text-[#9C6126] font-semibold mb-2">CELEBRATING MILESTONES</p>
              <h2 class="font-display text-3xl text-[#6A0C15] mb-6">Graduation Films</h2>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                ${MEDIA.graduation.map(vid => `
                  <div class="rounded-3xl bg-[#F5F4EF] border border-[#EDEBE3] overflow-hidden shadow-sm card-elevate">
                    <video controls playsinline preload="metadata" poster="${vid.poster}" src="${vid.mp4}" class="w-full h-64 object-cover bg-[#3D060B]"></video>
                    <div class="p-5">
                      <h3 class="font-display text-xl text-[#6A0C15] font-semibold">${vid.title}</h3>
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>

            <!-- All 9 Original Family Portrait Photographs -->
            <div>
              <p class="text-xs uppercase tracking-[0.22em] text-[#9C6126] font-semibold mb-2">THE FAMILIES OF PETITS</p>
              <h2 class="font-display text-3xl sm:text-4xl text-[#6A0C15] mb-6">The faces behind the stories.</h2>
              <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                ${FAMILY_PORTRAITS.map(fam => `
                  <div class="rounded-3xl bg-[#F5F4EF] border border-[#EDEBE3] overflow-hidden shadow-sm group card-elevate">
                    <div class="h-64 overflow-hidden">
                      <img src="${fam.img}" alt="${fam.alt}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 max-w-full cursor-pointer lightbox-img" />
                    </div>
                    <div class="p-5 flex items-center justify-between gap-3">
                      <div>
                        <p class="font-display text-xl text-[#6A0C15] font-semibold">${fam.name}</p>
                        <p class="text-[15px] text-[#5A2A2D]">Petits Scholars Community</p>
                      </div>
                      ${typeof fam.filmIdx === "number" ? `
                        <button type="button" data-film-idx="${fam.filmIdx}" class="open-film-btn px-3.5 py-1.5 rounded-full bg-[#6A0C15] hover:bg-[#3D060B] text-white text-xs font-semibold inline-flex items-center gap-1">
                          <i data-lucide="play" class="w-3 h-3"></i> Watch
                        </button>
                      ` : ""}
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>
          </div>
        </section>
        ${renderVisitCta()}
      `;
    }

    function renderStoriesPage() {
      return `
        ${renderPageHero(
          "REAL STORIES · CAMPUS JOURNAL",
          "Real children. Real days.",
          "What actually happens here, told in our own photographs and film.",
          pUrl("library-browse.jpg")
        )}

        <section class="py-16 px-4 sm:px-6 lg:px-8 bg-[#FBFAF7]">
          <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-7">
            ${STORIES.map((st, idx) => `
              <article class="rounded-3xl bg-[#F5F4EF] border border-[#EDEBE3] overflow-hidden flex flex-col justify-between shadow-sm card-elevate">
                <div>
                  <img src="${st.img}" alt="${st.title}" class="w-full h-56 object-cover max-w-full cursor-pointer lightbox-img" />
                  <div class="p-7">
                    <p class="text-[11px] uppercase tracking-[0.18em] text-[#9C6126] font-semibold mb-2">${st.cat}</p>
                    <h2 class="font-display text-2xl text-[#6A0C15] mb-2">${st.title}</h2>
                    <p class="text-[15px] text-[#5A2A2D] mb-3">${st.meta}</p>
                    <p class="text-[15.5px] text-[#3B1719] leading-relaxed">${st.summary}</p>
                  </div>
                </div>
                <div class="px-7 pb-7 flex flex-wrap items-center gap-2.5">
                  <a href="#/stories/${st.slug}" data-story-page="${st.slug}" class="story-page-link btn-burgundy px-5 py-2.5 text-xs font-semibold inline-flex items-center gap-1.5">Read full article <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i></a>
                  <button type="button" data-story-idx="${idx}" class="open-story-btn btn-outline-burgundy px-4 py-2.5 text-xs font-semibold">Quick view</button>
                </div>
              </article>
            `).join("")}
          </div>
        </section>
        ${renderVisitCta()}
      `;
    }

    function renderStoryDetail() {
      const st = STORIES.find(item => item.slug === state.activeStorySlug) || STORIES[0];
      const others = STORIES.filter(item => item.slug !== st.slug);
      return `
        <section class="bg-[#3D060B] text-[#FDFCFA] py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
          <div class="max-w-4xl mx-auto">
            <p class="text-xs uppercase tracking-[0.22em] text-[#E5C194] font-semibold mb-3">${st.eyebrow}</p>
            <h1 class="font-display display-section font-medium mb-3">${st.title}</h1>
            <p class="font-display italic text-xl sm:text-2xl text-[#DAA565] mb-4">${st.subtitle}</p>
            <p class="text-xs text-[#EAD8D5]">${st.meta}</p>
          </div>
        </section>
        ${renderBreadcrumbBar()}

        <article class="py-16 px-4 sm:px-6 lg:px-8 bg-[#FBFAF7]">
          <div class="max-w-3xl mx-auto space-y-8">
            <div class="rounded-3xl overflow-hidden border border-[#EDEBE3] shadow-lg">
              <img src="${st.img}" alt="${st.title}" class="w-full h-80 sm:h-[420px] object-cover max-w-full cursor-pointer lightbox-img" />
            </div>

            <div class="space-y-5 text-base sm:text-lg text-[#3B1719] leading-relaxed">
              ${st.paragraphs.map(p => `<p>${p}</p>`).join("")}
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              ${st.gallery.map((g, i) => `
                <img src="${g}" alt="${st.title} — Gallery ${i + 1}" class="h-48 w-full object-cover rounded-2xl border border-[#EDEBE3] shadow-sm cursor-pointer lightbox-img max-w-full" />
              `).join("")}
            </div>

            <div class="p-6 rounded-3xl bg-[#F8EDDD]/70 border border-[#DAA565]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p class="text-[11px] uppercase tracking-[0.18em] text-[#855121] font-semibold">EXPLORE THE CURRICULUM</p>
                <p class="font-display text-xl text-[#6A0C15] font-medium mt-0.5">${st.relatedLabel}</p>
              </div>
              <a href="#/${st.relatedRoute}#${st.relatedAnchor}" data-route="${st.relatedRoute}" data-anchor="${st.relatedAnchor}" class="nav-link btn-burgundy px-5 py-2.5 text-xs font-semibold inline-flex items-center gap-1.5 shrink-0">
                Explore programme <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
              </a>
            </div>

            <div class="pt-8 border-t border-[#EDEBE3]">
              <div class="flex items-center justify-between mb-5">
                <h2 class="font-display text-2xl text-[#6A0C15]">More Real Stories</h2>
                <a href="#/stories" data-route="stories" class="nav-link text-xs font-semibold text-[#9C6126]">All stories →</a>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                ${others.map(o => `
                  <a href="#/stories/${o.slug}" data-story-page="${o.slug}" class="story-page-link rounded-2xl bg-[#F5F4EF] border border-[#EDEBE3] overflow-hidden card-elevate block">
                    <img src="${o.img}" alt="${o.title}" class="w-full h-40 object-cover max-w-full" />
                    <div class="p-5">
                      <p class="text-[10px] uppercase tracking-[0.16em] text-[#9C6126] font-semibold mb-1">${o.cat}</p>
                      <h3 class="font-display text-lg text-[#6A0C15] font-semibold">${o.title}</h3>
                    </div>
                  </a>
                `).join("")}
              </div>
            </div>
          </div>
        </article>
        ${renderVisitCta()}
      `;
    }

    // =========================================================================
    // ROUTING, HASH HISTORY, ACTIVE NAV & SCROLL CHOREOGRAPHY
    // =========================================================================
    const ROUTES = {
      "home": renderHome,
      "about": renderAbout,
      "learning": renderLearning,
      "early-years": renderEarlyYears,
      "primary": renderPrimary,
      "send-inclusion": renderSendInclusion,
      "admissions": renderAdmissions,
      "extended": renderExtended,
      "services": renderServices,
      "alumni": renderAlumni,
      "faqs": renderFaqs,
      "contact": renderContact,
      "safeguarding": renderSafeguarding,
      "careers": renderCareers,
      "business-network": renderBusinessNetwork,
      "menu": renderMenu,
      "parents": renderParents,
      "stories": renderStoriesPage,
      "story-detail": renderStoryDetail
    };

    const TOP_NAV_GROUP = {
      "home": "home",
      "about": "about",
      "safeguarding": "about",
      "careers": "about",
      "business-network": "about",
      "learning": "learning",
      "early-years": "learning",
      "primary": "learning",
      "send-inclusion": "learning",
      "admissions": "admissions",
      "parents": "admissions",
      "extended": "extended",
      "services": "services",
      "menu": "services",
      "alumni": "alumni",
      "faqs": "faqs",
      "contact": "contact",
      "stories": "home",
      "story-detail": "home"
    };

    function updateHeaderActiveNav() {
      const activeGroup = TOP_NAV_GROUP[state.route] || "home";
      document.querySelectorAll("header nav > a.nav-link, header nav > .nav-item > a.nav-link").forEach(a => {
        const r = a.getAttribute("data-route");
        a.classList.toggle("nav-top-active", r === activeGroup);
      });
    }

    function setupScrollReveal() {
      const targets = document.querySelectorAll("#app-root section > div, #app-root article");
      if (state.a11y.reduceMotion || !("IntersectionObserver" in window)) {
        targets.forEach(el => el.classList.add("is-visible"));
        return;
      }
      if (window.__revealObserver) window.__revealObserver.disconnect();
      window.__revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            window.__revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });

      targets.forEach((el, idx) => {
        if (idx > 0) {
          el.classList.add("reveal-up");
          window.__revealObserver.observe(el);
        }
      });
    }

    function showToast(msg) {
      const toast = document.getElementById("toast");
      const text = document.getElementById("toast-msg");
      if (!toast || !text) return;
      text.textContent = msg;
      toast.classList.remove("hidden");
      clearTimeout(window.__toastTimer);
      window.__toastTimer = setTimeout(() => toast.classList.add("hidden"), 3800);
    }

    function flashPreloader() {
      if (state.a11y.reduceMotion) return;
      const pre = document.getElementById("preloader");
      const bar = document.getElementById("preloader-bar");
      if (!pre || !bar) return;
      pre.classList.remove("hidden", "opacity-0", "pointer-events-none");
      bar.style.width = "40%";
      setTimeout(() => { bar.style.width = "100%"; }, 80);
      setTimeout(() => {
        pre.classList.add("opacity-0", "pointer-events-none");
      }, 300);
    }

    function syncVideoPlaybackWithMotion() {
      document.querySelectorAll("main video[loop]").forEach(v => {
        if (state.a11y.reduceMotion || (v.id === "hero-bg-video" && state.heroVideoPaused)) {
          v.pause();
        } else {
          const p = v.play();
          if (p && typeof p.catch === "function") p.catch(() => {});
        }
      });
    }

    function renderApp(anchorId = null) {
      const root = document.getElementById("app-root");
      const renderer = ROUTES[state.route] || renderHome;
      root.innerHTML = renderer();
      updateHeaderActiveNav();
      if (window.lucide) window.lucide.createIcons();
      bindDynamicViewListeners();
      syncVideoPlaybackWithMotion();
      setupScrollReveal();

      if (anchorId) {
        setTimeout(() => {
          const el = document.getElementById(anchorId);
          if (el) el.scrollIntoView({ behavior: state.a11y.reduceMotion ? "auto" : "smooth", block: "start" });
        }, 60);
      }
    }

    function writeRouteHash(route, anchor = null) {
      let hashPath = "#/";
      if (route === "story-detail") {
        hashPath = `#/stories/${state.activeStorySlug}`;
      } else if (route === "send-inclusion") {
        hashPath = "#/learning/send-inclusion";
      } else if (route && route !== "home") {
        hashPath = `#/${route}`;
      }
      if (anchor) hashPath += `#${anchor}`;
      if (window.location.hash !== hashPath) {
        window.__suppressHashChange = true;
        try {
          history.pushState(null, "", hashPath);
        } catch (err) {
          window.location.hash = hashPath;
        }
        setTimeout(() => { window.__suppressHashChange = false; }, 30);
      }
    }

    function parseHashAndNavigate(skipPreloader = false) {
      const raw = (window.location.hash || "#/").replace(/^#\/?/, "");
      if (!raw) {
        navigateTo("home", null, skipPreloader, false);
        return;
      }
      const [pathPart, anchorPart] = raw.split("#");
      const cleanPath = pathPart.replace(/\/+$/, "");
      if (cleanPath.startsWith("stories/")) {
        const slug = cleanPath.split("/")[1];
        if (STORIES.some(st => st.slug === slug)) {
          state.activeStorySlug = slug;
          navigateTo("story-detail", anchorPart || null, skipPreloader, false);
          return;
        }
      }
      if (cleanPath === "learning/send-inclusion") {
        navigateTo("send-inclusion", anchorPart || null, skipPreloader, false);
        return;
      }
      const target = ROUTES[cleanPath] ? cleanPath : "home";
      navigateTo(target, anchorPart || null, skipPreloader, false);
    }

    function navigateTo(route, anchor = null, skipPreloader = false, pushHash = true) {
      const targetRoute = ROUTES[route] ? route : "home";
      const changedPage = state.route !== targetRoute;
      state.route = targetRoute;
      const drawer = document.getElementById("mobile-drawer");
      if (drawer) drawer.classList.add("hidden");

      if (pushHash) writeRouteHash(targetRoute, anchor);

      if (changedPage && !skipPreloader) {
        flashPreloader();
        window.scrollTo({ top: 0, behavior: "auto" });
      } else if (changedPage) {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
      renderApp(anchor);
    }

    function navigateToStoryPage(slug) {
      state.activeStorySlug = slug;
      flashPreloader();
      window.scrollTo({ top: 0, behavior: "auto" });
      writeRouteHash("story-detail", null);
      state.route = "story-detail";
      renderApp(null);
    }

    // =========================================================================
    // ASK THE BEAR SEARCH ENGINE (WITH ↑↓ AND ↵ KEYBOARD NAVIGATION)
    // =========================================================================
    function openBearModal(initialQuery = "") {
      const modal = document.getElementById("bear-modal");
      const input = document.getElementById("bear-search-input");
      modal.classList.remove("hidden");
      state.bearActiveIdx = 0;
      input.value = initialQuery;
      renderBearResults(initialQuery);
      setTimeout(() => input.focus(), 40);
    }

    function closeBearModal() {
      document.getElementById("bear-modal").classList.add("hidden");
    }

    function highlightBearOption() {
      const items = Array.from(document.querySelectorAll("#bear-results-body .bear-selectable"));
      if (!items.length) return;
      state.bearActiveIdx = ((state.bearActiveIdx % items.length) + items.length) % items.length;
      items.forEach((el, idx) => {
        const active = idx === state.bearActiveIdx;
        el.classList.toggle("ring-2", active);
        el.classList.toggle("ring-[#CD8537]", active);
        el.classList.toggle("bg-[#F8EDDD]/80", active);
        if (active) el.scrollIntoView({ block: "nearest" });
      });
    }

    function renderBearResults(rawQuery) {
      const container = document.getElementById("bear-results-body");
      const waBtn = document.getElementById("bear-whatsapp-fallback");
      const q = (rawQuery || "").trim();
      const qLower = q.toLowerCase();
      state.bearActiveIdx = 0;

      const waText = q
        ? `Hello Petits Scholars admissions, I'd like to ask: ${q}`
        : "Hello Petits Scholars admissions, I'd like to ask about a place for my child.";
      waBtn.href = `https://wa.me/233201896017?text=${encodeURIComponent(waText)}`;

      if (!q) {
        container.innerHTML = `
          <div class="p-4 rounded-2xl bg-[#F8EDDD]/65 border border-[#DAA565]/30 flex items-center gap-3">
            <img src="${MEDIA.mascot.lean}" alt="Bear" class="w-10 h-10 rounded-full bg-white p-1 object-contain max-w-full h-auto" />
            <div>
              <p class="font-display text-base text-[#6A0C15] font-semibold">Hello! What are you looking for?</p>
              <p class="text-[15px] text-[#5A2A2D]">Use ↑↓ and Enter, choose a popular topic, or ask in your own words.</p>
            </div>
          </div>
          <div>
            <p class="text-[11px] uppercase tracking-[0.18em] text-[#9C6126] font-semibold mb-2.5">POPULAR RIGHT NOW</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              ${[
                { label: "Enrol your child", tag: "Admissions", route: "admissions", anchor: "process" },
                { label: "Book a school tour", tag: "Admissions", route: "admissions", anchor: "book" },
                { label: "Fees and making a payment", tag: "Admissions", route: "admissions", anchor: "resources" },
                { label: "Find us on the map", tag: "Visit", route: "contact", anchor: "" },
                { label: "Term dates and calendar", tag: "School life", route: "admissions", anchor: "calendar" },
                { label: "Clubs and activities", tag: "School life", route: "extended", anchor: "clubs" }
              ].map(item => `
                <button type="button" data-bear-nav="${item.route}" data-bear-anchor="${item.anchor}" class="bear-nav-item bear-selectable text-left p-3.5 rounded-2xl bg-white hover:bg-[#F8EDDD]/60 border border-[#EDEBE3] flex items-center justify-between transition-all">
                  <span class="text-xs font-semibold text-[#6A0C15]">${item.label}</span>
                  <span class="text-[10px] px-2 py-0.5 rounded-full bg-[#F5F4EF] text-[#855121]">${item.tag}</span>
                </button>
              `).join("")}
            </div>
          </div>
        `;
      } else {
        let directAnswer = null;
        let suggestedLinks = [];

        for (const [key, payload] of Object.entries(BEAR_BUILT_IN)) {
          if (qLower === key || qLower.includes(key) || (key === "where are you?" && (qLower.includes("where") || qLower.includes("address") || qLower.includes("location") || qLower.includes("accra")))) {
            directAnswer = payload.answer;
            suggestedLinks = payload.links;
            break;
          }
        }

        const matchedFaqs = FAQS_20.filter(f =>
          f.q.toLowerCase().includes(qLower) || f.a.toLowerCase().includes(qLower) || f.cat.toLowerCase().includes(qLower)
        ).slice(0, 5);

        if (!directAnswer && matchedFaqs.length > 0) {
          directAnswer = matchedFaqs[0].a;
        } else if (!directAnswer) {
          directAnswer = "Our admissions team on Odoi Kwao St, Airport Residential Area (+233 20 189 6017) will be glad to help—explore matching pages below or send your question directly on WhatsApp.";
        }

        container.innerHTML = `
          <div class="p-5 rounded-2xl bg-[#F8EDDD]/75 border border-[#CD8537]/40 flex items-start gap-3.5">
            <img src="${MEDIA.mascot.lean}" alt="Bear" class="w-11 h-11 rounded-full bg-white p-1 object-contain shrink-0 max-w-full h-auto" />
            <div>
              <p class="text-[11px] uppercase tracking-[0.16em] text-[#855121] font-semibold mb-1">THE BEAR SAYS</p>
              <p class="text-sm text-[#6A0C15] leading-relaxed">${directAnswer}</p>
            </div>
          </div>

          ${suggestedLinks.length ? `
            <div class="space-y-2">
              <p class="text-[11px] uppercase tracking-[0.18em] text-[#9C6126] font-semibold">GO TO PAGE</p>
              ${suggestedLinks.map(item => `
                <button type="button" data-bear-nav="${item.route}" data-bear-anchor="${item.anchor || ''}" class="bear-nav-item bear-selectable w-full text-left p-3.5 rounded-2xl bg-white hover:bg-[#F8EDDD]/60 border border-[#EDEBE3] flex items-center justify-between transition-all">
                  <span class="text-xs font-semibold text-[#6A0C15]">${item.label}</span>
                  <span class="text-[10px] px-2.5 py-0.5 rounded-full bg-[#F5F4EF] text-[#855121]">${item.tag}</span>
                </button>
              `).join("")}
            </div>
          ` : ""}

          ${matchedFaqs.length ? `
            <div class="space-y-2">
              <p class="text-[11px] uppercase tracking-[0.18em] text-[#9C6126] font-semibold">MATCHING FAQS</p>
              ${matchedFaqs.map(f => `
                <button type="button" data-bear-faq="${f.id}" class="bear-selectable w-full text-left p-3.5 rounded-2xl bg-white hover:bg-[#F8EDDD]/50 border border-[#EDEBE3] transition-all">
                  <p class="text-sm font-semibold text-[#6A0C15] mb-1">${f.q}</p>
                  <p class="text-[15px] text-[#3B1719] line-clamp-2">${f.a}</p>
                </button>
              `).join("")}
            </div>
          ` : ""}
        `;
      }

      container.querySelectorAll(".bear-nav-item").forEach(btn => {
        btn.addEventListener("click", () => {
          const r = btn.getAttribute("data-bear-nav");
          const a = btn.getAttribute("data-bear-anchor") || null;
          closeBearModal();
          navigateTo(r, a);
        });
      });

      container.querySelectorAll("[data-bear-faq]").forEach(btn => {
        btn.addEventListener("click", () => {
          const id = Number(btn.getAttribute("data-bear-faq"));
          state.faqCategory = "All";
          state.openFaqs[id] = true;
          closeBearModal();
          navigateTo("faqs");
        });
      });

      highlightBearOption();
    }

    // =========================================================================
    // CONTENT MODALS (STORIES, SYNCED TRANSCRIPT CINEMA, GALLERY LIGHTBOX, DOCS)
    // =========================================================================
    function openContentModal(kicker, html) {
      document.getElementById("content-modal-kicker").textContent = kicker;
      document.getElementById("content-modal-body").innerHTML = html;
      document.getElementById("content-modal").classList.remove("hidden");
      if (window.lucide) window.lucide.createIcons();
    }

    function closeContentModal() {
      const body = document.getElementById("content-modal-body");
      if (body) {
        body.querySelectorAll("video").forEach(v => {
          v.pause();
          v.removeAttribute("src");
          v.load();
        });
        body.innerHTML = "";
      }
      state.lightboxList = [];
      document.getElementById("content-modal").classList.add("hidden");
    }

    function openStoryModal(idx) {
      const st = STORIES[idx];
      if (!st) return;
      openContentModal(st.eyebrow || st.cat, `
        <img src="${st.img}" alt="${st.title}" class="w-full h-72 object-cover rounded-2xl border border-[#EDEBE3] mb-3 max-w-full" />
        <p class="text-[15px] text-[#5A2A2D]">${st.meta}</p>
        <h2 class="font-display text-3xl text-[#6A0C15] font-medium">${st.title}</h2>
        <p class="font-display italic text-lg text-[#9C6126]">${st.subtitle}</p>
        <div class="space-y-3 text-sm text-[#3B1719] leading-relaxed pt-2">
          ${st.paragraphs.map(p => `<p>${p}</p>`).join("")}
        </div>
        <div class="grid grid-cols-3 gap-3 pt-4">
          ${st.gallery.map(g => `<img src="${g}" alt="${st.title}" class="h-32 w-full object-cover rounded-xl border border-[#EDEBE3] max-w-full" />`).join("")}
        </div>
        <div class="pt-3 flex items-center justify-between border-t border-[#EDEBE3]">
          <button type="button" id="modal-open-full-story" class="btn-burgundy px-5 py-2.5 text-xs font-semibold">Open dedicated article page</button>
        </div>
      `);
      const fullBtn = document.getElementById("modal-open-full-story");
      if (fullBtn) {
        fullBtn.addEventListener("click", () => {
          closeContentModal();
          navigateToStoryPage(st.slug);
        });
      }
    }

    function openFilmModal(idx, startSec = 0) {
      const pv = PARENT_VOICES[idx];
      if (!pv) return;
      openContentModal(`PARENT VOICES · FILM ${pv.num} OF 04 (${pv.duration})`, `
        <div class="rounded-2xl overflow-hidden border border-[#EDEBE3] bg-black shadow-lg">
          <video
            id="active-cinema-video"
            controls
            autoplay
            playsinline
            poster="${pv.poster}"
            src="${pv.fullVideo}"
            class="w-full max-h-[380px] object-contain bg-black"></video>
        </div>
        <div>
          <h2 class="font-display text-2xl sm:text-3xl text-[#6A0C15] font-medium">${pv.title}</h2>
          <p class="text-xs text-[#855121] mt-0.5">${pv.parent}</p>
        </div>

        <!-- Chapter Jump Pills -->
        <div>
          <p class="text-[10px] uppercase tracking-[0.18em] text-[#9C6126] font-semibold mb-2">CHAPTERS · CLICK TO JUMP</p>
          <div class="flex flex-wrap gap-1.5">
            ${pv.chapters.map(ch => `
              <button type="button" data-seek-sec="${ch.sec}" class="cinema-seek-btn px-3 py-1.5 rounded-full bg-[#F5F4EF] hover:bg-[#F8EDDD] border border-[#EDEBE3] text-xs font-semibold text-[#6A0C15] transition-colors">
                <span class="text-[#CD8537] mr-1">${ch.time}</span> ${ch.label}
              </button>
            `).join("")}
          </div>
        </div>

        <!-- Interactive Timestamped Verbatim Transcript -->
        <div>
          <p class="text-[10px] uppercase tracking-[0.18em] text-[#9C6126] font-semibold mb-2">INTERACTIVE VERBATIM TRANSCRIPT · CLICK ANY LINE TO SEEK</p>
          <div id="cinema-transcript-box" class="max-h-52 overflow-y-auto rounded-2xl bg-white border border-[#EDEBE3] p-3 space-y-1.5">
            ${pv.lines.map((ln, lIdx) => `
              <button type="button" data-seek-sec="${ln.sec}" data-line-idx="${lIdx}" class="cinema-seek-btn cinema-line w-full text-left px-3 py-2 rounded-xl hover:bg-[#F8EDDD]/60 transition-colors flex items-start gap-3">
                <span class="text-xs font-mono font-semibold text-[#CD8537] shrink-0 pt-0.5">${ln.time}</span>
                <span class="text-xs sm:text-sm text-[#3B1719] leading-relaxed">${ln.text}</span>
              </button>
            `).join("")}
          </div>
        </div>
      `);

      const vid = document.getElementById("active-cinema-video");
      const body = document.getElementById("content-modal-body");
      if (!vid || !body) return;

      if (startSec > 0) {
        const seekOnLoad = () => {
          try { vid.currentTime = startSec; } catch (err) {}
          const p = vid.play();
          if (p && typeof p.catch === "function") p.catch(() => {});
        };
        if (vid.readyState >= 1) seekOnLoad();
        else vid.addEventListener("loadedmetadata", seekOnLoad, { once: true });
      }

      body.querySelectorAll(".cinema-seek-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const sec = Number(btn.getAttribute("data-seek-sec") || 0);
          try { vid.currentTime = sec; } catch (err) {}
          const p = vid.play();
          if (p && typeof p.catch === "function") p.catch(() => {});
        });
      });

      const lineEls = Array.from(body.querySelectorAll(".cinema-line"));
      vid.addEventListener("timeupdate", () => {
        const t = vid.currentTime;
        let activeIdx = -1;
        for (let i = 0; i < pv.lines.length; i++) {
          if (t >= pv.lines[i].sec) activeIdx = i;
        }
        lineEls.forEach((el, idx) => {
          const isCur = idx === activeIdx;
          el.classList.toggle("bg-[#F8EDDD]", isCur);
          el.classList.toggle("border", isCur);
          el.classList.toggle("border-[#CD8537]/40", isCur);
        });
      });
    }

    function renderLightboxFrame() {
      if (!state.lightboxList.length) return;
      const cur = state.lightboxList[state.lightboxIdx];
      const total = state.lightboxList.length;
      openContentModal(`CAMPUS GALLERY · ${state.lightboxIdx + 1} OF ${total}`, `
        <div class="relative rounded-2xl overflow-hidden border border-[#EDEBE3] bg-[#3D060B] flex items-center justify-center min-h-[300px]">
          <img src="${cur.src}" alt="${cur.alt || 'Petits Scholars Photograph'}" class="max-h-[66vh] w-auto object-contain max-w-full" />
          ${total > 1 ? `
            <button type="button" id="lb-prev-btn" aria-label="Previous photo" class="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#6A0C15] shadow-lg flex items-center justify-center">
              <i data-lucide="arrow-left" class="w-4 h-4"></i>
            </button>
            <button type="button" id="lb-next-btn" aria-label="Next photo" class="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#6A0C15] shadow-lg flex items-center justify-center">
              <i data-lucide="arrow-right" class="w-4 h-4"></i>
            </button>
          ` : ""}
        </div>
        <div class="flex items-center justify-between gap-4 pt-1 text-xs text-[#3B1719]">
          <span>${cur.alt || "Petits Scholars International, Accra"}</span>
          <span class="text-[#9C6126] font-semibold">Use ← → keys</span>
        </div>
      `);
      const prev = document.getElementById("lb-prev-btn");
      const next = document.getElementById("lb-next-btn");
      if (prev) prev.addEventListener("click", () => {
        state.lightboxIdx = (state.lightboxIdx - 1 + total) % total;
        renderLightboxFrame();
      });
      if (next) next.addEventListener("click", () => {
        state.lightboxIdx = (state.lightboxIdx + 1) % total;
        renderLightboxFrame();
      });
    }

    function openLightboxModal(src, alt) {
      const pageImgs = Array.from(document.querySelectorAll("#app-root .lightbox-img")).map(img => ({
        src: img.getAttribute("src"),
        alt: img.getAttribute("alt") || ""
      }));
      state.lightboxList = pageImgs.length ? pageImgs : [{ src, alt: alt || "" }];
      const foundIdx = state.lightboxList.findIndex(item => item.src === src);
      state.lightboxIdx = foundIdx >= 0 ? foundIdx : 0;
      renderLightboxFrame();
    }

    function openTourPreviewModal() {
      openContentModal("PRIVATE 90-MINUTE CAMPUS TOUR · AIRPORT RESIDENTIAL AREA", `
        <div class="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center bg-[#F8EDDD]/65 p-5 rounded-2xl border border-[#DAA565]/40">
          <img src="${pUrl('admissions-tour.jpg')}" alt="Campus Tour at Petits Scholars" class="sm:col-span-5 h-40 w-full object-cover rounded-xl border border-[#EDEBE3] max-w-full" />
          <div class="sm:col-span-7 space-y-1.5">
            <p class="text-[11px] uppercase tracking-[0.18em] text-[#855121] font-semibold">ODOI KWAO ST, ACCRA</p>
            <h2 class="font-display text-2xl sm:text-3xl text-[#6A0C15]">How Your 90-Minute Visit Unfolds</h2>
            <p class="text-[15px] text-[#3B1719] leading-relaxed">Tours run privately throughout the academic year so you experience an ordinary, unscripted learning day.</p>
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
          ${[
            ["00 – 15 MIN", "Warm Gate Welcome", "Arrive at Odoi Kwao Street, meet our Director of Admissions and share your child’s interests, personality and stage."],
            ["15 – 45 MIN", "Live Classrooms in Session", "Step inside calm therapeutic Early Years or Cambridge Primary rooms to watch specialist teachers and small classes in action."],
            ["45 – 70 MIN", "Labs, Library, Dining & Courts", "Walk through our 15 campus spaces—STEAM & Science Labs, Library reading nooks, Wellness Centre, Dining Hall and outdoor courts."],
            ["70 – 90 MIN", "1-to-1 with the Principal", "Sit down with the Principal and Admissions Lead to discuss placement, Skills for Life, SEND/EAL support, fees and next steps."]
          ].map(([mins, title, desc]) => `
            <div class="p-4 rounded-2xl bg-white border border-[#EDEBE3]">
              <span class="text-[10px] font-bold tracking-[0.16em] text-[#CD8537]">${mins}</span>
              <h3 class="font-display text-lg text-[#6A0C15] font-semibold mt-0.5 mb-1">${title}</h3>
              <p class="text-[15px] text-[#3B1719] leading-relaxed">${desc}</p>
            </div>
          `).join("")}
        </div>
        <div class="pt-3 border-t border-[#EDEBE3] flex flex-wrap items-center justify-between gap-3">
          <span class="text-xs text-[#5A2A2D]">Monday–Friday · 8:00am – 4:00pm</span>
          <div class="flex flex-wrap gap-2.5">
            <a href="${FAMLY_TOUR_URL}" target="_blank" rel="noopener noreferrer" class="btn-gold px-6 py-2.5 text-xs font-semibold inline-flex items-center gap-1.5">Open Famly Tour Form <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i></a>
            <a href="${WHATSAPP_URL}" target="_blank" rel="noopener noreferrer" class="btn-burgundy px-5 py-2.5 text-xs font-semibold inline-flex items-center gap-1.5">Book via WhatsApp</a>
          </div>
        </div>
      `);
    }

    function openRequestModal(docTitle) {
      openContentModal("ADMISSIONS ENQUIRY", `
        <h2 class="font-display text-2xl sm:text-3xl text-[#6A0C15]">Request: ${docTitle}</h2>
        <p class="text-[15.5px] text-[#3B1719]">Enter your details and our admissions office (<span class="text-[#6A0C15] font-medium">admissions@petits-scholars.com</span>) will send <strong>${docTitle}</strong> right over.</p>
        <form id="doc-request-form" class="space-y-3.5 pt-2">
          <input type="text" required placeholder="Parent / Guardian full name *" class="w-full px-4 py-3 rounded-xl bg-white border border-[#D5CFC4] text-base text-[#3B1719] focus:outline-none focus:border-[#6A0C15]" />
          <input type="email" required placeholder="Email address *" class="w-full px-4 py-3 rounded-xl bg-white border border-[#D5CFC4] text-base text-[#3B1719] focus:outline-none focus:border-[#6A0C15]" />
          <input type="text" placeholder="Child's age / intended year group" class="w-full px-4 py-3 rounded-xl bg-white border border-[#D5CFC4] text-base text-[#3B1719] focus:outline-none focus:border-[#6A0C15]" />
          <div class="flex flex-wrap items-center gap-3 pt-2">
            <button type="submit" class="btn-gold px-6 py-3 text-xs font-semibold">Send Request</button>
            <a href="https://wa.me/233201896017?text=${encodeURIComponent('Hello Petits Scholars admissions, please could you send me the ' + docTitle + '?')}" target="_blank" rel="noopener noreferrer" class="btn-outline-burgundy px-5 py-3 text-xs font-semibold">Ask via WhatsApp instead</a>
          </div>
        </form>
      `);
      const form = document.getElementById("doc-request-form");
      if (form) {
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          closeContentModal();
          showToast(`Request received for ${docTitle}. Admissions will email you shortly.`);
        });
      }
    }

    // =========================================================================
    // VIEW-SPECIFIC EVENT BINDINGS
    // =========================================================================
    function bindDynamicViewListeners() {
      const root = document.getElementById("app-root");

      // In-view route links
      root.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", (e) => {
          e.preventDefault();
          const route = link.getAttribute("data-route") || "home";
          const anchor = link.getAttribute("data-anchor") || null;
          navigateTo(route, anchor);
        });
      });

      // Dedicated full-page story links
      root.querySelectorAll(".story-page-link").forEach(link => {
        link.addEventListener("click", (e) => {
          e.preventDefault();
          const slug = link.getAttribute("data-story-page");
          if (slug) navigateToStoryPage(slug);
        });
      });

      // Hero scroll to Journey Explorer
      const heroJourneyBtn = document.getElementById("hero-journey-scroll");
      if (heroJourneyBtn) {
        heroJourneyBtn.addEventListener("click", () => {
          const el = document.getElementById("journey-explorer");
          if (el) el.scrollIntoView({ behavior: state.a11y.reduceMotion ? "auto" : "smooth", block: "start" });
        });
      }

      // Interactive 8-Stage Child Journey Explorer
      const journeySlider = document.getElementById("journey-range-slider");
      if (journeySlider) {
        journeySlider.addEventListener("input", (e) => {
          state.journeyIdx = Number(e.target.value);
          renderApp();
        });
      }
      root.querySelectorAll("[data-journey-idx]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.journeyIdx = Number(btn.getAttribute("data-journey-idx"));
          renderApp();
        });
      });
      root.querySelectorAll(".jump-placement-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          state.placementIdx = Number(btn.getAttribute("data-jump-placement") || 0);
          navigateTo("admissions", "year-groups");
        });
      });

      // Dual-Lens Curriculum Matrix (/learning/)
      root.querySelectorAll("[data-lens-idx]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.lensIdx = Number(btn.getAttribute("data-lens-idx"));
          renderApp();
        });
      });

      // Interactive Class Placement Finder (/admissions/)
      root.querySelectorAll("[data-placement-idx]").forEach(el => {
        el.addEventListener("click", () => {
          state.placementIdx = Number(el.getAttribute("data-placement-idx"));
          renderApp();
        });
      });

      // 90-Minute Tour Walkthrough Preview Modal
      root.querySelectorAll(".open-tour-preview-btn").forEach(btn => {
        btn.addEventListener("click", () => openTourPreviewModal());
      });

      // Hero background video play/pause toggle
      const heroToggle = document.getElementById("hero-video-toggle");
      if (heroToggle) {
        heroToggle.addEventListener("click", () => {
          state.heroVideoPaused = !state.heroVideoPaused;
          renderApp();
        });
      }

      // Photo Lightbox clicks
      root.querySelectorAll(".lightbox-img").forEach(img => {
        img.addEventListener("click", () => {
          openLightboxModal(img.getAttribute("src"), img.getAttribute("alt"));
        });
      });

      // Home Ask the Bear triggers
      const homeBearTrigger = document.getElementById("home-bear-trigger");
      if (homeBearTrigger) homeBearTrigger.addEventListener("click", () => openBearModal(""));
      root.querySelectorAll("[data-bear-open]").forEach(btn => {
        btn.addEventListener("click", () => openBearModal(btn.getAttribute("data-bear-open")));
      });

      // Inside Petits 6-Chapter Gallery controls & Stage/Scroll toggle
      root.querySelectorAll("[data-gallery-mode]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.galleryMode = btn.getAttribute("data-gallery-mode");
          renderApp();
        });
      });
      const prevCh = document.getElementById("gallery-prev");
      const nextCh = document.getElementById("gallery-next");
      if (prevCh) prevCh.addEventListener("click", () => {
        state.galleryMode = "stage";
        state.galleryIdx = (state.galleryIdx - 1 + GALLERY_CHAPTERS.length) % GALLERY_CHAPTERS.length;
        renderApp();
      });
      if (nextCh) nextCh.addEventListener("click", () => {
        state.galleryMode = "stage";
        state.galleryIdx = (state.galleryIdx + 1) % GALLERY_CHAPTERS.length;
        renderApp();
      });
      root.querySelectorAll("[data-gallery-idx]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.galleryMode = "stage";
          state.galleryIdx = Number(btn.getAttribute("data-gallery-idx"));
          renderApp();
        });
      });

      // Parent Voices Carousel controls
      const prevVoice = document.getElementById("voice-prev");
      const nextVoice = document.getElementById("voice-next");
      if (prevVoice) prevVoice.addEventListener("click", () => {
        state.voiceIdx = (state.voiceIdx - 1 + PARENT_VOICES.length) % PARENT_VOICES.length;
        renderApp();
      });
      if (nextVoice) nextVoice.addEventListener("click", () => {
        state.voiceIdx = (state.voiceIdx + 1) % PARENT_VOICES.length;
        renderApp();
      });
      root.querySelectorAll("[data-voice-select]").forEach(card => {
        card.addEventListener("click", (e) => {
          if (e.target.closest(".open-film-btn")) return;
          state.voiceIdx = Number(card.getAttribute("data-voice-select"));
          renderApp();
        });
      });

      // Story, Film (with optional timestamp seek!) & Document Request Modals
      root.querySelectorAll(".open-story-btn").forEach(btn => {
        btn.addEventListener("click", () => openStoryModal(Number(btn.getAttribute("data-story-idx"))));
      });
      root.querySelectorAll(".open-film-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const fIdx = Number(btn.getAttribute("data-film-idx") || 0);
          const fSec = Number(btn.getAttribute("data-film-sec") || 0);
          openFilmModal(fIdx, fSec);
        });
      });
      root.querySelectorAll(".open-request-btn").forEach(btn => {
        btn.addEventListener("click", () => openRequestModal(btn.getAttribute("data-request-doc")));
      });

      // Extended 12 Skills selector
      root.querySelectorAll("[data-skill-idx]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.skillIdx = Number(btn.getAttribute("data-skill-idx"));
          renderApp();
        });
      });

      // FAQs filter & accordion
      root.querySelectorAll("[data-faq-cat]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.faqCategory = btn.getAttribute("data-faq-cat");
          renderApp();
        });
      });
      root.querySelectorAll("[data-faq-toggle]").forEach(btn => {
        btn.addEventListener("click", () => {
          const id = Number(btn.getAttribute("data-faq-toggle"));
          state.openFaqs[id] = !state.openFaqs[id];
          renderApp();
        });
      });

      // Careers speculative application form
      const careersForm = document.getElementById("careers-form");
      if (careersForm) {
        careersForm.addEventListener("submit", (e) => {
          e.preventDefault();
          careersForm.reset();
          showToast("Thank you! Your speculative application has been saved on file for 12 months.");
        });
      }
    }

    // =========================================================================
    // ACCESSIBILITY PREFERENCES (SAVED IN LOCALSTORAGE WITH TRY/CATCH)
    // =========================================================================
    function applyA11y() {
      document.documentElement.style.setProperty("--base-font-size", state.a11y.fontSize);
      document.body.classList.toggle("a11y-contrast", state.a11y.contrast);
      document.body.classList.toggle("a11y-reduce-motion", state.a11y.reduceMotion);
      document.body.classList.toggle("a11y-underline", state.a11y.underline);

      document.getElementById("a11y-contrast-toggle").checked = state.a11y.contrast;
      document.getElementById("a11y-motion-toggle").checked = state.a11y.reduceMotion;
      document.getElementById("a11y-underline-toggle").checked = state.a11y.underline;

      document.querySelectorAll(".a11y-size-btn").forEach(btn => {
        const active = btn.getAttribute("data-size") === state.a11y.fontSize;
        btn.setAttribute("aria-pressed", String(active));
        btn.className = `a11y-size-btn py-2 rounded-xl border font-semibold ${
          active ? "border-[#6A0C15] bg-[#6A0C15] text-white" : "border-[#EDEBE3] bg-white text-[#6A0C15]"
        }`;
      });

      syncVideoPlaybackWithMotion();

      try {
        localStorage.setItem("petits_a11y_prefs", JSON.stringify(state.a11y));
      } catch (err) {
        // Ignore storage errors inside restricted iframes
      }
    }

    function loadA11y() {
      try {
        const saved = localStorage.getItem("petits_a11y_prefs");
        if (saved) {
          const parsed = JSON.parse(saved);
          state.a11y = { ...state.a11y, ...parsed };
        }
      } catch (err) {
        // Ignore storage errors
      }
      applyA11y();
    }

    // =========================================================================
    // INITIALISATION
    // =========================================================================
    window.addEventListener("DOMContentLoaded", () => {
      loadA11y();

      // Resilient inline vector fallback if any brand logo SVG is offline or blocked
      const brandFallbackSvg = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 268 92"><text x="4" y="38" font-family="Georgia, serif" font-size="30" font-weight="700" fill="#855121">Petits Scholars</text><rect x="4" y="50" width="218" height="24" rx="4" fill="#CD8537"/><polygon points="222,50 246,62 222,74" fill="#F8EDDD"/><polygon points="237,57.5 246,62 237,66.5" fill="#6A0C15"/><rect x="4" y="50" width="14" height="24" rx="3" fill="#6A0C15"/><text x="26" y="66" font-family="sans-serif" font-size="11" font-weight="700" letter-spacing="3.2" fill="#FDFCFA">INTERNATIONAL</text></svg>');
      document.querySelectorAll('img[src*="primary-school-logo.svg"], img[src*="the-redwood-connection.svg"]').forEach(img => {
        const applyFallback = () => {
          if (img.src.includes("the-redwood-connection.svg")) {
            img.style.display = "none";
          } else if (img.src !== brandFallbackSvg) {
            img.src = brandFallbackSvg;
          }
        };
        img.addEventListener("error", applyFallback);
        if (img.complete && img.naturalWidth === 0) applyFallback();
      });

      // Header & Footer static nav links
      document.querySelectorAll("header .nav-link, footer .nav-link").forEach(link => {
        link.addEventListener("click", (e) => {
          e.preventDefault();
          const route = link.getAttribute("data-route") || "home";
          const anchor = link.getAttribute("data-anchor") || null;
          navigateTo(route, anchor);
        });
      });

      // Browser Back/Forward hash navigation
      window.addEventListener("hashchange", () => {
        if (window.__suppressHashChange) return;
        parseHashAndNavigate(false);
      });

      // Scroll progress bar & Back-to-top button
      const progressBar = document.getElementById("scroll-progress-bar");
      const topBtn = document.getElementById("back-to-top-btn");
      window.addEventListener("scroll", () => {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
        if (progressBar) progressBar.style.width = `${pct}%`;
        if (topBtn) topBtn.classList.toggle("hidden", window.scrollY < 480);
      }, { passive: true });

      if (topBtn) {
        topBtn.addEventListener("click", () => {
          window.scrollTo({ top: 0, behavior: state.a11y.reduceMotion ? "auto" : "smooth" });
        });
      }

      // Mobile drawer toggle
      document.getElementById("mobile-menu-btn").addEventListener("click", () => {
        document.getElementById("mobile-drawer").classList.toggle("hidden");
      });

      // Ask the Bear modal controls & keyboard navigation (⌘K / ↑↓ / ↵)
      document.getElementById("open-search-btn").addEventListener("click", () => openBearModal(""));
      document.getElementById("bear-close-btn").addEventListener("click", closeBearModal);
      document.getElementById("bear-modal").addEventListener("click", (e) => {
        if (e.target.id === "bear-modal") closeBearModal();
      });
      const bearInput = document.getElementById("bear-search-input");
      bearInput.addEventListener("input", (e) => {
        renderBearResults(e.target.value);
      });
      bearInput.addEventListener("keydown", (e) => {
        const items = Array.from(document.querySelectorAll("#bear-results-body .bear-selectable"));
        if (!items.length) return;
        if (e.key === "ArrowDown") {
          e.preventDefault();
          state.bearActiveIdx = (state.bearActiveIdx + 1) % items.length;
          highlightBearOption();
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          state.bearActiveIdx = (state.bearActiveIdx - 1 + items.length) % items.length;
          highlightBearOption();
        } else if (e.key === "Enter") {
          e.preventDefault();
          const target = items[state.bearActiveIdx];
          if (target) target.click();
        }
      });

      document.querySelectorAll(".bear-chip").forEach(chip => {
        chip.addEventListener("click", () => {
          const val = chip.getAttribute("data-bear-chip");
          bearInput.value = val;
          renderBearResults(val);
        });
      });

      // Content modal close
      document.getElementById("content-modal-close").addEventListener("click", closeContentModal);
      document.getElementById("content-modal").addEventListener("click", (e) => {
        if (e.target.id === "content-modal") closeContentModal();
      });

      // Global keyboard shortcuts (⌘K, ESC, Lightbox ← →)
      document.addEventListener("keydown", (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
          e.preventDefault();
          openBearModal("");
          return;
        }
        if (e.key === "Escape") {
          closeBearModal();
          closeContentModal();
          document.getElementById("a11y-dialog").classList.add("hidden");
          return;
        }
        if (state.lightboxList.length > 1 && !document.getElementById("content-modal").classList.contains("hidden")) {
          if (e.key === "ArrowLeft") {
            state.lightboxIdx = (state.lightboxIdx - 1 + state.lightboxList.length) % state.lightboxList.length;
            renderLightboxFrame();
          } else if (e.key === "ArrowRight") {
            state.lightboxIdx = (state.lightboxIdx + 1) % state.lightboxList.length;
            renderLightboxFrame();
          }
        }
      });

      // Newsletter subscription
      document.getElementById("newsletter-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const emailInput = document.getElementById("newsletter-email");
        const val = emailInput.value.trim();
        if (val) {
          emailInput.value = "";
          showToast(`Subscribed ${val} to Petits Scholars updates!`);
        }
      });

      // Accessibility Dock events
      document.getElementById("a11y-toggle-btn").addEventListener("click", () => {
        document.getElementById("a11y-dialog").classList.toggle("hidden");
      });
      document.getElementById("a11y-close-btn").addEventListener("click", () => {
        document.getElementById("a11y-dialog").classList.add("hidden");
      });
      document.querySelectorAll(".a11y-size-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          state.a11y.fontSize = btn.getAttribute("data-size");
          applyA11y();
        });
      });
      document.getElementById("a11y-contrast-toggle").addEventListener("change", (e) => {
        state.a11y.contrast = e.target.checked;
        applyA11y();
      });
      document.getElementById("a11y-motion-toggle").addEventListener("change", (e) => {
        state.a11y.reduceMotion = e.target.checked;
        applyA11y();
        renderApp();
      });
      document.getElementById("a11y-underline-toggle").addEventListener("change", (e) => {
        state.a11y.underline = e.target.checked;
        applyA11y();
      });
      document.getElementById("a11y-reset-btn").addEventListener("click", () => {
        state.a11y = { fontSize: "16px", contrast: false, reduceMotion: false, underline: false };
        applyA11y();
        renderApp();
        showToast("Reading preferences reset to defaults.");
      });

      // Initial route from URL hash & preloader completion
      parseHashAndNavigate(true);
      const pre = document.getElementById("preloader");
      const bar = document.getElementById("preloader-bar");
      setTimeout(() => { bar.style.width = "100%"; }, 120);
      setTimeout(() => {
        pre.classList.add("opacity-0", "pointer-events-none");
      }, 620);
    });
