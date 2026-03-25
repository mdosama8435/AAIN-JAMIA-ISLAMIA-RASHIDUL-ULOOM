const contentContainer = document.getElementById('content-container');
let currentLang = 'en'; // Default language

/** Urdu & Arabic use RTL layout only. All features (nav, scroll, glow, menus) use the same classes/JS for every language. */
function isRTLLanguage(lang = currentLang) {
    return lang === 'ur' || lang === 'ar';
}

// --- Translation Data (English, Urdu, Gujarati, Arabic, Hindi) ---
const translations = {
    'en': {
        // Navbar & Floating Buttons
        'nav_home': 'Home', 'nav_about': 'About', 'nav_academics': 'Academics',
        'nav_certificates': 'Certificates', 'nav_success': 'Success Stories',
        'nav_media': 'Media', 'nav_gallery': 'Gallery', 'nav_guests': 'Guest Visits',
        'nav_testimonials': 'Testimonials', 'nav_charity': 'Charity & Donate',
        'nav_contact': 'Contact', 'btn_donate': 'Donate Now',
        'btn_explore': 'Explore Our Mission', 'btn_subscribe': 'Subscribe',
        'stats_students': 'Students', 'stats_teachers': 'Teachers', 'stats_years': 'Years of Service', 'stats_graduates': 'Huffaz Graduates',
        'nav_about_mission': 'Our Mission', 'nav_gallery_media': 'Media Gallery',
        'nav_charity_donate': 'Donate', 'nav_contact_directions': 'Get Directions',
        'btn_view_larger_map': 'View Larger Map',
        'lang_option_en': 'English', 'lang_option_ur': 'اردو (Urdu)', 'lang_option_gu': 'ગુજરાતી (Gujarati)', 'lang_option_ar': 'العربية (Arabic)', 'lang_option_hi': 'हिन्दी (Hindi)',

        // Home Page Content
// ================= HOME PAGE =================

'hero_pretitle': 'In the name of Allah, the Most Gracious, the Most Merciful',

'hero_title': 'AAIN JAMIA ISLAMIA RASHIDUL ULOOM',

'hero_address': 'QASBA CHAMPANAGAR, BHAGALPUR, BIHAR, INDIA',

'welcome_title': 'Hifazat-e-Quran. Khidmat-e-Sunnah. Qiyadat-e-Ummah.',

'intro_p1': 'AAIN Jamia Islamia Rashidul Uloom is a place where <strong>faith meets discipline</strong> and <strong>knowledge meets action</strong>.',
'intro_point_1': 'Strengthened through Quran, Sunnah, and remembrance of Allah',
'intro_point_2': 'Character built with humility, discipline, and respect',
'intro_point_3': 'Training students to serve Ummah and society',
'intro_point_4': 'Combining memorization with deep understanding',
'intro_highlight': 'We nurture hearts, build character, and prepare future leaders of the Ummah.',

'quran_title': 'Guardianship of Quran & Sunnah',

'quran_desc': `
The Quran Department is the spiritual heartbeat of the Jamia.

Through systematic Hifz-ul-Quran, Tajweed precision, supervised revision, Tafsir studies, and Sunnah-centered training, students develop deep reverence for the Book of Allah.

Memorization is combined with understanding.
Recitation is strengthened with discipline.
Knowledge is lived through action.

The objective is not only to produce Huffaz — but to cultivate individuals who embody the Quran in character and conduct.
`,


'academic_title': 'Structured Scholarship & Intellectual Excellence',

'academic_desc': `
The academic system is built upon rigor, clarity, and accountability.

Students progress through carefully designed levels of Islamic sciences — mastering Quran, Hadith, Fiqh, Arabic language, classical texts, and scholarly reasoning under experienced Ulama.

Regular assessments, scholarly discussions, and advanced study circles ensure intellectual depth and strong foundations.

The result is a generation grounded in authentic methodology and capable of responsible leadership.
`,


'community_title': 'Spiritual Discipline & Social Responsibility',

'community_desc': `
Education at the Jamia extends beyond classrooms.

Through daily congregational prayers, collective supplications, weekly Quran gatherings, structured competitions, and community engagement programs, students develop humility, confidence, and service-oriented leadership.

Graduates serve as Imams, teachers, scholars, and community guides — strengthening faith and moral integrity across society.
`,


'events_header': 'Religious Conferences, Competitions & Scholarly Circles',

'event_milad': 'Annual Quran & Islamic Scholarship Conference',

'event_hadith': 'Weekly Advanced Hadith & Research Session',

'event_milad_desc': `
The Jamia regularly hosts large-scale Quran competitions and religious conferences that attract students and scholars from various regions.

These events include Hifz, Tajweed, Tafsir, Hadith, Islamic speech, and scholarly presentations — fostering confidence, scholarship, and spiritual motivation among participants.
`,



'event_hadith_desc': `
The weekly Hadith circle is a structured academic session under senior Ulama where students study classical Hadith texts, jurisprudential discussions, and contemporary issues.

It nurtures analytical thinking, scholarly discipline, and a deep connection with the prophetic tradition.
`,


// About Page - History, Legacy & Mission (Premium & Authentic)
'about_title': 'About Us',
'about_quote': 'Nurturing knowledge, character, and faith for the Ummah.',
'about_mission': 'Our Mission',
'about_mission_desc': 'To produce scholars who combine deep knowledge of Quran and Hadith with strong character, humility, and commitment to serving humanity.',
'about_vision': 'Our Vision',
'about_vision_desc': 'The spiritual, moral, and social transformation of individuals — our graduates serve as Imams, teachers, scholars, and community leaders across India.',
'about_values': 'Our Values',
'about_pretitle': 'Preserving the Legacy of Islamic Knowledge',

'history_mission': 'Our History, Legacy & Mission',

'history_desc_1': `
AAIN Jamia Islamia Rashidul Uloom was established on 11th March 2002 (26 Dhul Hijjah 1422 AH) in Qasba Champanagar, Bhagalpur, Bihar, under the visionary leadership of the late <span class="highlight-name">Allama Muhammad Ikram Ali</span> (نور الله مرقده), former Sheikh-ul-Hadith of Jamia Talimuddin Dabhel, Gujarat.

Inspired by his spiritual mentor <span class="highlight-name">Hazrat Maulana Rashid Ahmad Gangohi</span> (رحمة الله عليه), he laid the foundation of this institution with the sincere intention of reviving authentic Islamic education in a spiritually weak and economically challenged region.
`,

'history_desc_2': `
Formal academic activities began on 2nd December 2004 (19 Shawwal 1425 AH). Since then, the Jamia has continuously grown under the blessings of Allah, guidance of senior scholars, and sincere support of well-wishers.

Today, the institution stands as a recognized member of Rabta Madaris Islamia, Darul Uloom Deoband (Membership No. 1492), following its curriculum and academic standards.
`,

'history_desc_3': `
The Jamia was founded with a clear mission: to produce scholars who combine deep knowledge of Quran and Hadith with strong character, humility, and commitment to serving humanity.

Special emphasis is placed on purifying beliefs, eliminating innovations, strengthening Islamic morals, promoting Arabic and Urdu, and preparing students for leadership in the Ummah.
`,

'history_desc_4': `
With more than 750 students, 44 dedicated staff members, 17 academic and administrative departments, and over 320 Huffaz graduates, the Jamia continues to serve as a beacon of Islamic learning.

Approximately 400 students are fully sponsored, reflecting the institution’s commitment to supporting underprivileged communities.
`,

'history_desc_5': `
Major infrastructural developments include the Rashid Mosque, Dar-ul-Hadith, residential hostels, Maktaba Ikramiya Library, modern classrooms, kitchen facilities, and planned departments such as Dar-ul-Ifta and Computer Education.

All operations are sustained through trust in Allah, public donations, and sincere contributions from benefactors.
`,

'history_desc_6': `
The ultimate objective of AAIN Jamia Islamia Rashidul Uloom is not merely academic success, but the spiritual, moral, and social transformation of individuals.

Our graduates today serve as Imams, teachers, scholars, counselors, and community leaders across India, carrying forward the legacy of Quran, Sunnah, and righteous conduct.
`,


'key_values': 'Our Core Values & Educational Philosophy',

'values_taqwa': 'Taqwa (God-Consciousness): Building a strong relationship with Allah in every aspect of life.',

'values_ikhlas': 'Ikhlas (Sincerity): Seeking knowledge only for the pleasure of Allah.',

'values_service': 'Service to Humanity: Serving society as a form of worship and responsibility.',

'values_excellence': 'Excellence: Maintaining the highest academic, moral, and spiritual standards.',

'principal_intro': 'Message from the Founder & Principal',

'principal_name': '<span class="highlight-name">Maulana Nafis</span> (دامت برکاتہم)',

'principal_title': 'Maulana Nafis — Principal & Spiritual Mentor, AAIN Jamia Islamia Rashidul Uloom',

'principal_quote': `
"Our objective is to spread the light of Quran and Sunnah in society and build a generation firm in faith and knowledge.

Since the establishment of this institution, our focus has been on sincere education, spiritual training, and moral development.

We aim to prepare students who uphold Islamic values, serve the Ummah with dedication, and contribute positively to society with wisdom and humility."
`,

'principal_testimonial': `
The mission of this institution has always been to revive the light of the Holy Quran and Sunnah in society through sincere education and spiritual development.

For more than two decades, AAIN Jamia Islamia Rashidul Uloom has been dedicated to nurturing students with discipline, knowledge, and strong moral character. Our focus is not only on academic excellence but on building individuals who live by Islamic values and serve the Ummah with sincerity.

Through structured Hifz programs, advanced Hadith studies, and continuous guidance under experienced Ulama, we strive to prepare a generation that carries forward the responsibility of Deen with wisdom, humility, and leadership.
`,

'principal_testimonial_title': 'Message from Principal',




        // Certificate Page Content
        'cert_title': 'Affiliated Madarsa Certificates',
        'cert_lead': 'Our institute is proudly affiliated with recognized Islamic boards, ensuring the authenticity and value of the diplomas and certificates our students earn.',
        'cert_1_title': 'State Islamic Board Recognition',
        'cert_1_desc_placeholder': 'Official recognition from the State Government for Dars-e-Nizami curriculum.',
        'cert_2_title': 'Hifz-e-Quran Sanad Authority',
        'cert_2_desc_placeholder': 'Accreditation for our advanced Hifz program and quality control standards.',
        'cert_3_title': 'National Educational Trust Membership',
        'cert_3_desc_placeholder': 'Membership ensuring alignment with national standards for non-profit education.',
        'btn_view_cert': 'View Certificate (PDF)',
        'cert_badge_verified': 'Verified',

        // Gallery Page Content
        'gallery_title': 'Campus & Event Gallery',
        'gallery_lead': 'A visual journey through the life, spirituality, and infrastructure of our madarsa.',
        'tab_campus': 'Campus Life',
        'tab_events': 'Religious Events',
        'tab_activities': 'Students Activities',
        'tab_infra': 'Infrastructure',

        // Success Page Content
        'success_title': 'Student Success Report & Achievements',
        'success_lead':  'Showcasing the academic progress, Quranic excellence, and religious contributions of our students and graduates across India.',
        'recent_achievements': 'Major Academic & Quranic Achievements',
        'notable_alumni': 'Distinguished Graduates & Hafiz Alumni',
        'success_th_name': 'Student Name',
        'success_th_course': 'Course',
        'success_th_achievement': 'Achievement',
        'success_th_year': 'Year',
        'success_row_1_name': 'Muhammad Ibrahim',
        'success_row_1_course': 'Hifz-e-Quran',
        'success_row_1_achievement': 'Completed Hifz-ul-Quran with distinction',
        'success_row_1_year': '2024',
        'success_row_2_name': 'Qari Abdul Rashid',
        'success_row_2_course': 'Hifz-e-Quran',
        'success_row_2_achievement': 'First position, Bihar State Quran Competition (Hifz)',
        'success_row_2_year': '2023',
        'success_row_3_name': 'Maulana Yusuf Ali',
        'success_row_3_course': 'Fazilat (Dars-e-Nizami)',
        'success_row_3_achievement': 'Proceeded to Darul Uloom Deoband for Takmil-e-Hadith',
        'success_row_3_year': '2023',
        'success_row_4_name': 'Hafiz Zubair Ahmad',
        'success_row_4_course': 'Aalimiyat',
        'success_row_4_achievement': 'Second position, Regional Hadith Competition',
        'success_row_4_year': '2024',
        'success_row_5_name': 'Qari Mushtaq Ahmad',
        'success_row_5_course': 'Hifz-e-Quran',
        'success_row_5_achievement': 'Completed Hifz; now teaching Quran at local masjid',
        'success_row_5_year': '2022',
        'success_row_6_name': 'Maulana Arshad Hussain',
        'success_row_6_course': 'Fazilat',
        'success_row_6_achievement': 'Proceeded to Jamia Rahmani Munger for specialization',
        'success_row_6_year': '2024',
        'success_alumni_1_name': 'Maulana Khalid Ahmad',
        'success_alumni_1_batch': 'Batch 2008',
        'success_alumni_1_desc': 'Completed Fazilat from this Jamia and pursued Takmil-e-Hadith at Darul Uloom Deoband. Currently serves as Imam and Khatib at a masjid in Patna, and teaches Hadith to local students.',
        'success_alumni_2_name': 'Qari Hafiz Muhammad Zubair',
        'success_alumni_2_batch': 'Batch 2015',
        'success_alumni_2_desc': 'Completed Hifz-ul-Quran with distinction and secured first position in the regional Tajweed competition. Now teaches Quran memorization at the same Jamia, nurturing the next generation of Huffaz.',
        'success_alumni_3_name': 'Maulana Arshad Hussain',
        'success_alumni_3_batch': 'Batch 2012',
        'success_alumni_3_desc': 'Graduated from Fazilat and pursued advanced studies at Jamia Rahmani Munger. Serves as a teacher of Fiqh and Arabic at a madrasa in Bhagalpur, contributing to Islamic education in the region.',
        
        // Charity Page Content

'charity_title': 'Charity, Donations & Welfare Projects',

'charity_lead': 'Your generous support enables us to provide free education, accommodation, meals, and religious training to hundreds of deserving students.',

'how_donation_helps': 'How Your Donation Helps',

'p_rely_on_support': 'Our institution relies on community support to sustain the following essential projects:',

'donation_food': 'Student Meals Program: Providing daily nutritious food and clean drinking water to residential students through our organized kitchen system.',

'donation_edu': 'Education Support Fund: Sponsoring tuition, books, uniforms, and learning materials for financially weak students.',

'donation_infra': 'Campus Development & Maintenance: Supporting the maintenance of Rashid Mosque, classrooms, hostels, library, and electrical facilities.',

'donation_sadaqah': 'Sadaqah Jariyah Projects: Contributing towards mosque construction, Dar-ul-Hadith, library expansion, and permanent educational structures.',

'secure_methods': 'Safe & Transparent Donation Methods',

'may_allah_reward': 'May Allah accept your charity and reward you abundantly in this world and the Hereafter.',
        'charity_cta_animation': 'Your charity is a blessing — every gift touches a heart and transforms a life.',
        'charity_hadith_text': 'When a person dies, his deeds end except three: ongoing charity, beneficial knowledge, and a righteous child who prays for him.',
        'charity_hadith_support': 'Your support for this madrasa becomes Sadaqah Jariyah that continues to benefit students and the Ummah.',
        'charity_sadaqah_tagline': 'Your charity becomes Sadaqah Jariyah — a reward that never ends.',
        'charity_light_tagline': 'Your charity is a light that never fades.',
        'charity_btn_sadaqah': 'Give Sadaqah',

'charity_goal': 'Goal', 'charity_raised': 'Raised', 'charity_donate_btn': 'Donate',
'campaign_food': 'Student Meals Program', 'campaign_edu': 'Education Support Fund', 'campaign_infra': 'Campus Development', 'campaign_sadaqah': 'Sadaqah Jariyah',

'bank_transfer': 'Bank Transfer (NEFT / IMPS / RTGS)',

'h5_account_name': 'Account Name:',

'h5_ac_no': 'Account Number:',

'h5_ifsc_code': 'IFSC Code:',

'upi_paytm': 'UPI / Paytm / Razorpay',

'h5_upi_id': 'UPI ID:',

'small_placeholder_payment_text': 'We use the Razorpay payment gateway to ensure secure online transactions through cards, UPI, and net banking.',


        // Guest Pages Content
        'guests_title': 'Honored Scholar Visits & Academic Engagements',
        'guests_lead': 'The Jamia has been honored by visits from distinguished Ulama, scholars, and respected personalities from across India and abroad, who have guided students and appreciated the academic and spiritual environment of the institution.',
        'btn_read_testimonial': 'Read Testimonial',
        'guest_1_category': 'Scholar Visit',
        'guest_1_name': 'Hazrat Maulana Qari Ahmadullah Qasmi',
        'guest_1_date': 'Academic Visit & Guidance Session',
        'guest_1_purpose': 'Delivered an advanced session on Tajweed and Qira\'at, guiding students on precision in Quran recitation and the importance of disciplined practice.',
        'guest_2_category': 'Senior Scholar Visit',
        'guest_2_name': 'Hazrat Maulana Muhammad Naeem Rahmani',
        'guest_2_date': 'Scholarly Inspection & Lecture',
        'guest_2_purpose': 'Conducted a Hadith session and reviewed the academic structure, appreciating the discipline and commitment of students towards Islamic learning.',
        'guest_3_category': 'Spiritual & Academic Guide',
        'guest_3_name': 'Hazrat Maulana Mahmoodur Rahman Usmani',
        'guest_3_date': 'Annual Program Participation',
        'guest_3_purpose': 'Participated in Quran competitions and delivered a motivational speech on sincerity, knowledge, and service to the Ummah.',
        'guest_4_category': 'Tafsir & Hadith Scholar',
        'guest_4_name': 'Hazrat Maulana Mufti Abdul Qadir Qasmi',
        'guest_4_date': 'Tafsir Session & Academic Review',
        'guest_4_purpose': 'Delivered a comprehensive Tafsir lecture on selected verses of Surah Al-Baqarah, emphasizing the connection between Quranic exegesis and righteous conduct.',
        'guest_5_category': 'Academic Inspection',
        'guest_5_name': 'Hazrat Maulana Khalilur Rahman Nomani',
        'guest_5_date': 'Institutional Visit & Dars-e-Nizami Review',
        'guest_5_purpose': 'Inspected the Dars-e-Nizami curriculum implementation and conducted a session on Ilm-us-Sarf and Ilm-un-Nahw, encouraging students in classical Arabic studies.',
        'guest_6_category': 'Fiqh & Islamic Jurisprudence',
        'guest_6_name': 'Hazrat Maulana Muhammad Rizwan Qasmi',
        'guest_6_date': 'Fiqh Workshop & Guidance',
        'guest_6_purpose': 'Led a workshop on contemporary Fiqh issues and guided students on the methodology of Istinbat from authentic sources of Islamic law.',
        

'testimonials_title': 'Guest Testimonials & Scholarly Remarks',

'testimonials_lead': 'Read the reflections of our respected visitors on the spiritual environment, discipline, and quality of education at our Jamia.',

'test_1_quote_placeholder': 'I observed strong commitment to Quran, Sunnah, and discipline among the students. This institution is playing a vital role in preserving authentic Islamic knowledge.',

'test_2_quote_placeholder': 'The dedication of the teachers, the organized system, and the spiritual atmosphere here are truly inspiring. This Jamia is nurturing future leaders of the Ummah.',

'test_1_visitor_title': 'Senior Islamic Scholar & Guest Inspector',

'test_2_visitor_title': 'Renowned Ulama & Community Leader',

'test_detail_1': `During my visit, I carefully observed the academic environment and spiritual discipline of the students. The strong connection with the Quran, adherence to Sunnah, and respect for knowledge were clearly visible in their daily routine.

The structured system of Hifz, Tajweed, and Hadith studies reflects a deep commitment to preserving authentic Islamic teachings. The sincerity of both teachers and students is truly commendable.

This institution is playing a vital role in preparing a generation that is firmly grounded in knowledge, character, and responsibility towards the Ummah.`,

'test_detail_2': `The Jamia presents a beautiful balance between knowledge and character building. The discipline maintained by the students, the simplicity of the environment, and the dedication of the teachers create a truly inspiring atmosphere.

I was particularly impressed by the way students are trained not only academically but also spiritually and morally. This is the essence of traditional Islamic education.

Such institutions are essential for the preservation of Deen and for guiding future generations.`,

'test_detail_3': `The efforts of the Jamia in the field of Quran memorization and Islamic scholarship are highly praiseworthy. The system of revision, supervision, and continuous evaluation ensures quality education.

Students here demonstrate humility, respect, and seriousness towards their studies, which reflects the effectiveness of the training system.

This environment nurtures not just students, but future scholars and leaders of the Ummah.`,

'test_detail_4': `I had the opportunity to attend one of the academic sessions and was deeply impressed by the level of engagement and understanding among the students.

The teachers are highly dedicated and focused on both intellectual and spiritual growth. The emphasis on discipline, punctuality, and sincerity is clearly visible.

This Jamia stands as a model institution for authentic Islamic education.`,

'test_detail_5': `The Jamia has successfully created an environment where knowledge is respected and practiced. The daily routine, including prayers, recitation, and study circles, builds a strong foundation of faith.

The integration of Quran, Hadith, and moral training ensures that students develop a complete Islamic personality.

It is heartening to see such dedication towards the service of Deen.`,

'test_detail_6': `The academic structure, combined with spiritual discipline, makes this institution truly unique. The students are well-mannered, focused, and committed to their learning.

The efforts made in organizing Quran competitions, scholarly discussions, and training programs are highly beneficial for student development.

This Jamia is undoubtedly contributing significantly to the intellectual and spiritual growth of the community.`,

        // Contact Page Content
        'contact_title': 'Get in Touch with Us',
        'contact_lead': 'We welcome your inquiries, feedback, and visits to our campus.',
        'our_details': 'Our Details',
        'send_message': 'Send Us a Message',
        'find_on_map': 'Find Us on Map',
        'h6_address': 'Address', 'h6_phone': 'Phone', 'h6_whatsapp': 'WhatsApp', 'h6_email': 'Email',
        'placeholder_name': 'Your Name', 'placeholder_email': 'Your Email', 'placeholder_message': 'Your Message / Query',
        'btn_submit_message': 'Submit Message',
        'toast_success': 'Message sent successfully!',
        'toast_error': 'Failed to send message. Please try again.',
        'toast_config': 'Please configure EmailJS keys in the website.',

        // Footer
        'footer_contact': 'Contact Us',
        'footer_links': 'Quick Links',
        'footer_connect': 'Connect',
        'footer_newsletter': 'Subscribe to our Newsletter',
    },
    'ur': {
        // Navbar & Floating Buttons
        'nav_home': 'صفحہ اول', 'nav_about': 'ہمارے بارے میں', 'nav_academics': 'تعلیمی شعبہ',
        'nav_certificates': 'اسناد و سرٹیفکیٹس', 'nav_success': 'کامیابی کی کہانیاں',
        'nav_media': 'میڈیا', 'nav_gallery': 'تصویری گیلری', 'nav_guests': 'مہمانوں کے دورے',
        'nav_testimonials': 'تعریفی کلمات', 'nav_charity': 'زکوٰۃ و عطیات',
        'nav_contact': 'رابطہ', 'btn_donate': 'ابھی عطیہ کریں',
        'btn_explore': 'ہمارے مشن کو جانیں', 'btn_subscribe': 'سبسکرائب کریں',
        'stats_students': 'طلباء', 'stats_teachers': 'اساتذہ', 'stats_years': 'سالہ خدمات', 'stats_graduates': 'حفاظ کرام',
        'nav_about_mission': 'ہمارا مشن', 'nav_gallery_media': 'میڈیا گیلری',
        'nav_charity_donate': 'عطیہ کریں', 'nav_contact_directions': 'ہدایات حاصل کریں',
        'btn_view_larger_map': 'نقشے پر بڑا دیکھیں',
        'lang_option_en': 'انگریزی (English)', 'lang_option_ur': 'اردو', 'lang_option_gu': 'گجراتی (Gujarati)', 'lang_option_ar': 'عربی (Arabic)', 'lang_option_hi': 'ہندی (Hindi)',

// ================= HOME PAGE =================

'hero_pretitle': 'شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے',

'hero_title': 'آئین جامعہ اسلامیہ رشید العلوم',

'hero_address': 'قصبہ چمپانگر، بھاگلپور، بہار، انڈیا',

'welcome_title': 'حفاظتِ قرآن۔ خدمتِ سنت۔ قیادتِ امت۔',

'intro_p1': 'آئین جامعہ اسلامیہ رشید العلوم وہ مقام ہے جہاں <strong>ایمان نظم و ضبط سے مضبوط</strong> ہوتا ہے اور <strong>علم عمل سے جڑتا ہے</strong>۔',
'intro_point_1': 'قرآن، سنت اور اللہ کے ذکر سے تقویت',
'intro_point_2': 'عاجزی، نظم و ضبط، اور احترام کے ساتھ کردار کی تعمیر',
'intro_point_3': 'طلباء کو امت اور معاشرے کی خدمت کی تربیت',
'intro_point_4': 'حفظ کو گہری فہم کے ساتھ جوڑنا',
'intro_highlight': 'ہم دلوں کی تربیت، کردار کی تعمیر، اور امت کے مستقبل کے رہنما تیار کرتے ہیں۔',

'quran_title': 'قرآن و سنت کی پاسبانی',

'quran_desc': `
شعبہ قرآن جامعہ کی روحانی دھڑکن ہے۔

منظم حفظ القرآن، تجوید کی درستگی، زیرِ نگرانی دہرائی، مطالعہ تفسیر، اور سنت پر مبنی تربیت کے ذریعے، طلباء کتاب اللہ کے لیے گہری عقیدت پیدا کرتے ہیں۔

حفظ کو فہم کے ساتھ جوڑا جاتا ہے۔
تلاوت کو نظم و ضبط سے مضبوط کیا جاتا ہے۔
علم کو عمل کے ذریعے زندہ رکھا جاتا ہے۔

مقصد صرف حفاظ پیدا کرنا نہیں ہے — بلکہ ایسے افراد تیار کرنا ہے جو اپنے کردار اور عمل میں قرآن کا عملی نمونہ ہوں۔
`,


'academic_title': 'منظم علم اور فکری کمال',

'academic_desc': `
تعلیمی نظام محنت، شفافیت اور جوابدہی پر مبنی ہے۔

طلباء اسلامی علوم کے احتیاط سے تیار کردہ درجات طے کرتے ہیں — تجربہ کار علماء کی نگرانی میں قرآن، حدیث، فقہ، عربی زبان، کلاسیکی متون، اور علمی استدلال میں مہارت حاصل کرتے ہیں۔

باقاعدہ امتحانات، علمی مباحثے، اور اعلیٰ مطالعاتی حلقے فکری گہرائی اور مضبوط بنیادوں کو یقینی بناتے ہیں۔

اس کا نتیجہ ایک ایسی نسل ہے جو مستند منہج پر قائم اور ذمہ دارانہ قیادت کی صلاحیت رکھتی ہے۔
`,


'community_title': 'روحانی نظم و ضبط اور سماجی ذمہ داری',

'community_desc': `
جامعہ میں تعلیم صرف کلاس رومز تک محدود نہیں ہے۔

روزانہ باجماعت نمازوں، اجتماعی دعاؤں، ہفتہ وار قرآنی محافل، منظم مقابلوں، اور سماجی روابط کے پروگراموں کے ذریعے، طلباء میں عاجزی، خود اعتمادی، اور خدمت پر مبنی قیادت پروان چڑھتی ہے۔

فارغ التحصیل طلباء بطور ائمہ، اساتذہ، علماء، اور سماجی رہنما خدمات انجام دیتے ہیں — اور معاشرے میں ایمان اور اخلاقی اقدار کو مضبوط کرتے ہیں۔
`,


'events_header': 'مذہبی کانفرنسیں، مقابلے اور علمی حلقے',

'event_milad': 'سالانہ کانفرنس برائے قرآن و اسلامی علوم',

'event_hadith': 'ہفتہ وار اعلیٰ حدیث و ریسرچ سیشن',

'event_milad_desc': `
جامعہ باقاعدگی سے بڑے پیمانے پر قرآنی مقابلوں اور مذہبی کانفرنسوں کی میزبانی کرتی ہے جو مختلف خطوں سے طلباء اور علماء کو متوجہ کرتی ہیں۔

ان تقریبات میں حفظ، تجوید، تفسیر، حدیث، اسلامی تقریر، اور علمی مقالے شامل ہیں — جو شرکاء میں خود اعتمادی، علم، اور روحانی جذبہ پیدا کرتے ہیں۔
`,



'event_hadith_desc': `
ہفتہ وار حدیث کا حلقہ جید علماء کی زیرِ نگرانی ایک منظم علمی سیشن ہے جہاں طلباء کلاسیکی احادیث کے متون، فقہی مباحث، اور عصری مسائل کا مطالعہ کرتے ہیں۔

یہ تجزیاتی سوچ، علمی نظم و ضبط، اور سنتِ نبوی کے ساتھ گہرا تعلق پروان چڑھاتا ہے۔
`,


// About Page - History, Legacy & Mission (Premium & Authentic)
'about_title': 'ہمارے بارے میں',
'about_quote': 'امت کے لیے علم، کردار اور ایمان کی پرورش۔',
'about_mission': 'ہمارا مشن',
'about_mission_desc': 'ایسے علماء تیار کرنا جو قرآن و حدیث کے گہرے علم کے ساتھ مضبوط کردار، عاجزی اور انسانیت کی خدمت کے جذبے سے متصف ہوں۔',
'about_vision': 'ہماری نظریہ',
'about_vision_desc': 'افراد کی روحانی، اخلاقی اور سماجی اصلاح — ہمارے فارغ التحصیل طلباء پورے ہندوستان میں ائمہ، اساتذہ، علماء اور سماجی رہنما کے طور پر خدمات انجام دے رہے ہیں۔',
'about_values': 'ہماری اقدار',
'about_pretitle': 'اسلامی علم کے ورثے کی حفاظت',

'history_mission': 'ہماری تاریخ، ورثہ اور مشن',

'history_desc_1': `
آئین جامعہ اسلامیہ رشید العلوم کا قیام 11 مارچ 2002 (26 ذوالحجہ 1422 ہجری) کو قصبہ چمپانگر، بھاگلپور، بہار میں سابق شیخ الحدیث جامعہ تعلیم الدین ڈابھیل، گجرات، <span class="highlight-name">حضرت علامہ محمد اکرام علی</span> (نور الله مرقده) کی دور اندیش قیادت میں عمل میں آیا۔

اپنے روحانی پیشوا <span class="highlight-name">حضرت مولانا رشید احمد گنگوہی</span> (رحمة الله عليه) سے متاثر ہو کر، انہوں نے ایک روحانی طور پر کمزور اور معاشی طور پر پسماندہ خطے میں مستند اسلامی تعلیم کے احیاء کی خالص نیت سے اس ادارے کی بنیاد رکھی۔
`,

'history_desc_2': `
باقاعدہ تعلیمی سرگرمیوں کا آغاز 2 دسمبر 2004 (19 شوال 1425 ہجری) کو ہوا۔ اس وقت سے، جامعہ اللہ کے فضل، جید علماء کی رہنمائی، اور بہی خواہوں کے مخلصانہ تعاون سے مسلسل ترقی کر رہی ہے۔

آج، یہ ادارہ رابطہ مدارس اسلامیہ، دارالعلوم دیوبند (رکنیت نمبر 1492) کا ایک تسلیم شدہ رکن ہے، اور اسی کے نصاب اور تعلیمی معیار کی پیروی کرتا ہے۔
`,

'history_desc_3': `
جامعہ کا قیام ایک واضح مشن کے ساتھ کیا گیا تھا: ایسے علماء تیار کرنا جو قرآن و حدیث کے گہرے علم کے ساتھ ساتھ مضبوط کردار، عاجزی، اور انسانیت کی خدمت کے جذبے سے سرشار ہوں۔

عقائد کی اصلاح، بدعات کے خاتمے، اسلامی اخلاق کی مضبوطی، عربی اور اردو کے فروغ، اور امت کی قیادت کے لیے طلباء کی تیاری پر خصوصی زور دیا جاتا ہے۔
`,

'history_desc_4': `
750 سے زائد طلباء، 44 محنتی عملے کے اراکین، 17 تعلیمی اور انتظامی شعبہ جات، اور 320 سے زائد فارغ التحصیل حفاظ کے ساتھ، جامعہ اسلامی تعلیم کے ایک مینار کے طور پر خدمات انجام دے رہی ہے۔

تقریباً 400 طلباء کی مکمل کفالت کی جاتی ہے، جو پسماندہ طبقات کی مدد کے لیے ادارے کے عزم کی عکاسی کرتا ہے۔
`,

'history_desc_5': `
اہم بنیادی ڈھانچے کی ترقیات میں مسجدِ رشید، دارالحدیث، رہائشی ہاسٹلز، مکتبہ اکرامیہ لائبریری، جدید کلاس رومز، کچن کی سہولیات، اور دارالافتاء اور کمپیوٹر ایجوکیشن جیسے مجوزہ شعبہ جات شامل ہیں۔

تمام امور اللہ پر توکل، عوامی عطیات، اور محسنین کے مخلصانہ تعاون سے چلائے جاتے ہیں۔
`,

'history_desc_6': `
آئین جامعہ اسلامیہ رشید العلوم کا حتمی مقصد محض تعلیمی کامیابی نہیں، بلکہ افراد کی روحانی، اخلاقی، اور سماجی اصلاح ہے۔

ہمارے فارغ التحصیل طلباء آج پورے ہندوستان میں بطور ائمہ، اساتذہ، علماء، مشیر، اور سماجی رہنما خدمات انجام دے رہے ہیں، اور قرآن، سنت، اور نیک اعمال کی میراث کو آگے بڑھا رہے ہیں۔
`,


'key_values': 'ہماری بنیادی اقدار اور تعلیمی فلسفہ',

'values_taqwa': 'تقویٰ (خوفِ خدا): زندگی کے ہر پہلو میں اللہ کے ساتھ مضبوط تعلق استوار کرنا۔',

'values_ikhlas': 'اخلاص: صرف اللہ کی رضا کے لیے علم حاصل کرنا۔',

'values_service': 'خدمتِ خلق: عبادت اور ذمہ داری کے طور پر معاشرے کی خدمت کرنا۔',

'values_excellence': 'کمال: اعلیٰ ترین تعلیمی، اخلاقی، اور روحانی معیارات کو برقرار رکھنا۔',

'principal_intro': 'بانی اور مہتمم کا پیغام',

'principal_name': '<span class="highlight-name">مولانا نفیس</span> (دامت برکاتہم)',

'principal_title': 'مولانا نفیس — مہتمم اور روحانی سرپرست، آئین جامعہ اسلامیہ رشید العلوم',

'principal_quote': `
"ہمارا مقصد معاشرے میں قرآن و سنت کی روشنی پھیلانا اور ایک ایسی نسل تیار کرنا ہے جو ایمان اور علم میں پختہ ہو۔

اس ادارے کے قیام کے دن سے لے کر اب تک، ہماری توجہ مخلصانہ تعلیم، روحانی تربیت، اور اخلاقی نشوونما پر مرکوز رہی ہے۔

ہم ایسے طلباء تیار کرنا چاہتے ہیں جو اسلامی اقدار کی پاسداری کریں، لگن کے ساتھ امت کی خدمت کریں، اور حکمت اور عاجزی کے ساتھ معاشرے میں مثبت کردار ادا کریں۔"
`,

'principal_testimonial': `
اس ادارے کا مشن ہمیشہ مخلصانہ تعلیم اور روحانی نشوونما کے ذریعے معاشرے میں قرآن پاک اور سنت کی روشنی کو زندہ کرنا رہا ہے۔

دو دہائیوں سے زیادہ عرصے سے، آئین جامعہ اسلامیہ رشید العلوم نظم و ضبط، علم اور مضبوط اخلاقی کردار کے ساتھ طلباء کی پرورش کے لیے وقف ہے۔ ہماری توجہ نہ صرف تعلیمی امتیاز پر ہے بلکہ ایسے افراد کی تعمیر پر ہے جو اسلامی اقدار پر عمل کرتے ہیں اور اخلاص کے ساتھ امت کی خدمت کرتے ہیں۔

منظم حفظ پروگراموں، اعلیٰ درجے کے حدیث کے مطالعہ، اور تجربہ کار علما کی مسلسل رہنمائی کے ذریعے، ہم ایک ایسی نسل تیار کرنے کی کوشش کرتے ہیں جو حکمت، عاجزی اور قیادت کے ساتھ دین کی ذمہ داری کو آگے بڑھائے۔
`,

'principal_testimonial_title': 'مہتمم کا پیغام',

        // Certificate Page Content
        'cert_title': 'منسلک مدرسہ کے سرٹیفکیٹس',
        'cert_lead': 'ہمارا ادارہ فخر کے ساتھ تسلیم شدہ اسلامی بورڈز سے الحاق شدہ ہے، جو ہمارے طلباء کی حاصل کردہ اسناد اور سرٹیفکیٹس کی صداقت اور اہمیت کو یقینی بناتا ہے۔',
        'cert_1_title': 'ریاستی اسلامک بورڈ کی منظوری',
        'cert_1_desc_placeholder': 'درسِ نظامی نصاب کے لیے ریاستی حکومت کی طرف سے سرکاری منظوری۔',
        'cert_2_title': 'حفظِ قرآن سند اتھارٹی',
        'cert_2_desc_placeholder': 'ہمارے اعلیٰ حفظ پروگرام اور کوالٹی کنٹرول کے معیارات کی منظوری۔',
        'cert_3_title': 'نیشنل ایجوکیشنل ٹرسٹ کی رکنیت',
        'cert_3_desc_placeholder': 'غیر منافع بخش تعلیم کے لیے قومی معیارات کے ساتھ ہم آہنگی کو یقینی بنانے والی رکنیت۔',
        'btn_view_cert': 'سرٹیفکیٹ دیکھیں (PDF)',
        'cert_badge_verified': 'تصدیق شدہ',

        // Gallery Page Content
        'gallery_title': 'کیمپس اور تقریبات کی گیلری',
        'gallery_lead': 'ہمارے مدرسے کی زندگی، روحانیت، اور بنیادی ڈھانچے کا ایک بصری سفر۔',
        'tab_campus': 'کیمپس کی زندگی',
        'tab_events': 'مذہبی تقریبات',
        'tab_activities': 'طلباء کی سرگرمیاں',
        'tab_infra': 'بنیادی ڈھانچہ',

        // Success Page Content
        'success_title': 'طلباء کی کامیابی کی رپورٹ اور کارنامے',
        'success_lead':  'پورے ہندوستان میں ہمارے طلباء اور فارغ التحصیل علماء کی تعلیمی ترقی، قرآنی کمال، اور مذہبی خدمات کی جھلک۔',
        'recent_achievements': 'اہم تعلیمی اور قرآنی کارنامے',
        'notable_alumni': 'نمایاں فارغ التحصیل اور حفاظ',
        'success_th_name': 'طالب علم کا نام',
        'success_th_course': 'کورس',
        'success_th_achievement': 'کارنامہ',
        'success_th_year': 'سال',
        'success_row_1_name': 'محمد ابراہیم',
        'success_row_1_course': 'حفظ القرآن',
        'success_row_1_achievement': 'امتیاز کے ساتھ حفظ القرآن مکمل کیا',
        'success_row_1_year': '2024',
        'success_row_2_name': 'قاری عبدالرشید',
        'success_row_2_course': 'حفظ القرآن',
        'success_row_2_achievement': 'بہار اسٹیٹ قرآن مقابلوں (حفظ) میں اول پوزیشن',
        'success_row_2_year': '2023',
        'success_row_3_name': 'مولانا یوسف علی',
        'success_row_3_course': 'فاضلہ (درس نظامی)',
        'success_row_3_achievement': 'تکمیلِ حدیث کے لیے دارالعلوم دیوبند میں داخلہ',
        'success_row_3_year': '2023',
        'success_row_4_name': 'حافظ زبیر احمد',
        'success_row_4_course': 'عالمیت',
        'success_row_4_achievement': 'علاقائی حدیث مقابلے میں دوسری پوزیشن',
        'success_row_4_year': '2024',
        'success_row_5_name': 'قاری مشتاق احمد',
        'success_row_5_course': 'حفظ القرآن',
        'success_row_5_achievement': 'حفظ مکمل؛ مقامی مسجد میں قرآن کی تعلیم دے رہے ہیں',
        'success_row_5_year': '2022',
        'success_row_6_name': 'مولانا ارشاد حسین',
        'success_row_6_course': 'فاضلہ',
        'success_row_6_achievement': 'تخصص کے لیے جامعہ رحمانی مونگیر میں داخلہ',
        'success_row_6_year': '2024',
        'success_alumni_1_name': 'مولانا خالد احمد',
        'success_alumni_1_batch': 'بیچ 2008',
        'success_alumni_1_desc': 'اس جامعہ سے فاضلہ مکمل کیا اور دارالعلوم دیوبند میں تکمیلِ حدیث کی۔ فی الوقت پٹنہ کی ایک مسجد میں امام و خطیب ہیں اور مقامی طلباء کو حدیث پڑھاتے ہیں۔',
        'success_alumni_2_name': 'قاری حافظ محمد زبیر',
        'success_alumni_2_batch': 'بیچ 2015',
        'success_alumni_2_desc': 'امتیاز کے ساتھ حفظ القرآن مکمل کیا اور علاقائی تجوید مقابلے میں اول پوزیشن حاصل کی۔ اب اسی جامعہ میں قرآن حفظ کی تعلیم دے رہے ہیں۔',
        'success_alumni_3_name': 'مولانا ارشاد حسین',
        'success_alumni_3_batch': 'بیچ 2012',
        'success_alumni_3_desc': 'فاضلہ سے فراغت کے بعد جامعہ رحمانی مونگیر میں اعلیٰ تعلیم حاصل کی۔ بھاگلپور کے ایک مدرسے میں فقہ و عربی پڑھاتے ہیں۔',
        
        // Charity Page Content

'charity_title': 'صدقات، عطیات اور فلاحی منصوبے',

'charity_lead': 'آپ کا فراخدلانہ تعاون ہمیں سینکڑوں مستحق طلباء کو مفت تعلیم، رہائش، کھانا، اور مذہبی تربیت فراہم کرنے کے قابل بناتا ہے۔',

'how_donation_helps': 'آپ کا عطیہ کس طرح مدد کرتا ہے',

'p_rely_on_support': 'ہمارا ادارہ درج ذیل ضروری منصوبوں کو جاری رکھنے کے لیے معاشرے کے تعاون پر انحصار کرتا ہے:',

'donation_food': 'طلباء کے کھانے کا پروگرام: ہمارے منظم کچن سسٹم کے ذریعے رہائشی طلباء کو روزانہ متوازن غذا اور پینے کا صاف پانی فراہم کرنا۔',

'donation_edu': 'ایجوکیشن سپورٹ فنڈ: مالی طور پر کمزور طلباء کے لیے ٹیوشن، کتابوں، یونیفارم، اور تدریسی مواد کی کفالت کرنا۔',

'donation_infra': 'کیمپس کی ترقی اور دیکھ بھال: مسجدِ رشید، کلاس رومز، ہاسٹلز، لائبریری، اور بجلی کی سہولیات کی دیکھ بھال میں تعاون۔',

'donation_sadaqah': 'صدقہ جاریہ پراجیکٹس: مسجد کی تعمیر، دارالحدیث، لائبریری کی توسیع، اور مستقل تعلیمی ڈھانچے کی تعمیر میں حصہ لینا۔',

'secure_methods': 'عطیات کے محفوظ اور شفاف طریقے',

'may_allah_reward': 'اللہ تعالیٰ آپ کے صدقات کو قبول فرمائے اور آپ کو دنیا و آخرت میں اجرِ عظیم عطا فرمائے۔',
        'charity_cta_animation': 'آپ کا صدقہ رحمت ہے — ہر عطیہ ایک دل کو چھوتا اور ایک زندگی سنوارتا ہے۔',
        'charity_hadith_text': 'جب انسان کا انتقال ہو جاتا ہے تو اس کے اعمال منقطع ہو جاتے ہیں سوائے تین چیزوں کے: صدقۂ جاریہ، وہ علم جس سے فائدہ اٹھایا جائے، اور نیک اولاد جو اس کے لیے دعا کرے۔',
        'charity_hadith_support': 'آپ کا تعاون اس مدرسہ کے لیے صدقۂ جاریہ بن جاتا ہے جو طلبہ اور پوری امت کے لیے مستقل فائدہ کا سبب بنتا ہے۔',
        'charity_sadaqah_tagline': 'آپ کا عطیہ صدقۂ جاریہ بن جاتا ہے — ایسا اجر جو کبھی ختم نہیں ہوتا۔',
        'charity_light_tagline': 'آپ کا صدقہ ایک ایسی روشنی ہے جو کبھی ماند نہیں پڑتی۔',
        'charity_btn_sadaqah': 'صدقہ دیں',
        'charity_goal': 'ہدف', 'charity_raised': 'جمع', 'charity_donate_btn': 'عطیہ کریں',
        'campaign_food': 'طلباء کے کھانے کا پروگرام', 'campaign_edu': 'تعلیمی امدادی فنڈ', 'campaign_infra': 'کیمپس کی ترقی', 'campaign_sadaqah': 'صدقہ جاریہ',

'bank_transfer': 'بینک ٹرانسفر (NEFT / IMPS / RTGS)',

'h5_account_name': 'اکاؤنٹ کا نام:',

'h5_ac_no': 'اکاؤنٹ نمبر:',

'h5_ifsc_code': 'آئی ایف ایس سی (IFSC) کوڈ:',

'upi_paytm': 'یو پی آئی (UPI) / پے ٹی ایم (Paytm) / ریزرپے (Razorpay)',

'h5_upi_id': 'یو پی آئی (UPI) آئی ڈی:',

'small_placeholder_payment_text': 'ہم کارڈز، یو پی آئی (UPI)، اور نیٹ بینکنگ کے ذریعے محفوظ آن لائن لین دین کو یقینی بنانے کے لیے ریزرپے (Razorpay) پیمنٹ گیٹ وے کا استعمال کرتے ہیں۔',


        // Guest Pages Content
        'guests_title': 'معزز علماء کے دورے اور علمی پروگرام',
        'guests_lead': 'جامعہ کو ملک و بیرونِ ملک سے ممتاز علماء، اہلِ علم، اور محترم شخصیات کی زیارت کا شرف حاصل ہوتا رہا ہے، جنہوں نے طلباء کی راہنمائی کی اور ادارے کے علمی و روحانی ماحول کی تحسین کی۔',
        'btn_read_testimonial': 'تاثرات پڑھیں',
        'guest_1_category': 'زیارتِ عالم',
        'guest_1_name': 'حضرت مولانا قاری احمد اللہ قاسمی',
        'guest_1_date': 'تعلیمی دورہ اور رہنمائی سیشن',
        'guest_1_purpose': 'تجوید و قراءت پر ایک انتہائی مفصل سیشن دیا، طلباء کو قرآن پاک کی تلاوت میں درستگی اور منضبط مشق کی اہمیت پر رہنمائی کی۔',
        'guest_2_category': 'سینئر عالم کا دورہ',
        'guest_2_name': 'حضرت مولانا محمد نعیم رحمانی',
        'guest_2_date': 'علمی معائنہ اور لیکچر',
        'guest_2_purpose': 'حدیث کا درس دیا اور نصابی ڈھانچے کا جائزہ لیا، اسلامی علم کے تئیں طلباء کے نظم و ضبط اور عزم کی تعریف کی۔',
        'guest_3_category': 'روحانی و علمی راہنما',
        'guest_3_name': 'حضرت مولانا محمود الرحمٰن عثمانی',
        'guest_3_date': 'سالانہ پروگرام میں شرکت',
        'guest_3_purpose': 'قرآن مقابلوں میں شرکت کی اور خلوص، علم، اور امت کی خدمت پر ایک تحریکی خطاب فرمایا۔',
        'guest_4_category': 'مفسر و محدث',
        'guest_4_name': 'حضرت مولانا مفتی عبدالقادر قاسمی',
        'guest_4_date': 'تفسیر سیشن اور علمی جائزہ',
        'guest_4_purpose': 'سورۃ البقرہ کی منتخب آیات پر تفصیلی تفسیر کا درس دیا، قرآن کی تفسیر اور عملِ صالح کے ربط پر زور دیا۔',
        'guest_5_category': 'علمی معائنہ',
        'guest_5_name': 'حضرت مولانا خلیل الرحمٰن نعمانی',
        'guest_5_date': 'ادارتی دورہ اور درسِ نظامی کا جائزہ',
        'guest_5_purpose': 'درسِ نظامی کے نفاذ کا معائنہ کیا اور علم الصرف و علم النحو پر سیشن دیا، کلاسیکی عربی کے طلباء کی حوصلہ افزائی کی۔',
        'guest_6_category': 'فقہ و اسلامی قانون',
        'guest_6_name': 'حضرت مولانا محمد رضوان قاسمی',
        'guest_6_date': 'فقہی ورکشاپ اور رہنمائی',
        'guest_6_purpose': 'عصری فقہی مسائل پر ورکشاپ کی قیادت کی اور اسلامی قانون کے مستند ماخذ سے استنباط کی روش پر طلباء کی رہنمائی کی۔',
        

'testimonials_title': 'مہمانوں کے تاثرات اور علمی ریمارکس',

'testimonials_lead': 'ہماری جامعہ میں روحانی ماحول، نظم و ضبط، اور تعلیم کے معیار پر ہمارے معزز زائرین کے تاثرات پڑھیں۔',

'test_1_quote_placeholder': 'میں نے طلباء میں قرآن، سنت، اور نظم و ضبط کے تئیں مضبوط عزم کا مشاہدہ کیا۔ یہ ادارہ مستند اسلامی علم کے تحفظ میں ایک اہم کردار ادا کر رہا ہے۔',

'test_2_quote_placeholder': 'اساتذہ کی لگن، منظم نظام، اور یہاں کا روحانی ماحول واقعی متاثر کن ہے۔ یہ جامعہ امت کے مستقبل کے رہنماؤں کی پرورش کر رہی ہے۔',

'test_1_visitor_title': 'سینئر عالمِ دین اور مہمان انسپکٹر',

'test_2_visitor_title': 'معروف عالمِ دین اور سماجی رہنما',

'test_detail_1': `اپنے دورے کے دوران میں نے طلباء کے علمی ماحول اور روحانی نظم و ضبط کا بغور جائزہ لیا۔ قرآن پاک سے مضبوط تعلق، سنت کی پابندی، اور علم کے احترام ان کے روزمرہ معمولات میں واضح طور پر نظر آتے ہیں۔

حفظ، تجوید، اور حدیث کے منظم نظام سے مستند اسلامی تعلیمات کے تحفظ کے لیے گہری وابستگی کا اظہار ہوتا ہے۔ اساتذہ اور طلباء دونوں کا خلوص واقعی قابلِ تعریف ہے۔

یہ ادارہ علم، کردار، اور امت کی طرف ذمہ داری میں پختہ نسل تیار کرنے میں اہم کردار ادا کر رہا ہے۔`,

'test_detail_2': `جامعہ علم اور کردار سازی کے درمیان خوبصورت توازن پیش کرتی ہے۔ طلباء کا نظم و ضبط، ماحول کی سادگی، اور اساتذہ کی لگن ایک واقعی متاثر کن فضا پیدا کرتی ہے۔

مجھے خصوصاً اس بات پر گہرا اثر ہوا کہ طلباء نہ صرف علمی بلکہ روحانی اور اخلاقی طور پر بھی تربیت پا رہے ہیں۔ یہی روایتی اسلامی تعلیم کی روح ہے۔

ایسے ادارے دین کے تحفظ اور آنے والی نسلوں کی رہنمائی کے لیے نہایت ضروری ہیں۔`,

'test_detail_3': `قرآن کی حفظ اور اسلامی علم کے میدان میں جامعہ کی کوششیں انتہائی قابلِ تعریف ہیں۔ جائزہ، نگرانی، اور مسلسل تشخیص کا نظام معیاری تعلیم کو یقینی بناتا ہے۔

یہاں کے طلباء اپنی پڑھائی کے تئیں عاجزی، احترام، اور سنجیدگی کا مظاہرہ کرتے ہیں، جو تربیتی نظام کی مؤثریت کو ظاہر کرتا ہے۔

یہ ماحول محض طلباء نہیں بلکہ امت کے مستقبل کے علماء اور رہنماؤں کی پرورش کر رہا ہے۔`,

'test_detail_4': `مجھے ایک علمی سیشن میں شرکت کا موقع ملا اور طلباء میں مشغولیت اور فہم کے معیار نے مجھے گہرا اثر کیا۔

اساتذہ انتہائی مخلص ہیں اور ذہنی و روحانی دونوں طرح کی نشوونما پر توجہ مرکوز کرتے ہیں۔ نظم و ضبط، بروقت حاضری، اور خلوص پر زور واضح ہے۔

یہ جامعہ مستند اسلامی تعلیم کے لیے ایک نمونہ ادارہ کی حیثیت رکھتی ہے۔`,

'test_detail_5': `جامعہ نے کامیابی سے ایسا ماحول پیدا کیا ہے جہاں علم کا احترام کیا جاتا ہے اور اس پر عمل کیا جاتا ہے۔ نماز، تلاوت، اور دروس کی روزمرہ روٹین ایمان کی مضبوط بنیاد رکھتی ہے۔

قرآن، حدیث، اور اخلاقی تربیت کا انضمام یہ یقینی بناتا ہے کہ طلباء مکمل اسلامی شخصیت پروان چڑھائیں۔

دین کی خدمت کے لیے ایسی لگن دیکھ کر دل خوش ہوتا ہے۔`,

'test_detail_6': `علمی ڈھانچہ اور روحانی نظم و ضبط کا مجموعہ اس ادارے کو واقعی منفرد بناتا ہے۔ طلباء خوش اخلاق، متوجہ، اور اپنی تعلیم کے لیے پرعزم ہیں۔

قرآن مقابلوں، علمی مباحثوں، اور تربیتی پروگراموں کے انعقاد میں کی گئی کوششیں طالب علموں کی ترقی کے لیے انتہائی مفید ہیں۔

یہ جامعہ بلاشبہ معاشرے کی علمی اور روحانی نشوونما میں اہم کردار ادا کر رہی ہے۔`,

        // Contact Page Content
        'contact_title': 'ہم سے رابطہ کریں',
        'contact_lead': 'ہم آپ کے سوالات، تجاویز، اور ہمارے کیمپس کے دورے کا خیرمقدم کرتے ہیں۔',
        'our_details': 'ہماری تفصیلات',
        'send_message': 'ہمیں پیغام بھیجیں',
        'find_on_map': 'ہمیں نقشے پر تلاش کریں',
        'h6_address': 'پتہ', 'h6_phone': 'فون', 'h6_whatsapp': 'واٹس ایپ', 'h6_email': 'ای میل',
        'placeholder_name': 'آپ کا نام', 'placeholder_email': 'آپ کا ای میل', 'placeholder_message': 'آپ کا پیغام / سوال',
        'btn_submit_message': 'پیغام جمع کریں',
        'toast_success': 'پیغام کامیابی سے بھیج دیا گیا!',
        'toast_error': 'پیغام بھیجنے میں ناکامی۔ براہ کرم دوبارہ کوشش کریں۔',
        'toast_config': 'براہ کرم ویب سائٹ میں EmailJS کیس کو ترتیب دیں۔',

        // Footer
        'footer_contact': 'ہم سے رابطہ کریں',
        'footer_links': 'فوری لنکس',
        'footer_connect': 'رابطہ کریں',
        'footer_newsletter': 'ہمارے نیوز لیٹر کو سبسکرائب کریں',
    },
    'gu': {
        // Navbar & Floating Buttons
        'nav_home': 'હોમ', 'nav_about': 'અમારા વિશે', 'nav_academics': 'શૈક્ષણિક',
        'nav_certificates': 'પ્રમાણપત્રો', 'nav_success': 'સફળતાની વાર્તાઓ',
        'nav_media': 'મીડિયા', 'nav_gallery': 'ગેલેરી', 'nav_guests': 'મહેમાન મુલાકાતો',
        'nav_testimonials': 'પ્રશંસાપત્રો', 'nav_charity': 'ખૈરાત અને દાન',
        'nav_contact': 'સંપર્ક', 'btn_donate': 'હવે દાન કરો',
        'btn_explore': 'અમારું મિશન જાણો', 'btn_subscribe': 'સબ્સ્ક્રાઇબ કરો',
        'stats_students': 'વિદ્યાર્થીઓ', 'stats_teachers': 'શિક્ષકો', 'stats_years': 'સેવાના વર્ષો', 'stats_graduates': 'હાફિઝ સ્નાતકો',
        'nav_about_mission': 'અમારું મિશન', 'nav_gallery_media': 'મીડિયા ગેલેરી',
        'nav_charity_donate': 'દાન કરો', 'nav_contact_directions': 'દિશાઓ મેળવો',
        'btn_view_larger_map': 'નકશા પર મોટું જુઓ',
        'lang_option_en': 'ઇંગ્લિશ (English)', 'lang_option_ur': 'ઉર્દૂ (Urdu)', 'lang_option_gu': 'ગુજરાતી', 'lang_option_ar': 'અરબી (Arabic)', 'lang_option_hi': 'હિન્દી (Hindi)',

        // Home Page Content
// Home Page Content (Gujarati)
// ================= HOME PAGE =================

'hero_pretitle': 'અલ્લાહના નામથી શરૂ જે મોટો મહેરબાન અને અત્યંત કૃપાળુ છે',

'hero_title': 'આઈન જામિયા ઇસ્લામિયા રશીદુલ ઉલૂમ',

'hero_address': 'કસ્બા ચંપાનગર, ભાગલપુર, બિહાર, ઇન્ડિયા',

'welcome_title': 'હિફાઝતે-કુરાન. ખિદમતે-સુન્નત. કિયાદતે-ઉમ્મત.',

'intro_p1': 'આઈન જામિયા ઇસ્લામિયા રશીદુલ ઉલૂમ એવી જગ્યા છે જ્યાં <strong>ઈમાન અને શિસ્ત</strong> મળે છે અને <strong>જ્ઞાન અને કર્મ</strong> એક થાય છે.',
'intro_point_1': 'કુરાન, સુન્નત અને અલ્લાહના ઝિક્રથી મજબૂત બને છે',
'intro_point_2': 'નમ્રતા, શિસ્ત અને સન્માન સાથે ચારિત્ર્યનું ઘડતર',
'intro_point_3': 'ઉમ્મત અને સમાજની સેવા માટે વિદ્યાર્થીઓની તાલીમ',
'intro_point_4': 'હિફ્ઝને ઊંડી સમજ સાથે જોડવું',
'intro_highlight': 'અમે હૃદયો પોષીએ છીએ, ચારિત્ર્ય ઘડીએ છીએ, અને ઉમ્મતના ભાવિ નેતાઓ તૈયાર કરીએ છીએ.',

'quran_title': 'કુરાન અને સુન્નતની પાસબાની (રક્ષણ)',

'quran_desc': `
કુરાન વિભાગ એ જામિયાના આધ્યાત્મિક હૃદયના ધબકારા સમાન છે.

વ્યવસ્થિત હિફ્ઝ-ઉલ-કુરાન, તજવીદની ચોકસાઈ, દેખરેખ હેઠળ દોર (પુનરાવર્તન), તફસીરનો અભ્યાસ અને સુન્નત-કેન્દ્રિત તાલીમ દ્વારા, વિદ્યાર્થીઓ અલ્લાહના કલામ પ્રત્યે ઊંડો આદર કેળવે છે.

હિફ્ઝને સમજણ સાથે જોડવામાં આવે છે.
તિલાવતને શિસ્તથી મજબૂત બનાવવામાં આવે છે.
જ્ઞાનને અમલ દ્વારા જીવંત રાખવામાં આવે છે.

ઉદ્દેશ્ય માત્ર હાફિઝ તૈયાર કરવાનો નથી — પરંતુ એવી વ્યક્તિઓનું નિર્માણ કરવાનો છે જેઓ પોતાના ચારિત્ર્ય અને વર્તનમાં કુરાનનો જીવંત નમૂનો હોય.
`,


'academic_title': 'વ્યવસ્થિત શિક્ષણ અને બૌદ્ધિક શ્રેષ્ઠતા',

'academic_desc': `
શૈક્ષણિક પ્રણાલી મહેનત, સ્પષ્ટતા અને જવાબદારી પર આધારિત છે.

વિદ્યાર્થીઓ ઇસ્લામિક વિજ્ઞાનના કાળજીપૂર્વક તૈયાર કરાયેલા તબક્કાઓ પસાર કરે છે — અનુભવી ઉલમાના માર્ગદર્શન હેઠળ કુરાન, હદીસ, ફિકહ, અરબી ભાષા, શાસ્ત્રીય ગ્રંથો અને શૈક્ષણિક તર્કશાસ્ત્રમાં નિપુણતા પ્રાપ્ત કરે છે.

નિયમિત મૂલ્યાંકન, શૈક્ષણિક ચર્ચાઓ અને ઉચ્ચ અભ્યાસ વર્ગો બૌદ્ધિક ઊંડાણ અને મજબૂત પાયાની ખાતરી આપે છે.

પરિણામ સ્વરૂપે એવી પેઢી તૈયાર થાય છે જે પ્રમાણિક પદ્ધતિ પર સ્થિર છે અને જવાબદાર નેતૃત્વ માટે સક્ષમ છે.
`,


'community_title': 'આધ્યાત્મિક શિસ્ત અને સામાજિક જવાબદારી',

'community_desc': `
જામિયામાં શિક્ષણ માત્ર વર્ગખંડો સુધી સીમિત નથી.

દૈનિક સામૂહિક નમાઝ, સામૂહિક દુઆઓ, સાપ્તાહિક કુરાની મજલિસો, સંગઠિત સ્પર્ધાઓ અને સામાજિક જોડાણ કાર્યક્રમો દ્વારા, વિદ્યાર્થીઓમાં નમ્રતા, આત્મવિશ્વાસ અને સેવા-લક્ષી નેતૃત્વનો વિકાસ થાય છે.

અહીંથી સ્નાતક થયેલા વિદ્યાર્થીઓ ઇમામ, શિક્ષકો, ઉલમા અને સામુદાયિક માર્ગદર્શક તરીકે સેવા આપે છે — જે સમગ્ર સમાજમાં ઈમાન અને નૈતિક અખંડિતતાને મજબૂત કરે છે.
`,


'events_header': 'ધાર્મિક પરિષદો, સ્પર્ધાઓ અને શૈક્ષણિક વર્ગો',

'event_milad': 'વાર્ષિક કુરાન અને ઇસ્લામિક શૈક્ષણિક સંમેલન',

'event_hadith': 'સાપ્તાહિક ઉચ્ચ હદીસ અને સંશોધન સત્ર',

'event_milad_desc': `
જામિયા નિયમિતપણે મોટા પાયે કુરાન સ્પર્ધાઓ અને ધાર્મિક પરિષદોનું આયોજન કરે છે જે વિવિધ પ્રદેશોના વિદ્યાર્થીઓ અને ઉલમાને આકર્ષે છે.

આ કાર્યક્રમોમાં હિફ્ઝ, તજવીદ, તફસીર, હદીસ, ઇસ્લામિક તકરીર (ભાષણ) અને શૈક્ષણિક પ્રસ્તુતિઓનો સમાવેશ થાય છે — જે સહભાગીઓમાં આત્મવિશ્વાસ, જ્ઞાન અને આધ્યાત્મિક પ્રેરણાને પ્રોત્સાહન આપે છે.
`,



'event_hadith_desc': `
સાપ્તાહિક હદીસ વર્ગ એ વરિષ્ઠ ઉલમા હેઠળનું એક વ્યવસ્થિત શૈક્ષણિક સત્ર છે જ્યાં વિદ્યાર્થીઓ શાસ્ત્રીય હદીસ ગ્રંથો, ફિકહી ચર્ચાઓ અને સમકાલીન મુદ્દાઓનો અભ્યાસ કરે છે.

તે વિશ્લેષણાત્મક વિચારસરણી, શૈક્ષણિક શિસ્ત અને પયગંબર સાહેબની સુન્નત સાથે ઊંડો સંબંધ કેળવે છે.
`,


// About Page - History, Legacy & Mission (Premium & Authentic)
'about_title': 'અમારા વિશે',
'about_quote': 'ઉમ્મત માટે જ્ઞાન, ચારિત્ર્ય અને ઇમાનનું સંવર્ધન.',
'about_mission': 'અમારું મિશન',
'about_mission_desc': 'કુરાન અને હદીસના ઊંડા જ્ઞાન સાથે મજબૂત ચારિત્ર્ય, નમ્રતા અને માનવતાની સેવા માટે પ્રતિબદ્ધ આલિમો તૈયાર કરવા.',
'about_vision': 'અમારું વિઝન',
'about_vision_desc': 'વ્યક્તિઓનું આધ્યાત્મિક, નૈતિક અને સામાજિક પરિવર્તન — અમારા સ્નાતકો સમગ્ર ભારતમાં ઇમામ, શિક્ષકો, ઉલમા અને સમુદાય નેતાઓ તરીકે સેવા આપે છે.',
'about_values': 'અમારા મૂલ્યો',
'about_pretitle': 'ઇસ્લામિક જ્ઞાનની વારસાનું સંરક્ષણ',

'history_mission': 'અમારો ઇતિહાસ, વારસો અને મિશન',

'history_desc_1': `
આઈન જામિયા ઇસ્લામિયા રશીદુલ ઉલૂમની સ્થાપના ૧૧ માર્ચ ૨૦૦૨ (૨૬ ઝુલ હિજ્જા ૧૪૨૨ હિજરી) ના રોજ કસ્બા ચંપાનગર, ભાગલપુર, બિહારમાં, જામિયા તાલીમુદ્દીન ડાભેલ, ગુજરાતના ભૂતપૂર્વ શેખ-ઉલ-હદીસ, સ્વર્ગસ્થ <span class="highlight-name">અલ્લામા મુહમ્મદ ઇકરામ અલી</span> (નવ્વરલ્લાહ મરકદહુ) ના દ્રષ્ટિપૂર્ણ નેતૃત્વ હેઠળ કરવામાં આવી હતી.

તેમના આધ્યાત્મિક ગુરુ <span class="highlight-name">હઝરત મૌલાના રશીદ અહમદ ગંગોહી</span> (રહમતુલ્લાહ અલયહિ) થી પ્રેરિત થઈને, તેમણે એક આધ્યાત્મિક રીતે નબળા અને આર્થિક રીતે પછાત વિસ્તારમાં અધિકૃત ઇસ્લામિક શિક્ષણને પુનર્જીવિત કરવાના નિષ્ઠાવાન ઇરાદા સાથે આ સંસ્થાનો પાયો નાખ્યો હતો.
`,

'history_desc_2': `
ઔપચારિક શૈક્ષણિક પ્રવૃત્તિઓ ૨ ડિસેમ્બર ૨૦૦૪ (૧૯ શવ્વાલ ૧૪૨૫ હિજરી) ના રોજ શરૂ થઈ. ત્યારથી, અલ્લાહની કૃપા, વરિષ્ઠ ઉલમાના માર્ગદર્શન અને શુભેચ્છકોના નિષ્ઠાવાન સમર્થનથી જામિયા સતત પ્રગતિ કરી રહી છે.

આજે, આ સંસ્થા રાબતા મદારિસ ઇસ્લામિયા, દારુલ ઉલૂમ દેવબંદ (સભ્યપદ નં. ૧૪૯૨) ના માન્યતા પ્રાપ્ત સભ્ય તરીકે ઊભી છે, અને તેના અભ્યાસક્રમ અને શૈક્ષણિક ધોરણોનું પાલન કરે છે.
`,

'history_desc_3': `
જામિયાની સ્થાપના એક સ્પષ્ટ મિશન સાથે કરવામાં આવી હતી: એવા આલિમો તૈયાર કરવા જેઓ કુરાન અને હદીસના ઊંડા જ્ઞાનની સાથે મજબૂત ચારિત્ર્ય, નમ્રતા અને માનવતાની સેવા કરવાની પ્રતિબદ્ધતા ધરાવતા હોય.

અકાયદ (માન્યતાઓ) ની શુદ્ધિ, બિદઅત નાબૂદ કરવા, ઇસ્લામિક નૈતિકતાને મજબૂત કરવા, અરબી અને ઉર્દૂને પ્રોત્સાહન આપવા અને ઉમ્મતના નેતૃત્વ માટે વિદ્યાર્થીઓને તૈયાર કરવા પર વિશેષ ભાર મૂકવામાં આવે છે.
`,

'history_desc_4': `
૭૫૦ થી વધુ વિદ્યાર્થીઓ, ૪૪ સમર્પિત સ્ટાફ સભ્યો, ૧૭ શૈક્ષણિક અને વહીવટી વિભાગો અને ૩૨૦ થી વધુ હાફિઝ સ્નાતકો સાથે, જામિયા ઇસ્લામિક શિક્ષણના દીવાદાંડી તરીકે સેવા આપવાનું ચાલુ રાખે છે.

લગભગ ૪૦૦ વિદ્યાર્થીઓને સંપૂર્ણ સ્કોલરશીપ/પ્રાયોજિત કરવામાં આવે છે, જે ગરીબ અને પછાત સમુદાયોને ટેકો આપવાની સંસ્થાની પ્રતિબદ્ધતા દર્શાવે છે.
`,

'history_desc_5': `
મુખ્ય ઇન્ફ્રાસ્ટ્રક્ચર વિકાસમાં રશીદ મસ્જિદ, દાર-ઉલ-હદીસ, રહેણાંક છાત્રાલયો (હોસ્ટેલ્સ), મકતબા ઇકરામિયા લાઇબ્રેરી, આધુનિક વર્ગખંડો, રસોડાની સુવિધાઓ અને દાર-ઉલ-ઇફ્તા અને કમ્પ્યુટર એજ્યુકેશન જેવા સૂચિત વિભાગોનો સમાવેશ થાય છે.

તમામ કામગીરી અલ્લાહ પરના તવક્કુલ (ભરોસા), જાહેર દાન અને દાતાઓના નિષ્ઠાવાન યોગદાન દ્વારા જાળવવામાં આવે છે.
`,

'history_desc_6': `
આઈન જામિયા ઇસ્લામિયા રશીદુલ ઉલૂમનો અંતિમ ઉદ્દેશ્ય માત્ર શૈક્ષણિક સફળતા નથી, પરંતુ વ્યક્તિઓનું આધ્યાત્મિક, નૈતિક અને સામાજિક પરિવર્તન છે.

અમારા સ્નાતકો આજે સમગ્ર ભારતમાં ઇમામ, શિક્ષકો, ઉલમા, સલાહકારો અને સામુદાયિક નેતાઓ તરીકે સેવા આપે છે, અને કુરાન, સુન્નત અને સદાચારના વારસાને આગળ ધપાવે છે.
`,


'key_values': 'અમારા મૂળ મૂલ્યો અને શૈક્ષણિક ફિલસૂફી',

'values_taqwa': 'તકવા (અલ્લાહનો ડર): જીવનના દરેક પાસામાં અલ્લાહ સાથે મજબૂત સંબંધ બાંધવો.',

'values_ikhlas': 'ઇખલાસ (નિષ્ઠા): માત્ર અલ્લાહની ખુશી માટે જ્ઞાન પ્રાપ્ત કરવું.',

'values_service': 'ખિદમતે-ખલ્ક (માનવતાની સેવા): ઇબાદત અને જવાબદારીના રૂપમાં સમાજની સેવા કરવી.',

'values_excellence': 'શ્રેષ્ઠતા: ઉચ્ચતમ શૈક્ષણિક, નૈતિક અને આધ્યાત્મિક ધોરણો જાળવી રાખવા.',

'principal_intro': 'સ્થાપક અને આચાર્ય (મોહતમીમ) નો સંદેશ',

'principal_name': '<span class="highlight-name">મૌલાના નફીસ</span> (દામત બરકાતહુમ)',

'principal_title': 'મૌલાના નફીસ — મોહતમીમ અને આધ્યાત્મિક માર્ગદર્શક, આઈન જામિયા ઇસ્લામિયા રશીદુલ ઉલૂમ',

'principal_quote': `
"અમારો ઉદ્દેશ્ય સમાજમાં કુરાન અને સુન્નતનો પ્રકાશ ફેલાવવાનો અને એવી પેઢી તૈયાર કરવાનો છે જે ઈમાન અને જ્ઞાનમાં મક્કમ હોય.

આ સંસ્થાની સ્થાપના થઈ ત્યારથી, અમારું ધ્યાન નિષ્ઠાવાન શિક્ષણ, આધ્યાત્મિક તાલીમ અને નૈતિક વિકાસ પર કેન્દ્રિત છે.

અમે એવા વિદ્યાર્થીઓ તૈયાર કરવાનું લક્ષ્ય રાખીએ છીએ જેઓ ઇસ્લામિક મૂલ્યોને સમર્થન આપે, સમર્પણ સાથે ઉમ્મતની સેવા કરે, અને ડહાપણ અને નમ્રતા સાથે સમાજમાં હકારાત્મક યોગદાન આપે."
`,

'principal_testimonial': `
આ સંસ્થાનું મિશન હંમેશા નિષ્ઠાવાન શિક્ષણ અને આધ્યાત્મિક વિકાસ દ્વારા સમાજમાં પવિત્ર કુરાન અને સુન્નતનો પ્રકાશ પુનઃજીવિત કરવાનો રહ્યો છે.

બે દાયકાથી વધુ સમયથી, આઈન જામિયા ઇસ્લામિયા રશીદુલ ઉલૂમ શિસ્ત, જ્ઞાન અને મજબૂત નૈતિક ચારિત્ર્ય સાથે વિદ્યાર્થીઓનું સંવર્ધન કરવા સમર્પિત છે. અમારો ધ્યાન માત્ર શૈક્ષણિક ઉત્કૃષ્ટતા પર જ નથી, પરંતુ એવા વ્યક્તિઓનું નિર્માણ કરવા પર છે જે ઇસ્લામિક મૂલ્યો પર ચાલે છે અને નિષ્ઠા સાથે ઉમ્મતની સેવા કરે છે.

સ્થાપિત હિફ્ઝ પ્રોગ્રામ્સ, ઉન્નત હદીસ અભ્યાસ અને અનુભવી ઉલમાના સતત માર્ગદર્શન દ્વારા, અમે એવી પેઢી તૈયાર કરવાનો પ્રયાસ કરીએ છીએ જે ડહાપણ, નમ્રતા અને નેતૃત્વ સાથે દીનની જવાબદારી આગળ ધપાવે.
`,

'principal_testimonial_title': 'મોહતમીમનો સંદેશ',

        // Certificate Page Content
        'cert_title': 'સંલગ્ન મદરેસાના પ્રમાણપત્રો',
        'cert_lead': 'અમારી સંસ્થા ગર્વથી માન્યતા પ્રાપ્ત ઇસ્લામિક બોર્ડ સાથે જોડાયેલી છે, જે અમારા વિદ્યાર્થીઓ દ્વારા પ્રાપ્ત કરેલ ડિપ્લોમા અને પ્રમાણપત્રોની અધિકૃતતા અને મૂલ્યની ખાતરી આપે છે.',
        'cert_1_title': 'રાજ્ય ઇસ્લામિક બોર્ડની માન્યતા',
        'cert_1_desc_placeholder': 'દર્સે-નિઝામી અભ્યાસક્રમ માટે રાજ્ય સરકાર તરફથી સત્તાવાર માન્યતા.',
        'cert_2_title': 'હિફ્ઝે-કુરાન સનદ ઓથોરિટી',
        'cert_2_desc_placeholder': 'અમારા ઉચ્ચ હિફ્ઝ પ્રોગ્રામ અને ગુણવત્તા નિયંત્રણ ધોરણો માટે માન્યતા.',
        'cert_3_title': 'નેશનલ એજ્યુકેશનલ ટ્રસ્ટની સભ્યપદ',
        'cert_3_desc_placeholder': 'બિન-નફાકારક શિક્ષણ માટે રાષ્ટ્રીય ધોરણો સાથે સુસંગતતા સુનિશ્ચિત કરતું સભ્યપદ.',
        'btn_view_cert': 'પ્રમાણપત્ર જુઓ (PDF)',
        'cert_badge_verified': 'પ્રમાણિત',

        // Gallery Page Content
        'gallery_title': 'કૅમ્પસ અને ઇવેન્ટ ગૅલેરી',
        'gallery_lead': 'અમારા મદરેસાના જીવન, આધ્યાત્મિકતા અને ઇન્ફ્રાસ્ટ્રક્ચરની દ્રશ્યમાન સફર.',
        'tab_campus': 'કૅમ્પસ લાઇફ',
        'tab_events': 'ધાર્મિક કાર્યક્રમો',
        'tab_activities': 'વિદ્યાર્થીઓની પ્રવૃત્તિઓ',
        'tab_infra': 'ઇન્ફ્રાસ્ટ્રક્ચર',

        // Success Page Content
        'success_title': 'વિદ્યાર્થીઓના સફળતાનો અહેવાલ અને સિદ્ધિઓ',
        'success_lead':  'સમગ્ર ભારતમાં અમારા વિદ્યાર્થીઓ અને સ્નાતકોની શૈક્ષણિક પ્રગતિ, કુરાની ઉત્કૃષ્ટતા અને ધાર્મિક યોગદાનનું પ્રદર્શન.',
        'recent_achievements': 'મુખ્ય શૈક્ષણિક અને કુરાની સિદ્ધિઓ',
        'notable_alumni': 'પ્રતિષ્ઠિત સ્નાતકો અને હાફિઝ એલ્યુમની (ભૂતપૂર્વ વિદ્યાર્થીઓ)',
        'success_th_name': 'વિદ્યાર્થીનું નામ',
        'success_th_course': 'કોર્સ',
        'success_th_achievement': 'સિદ્ધિ',
        'success_th_year': 'વર્ષ',
        'success_row_1_name': 'મુહમ્મદ ઇબ્રાહિમ',
        'success_row_1_course': 'હિફ્ઝ-એ-કુરાન',
        'success_row_1_achievement': 'શ્રેષ્ઠતા સાથે હિફ્ઝ-ઉલ-કુરાન પૂર્ણ કર્યું',
        'success_row_1_year': '2024',
        'success_row_2_name': 'કારી અબ્દુલ રશીદ',
        'success_row_2_course': 'હિફ્ઝ-એ-કુરાન',
        'success_row_2_achievement': 'બિહાર રાજ્ય કુરાન સ્પર્ધા (હિફ્ઝ)માં પ્રથમ સ્થાન',
        'success_row_2_year': '2023',
        'success_row_3_name': 'મૌલાના યુસુફ અલી',
        'success_row_3_course': 'ફાઝિલત (દર્સ-એ-નિઝામી)',
        'success_row_3_achievement': 'તક્મીલ-એ-હદીસ માટે દારુલ ઉલૂમ દેવબંદમાં દાખલ થયા',
        'success_row_3_year': '2023',
        'success_row_4_name': 'હાફિઝ જુબૈર અહમદ',
        'success_row_4_course': 'આલિમિયત',
        'success_row_4_achievement': 'પ્રાદેશિક હદીથ સ્પર્ધામાં દ્વિતીય સ્થાન',
        'success_row_4_year': '2024',
        'success_row_5_name': 'કારી મુશ્તાક અહમદ',
        'success_row_5_course': 'હિફ્ઝ-એ-કુરાન',
        'success_row_5_achievement': 'હિફ્ઝ પૂર્ણ; સ્થાનિક મસ્જિદમાં કુરાન શિક્ષણ આપે છે',
        'success_row_5_year': '2022',
        'success_row_6_name': 'મૌલાના અર્શદ હુસૈન',
        'success_row_6_course': 'ફાઝિલત',
        'success_row_6_achievement': 'વિશેષતા માટે જામિયા રહેમાની મુંગેરમાં દાખલ થયા',
        'success_row_6_year': '2024',
        'success_alumni_1_name': 'મૌલાના ખાલિદ અહમદ',
        'success_alumni_1_batch': 'બેચ 2008',
        'success_alumni_1_desc': 'આ જામિયામાંથી ફાઝિલત પૂર્ણ કરી દારુલ ઉલૂમ દેવબંદમાં તક્મીલ-એ-હદીસ કરી. હાલ પટના સ્થાનિક મસ્જિદમાં ઇમામ અને ખતીબ તરીકે સેવા આપે છે અને સ્થાનિક વિદ્યાર્થીઓને હદીથ શીખવે છે.',
        'success_alumni_2_name': 'કારી હાફિઝ મુહમ્મદ જુબૈર',
        'success_alumni_2_batch': 'બેચ 2015',
        'success_alumni_2_desc': 'શ્રેષ્ઠતા સાથે હિફ્ઝ-ઉલ-કુરાન પૂર્ણ કર્યું અને પ્રાદેશિક તજવીદ સ્પર્ધામાં પ્રથમ સ્થાન. હવે તે જ જામિયામાં કુરાન સંસ્મરણ શિક્ષણ આપે છે.',
        'success_alumni_3_name': 'મૌલાના અર્શદ હુસૈન',
        'success_alumni_3_batch': 'બેચ 2012',
        'success_alumni_3_desc': 'ફાઝિલત પૂર્ણ કરી જામિયા રહેમાની મુંગેરમાં ઉચ્ચ અભ્યાસ કર્યો. ભાગલપુરના મદ્રસામાં ફિકહ અને અરબી શિક્ષક તરીકે સેવા આપે છે.',
        
        // Charity Page Content

'charity_title': 'સદકા, દાન (ચંદો) અને કલ્યાણકારી પ્રોજેક્ટ્સ',

'charity_lead': 'તમારો ઉદાર સહયોગ અમને સેંકડો લાયક અને જરૂરિયાતમંદ વિદ્યાર્થીઓને મફત શિક્ષણ, રહેઠાણ, ભોજન અને ધાર્મિક તાલીમ પ્રદાન કરવામાં સક્ષમ બનાવે છે.',

'how_donation_helps': 'તમારું દાન કેવી રીતે મદદ કરે છે',

'p_rely_on_support': 'અમારી સંસ્થા નીચે મુજબના આવશ્યક પ્રોજેક્ટ્સ ચલાવવા માટે સમુદાયના સમર્થન પર આધાર રાખે છે:',

'donation_food': 'વિદ્યાર્થીઓ માટે ભોજન કાર્યક્રમ: અમારા સંગઠિત રસોડા (કિચન) સિસ્ટમ દ્વારા હોસ્ટેલના વિદ્યાર્થીઓને દરરોજ પૌષ્ટિક આહાર અને પીવાનું શુદ્ધ પાણી પૂરું પાડવું.',

'donation_edu': 'શિક્ષણ સહાય ફંડ: આર્થિક રીતે નબળા વિદ્યાર્થીઓ માટે ટ્યુશન, પુસ્તકો, ગણવેશ અને અભ્યાસ સામગ્રીનો ખર્ચ ઉઠાવવો.',

'donation_infra': 'કૅમ્પસ વિકાસ અને જાળવણી: રશીદ મસ્જિદ, વર્ગખંડો, છાત્રાલયો, લાઇબ્રેરી અને ઇલેક્ટ્રિકલ સુવિધાઓની જાળવણીમાં ટેકો આપવો.',

'donation_sadaqah': 'સદકા જારિયા પ્રોજેક્ટ્સ: મસ્જિદ નિર્માણ, દાર-ઉલ-હદીસ, લાઇબ્રેરીનું વિસ્તરણ અને કાયમી શૈક્ષણિક માળખાગત સુવિધાઓમાં યોગદાન આપવું.',

'secure_methods': 'દાન આપવાની સુરક્ષિત અને પારદર્શક પદ્ધતિઓ',

'may_allah_reward': 'અલ્લાહ તમારા સદકાને કબૂલ ફરમાવે અને તમને આ દુનિયા અને આખેરત (પરલોક) માં ઉત્તમ બદલો આપે.',
        'charity_cta_animation': 'તમારું દાન આશીર્વાદ છે — દરેક દાન હૃદયને સ્પર્શ કરે અને જીવન બદલે છે.',
        'charity_hadith_text': 'જ્યારે માણસનું અવસાન થાય છે ત્યારે તેના આમાલ તૂટે જાય છે, સિવાય ત્રણ વસ્તુઓના: ચાલુ રહેતું સદકા (સદકા જારિયા), એવો ફાયદાકારક ઇલ્મ જેના થી લોકો લાભ લે, અને નિકાલસ સંતાન જે તેના માટે દુઆ કરે.',
        'charity_hadith_support': 'આ મદ્રસાની મદદ માટે તમારું દાન સદકા જારિયા બની જાય છે, જે સતત વિદ્યાર્થીઓ અને આખી ઉમ્મતને લાભ આપે છે.',
        'charity_sadaqah_tagline': 'તમારું દાન સદકા જારિયા બને છે — એવો બદલો કે કદી પૂરો ન થાય.',
        'charity_light_tagline': 'તમારું દાન એક એવો પ્રકાશ છે જે કદી ઝાંખો પડતો નથી.',
        'charity_btn_sadaqah': 'સદકા આપો',
        'charity_goal': 'લક્ષ્ય', 'charity_raised': 'એકત્ર', 'charity_donate_btn': 'દાન કરો',
        'campaign_food': 'વિદ્યાર્થી ભોજન', 'campaign_edu': 'શિક્ષણ ફંડ', 'campaign_infra': 'કેમ્પસ વિકાસ', 'campaign_sadaqah': 'સદકા જારિયા',

'bank_transfer': 'બેંક ટ્રાન્સફર (NEFT / IMPS / RTGS)',

'h5_account_name': 'એકાઉન્ટનું નામ:',

'h5_ac_no': 'એકાઉન્ટ નંબર:',

'h5_ifsc_code': 'આઇએફએસસી (IFSC) કોડ:',

'upi_paytm': 'યુપીઆઇ (UPI) / પેટીએમ (Paytm) / રેઝરપે (Razorpay)',

'h5_upi_id': 'યુપીઆઇ (UPI) આઇડી:',

'small_placeholder_payment_text': 'અમે કાર્ડ્સ, યુપીઆઇ (UPI) અને નેટ બેન્કિંગ દ્વારા સુરક્ષિત ઓનલાઈન વ્યવહારો સુનિશ્ચિત કરવા માટે રેઝરપે (Razorpay) પેમેન્ટ ગેટવેનો ઉપયોગ કરીએ છીએ.',


        // Guest Pages Content
        'guests_title': 'સન્માનિત વિદ્વાન મુલાકાતો અને શૈક્ષણિક કાર્યક્રમો',
        'guests_lead': 'જામિયાને ભારત અને વિદેશથી પ્રખ્યાત ઉલમા, વિદ્વાનો અને સન્માનિત વ્યક્તિઓની મુલાકાતનું સન્માન પ્રાપ્ત થયું છે, જેઓએ વિદ્યાર્થીઓનું માર્ગદર્શન કર્યું અને સંસ્થાના શૈક્ષણિક અને આધ્યાત્મિક વાતાવરણની પ્રશંસા કરી.',
        'btn_read_testimonial': 'પ્રતિભાવ વાંચો',
        'guest_1_category': 'વિદ્વાન મુલાકાત',
        'guest_1_name': 'હઝરત મૌલાના કારી અહમદુલ્લાહ કાસ્મી',
        'guest_1_date': 'શૈક્ષણિક મુલાકાત અને માર્ગદર્શન સત્ર',
        'guest_1_purpose': 'તજવીદ અને કિરાઅત પર એક અદ્યતન સત્ર આપ્યું, કુરાનની તિલાવતમાં ચોકસાઈ અને શિસ્તબદ્ધ અભ્યાસનું મહત્વ વિદ્યાર્થીઓને સમજાવ્યું.',
        'guest_2_category': 'વરિષ્ઠ વિદ્વાન મુલાકાત',
        'guest_2_name': 'હઝરત મૌલાના મુહમ્મદ નઈમ રહેમાની',
        'guest_2_date': 'શૈક્ષણિક નિરીક્ષણ અને વ્યાખ્યાન',
        'guest_2_purpose': 'હદીથનો અભ્યાસ કરાવ્યો અને શૈક્ષણિક માળખાની સમીક્ષા કરી, ઇસ્લામિક શિક્ષણ પ્રત્યે વિદ્યાર્થીઓની શિસ્ત અને પ્રતિબદ્ધતાની પ્રશંસા કરી.',
        'guest_3_category': 'આધ્યાત્મિક અને શૈક્ષણિક માર્ગદર્શક',
        'guest_3_name': 'હઝરત મૌલાના મહમૂદુર રહેમાન ઉસ્માની',
        'guest_3_date': 'વાર્ષિક કાર્યક્રમમાં ભાગીદારી',
        'guest_3_purpose': 'કુરાન સ્પર્ધાઓમાં ભાગ લીધો અને ઇખલાસ, જ્ઞાન અને ઉમ્મતની સેવા પર પ્રેરણાદાયક ભાષણ આપ્યું.',
        'guest_4_category': 'તફસીર અને હદીથ વિદ્વાન',
        'guest_4_name': 'હઝરત મૌલાના મુફ્તી અબ્દુલ્કાદિર કાસ્મી',
        'guest_4_date': 'તફસીર સત્ર અને શૈક્ષણિક સમીક્ષા',
        'guest_4_purpose': 'સૂરહ અલ-બકરહની પસંદગીની આયતો પર વ્યાપક તફસીરનું વ્યાખ્યાન આપ્યું, કુરાની ટિપ્પણી અને ભલા આચરણ વચ્ચેના સંબંધ પર ભાર મૂક્યો.',
        'guest_5_category': 'શૈક્ષણિક નિરીક્ષણ',
        'guest_5_name': 'હઝરત મૌલાના ખલીલુર રહેમાન નોમાની',
        'guest_5_date': 'સંસ્થાગત મુલાકાત અને દર્સ-એ-નિઝામી સમીક્ષા',
        'guest_5_purpose': 'દર્સ-એ-નિઝામી અભ્યાસક્રમની અમલીકરણની તપાસ કરી અને ઇલ્મ-ઉસ-સર્ફ અને ઇલ્મ-ઉન-નહ્વ પર સત્ર યોજ્યું, શાસ્ત્રીય અરબી અભ્યાસમાં વિદ્યાર્થીઓને પ્રોત્સાહન આપ્યું.',
        'guest_6_category': 'ફિકહ અને ઇસ્લામિક કાનૂન',
        'guest_6_name': 'હઝરત મૌલાના મુહમ્મદ રિઝવાન કાસ્મી',
        'guest_6_date': 'ફિકહ વર્કશોપ અને માર્ગદર્શન',
        'guest_6_purpose': 'સમકાલીન ફિકહી મુદ્દાઓ પર વર્કશોપની આગેવાની કરી અને ઇસ્લામિક કાનૂનના અધિકૃત સ્ત્રોતોમાંથી ઇસ્તિન્બાતની પદ્ધતિ પર વિદ્યાર્થીઓનું માર્ગદર્શન કર્યું.',

'testimonials_title': 'મહેમાનોના પ્રતિભાવો અને શૈક્ષણિક ટિપ્પણીઓ',

'testimonials_lead': 'અમારા જામિયાના આધ્યાત્મિક વાતાવરણ, શિસ્ત અને શિક્ષણની ગુણવત્તા વિશે અમારા આદરણીય મુલાકાતીઓના વિચારો વાંચો.',

'test_1_quote_placeholder': 'મેં વિદ્યાર્થીઓમાં કુરાન, સુન્નત અને શિસ્ત પ્રત્યે મજબૂત પ્રતિબદ્ધતા જોઈ. આ સંસ્થા અધિકૃત ઇસ્લામિક જ્ઞાનની જાળવણીમાં મહત્વપૂર્ણ ભૂમિકા ભજવી રહી છે.',

'test_2_quote_placeholder': 'શિક્ષકોનું સમર્પણ, વ્યવસ્થિત પ્રણાલી અને અહીંનું આધ્યાત્મિક વાતાવરણ ખરેખર પ્રેરણાદાયક છે. આ જામિયા ઉમ્મતના ભાવિ નેતાઓનું ઘડતર કરી રહી છે.',

'test_1_visitor_title': 'વરિષ્ઠ ઇસ્લામિક વિદ્વાન અને મહેમાન નિરીક્ષક',

'test_2_visitor_title': 'પ્રખ્યાત આલિમ અને સામુદાયિક નેતા',

'test_detail_1': `મારી મુલાકાત દરમિયાન મેં વિદ્યાર્થીઓના શૈક્ષણિક વાતાવરણ અને આધ્યાત્મિક શિસ્તનું કાળજીપૂર્વક નિરીક્ષણ કર્યું. કુરાન સાથેનો મજબૂત સંબંધ, સુન્નતનું પાલન અને જ્ઞાન પ્રત્યેનો આદર તેમની દૈનિક દિનચર્યામાં સ્પષ્ટ દેખાતો હતો.

હિફ્ઝ, તજવીદ અને હદીથ અભ્યાસની વ્યવસ્થિત પ્રણાલી અધિકૃત ઇસ્લામિક શિક્ષણની સંરક્ષણ માટે ઊંડી પ્રતિબદ્ધતા દર્શાવે છે. શિક્ષકો અને વિદ્યાર્થીઓ બંનેની નિષ્ઠા ખરેખર પ્રશંસનીય છે.

આ સંસ્થા જ્ઞાન, ચરિત્ર અને ઉમ્મત પ્રત્યે જવાબદારીમાં મજબૂતાઈથી સ્થાપિત પેઢી તૈયાર કરવામાં મહત્વપૂર્ણ ભૂમિકા ભજવી રહી છે.`,

'test_detail_2': `જામિયા જ્ઞાન અને ચરિત્ર નિર્માણ વચ્ચે સુંદર સંતુલન પ્રસ્તુત કરે છે. વિદ્યાર્થીઓ દ્વારા જાળવવામાં આવેલ શિસ્ત, વાતાવરણની સરળતા અને શિક્ષકોનું સમર્પણ ખરેખર પ્રેરણાદાયક વાતાવરણ સર્જે છે.

મને ખાસ કરીને ઉમદા લાગ્યું કે વિદ્યાર્થીઓ ફક્ત શૈક્ષણિક રીતે જ નહીં પણ આધ્યાત્મિક અને નૈતિક રીતે પણ તાલીમ પામી રહ્યા છે. આ પરંપરાગત ઇસ્લામિક શિક્ષણનો સાર છે.

આવી સંસ્થાઓ દીનના સંરક્ષણ અને ભાવિ પેઢીઓના માર્ગદર્શન માટે જરૂરી છે.`,

'test_detail_3': `કુરાન સ્મરણ અને ઇસ્લામિક વિદ્વત્તાના ક્ષેત્રમાં જામિયાના પ્રયાસો અત્યંત પ્રશંસનીય છે. સમીક્ષા, દેખરેખ અને સતત મૂલ્યાંકનની પ્રણાલી ગુણવત્તાયુક્ત શિક્ષણ સુનિશ્ચિત કરે છે.

અહીંના વિદ્યાર્થીઓ વિનમ્રતા, આદર અને પોતાના અભ્યાસ પ્રત્યે ગંભીરતા દર્શાવે છે, જે તાલીમ પ્રણાલીની અસરકારકતાને દર્શાવે છે.

આ વાતાવરણ ફક્ત વિદ્યાર્થીઓ જ નહીં પણ ઉમ્મતના ભાવિ વિદ્વાનો અને નેતાઓનું પોષણ કરી રહ્યું છે.`,

'test_detail_4': `મને એક શૈક્ષણિક સત્રમાં હાજર થવાની તક મળી અને વિદ્યાર્થીઓમાં સંલગ્નતા અને સમજની પાત્રતાએ મને ઊંડી છાપ પાડી.

શિક્ષકો અત્યંત સમર્પિત છે અને બૌદ્ધિક અને આધ્યાત્મિક બંને વૃદ્ધિ પર ધ્યાન કેન્દ્રિત કરે છે. શિસ્ત, સમયની પાબંદી અને નિષ્ઠા પરનો ભાર સ્પષ્ટ છે.

આ જામિયા અધિકૃત ઇસ્લામિક શિક્ષણ માટે એક આદર્શ સંસ્થા તરીકે ઊભી છે.`,

'test_detail_5': `જામિયાએ સફળતાપૂર્વક એક વાતાવરણ સર્જ્યું છે જ્યાં જ્ઞાનનો આદર કરવામાં આવે છે અને અમલમાં લાવવામાં આવે છે. નમાજ, પઠન અને અભ્યાસ વર્તુળો સહિત દૈનિક દિનચર્યા ઈમાનનો મજબૂત પાયો બનાવે છે.

કુરાન, હદીથ અને નૈતિક તાલીમનું એકીકરણ ખાતરી કરે છે કે વિદ્યાર્થીઓ સંપૂર્ણ ઇસ્લામિક વ્યક્તિત્વ વિકસાવે.

દીનની સેવા પ્રત્યે આવા સમર્પણ જોઈને હૃદય પ્રફુલ્લિત થાય છે.`,

'test_detail_6': `શૈક્ષણિક માળખું, આધ્યાત્મિક શિસ્ત સાથે જોડાયેલું, આ સંસ્થાને ખરેખર અનન્ય બનાવે છે. વિદ્યાર્થીઓ સુશિક્ષિત, કેન્દ્રિત અને તેમના શિક્ષણ પ્રત્યે પ્રતિબદ્ધ છે.

કુરાન સ્પર્ધાઓ, વિદ્વત્તાપૂર્ણ ચર્ચાઓ અને તાલીમ કાર્યક્રમો આયોજિત કરવામાં કરાયેલા પ્રયાસો વિદ્યાર્થી વિકાસ માટે અત્યંત ફાયદાકારક છે.

આ જામિયા સમુદાયની બૌદ્ધિક અને આધ્યાત્મિક વૃદ્ધિમાં નિર્સંદેહ દાખલ કરી રહી છે.`,

        // Contact Page Content
        'contact_title': 'અમારો સંપર્ક કરો',
        'contact_lead': 'અમે તમારી પૂછપરછ, પ્રતિભાવો અને અમારા કૅમ્પસની મુલાકાતને આવકારીએ છીએ.',
        'our_details': 'અમારી વિગતો',
        'send_message': 'અમને મેસેજ મોકલો',
        'find_on_map': 'અમને નકશા પર શોધો',
        'h6_address': 'સરનામું', 'h6_phone': 'ફોન', 'h6_whatsapp': 'વોટ્સએપ', 'h6_email': 'ઇમેઇલ',
        'placeholder_name': 'તમારું નામ', 'placeholder_email': 'તમારું ઇમેઇલ', 'placeholder_message': 'તમારો સંદેશ / પ્રશ્ન',
        'btn_submit_message': 'સંદેશ સબમિટ કરો',
        'toast_success': 'સંદેશ સફળતાપૂર્વક મોકલાયો!',
        'toast_error': 'સંદેશ મોકલવામાં નિષ્ફળ. કૃપા કરીને ફરી પ્રયાસ કરો.',
        'toast_config': 'કૃપા કરીને વેબસાઇટમાં EmailJS કી સેટ કરો.',

        // Footer
        'footer_contact': 'અમારો સંપર્ક કરો',
        'footer_links': 'ઝડપી લિંક્સ',
        'footer_connect': 'જોડાઓ',
        'footer_newsletter': 'અમારા ન્યૂઝલેટરને સબ્સ્ક્રાઇબ કરો',
    },
    'ar': {
        // Navbar & Floating Buttons
        'nav_home': 'الصفحة الرئيسية', 'nav_about': 'حولنا', 'nav_academics': 'الدراسات',
        'nav_certificates': 'الشهادات', 'nav_success': 'قصص النجاح',
        'nav_media': 'الوسائط', 'nav_gallery': 'المعرض', 'nav_guests': 'زيارات الضيوف',
        'nav_testimonials': 'الشهادات والآراء', 'nav_charity': 'الزكاة والتبرعات',
        'nav_contact': 'اتصل بنا', 'btn_donate': 'تبرع الآن',
        'btn_explore': 'اكتشف رسالتنا', 'btn_subscribe': 'اشترك',
        'stats_students': 'طلاب', 'stats_teachers': 'معلمون', 'stats_years': 'سنوات الخدمة', 'stats_graduates': 'خريجو الحفظ',
        'nav_about_mission': 'رسالتنا', 'nav_gallery_media': 'معرض الوسائط',
        'nav_charity_donate': 'تبرع', 'nav_contact_directions': 'احصل على الاتجاهات',
        'btn_view_larger_map': 'عرض الخريطة بشكل أكبر',
        'lang_option_en': 'الإنجليزية (English)', 'lang_option_ur': 'الأردية (Urdu)', 'lang_option_gu': 'الغوجاراتية (Gujarati)', 'lang_option_ar': 'العربية', 'lang_option_hi': 'الهندية (Hindi)',

        // Home Page Content
// Home Page Content (Arabic)
// ================= HOME PAGE =================

'hero_pretitle': 'بسم الله الرحمن الرحيم',

'hero_title': 'آئين جامعة إسلامية رشيد العلوم',

'hero_address': 'قصبة تشامبانغر، بهاغلپور، بهار، الهند',

'welcome_title': 'حفظ القرآن. خدمة السنة. قيادة الأمة.',

'intro_p1': 'آئين جامعة إسلامية رشيد العلوم مكان حيث <strong>يلتقي الإيمان بالانضباط</strong> و<strong>يلتقي العلم بالعمل</strong>.',
'intro_point_1': 'التقوية بالقرآن والسنة وذكر الله',
'intro_point_2': 'بناء الخلق بالتواضع والانضباط والاحترام',
'intro_point_3': 'تدريب الطلاب على خدمة الأمة والمجتمع',
'intro_point_4': 'الجمع بين الحفظ والفهم العميق',
'intro_highlight': 'نُربّي القلوب، ونبني الشخصية، ونُعدّ قادة المستقبل للأمة.',

'quran_title': 'حراسة القرآن والسنة',

'quran_desc': `
قسم القرآن الكريم هو النبض الروحي للجامعة.

من خلال نظام حفظ القرآن الكريم الدقيق، وإتقان التجويد، والمراجعة الخاضعة للإشراف، ودراسات التفسير، والتدريب المرتكز على السنة، ينمي الطلاب توقيراً عميقاً لكتاب الله.

يُجمع الحفظ مع الفهم.
وتُعزز التلاوة بالانضباط.
ويُحيا العلم بالعمل.

الهدف ليس فقط تخريج الحفاظ — بل إعداد أفراد يجسدون القرآن في أخلاقهم وسلوكهم.
`,


'academic_title': 'المنهجية العلمية والتميز الفكري',

'academic_desc': `
يُبنى النظام الأكاديمي على الدقة والوضوح والمسؤولية.

يتدرج الطلاب عبر مستويات مصممة بعناية في العلوم الإسلامية — حيث يتقنون القرآن، والحديث، والفقه، واللغة العربية، والنصوص الكلاسيكية، والاستدلال العلمي تحت إشراف علماء من ذوي الخبرة.

تضمن التقييمات المنتظمة، والمناقشات العلمية، وحلقات الدراسة المتقدمة العمق الفكري والأسس المتينة.

والنتيجة هي جيل راسخ في المنهج الصحيح وقادر على القيادة المسؤولة.
`,


'community_title': 'الانضباط الروحي والمسؤولية الاجتماعية',

'community_desc': `
يمتد التعليم في الجامعة إلى ما وراء الفصول الدراسية.

من خلال الصلوات الجماعية اليومية، والأدعية الجماعية، والتجمعات القرآنية الأسبوعية، والمسابقات المنظمة، وبرامج المشاركة المجتمعية، ينمي الطلاب التواضع، والثقة، والقيادة الموجهة نحو الخدمة.

يعمل الخريجون كأئمة ومدرسين وعلماء ومرشدين للمجتمع — مما يعزز الإيمان والنزاهة الأخلاقية في جميع أنحاء المجتمع.
`,


'events_header': 'المؤتمرات الدينية والمسابقات والحلقات العلمية',

'event_milad': 'المؤتمر السنوي للقرآن والعلوم الإسلامية',

'event_hadith': 'جلسة الحديث والبحوث المتقدمة الأسبوعية',

'event_milad_desc': `
تستضيف الجامعة بانتظام مسابقات قرآنية ومؤتمرات دينية واسعة النطاق تجذب الطلاب والعلماء من مختلف المناطق.

تشمل هذه الفعاليات الحفظ، والتجويد، والتفسير، والحديث، والخطابة الإسلامية، والعروض العلمية — مما يعزز الثقة، والعلم، والدافع الروحي لدى المشاركين.
`,



'event_hadith_desc': `
حلقة الحديث الأسبوعية هي جلسة أكاديمية منظمة تحت إشراف كبار العلماء، حيث يدرس الطلاب نصوص الحديث الكلاسيكية، والمناقشات الفقهية، والقضايا المعاصرة.

إنها تنمي التفكير التحليلي، والانضباط العلمي، والارتباط العميق بالسنة النبوية.
`,


// About Page - History, Legacy & Mission (Premium & Authentic)
'about_title': 'من نحن',
'about_quote': 'تنمية المعرفة والخلق والإيمان للأمة.',
'about_mission': 'رسالتنا',
'about_mission_desc': 'إعداد علماء يجمعون بين المعرفة العميقة بالقرآن والحديث، والخلق القويم، والتواضع، والالتزام بخدمة الإنسانية.',
'about_vision': 'رؤيتنا',
'about_vision_desc': 'التحول الروحي والأخلاقي والاجتماعي للأفراد — خريجونا يخدمون كأئمة ومدرسين وعلماء وقادة مجتمع في جميع أنحاء الهند.',
'about_values': 'قيمنا',
'about_pretitle': 'صون تراث المعرفة الإسلامية',

'history_mission': 'تاريخنا، وتراثنا، ورسالتنا',

'history_desc_1': `
تأسست آئين جامعة إسلامية رشيد العلوم في 11 مارس 2002 (26 ذو الحجة 1422 هـ) في قصبة تشامبانغر، بهاغلپور، بهار، تحت القيادة الحكيمة للمرحوم <span class="highlight-name">العلامة محمد إكرام علي</span> (نور الله مرقده)، شيخ الحديث السابق في جامعة تعليم الدين دابهيل، غوجارات.

مستلهماً من مرشده الروحي <span class="highlight-name">حضرة مولانا رشيد أحمد الكنكوهي</span> (رحمة الله عليه)، أرسى قواعد هذه المؤسسة بنية خالصة لإحياء التعليم الإسلامي الأصيل في منطقة تعاني من الضعف الروحي والتحديات الاقتصادية.
`,

'history_desc_2': `
بدأت الأنشطة الأكاديمية الرسمية في 2 ديسمبر 2004 (19 شوال 1425 هـ). ومنذ ذلك الحين، نمت الجامعة باستمرار بفضل الله، وتوجيهات كبار العلماء، والدعم المخلص من محبي الخير.

واليوم، تقف المؤسسة كعضو معترف به في رابطة المدارس الإسلامية، دار العلوم ديوبند (عضوية رقم 1492)، متبعة منهجها ومعاييرها الأكاديمية.
`,

'history_desc_3': `
تأسست الجامعة برسالة واضحة: تخريج علماء يجمعون بين المعرفة العميقة بالقرآن والحديث والأخلاق الفاضلة، والتواضع، والالتزام بخدمة الإنسانية.

يتم التركيز بشكل خاص على تصفية العقائد، والقضاء على البدع، وتعزيز الأخلاق الإسلامية، ونشر اللغتين العربية والأردية، وإعداد الطلاب لقيادة الأمة.
`,

'history_desc_4': `
مع أكثر من 750 طالباً، و44 موظفاً متفانياً، و17 قسماً أكاديمياً وإدارياً، وأكثر من 320 خريجاً من الحفاظ، تواصل الجامعة دورها كمنارة للتعليم الإسلامي.

يتم كفالة حوالي 400 طالب بالكامل، مما يعكس التزام المؤسسة بدعم المجتمعات المحرومة.
`,

'history_desc_5': `
تشمل التطورات الرئيسية في البنية التحتية مسجد رشيد، ودار الحديث، والمساكن الطلابية، ومكتبة إكرامية، والفصول الدراسية الحديثة، ومرافق المطبخ، والأقسام المخطط لها مثل دار الإفتاء وتعليم الكمبيوتر.

يتم الحفاظ على جميع العمليات من خلال التوكل على الله، والتبرعات العامة، والمساهمات المخلصة من المحسنين.
`,

'history_desc_6': `
الهدف النهائي لآئين جامعة إسلامية رشيد العلوم ليس مجرد النجاح الأكاديمي، بل التحول الروحي، والأخلاقي، والاجتماعي للأفراد.

يعمل خريجونا اليوم كأئمة ومدرسين وعلماء ومستشارين وقادة مجتمعيين في جميع أنحاء الهند، حاملين راية إرث القرآن والسنة والسلوك الصالح.
`,


'key_values': 'قيمنا الأساسية وفلسفتنا التعليمية',

'values_taqwa': 'التقوى (مخافة الله): بناء علاقة قوية مع الله في جميع جوانب الحياة.',

'values_ikhlas': 'الإخلاص: طلب العلم لمرضاة الله وحده.',

'values_service': 'خدمة الإنسانية: خدمة المجتمع كشكل من أشكال العبادة والمسؤولية.',

'values_excellence': 'الإحسان (التميز): الحفاظ على أعلى المعايير الأكاديمية، والأخلاقية، والروحية.',

'principal_intro': 'رسالة المؤسس والمدير (المهتمم)',

'principal_name': '<span class="highlight-name">مولانا نفيس</span> (دامت برکاتہم)',

'principal_title': 'مولانا نفيس — المدير والمرشد الروحي، آئين جامعة إسلامية رشيد العلوم',

'principal_quote': `
"هدفنا هو نشر نور القرآن والسنة في المجتمع وبناء جيل راسخ في الإيمان والعلم.

منذ تأسيس هذه المؤسسة، كان تركيزنا منصباً على التعليم المخلص، والتربية الروحية، والتنمية الأخلاقية.

نهدف إلى إعداد طلاب يتمسكون بالقيم الإسلامية، ويخدمون الأمة بتفانٍ، ويساهمون بشكل إيجابي في المجتمع بحكمة وتواضع."
`,

'principal_testimonial': `
لطالما كان رسالة هذه المؤسسة إحياء نور القرآن الكريم والسنة في المجتمع من خلال التعليم المخلص والتطور الروحي.

لأكثر من عقدين من الزمان، التزمت آئين جامعة إسلامية رشيد العلوم بتنمية الطلاب بالانضباط والمعرفة والخلق القويم. تركيزنا ليس على التميز الأكاديمي فحسب، بل على بناء أفراد يعيشون وفق القيم الإسلامية ويخدمون الأمة بإخلاص.

من خلال برامج الحفظ المنظمة، ودراسات الحديث المتقدمة، والإرشاد المستمر تحت إشراف علماء ذوي خبرة، نسعى لإعداد جيل يحمل مسؤولية الدين بحكمة وتواضع وقيادة.
`,

'principal_testimonial_title': 'رسالة المدير (المهتمم)',

        // Certificate Page Content
        'cert_title': 'شهادات المدرسة المعتمدة',
        'cert_lead': 'تفتخر مؤسستنا بانتسابها إلى مجالس إسلامية معترف بها، مما يضمن أصالة وقيمة الدبلومات والشهادات التي يحصل عليها طلابنا.',
        'cert_1_title': 'اعتراف المجلس الإسلامي الحكومي',
        'cert_1_desc_placeholder': 'اعتراف رسمي من حكومة الولاية بمنهج درس نظامي.',
        'cert_2_title': 'سند حفظ القرآن',
        'cert_2_desc_placeholder': 'اعتماد لبرنامج الحفظ المتقدم لدينا ومعايير مراقبة الجودة.',
        'cert_3_title': 'عضوية الصندوق التعليمي الوطني',
        'cert_3_desc_placeholder': 'عضوية تضمن التوافق مع المعايير الوطنية للتعليم غير الربحي.',
        'btn_view_cert': 'عرض الشهادة (PDF)',
        'cert_badge_verified': 'موثّق',

        // Gallery Page Content
        'gallery_title': 'معرض الحرم الجامعي والفعاليات',
        'gallery_lead': 'رحلة بصرية عبر الحياة، والروحانية، والبنية التحتية لمدرستنا.',
        'tab_campus': 'الحياة في الحرم الجامعي',
        'tab_events': 'الفعاليات الدينية',
        'tab_activities': 'أنشطة الطلاب',
        'tab_infra': 'البنية التحتية',

        // Success Page Content
        'success_title': 'تقرير نجاح الطلاب وإنجازاتهم',
        'success_lead':  'استعراض التقدم الأكاديمي، والتميز القرآني، والمساهمات الدينية لطلابنا وخريجينا في جميع أنحاء الهند.',
        'recent_achievements': 'أبرز الإنجازات الأكاديمية والقرآنية',
        'notable_alumni': 'الخريجون المتميزون والحفاظ',
        'success_th_name': 'اسم الطالب',
        'success_th_course': 'الدورة',
        'success_th_achievement': 'الإنجاز',
        'success_th_year': 'السنة',
        'success_row_1_name': 'محمد إبراهيم',
        'success_row_1_course': 'حفظ القرآن',
        'success_row_1_achievement': 'أكمل حفظ القرآن الكريم بامتياز',
        'success_row_1_year': '2024',
        'success_row_2_name': 'قاري عبد الرشيد',
        'success_row_2_course': 'حفظ القرآن',
        'success_row_2_achievement': 'المركز الأول، مسابقة ولاية بيهار للقرآن (حفظ)',
        'success_row_2_year': '2023',
        'success_row_3_name': 'مولانا يوسف علي',
        'success_row_3_course': 'فاضلة (درس نظامي)',
        'success_row_3_achievement': 'التحق بدار العلوم ديوبند لتكميل الحديث',
        'success_row_3_year': '2023',
        'success_row_4_name': 'حافظ زبير أحمد',
        'success_row_4_course': 'عالمية',
        'success_row_4_achievement': 'المركز الثاني، مسابقة الحديث الإقليمية',
        'success_row_4_year': '2024',
        'success_row_5_name': 'قاري مشتاق أحمد',
        'success_row_5_course': 'حفظ القرآن',
        'success_row_5_achievement': 'أكمل الحفظ؛ يعلم القرآن الآن في المسجد المحلي',
        'success_row_5_year': '2022',
        'success_row_6_name': 'مولانا أرشاد حسين',
        'success_row_6_course': 'فاضلة',
        'success_row_6_achievement': 'التحق بجامعة رحماني مونجير للتخصص',
        'success_row_6_year': '2024',
        'success_alumni_1_name': 'مولانا خالد أحمد',
        'success_alumni_1_batch': 'دفعة 2008',
        'success_alumni_1_desc': 'أكمل الفاضلة من هذه الجامعة وتابع تكمل الحديث في دار العلوم ديوبند. يخدم حالياً إماماً وخطيباً في مسجد بباتنا، ويعلم الحديث للطلاب المحليين.',
        'success_alumni_2_name': 'قاري حافظ محمد زبير',
        'success_alumni_2_batch': 'دفعة 2015',
        'success_alumni_2_desc': 'أكمل حفظ القرآن بامتياز وحصل على المركز الأول في مسابقة التجويد الإقليمية. يعلم الآن حفظ القرآن في نفس الجامعة.',
        'success_alumni_3_name': 'مولانا أرشاد حسين',
        'success_alumni_3_batch': 'دفعة 2012',
        'success_alumni_3_desc': 'تخرج من الفاضلة وواصل دراسته في جامعة رحماني مونجير. يخدم معلماً للفقه والعربية في مدرسة ببهاغلبور.',
        
        // Charity Page Content

'charity_title': 'الصدقات، والتبرعات، والمشاريع الخيرية',

'charity_lead': 'دعمكم السخي يمكننا من توفير التعليم المجاني، والسكن، ووجبات الطعام، والتدريب الديني لمئات الطلاب المستحقين.',

'how_donation_helps': 'كيف تساعد تبرعاتك',

'p_rely_on_support': 'تعتمد مؤسستنا على دعم المجتمع لمواصلة المشاريع الأساسية التالية:',

'donation_food': 'برنامج وجبات الطلاب: توفير طعام مغذٍ يومياً ومياه شرب نظيفة للطلاب المقيمين من خلال نظام مطبخنا المنظم.',

'donation_edu': 'صندوق دعم التعليم: كفالة الرسوم الدراسية، والكتب، والزي المدرسي، والمواد التعليمية للطلاب الضعفاء مالياً.',

'donation_infra': 'تطوير وصيانة الحرم الجامعي: دعم صيانة مسجد رشيد، والفصول الدراسية، والمساكن، والمكتبة، والمرافق الكهربائية.',

'donation_sadaqah': 'مشاريع الصدقة الجارية: المساهمة في بناء المسجد، ودار الحديث، وتوسعة المكتبة، والهياكل التعليمية الدائمة.',

'secure_methods': 'طرق تبرع آمنة وشفافة',

'may_allah_reward': 'تقبل الله صدقاتكم وجزاكم خيراً كثيراً في الدنيا والآخرة.',
        'charity_cta_animation': 'صدقتك بركة — كل عطية تمس القلب وتُغيّر حياة.',
        'charity_hadith_text': 'إِذَا مَاتَ الإِنسَانُ انْقَطَعَ عَمَلُهُ إِلَّا مِنْ ثَلَاثٍ: صَدَقَةٍ جَارِيَةٍ، أَوْ عِلْمٍ يُنْتَفَعُ بِهِ، أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ.',
        'charity_hadith_support': 'دعمُك لهذا المعهد يصبح صدقة جارية تستمر في نفع الطلاب والأمة.',
        'charity_sadaqah_tagline': 'صدقتك تصبح صدقة جارية — أجرٌ لا ينقطع.',
        'charity_light_tagline': 'صدقتك نور لا يخبو أبداً.',
        'charity_btn_sadaqah': 'تصدق',
        'charity_goal': 'الهدف', 'charity_raised': 'المجموع', 'charity_donate_btn': 'تبرع',
        'campaign_food': 'برنامج وجبات الطلاب', 'campaign_edu': 'صندوق التعليم', 'campaign_infra': 'تطوير الحرم', 'campaign_sadaqah': 'صدقة جارية',

'bank_transfer': 'التحويل المصرفي (NEFT / IMPS / RTGS)',

'h5_account_name': 'اسم الحساب:',

'h5_ac_no': 'رقم الحساب:',

'h5_ifsc_code': 'رمز IFSC:',

'upi_paytm': 'UPI / Paytm / Razorpay',

'h5_upi_id': 'معرف UPI:',

'small_placeholder_payment_text': 'نستخدم بوابة الدفع Razorpay لضمان المعاملات عبر الإنترنت بأمان من خلال البطاقات، و UPI، والخدمات المصرفية عبر الإنترنت.',


        // Guest Pages Content
        'guests_title': 'زيارات العلماء المكرمين والبرامج العلمية',
        'guests_lead': 'شرف الجامعة بزيارات من علماء متميزين وشخصيات محترمة من الهند وخارجها، قدموا التوجيه للطلاب وأشادوا بالبيئة العلمية والروحية للمؤسسة.',
        'btn_read_testimonial': 'اقرأ الشهادة (الإنطباع)',
        'guest_1_category': 'زيارة عالم',
        'guest_1_name': 'حضرت مولانا قاري أحمد الله القاسمي',
        'guest_1_date': 'زيارة أكاديمية وجلسة إرشاد',
        'guest_1_purpose': 'ألقى جلسة متقدمة في التجويد والقراءات، موجهاً الطلاب نحو الدقة في تلاوة القرآن وأهمية الممارسة المنضبطة.',
        'guest_2_category': 'زيارة عالم كبير',
        'guest_2_name': 'حضرت مولانا محمد نعيم الرحماني',
        'guest_2_date': 'تفتيش علمي ومحاضرة',
        'guest_2_purpose': 'أجرى جلسة حديث ومراجعة الهيكل الأكاديمي، معرباً عن تقديره لانضباط الطلاب والتزامهم بالتعلم الإسلامي.',
        'guest_3_category': 'مرشد روحي وعلمي',
        'guest_3_name': 'حضرت مولانا محمود الرحمن العثماني',
        'guest_3_date': 'المشاركة في البرنامج السنوي',
        'guest_3_purpose': 'شارك في مسابقات القرآن وألقى كلمة تحفيزية عن الإخلاص والعلم وخدمة الأمة.',
        'guest_4_category': 'عالم تفسير وحديث',
        'guest_4_name': 'حضرت مولانا المفتي عبد القادر القاسمي',
        'guest_4_date': 'جلسة تفسير ومراجعة أكاديمية',
        'guest_4_purpose': 'ألقى محاضرة تفسير شاملة لآيات مختارة من سورة البقرة، مؤكداً على الربط بين التفسير القرآني والسلوك القويم.',
        'guest_5_category': 'تفتيش أكاديمي',
        'guest_5_name': 'حضرت مولانا خليل الرحمن النعماني',
        'guest_5_date': 'زيارة مؤسسية ومراجعة درس نظامي',
        'guest_5_purpose': 'تفقد تطبيق منهج درس نظامي وأجرى جلسة في علم الصرف والنحو، مشجعاً الطلاب على دراسة العربية الكلاسيكية.',
        'guest_6_category': 'فقه والقانون الإسلامي',
        'guest_6_name': 'حضرت مولانا محمد رضوان القاسمي',
        'guest_6_date': 'ورشة فقه وإرشاد',
        'guest_6_purpose': 'قاد ورشة عمل حول القضايا الفقهية المعاصرة ووجه الطلاب في منهجية الاستنباط من المصادر الموثوقة للشريعة الإسلامية.',

'testimonials_title': 'شهادات الضيوف والملاحظات العلمية',

'testimonials_lead': 'اقرأ انطباعات زوارنا الكرام حول البيئة الروحية، والانضباط، وجودة التعليم في جامعتنا.',

'test_1_quote_placeholder': 'لقد لاحظت التزاماً قوياً بالقرآن والسنة والانضباط بين الطلاب. تلعب هذه المؤسسة دوراً حيوياً في الحفاظ على العلوم الإسلامية الأصيلة.',

'test_2_quote_placeholder': 'إن تفاني المعلمين، والنظام المنظم، والجو الروحي هنا ملهم حقاً. هذه الجامعة تربي قادة الأمة في المستقبل.',

'test_1_visitor_title': 'عالم إسلامي كبير ومفتش ضيف',

'test_2_visitor_title': 'عالم بارز وزعيم مجتمعي',

'test_detail_1': `أثناء زيارتي، لاحظت بعناية البيئة الأكاديمية والانضباط الروحي للطلاب. كان الارتباط الوثيق بالقرآن، والالتزام بالسنة، واحترام العلم واضحاً جلياً في روتينهم اليومي.

يعكس نظام حفظ القرآن والتجويد ودراسة الحديث التزاماً عميقاً بالحفاظ على التعاليم الإسلامية الأصيلة. إن إخلاص المعلمين والطلاب على حد سواء جدير بالثناء حقاً.

تلعب هذه المؤسسة دوراً حيوياً في إعداد جيل راسخ في العلم والخلق والمسؤولية تجاه الأمة.`,

'test_detail_2': `تمثل الجامعة توازناً جميلاً بين المعرفة وبناء الشخصية. الانضباط الذي يحافظ عليه الطلاب، وبساطة البيئة، وتفاني المعلمين يخلقان جواً ملهم حقاً.

أُعجبت بشكل خاص بالطريقة التي يُدرَّب بها الطلاب ليس أكاديمياً فحسب بل روحياً وأخلاقياً أيضاً. هذا هو جوهر التعليم الإسلامي التقليدي.

هذه المؤسسات ضرورية للحفاظ على الدين ولإرشاد الأجيال القادمة.`,

'test_detail_3': `جهود الجامعة في مجال حفظ القرآن والدراسات الإسلامية جديرة بالثناء. نظام المراجعة والإشراف والتقييم المستمر يضمن التعليم الجيد.

يُظهر الطلاب هنا التواضع والاحترام والجدية تجاه دراستهم، مما يعكس فعالية نظام التدريب.

هذه البيئة ترعى ليس الطلاب فحسب بل علماء وقادة الأمة في المستقبل.`,

'test_detail_4': `أتيحت لي الفرصة لحضور إحدى الجلسات الأكاديمية وكنت معجباً بعمق بمستوى التفاعل والفهم بين الطلاب.

المعلمون مخلصون للغاية ومركزون على النمو الفكري والروحي معاً. التأكيد على الانضباط والالتزام بالمواعيد والإخلاص واضح للعيان.

هذه الجامعة تقف كمؤسسة نموذجية للتعليم الإسلامي الأصيل.`,

'test_detail_5': `نجحت الجامعة في خلق بيئة يحترم فيها العلم ويُمارَس. الروتين اليومي بما في ذلك الصلوات والتلاوة وحلقات الدرس يبني أساساً قوياً للإيمان.

تكامل القرآن والحديث والتدريب الأخلاقي يضمن أن يطور الطلاب شخصية إسلامية متكاملة.

من المشجع رؤية مثل هذا التفاني في خدمة الدين.`,

'test_detail_6': `البنية الأكاديمية مجتمعة مع الانضباط الروحي تجعل هذه المؤسسة فريدة حقاً. الطلاب مهذبون ومركزون وملتزمون بتعلمهم.

الجهود المبذولة في تنظيم مسابقات القرآن والمناقشات العلمية وبرامج التدريب مفيدة جداً لتطوير الطلاب.

هذه الجامعة تساهم بلا شك بشكل كبير في النمو الفكري والروحي للمجتمع.`,

        // Contact Page Content
        'contact_title': 'تواصل معنا',
        'contact_lead': 'نرحب باستفساراتكم، وملاحظاتكم، وزياراتكم لحرمنا الجامعي.',
        'our_details': 'بياناتنا',
        'send_message': 'أرسل لنا رسالة',
        'find_on_map': 'ابحث عنا على الخريطة',
        'h6_address': 'العنوان', 'h6_phone': 'الهاتف', 'h6_whatsapp': 'واتساب', 'h6_email': 'البريد الإلكتروني',
        'placeholder_name': 'اسمك', 'placeholder_email': 'بريدك الإلكتروني', 'placeholder_message': 'رسالتك / استفسارك',
        'btn_submit_message': 'إرسال الرسالة',
        'toast_success': 'تم إرسال الرسالة بنجاح!',
        'toast_error': 'فشل إرسال الرسالة. يرجى المحاولة مرة أخرى.',
        'toast_config': 'يرجى تكوين مفاتيح EmailJS في الموقع.',

        // Footer
        'footer_contact': 'اتصل بنا',
        'footer_links': 'روابط سريعة',
        'footer_connect': 'تواصل',
        'footer_newsletter': 'اشترك في النشرة الإخبارية',
    },
    'hi': {
        // Navbar & Floating Buttons
        'nav_home': 'होम', 'nav_about': 'हमारे बारे में', 'nav_academics': 'शिक्षा',
        'nav_certificates': 'प्रमाण पत्र', 'nav_success': 'सफलता की कहानियाँ',
        'nav_media': 'मीडिया', 'nav_gallery': 'गैलरी', 'nav_guests': 'अतिथि दौरे',
        'nav_testimonials': 'प्रशंसापत्र', 'nav_charity': 'दान और सहयोग',
        'nav_contact': 'संपर्क', 'btn_donate': 'अभी दान करें',
        'btn_explore': 'हमारे मिशन को जानें', 'btn_subscribe': 'सब्सक्राइब करें',
        'stats_students': 'छात्र', 'stats_teachers': 'शिक्षक', 'stats_years': 'सेवा के वर्ष', 'stats_graduates': 'हाफिज स्नातक',
        'nav_about_mission': 'हमारा मिशन', 'nav_gallery_media': 'मीडिया गैलरी',
        'nav_charity_donate': 'दान करें', 'nav_contact_directions': 'दिशा-निर्देश प्राप्त करें',
        'btn_view_larger_map': 'मानचित्र पर बड़ा देखें',
        'lang_option_en': 'अंग्रेज़ी (English)', 'lang_option_ur': 'उर्दू (Urdu)', 'lang_option_gu': 'गुजराती (Gujarati)', 'lang_option_ar': 'अरबी (Arabic)', 'lang_option_hi': 'हिन्दी',

        // Home Page Content
// ================= HOME PAGE =================

'hero_pretitle': 'शुरू अल्लाह के नाम से जो बड़ा मेहरबान और निहायत रहम वाला है',

'hero_title': 'ऐन जामिया इस्लामिया रशीदुल उलूम',

'hero_address': 'कस्बा चंपानगर, भागलपुर, बिहार, इंडिया',

'welcome_title': 'हिफ़ाज़त-ए-क़ुरान. ख़िदमत-ए-सुन्नत. क़ियादत-ए-उम्मत.',

'intro_p1': 'ऐन जामिया इस्लामिया रशीदुल उलूम वह जगह है जहाँ <strong>ईमान अनुशासन से मिलता है</strong> और <strong>इल्म अमल से जुड़ता है</strong>।',
'intro_point_1': 'क़ुरान, सुन्नत और अल्लाह के ज़िक्र से मज़बूती',
'intro_point_2': 'आज़ीज़ी, अनुशासन और सम्मान के साथ चरित्र का निर्माण',
'intro_point_3': 'उम्मत और समाज की ख़िदमत की तरबियत',
'intro_point_4': 'हिफ़्ज़ को गहरी समझ के साथ जोड़ना',
'intro_highlight': 'हम दिलों की तरबियत, चरित्र की तमीर, और उम्मत के मुस्तक़बिल के रहनुमा तैयार करते हैं।',

'quran_title': 'क़ुरान और सुन्नत की पासबानी',

'quran_desc': `
शोबा-ए-क़ुरान जामिया की रूहानी धड़कन है।

मुनज़्ज़म हिफ़्ज़-उल-क़ुरान, तजवीद की दुरुस्तगी, निगरानी में दोहराई (दौर), तफ़्सीर के मुताले और सुन्नत पर मबनी तरबियत के ज़रिए, तुलबा अल्लाह की किताब के लिए गहरी अक़ीदत पैदा करते हैं।

हिफ़्ज़ को समझ के साथ जोड़ा जाता है।
तिलावत को नज़्म-ओ-ज़ब्त से मज़बूत किया जाता है।
इल्म को अमल के ज़रिए ज़िंदा रखा जाता है।

मक़सद सिर्फ़ हुफ़्फ़ाज़ पैदा करना नहीं है — बल्कि ऐसे अफ़राद तैयार करना है जो अपने किरदार और सुलूक में क़ुरान का अमली नमूना हों।
`,


'academic_title': 'मुनज़्ज़म तालीम और फ़िक्री कमाल',

'academic_desc': `
तालीमी निज़ाम मेहनत, शफ़्फ़ाफ़ियत और जवाबदेही पर मबनी है।

तुलबा इस्लामी उलूम के एहतियात से तैयार करदा दर्ज़ों को तय करते हैं — तजुर्बेकार उलमा की निगरानी में क़ुरान, हदीस, फ़िक़्ह, अरबी ज़बान, क्लासिकी मतन और इल्मी तर्क में महारत हासिल करते हैं।

बाक़ायदा इम्तिहानात, इल्मी मुबाहिसे और आला मुतालिआती हलक़े फ़िक्री गहराई और मज़बूत बुनियादों को यक़ीनी बनाते हैं।

इसका नतीजा एक ऐसी नस्ल है जो मुस्तनद तरीक़े पर क़ायम है और ज़िम्मेदाराना क़ियादत की सलाहियत रखती है।
`,


'community_title': 'रूहानी नज़्म-ओ-ज़ब्त और समाजी ज़िम्मेदारी',

'community_desc': `
जामिया में तालीम सिर्फ़ क्लासरूम तक महदूद नहीं है।

रोज़ाना बा-जमाअत नमाज़ों, इज्तिमाई दुआओं, हफ़्तेवार क़ुरानी महफ़िलों, मुनज़्ज़म मुक़ाबलों और अवामी राब्ते के प्रोग्रामों के ज़रिए, तुलबा में आजिज़ी, ख़ुद-एतमादी और ख़िदमत पर मबनी क़ियादत परवान चढ़ती है।

फ़ारिग़-उत-तहसील (स्नातक) तुलबा इमाम, उस्ताद, आलिम और अवामी रहनुमा के तौर पर ख़िदमात अंजाम देते हैं — जो मुआशरे में ईमान और अख़लाक़ी इक़दार को मज़बूत करते हैं।
`,


'events_header': 'मज़हबी कॉन्फ्रेंस, मुक़ाबले और इल्मी हलक़े',

'event_milad': 'सालाना क़ुरान और इस्लामी तालीमी कॉन्फ्रेंस',

'event_hadith': 'हफ़्तेवार आला हदीस और तहक़ीक़ी सेशन',

'event_milad_desc': `
जामिया बाक़ायदगी से बड़े पैमाने पर क़ुरानी मुक़ाबलों और मज़हबी कॉन्फ्रेंसों की मेज़बानी करती है जो मुख़्तलिफ़ इलाक़ों से तुलबा और उलमा को मुतवज्जा करती हैं।

इन तक़रीबात में हिफ़्ज़, तजवीद, तफ़्सीर, हदीस, इस्लामी तक़रीर और इल्मी प्रेजेंटेशन शामिल हैं — जो शिरकत करने वालों में ख़ुद-एतमादी, इल्म और रूहानी जज़्बा पैदा करते हैं।
`,



'event_hadith_desc': `
हफ़्तेवार हदीस का हलक़ा जियाद उलमा की ज़ेर-ए-निगरानी एक मुनज़्ज़म इल्मी सेशन है जहाँ तुलबा क्लासिकी हदीस के मतन, फ़िक़्ही मुबाहिसों और असरी (समकालीन) मसाइल का मुताला करते हैं।

यह तजज़ियाती सोच, इल्मी नज़्म-ओ-ज़ब्त और सुन्नत-ए-नबवी के साथ गहरा ताल्लुक़ परवान चढ़ाता है।
`,


// About Page - History, Legacy & Mission (Premium & Authentic)
'about_title': 'हमारे बारे में',
'about_quote': 'उम्मत के लिए इल्म, चरित्र और ईमान की परवरिश।',
'about_mission': 'हमारा मिशन',
'about_mission_desc': 'ऐसे उलमा तैयार करना जो क़ुरान और हदीस की गहरी जानकारी के साथ मज़बूत चरित्र, विनम्रता और इंसानियत की सेवा के लिए प्रतिबद्ध हों।',
'about_vision': 'हमारी विजन',
'about_vision_desc': 'व्यक्तियों का रूहानी, अख़्लाक़ी और समाजी बदलाव — हमारे ग्रेजुएट पूरे भारत में इमाम, उस्ताद, उलमा और समुदाय के नेता के तौर पर सेवा दे रहे हैं।',
'about_values': 'हमारे इक़दार',
'about_pretitle': 'इस्लामी इल्म की विरासत की हिफ़ाज़त',

'history_mission': 'हमारी तारीख़, विरासत और मिशन',

'history_desc_1': `
ऐन जामिया इस्लामिया रशीदुल उलूम का क़याम 11 मार्च 2002 (26 ज़ुल हिज्जा 1422 हिजरी) को क़स्बा चंपानगर, भागलपुर, बिहार में साबिक़ (पूर्व) शैख़-उल-हदीस जामिया तालीमुद्दीन डाभेल, गुजरात, <span class="highlight-name">हज़रत अल्लामा मुहम्मद इकराम अली</span> (نور الله مرقده) की दूर-अंदेश क़ियादत में अमल में आया।

अपने रूहानी रहनुमा <span class="highlight-name">हज़रत मौलाना रशीद अहमद गंगोही</span> (رحمة الله عليه) से मुतास्सिर होकर, उन्होंने एक रूहानी तौर पर कमज़ोर और आज़ाद मआशी इलाक़े में मुस्तनद इस्लामी तालीम के अहेया (पुनरुद्धार) की ख़ालिस नीयत से इस इदारे की बुनियाद रखी।
`,

'history_desc_2': `
बाक़ायदा तालीमी सरगर्मियों का आग़ाज़ 2 दिसंबर 2004 (19 शव्वाल 1425 हिजरी) को हुआ। उस वक़्त से, जामिया अल्लाह के फ़ज़ल, जियाद उलमा की रहनुमाई और ख़ैरख़्वाहों के मुख़्लिसाना तआवुन (सहयोग) से मुसलसल तरक़्क़ी कर रही है।

आज, यह इदारा राब्ता मदारिस इस्लामिया, दारुल उलूम देवबंद (रुकनियत/मेंबरशिप नं. 1492) का एक तस्लीम-शुदा मेंबर है, और उसी के निसाब और तालीमी मेयार की पैरवी करता है।
`,

'history_desc_3': `
जामिया का क़याम एक वाज़ेह मिशन के साथ किया गया था: ऐसे उलमा तैयार करना जो क़ुरान और हदीस के गहरे इल्म के साथ-साथ मज़बूत किरदार, आजिज़ी और इंसानियत की ख़िदमत के जज़्बे से सरशार हों।

अक़ाइद की इस्लाह, बिदअत के ख़ात्मे, इस्लामी अख़लाक़ की मज़बूती, अरबी और उर्दू के फ़रोग़ और उम्मत की क़ियादत के लिए तुलबा की तैयारी पर ख़ुसूसी ज़ोर दिया जाता है।
`,

'history_desc_4': `
750 से ज़ायद तुलबा, 44 मेहनती स्टाफ़ मेंबरान, 17 तालीमी और इंतज़ामी शोबा-जात और 320 से ज़्यादा फ़ारिग़-उत-तहसील हुफ़्फ़ाज़ के साथ, जामिया इस्लामी तालीम के एक मीनार के तौर पर ख़िदमात अंजाम दे रही है।

तक़रीबन 400 तुलबा की मुकम्मल किफ़ालत (स्पॉन्सरशिप) की जाती है, जो पसमांदा तबक़ात की मदद के लिए इदारे के अज़्म की अक्कासी करता है।
`,

'history_desc_5': `
अहम बुनियादी ढाँचे की तरक़्क़ियात में मस्जिद-ए-रशीद, दार-उल-हदीस, रिहाइशी हॉस्टल, मकतबा इक्रामिया लाइब्रेरी, जदीद क्लासरूम, किचन की सहूलियात, और दार-उल-इफ़्ता और कंप्यूटर एजुकेशन जैसे तजवीज़-कर्दा शोबे शामिल हैं।

तमाम उमूर (काम) अल्लाह पर तवक्कुल, अवामी चंदे और मोहसिनीन के मुख़्लिसाना तआवुन से चलाए जाते हैं।
`,

'history_desc_6': `
ऐन जामिया इस्लामिया रशीदुल उलूम का हत्मी मक़सद महज़ तालीमी कामयाबी नहीं, बल्कि अफ़राद की रूहानी, अख़लाक़ी और समाजी इस्लाह है।

हमारे फ़ारिग़-उत-तहसील तुलबा आज पूरे हिंदुस्तान में इमाम, उस्ताद, आलिम, मुशीर और अवामी रहनुमा के तौर पर ख़िदमात अंजाम दे रहे हैं, और क़ुरान, सुन्नत और नेक आमाल की विरासत को आगे बढ़ा रहे हैं।
`,


'key_values': 'हमारी बुनियादी इक़दार और तालीमी फ़लसफ़ा',

'values_taqwa': 'तक़वा (ख़ौफ़-ए-ख़ुदा): ज़िंदगी के हर पहलू में अल्लाह के साथ मज़बूत ताल्लुक़ क़ायम करना।',

'values_ikhlas': 'इख़्लास (निष्ठा): सिर्फ़ अल्लाह की रज़ा के लिए इल्म हासिल करना।',

'values_service': 'ख़िदमत-ए-ख़ल्क़ (इंसानियत की ख़िदमत): इबादत और ज़िम्मेदारी के तौर पर मुआशरे की ख़िदमत करना।',

'values_excellence': 'कमाल व एहसान: आला तरीन तालीमी, अख़लाक़ी और रूहानी मेयार को बरक़रार रखना।',

'principal_intro': 'बानी और मोहतमिम का पैग़ाम',

'principal_name': '<span class="highlight-name">मौलाना नफ़ीस</span> (دامت برکاتہم)',

'principal_title': 'मौलाना नफ़ीस — मोहतमिम और रूहानी सरपरस्त, ऐन जामिया इस्लामिया रशीदुल उलूम',

'principal_quote': `
"हमारा मक़सद मुआशरे में क़ुरान और सुन्नत की रोशनी फैलाना और एक ऐसी नस्ल तैयार करना है जो ईमान और इल्म में पुख़्ता हो।

इस इदारे के क़याम के दिन से लेकर अब तक, हमारी तवज्जो मुख़्लिसाना तालीम, रूहानी तरबियत और अख़लाक़ी नशोनुमा पर मर्कूज़ रही है।

हम ऐसे तुलबा तैयार करना चाहते हैं जो इस्लामी इक़दार की पासदारी करें, लगन के साथ उम्मत की ख़िदमत करें, और हिकमत व आजिज़ी के साथ मुआशरे में मुस्बत किरदार अदा करें।"
`,

'principal_testimonial': `
इस इदारे का मिशन हमेशा मुख़्लिसाना तालीम और रूहानी नशोनुमा के ज़रिए मुआशरे में क़ुरान-ए-पाक और सुन्नत की रोशनी को दोबारा ज़िंदा करना रहा है।

बीस साल से ज़्यादा अर्से से, ऐन जामिया इस्लामिया रशीदुल उलूम नज़म-व-ज़ब्त, इल्म और मज़बूत अख़लाक़ी किरदार के साथ तुलबा की परवरिश के लिए मुंफ़र्रक़ है। हमारी तवज्जो सिर्फ तालीमी इम्तियाज़ पर नहीं बल्कि ऐसे अफ़राद की तश्कील पर है जो इस्लामी इक़दार पर अमल करते हैं और इख़्लास के साथ उम्मत की ख़िदमत करते हैं।

मुनज़्ज़म हिफ़्ज़ प्रोग्रामों, आला दर्जे की हदीस की तालीम, और तजरुबेकार उलमा की मुसलसल रहनुमाई के ज़रिए, हम एक ऐसी नस्ल तैयार करने की कोशिश करते हैं जो हिकमत, आजिज़ी और क़ियादत के साथ दीन की ज़िम्मेदारी को आगे बढ़ाए।
`,

'principal_testimonial_title': 'मोहतमिम का पैग़ाम',

        // Certificate Page Content
        'cert_title': 'मुंसलिक (संबद्ध) मदरसे के सर्टिफ़िकेट्स',
        'cert_lead': 'हमारा इदारा फ़ख़्र के साथ तस्लीम-शुदा इस्लामी बोर्ड्स से मुंसलिक (Affiliated) है, जो हमारे तुलबा की हासिल करदा असनाद (डिप्लोमा) और सर्टिफ़िकेट्स की सदाक़त और अहमियत को यक़ीनी बनाता है।',
        'cert_1_title': 'रियासती (राज्य) इस्लामिक बोर्ड की मंज़ूरी',
        'cert_1_desc_placeholder': 'दर्स-ए-निज़ामी निसाब के लिए रियासती हुकूमत की तरफ़ से सरकारी मंज़ूरी।',
        'cert_2_title': 'हिफ़्ज़-ए-क़ुरान सनद अथॉरिटी',
        'cert_2_desc_placeholder': 'हमारे आला हिफ़्ज़ प्रोग्राम और क्वालिटी कंट्रोल के मेयार की मंज़ूरी।',
        'cert_3_title': 'नेशनल एजुकेशनल ट्रस्ट की रुकनियत',
        'cert_3_desc_placeholder': 'ग़ैर-मुनाफ़ा बख़्श तालीम के लिए क़ौमी मेयार के साथ हम-आहंगी को यक़ीनी बनाने वाली मेंबरशिप।',
        'btn_view_cert': 'सर्टिफ़िकेट देखें (PDF)',
        'cert_badge_verified': 'सत्यापित',

        // Gallery Page Content
        'gallery_title': 'कैंपस और तक़रीबात की गैलरी',
        'gallery_lead': 'हमारे मदरसे की ज़िंदगी, रूहानियत और बुनियादी ढाँचे का एक बिसरी (दृश्य) सफ़र।',
        'tab_campus': 'कैंपस की ज़िंदगी',
        'tab_events': 'मज़हबी तक़रीबात',
        'tab_activities': 'तुलबा की सरगर्मियाँ',
        'tab_infra': 'बुनियादी ढाँचा',

        // Success Page Content
        'success_title': 'तुलबा की कामयाबी की रिपोर्ट और कारनामे',
        'success_lead':  'पूरे हिंदुस्तान में हमारे तुलबा और फ़ारिग़-उत-तहसील उलमा की तालीमी तरक़्क़ी, क़ुरानी कमाल और मज़हबी ख़िदमात की झलक।',
        'recent_achievements': 'अहम तालीमी और क़ुरानी कारनामे',
        'notable_alumni': 'नुमायाँ फ़ारिग़-उत-तहसील (ग्रेजुएट) और हाफ़िज़ एलुमनाई',
        'success_th_name': 'तालिब-ए-इल्म का नाम',
        'success_th_course': 'कोर्स',
        'success_th_achievement': 'कारनामा',
        'success_th_year': 'साल',
        'success_row_1_name': 'मुहम्मद इब्राहीम',
        'success_row_1_course': 'हिफ़्ज़-ए-क़ुरान',
        'success_row_1_achievement': 'इम्तियाज़ के साथ हिफ़्ज़-उल-क़ुरान मुकम्मल किया',
        'success_row_1_year': '2024',
        'success_row_2_name': 'क़ारी अब्दुर्रशीद',
        'success_row_2_course': 'हिफ़्ज़-ए-क़ुरान',
        'success_row_2_achievement': 'बिहार स्टेट क़ुरान मुक़ाबले (हिफ़्ज़) में अव्वल पोज़ीशन',
        'success_row_2_year': '2023',
        'success_row_3_name': 'मौलाना यूसुफ़ अली',
        'success_row_3_course': 'फ़ाज़िलत (दरस-ए-निज़ामी)',
        'success_row_3_achievement': 'तक्मील-ए-हदीस के लिए दारुल उलूम देवबंद में दाख़िला',
        'success_row_3_year': '2023',
        'success_row_4_name': 'हाफ़िज़ जुबैर अहमद',
        'success_row_4_course': 'आलिमियत',
        'success_row_4_achievement': 'इलाक़ाई हदीस मुक़ाबले में दूसरी पोज़ीशन',
        'success_row_4_year': '2024',
        'success_row_5_name': 'क़ारी मुश्ताक़ अहमद',
        'success_row_5_course': 'हिफ़्ज़-ए-क़ुरान',
        'success_row_5_achievement': 'हिफ़्ज़ मुकम्मल; मुक़ामी मस्जिद में क़ुरान की तालीम दे रहे हैं',
        'success_row_5_year': '2022',
        'success_row_6_name': 'मौलाना अरशद हुसैन',
        'success_row_6_course': 'फ़ाज़िलत',
        'success_row_6_achievement': 'तख़स्सुस के लिए जामिया रहमानी मुंगेर में दाख़िला',
        'success_row_6_year': '2024',
        'success_alumni_1_name': 'मौलाना ख़ालिद अहमद',
        'success_alumni_1_batch': 'बैच 2008',
        'success_alumni_1_desc': 'इस जामिया से फ़ाज़िलत मुकम्मल किया और दारुल उलूम देवबंद में तक्मील-ए-हदीस की। फ़िलहाल पटना की एक मस्जिद में इमाम और ख़तीब हैं और मुक़ामी तुलबा को हदीस पढ़ाते हैं।',
        'success_alumni_2_name': 'क़ारी हाफ़िज़ मुहम्मद जुबैर',
        'success_alumni_2_batch': 'बैच 2015',
        'success_alumni_2_desc': 'इम्तियाज़ के साथ हिफ़्ज़-उल-क़ुरान मुकम्मल किया और इलाक़ाई तजवीद मुक़ाबले में अव्वल पोज़ीशन। अब इसी जामिया में क़ुरान हिफ़्ज़ की तालीम दे रहे हैं।',
        'success_alumni_3_name': 'मौलाना अरशद हुसैन',
        'success_alumni_3_batch': 'बैच 2012',
        'success_alumni_3_desc': 'फ़ाज़िलत से फ़राग़त के बाद जामिया रहमानी मुंगेर में आला तालीम हासिल की। भागलपुर के एक मदारिस में फ़िक़्ह और अरबी पढ़ाते हैं।',
        
        // Charity Page Content

'charity_title': 'सदक़ात, अतीयात (चंदा) और फ़लाही प्रोजेक्ट्स',

'charity_lead': 'आपका सख़ावत-मंदाना (उदार) तआवुन हमें सैकड़ों मुस्तहिक़ तुलबा को मुफ़्त तालीम, रिहाइश, खाना और मज़हबी तरबियत फ़राहम करने के क़ाबिल बनाता है।',

'how_donation_helps': 'आपका अतीया किस तरह मदद करता है',

'p_rely_on_support': 'हमारा इदारा दर्ज ज़ेल ज़रूरी प्रोजेक्ट्स को जारी रखने के लिए अवामी तआवुन पर निर्भर करता है:',

'donation_food': 'तुलबा के खाने का प्रोग्राम: हमारे मुनज़्ज़म किचन सिस्टम के ज़रिए रिहाइशी हॉस्टल के तुलबा को रोज़ाना ग़िज़ाईयत से भरपूर खाना और पीने का साफ़ पानी फ़राहम करना।',

'donation_edu': 'एजुकेशन सपोर्ट फ़ंड: माली तौर पर कमज़ोर तुलबा के लिए ट्यूशन, किताबों, यूनिफ़ॉर्म और तालीमी मवाद की किफ़ालत करना।',

'donation_infra': 'कैंपस की तरक़्क़ी और देखभाल: मस्जिद-ए-रशीद, क्लासरूम, हॉस्टल, लाइब्रेरी और बिजली की सहूलियात की देखभाल में तआवुन।',

'donation_sadaqah': 'सदक़ा-ए-जारिया प्रोजेक्ट्स: मस्जिद की तामीर, दार-उल-हदीस, लाइब्रेरी की तौसी (विस्तार) और मुस्तक़िल तालीमी ढाँचे की तामीर में हिस्सा लेना।',

'secure_methods': 'अतीयात (चंदे) के महफ़ूज़ और शफ़्फ़ाफ़ तरीक़े',

'may_allah_reward': 'अल्लाह तआला आपके सदक़ात को क़ुबूल फ़रमाए और आपको दुनिया व आख़िरत में अज्र-ए-अज़ीम अता फ़रमाए।',
        'charity_cta_animation': 'आपका दान रहमत है — हर दान एक दिल छूता है और एक ज़िंदगी बदलता है।',
        'charity_hadith_text': 'जब इंसान का इंतकाल हो जाता है तो उसके आमाल कट जाते हैं, सिवाय तीन चीज़ों के: जारी रहने वाला सदक़ा (सदक़ा-ए-जारीया), वह इल्म जिससे लोगों को फायदा पहुँचता रहे, और नेक औलाद जो उसके लिए दुआ करे।',
        'charity_hadith_support': 'इस मदारिस की मदद के लिए आपका दान सदक़ा-ए-जारीया बन जाता है, जो लगातार तालिब-ए-इल्म और पूरी उम्मत के लिए फ़ायदा पहुँचाता है।',
        'charity_sadaqah_tagline': 'आपका दान सदक़ा-ए-जारीया बन जाता है — ऐसा अज्र जो कभी ख़त्म नहीं होता।',
        'charity_light_tagline': 'आपका दान एक ऐसी रौशनी है जो कभी मंद नहीं पड़ती।',
        'charity_btn_sadaqah': 'सदक़ा दें',
        'charity_goal': 'लक्ष्य', 'charity_raised': 'एकत्र', 'charity_donate_btn': 'दान करें',
        'campaign_food': 'छात्र भोजन', 'campaign_edu': 'शिक्षा फंड', 'campaign_infra': 'कैंपस विकास', 'campaign_sadaqah': 'सदक़ा जारिया',

'bank_transfer': 'बैंक ट्रांसफ़र (NEFT / IMPS / RTGS)',

'h5_account_name': 'अकाउंट का नाम:',

'h5_ac_no': 'अकाउंट नंबर:',

'h5_ifsc_code': 'आईएफ़एससी (IFSC) कोड:',

'upi_paytm': 'यूपीआई (UPI) / पेटीएम (Paytm) / रेज़रपे (Razorpay)',

'h5_upi_id': 'यूपीआई (UPI) आईडी:',

'small_placeholder_payment_text': 'हम कार्ड्स, यूपीआई (UPI) और नेट बैंकिंग के ज़रिए महफ़ूज़ ऑनलाइन लेन-देन को यक़ीनी बनाने के लिए रेज़रपे (Razorpay) पेमेंट गेटवे का इस्तेमाल करते हैं।',


        // Guest Pages Content
        'guests_title': 'सम्मानित विद्वान दौरे और शैक्षणिक कार्यक्रम',
        'guests_lead': 'जामिया को भारत और विदेश से प्रतिष्ठित उलमा, विद्वानों और सम्मानित व्यक्तियों के दौरे का सम्मान मिला है, जिन्होंने छात्रों का मार्गदर्शन किया और संस्थान के शैक्षणिक और आध्यात्मिक वातावरण की सराहना की।',
        'btn_read_testimonial': 'तास्सुरात पढ़ें',
        'guest_1_category': 'विद्वान दौरा',
        'guest_1_name': 'हज़रत मौलाना क़ारी अहमदुल्लाह क़ासमी',
        'guest_1_date': 'शैक्षणिक दौरा और मार्गदर्शन सत्र',
        'guest_1_purpose': 'तजवीद और किराअत पर एक उन्नत सत्र दिया, छात्रों को क़ुरान की तिलावत में सटीकता और अनुशासित अभ्यास की अहमियत का मार्गदर्शन किया।',
        'guest_2_category': 'वरिष्ठ विद्वान दौरा',
        'guest_2_name': 'हज़रत मौलाना मुहम्मद नईम रहमानी',
        'guest_2_date': 'शैक्षणिक निरीक्षण और व्याख्यान',
        'guest_2_purpose': 'हदीस सत्र आयोजित किया और शैक्षणिक ढाँचे की समीक्षा की, इस्लामी शिक्षा के प्रति छात्रों के अनुशासन और प्रतिबद्धता की सराहना की।',
        'guest_3_category': 'रूहानी और शैक्षणिक मार्गदर्शक',
        'guest_3_name': 'हज़रत मौलाना महमूदुर रहमान उस्मानी',
        'guest_3_date': 'वार्षिक कार्यक्रम में भागीदारी',
        'guest_3_purpose': 'क़ुरान प्रतियोगिताओं में शामिल हुए और इख़्लास, इल्म और उम्मत की सेवा पर प्रेरक भाषण दिया।',
        'guest_4_category': 'तफ़्सीर और हदीस विद्वान',
        'guest_4_name': 'हज़रत मौलाना मुफ़्ती अब्दुलक़ादिर क़ासमी',
        'guest_4_date': 'तफ़्सीर सत्र और शैक्षणिक समीक्षा',
        'guest_4_purpose': 'सूरह अल-बकरा की चुनिंदा आयतों पर व्यापक तफ़्सीर का व्याख्यान दिया, क़ुरानी तफ़्सीर और सही आचरण के रिश्ते पर ज़ोर दिया।',
        'guest_5_category': 'शैक्षणिक निरीक्षण',
        'guest_5_name': 'हज़रत मौलाना खलीलुर रहमान नोमानी',
        'guest_5_date': 'संस्थागत दौरा और दरस-ए-निज़ामी समीक्षा',
        'guest_5_purpose': 'दरस-ए-निज़ामी पाठ्यक्रम के क्रियान्वयन का निरीक्षण किया और इल्मुस्सर्फ़ और इल्मुन्नह्व पर सत्र आयोजित किया, क्लासिकी अरबी अध्ययन में छात्रों को प्रोत्साहित किया।',
        'guest_6_category': 'फ़िक़्ह और इस्लामी क़ानून',
        'guest_6_name': 'हज़रत मौलाना मुहम्मद रिज़वान क़ासमी',
        'guest_6_date': 'फ़िक़्ही कार्यशाला और मार्गदर्शन',
        'guest_6_purpose': 'समकालीन फ़िक़्ही मुद्दों पर कार्यशाला का नेतृत्व किया और इस्लामी क़ानून के प्रामाणिक स्रोतों से इस्तिंबात की पद्धति पर छात्रों का मार्गदर्शन किया।',

'testimonials_title': 'मेहमानों के तास्सुरात और इल्मी रिमार्क्स',

'testimonials_lead': 'हमारी जामिया में रूहानी माहौल, नज़्म-ओ-ज़ब्त और तालीम के मेयार पर हमारे मोअज़्ज़ज़ ज़ायरीन (आगंतुकों) के ख़यालात पढ़ें।',

'test_1_quote_placeholder': 'मैंने तुलबा में क़ुरान, सुन्नत और नज़्म-ओ-ज़ब्त के तईं मज़बूत अज़्म का मुशाहिदा किया। यह इदारा मुस्तनद इस्लामी इल्म के तहफ़्फ़ुज़ में एक अहम किरदार अदा कर रहा है।',

'test_2_quote_placeholder': 'असातिज़ा (शिक्षकों) की लगन, मुनज़्ज़म निज़ाम और यहाँ का रूहानी माहौल वाक़ई मुतास्सिर-कुन (प्रेरणादायक) है। यह जामिया उम्मत के मुस्तक़बिल के रहनुमाओं की परवरिश कर रही है।',

'test_1_visitor_title': 'सीनियर आलिम-ए-दीन और मेहमान इंस्पेक्टर',

'test_2_visitor_title': 'मारूफ़ आलिम और समुदाय नेता',

'test_detail_1': `अपने दौरे के दौरान मैंने तुलबा के इल्मी माहौल और रूहानी नज़्म-ओ-ज़ब्त का ध्यान से मुताला किया। क़ुरान से मज़बूत राब्ता, सुन्नत की पाबंदी और इल्म के एहतराम उनकी रोज़ाना दिनचर्या में साफ दिखाई देते थे।

हिफ़़्ज़, तजवीद और हदीस के मुनज़्ज़म निज़ाम से मुस्तनद इस्लामी तालीम की हिफ़ाज़त के लिए गहरी अहमियत ज़ाहिर होती है। असातिज़ा और तुलबा दोनों की ख़ुलूसियत वाक़ई क़ाबिल-ए-तारीफ़ है।

यह इदारा इल्म, अख़्लाक़ और उम्मत के तईं ज़िम्मेदारी में पुख़्ता नस्ल तैयार करने में अहम किरदार अदा कर रहा है।`,

'test_detail_2': `जामिया इल्म और शख़्सियत सज़ाने के दरमियान खूबसूरत तवाज़ुन पेश करती है। तुलबा का नज़्म-ओ-ज़ब्त, माहौल की सादगी और असातिज़ा की लगन वाक़ई मुतास्सिर-कुन फिज़ा पैदा करती है।

मुझे ख़ास तौर पर इस बात पर गहरा असर हुआ कि तुलबा सिर्फ इल्मी नहीं बल्कि रूहानी और अख़्लाक़ी तौर पर भी तर्बीयत पा रहे हैं। यही रिवायती इस्लामी तालीम की रूह है।

ऐसे इदारे दीन की हिफ़ाज़त और आने वाली नस्लों की रहनुमाई के लिए निहायत ज़रूरी हैं।`,

'test_detail_3': `क़ुरान की हिफ़़्ज़ और इस्लामी इल्म के मैदान में जामिया की कोशिशें निहायत क़ाबिल-ए-तारीफ़ हैं। मुराज़आत, निगरानी और लगातार तक़ीक़ का निज़ाम बढ़िया तालीम को यक़ीनी बनाता है।

यहाँ के तुलबा अपनी तहरीर के तईं खुदा-तरसी, एहतराम और सजीदगी का मुज़ाहिरा करते हैं, जो तर्बीयती निज़ाम की कारगरियत को ज़ाहिर करता है।

यह माहौल सिर्फ तुलबा ही नहीं बल्कि उम्मत के मुस्तक़बिल के आलिम और रहनुमाओं की परवरिश कर रहा है।`,

'test_detail_4': `मुझे एक इल्मी सेशन में शिरकत का मौक़ा मिला और तुलबा में इंगेजमेंट और समझ के मेयार ने मुझे गहरा असर किया।

असातिज़ा निहायत मुख्लिस हैं और ज़हनी और रूहानी दोनों तरह की नशव-ओ-नुमा पर तवज्जोह मरकूज़ करते हैं। नज़्म-ओ-ज़ब्त, वक़्त की पाबंदी और ख़ुलूसियत पर ज़ोर साफ है।

यह जामिया मुस्तनद इस्लामी तालीम के लिए एक मिसाली इदारा की हैसियत रखती है।`,

'test_detail_5': `जामिया ने कामयाबी से ऐसा माहौल पैदा किया है जहाँ इल्म का एहतराम किया जाता है और अमल में लाया जाता है। नमाज़, तिलावत और दुरूस की रोज़ाना रूटीन ईमान की मज़बूत बुनियाद रखती है।

क़ुरान, हदीस और अख़्लाक़ी तर्बीयत का इन्तेग्रेशन यह यक़ीनी बनाता है कि तुलबा मुकम्मल इस्लामी शख़्सियत पैदा करें।

दीन की खिदमत के तईं ऐसी लगन देख कर दिल खुश होता है।`,

'test_detail_6': `इल्मी ढांचा और रूहानी नज़्म-ओ-ज़ब्त का जोड़ इस इदारे को वाक़ई मुमताज़ बनाता है। तुलबा ख़ुश अख़्लाक़, मुतवज्जेह और अपनी तालीम के तईं मुत्तफ़िक़ हैं।

क़ुरान मुक़ाबलों, इल्मी बहसों और तर्बीयती प्रोग्रामों के इन्तिज़ाम में की गई कोशिशें तालिब इल्म की तरक़्क़ी के लिए निहायत मुफ़ीद हैं।

यह जामिया बे-शक समाज की इल्मी और रूहानी नशव-ओ-नुमा में अहम किरदार अदा कर रही है।`,

        // Contact Page Content
        'contact_title': 'हमसे राब्ता करें',
        'contact_lead': 'हम आपके सवालात, तजावीज़ (सुझावों) और हमारे कैंपस के दौरे का इस्तक़बाल करते हैं।',
        'our_details': 'हमारी तफ़्सीलात',
        'send_message': 'हमें पैग़ाम भेजें',
        'find_on_map': 'हमें नक़्शे पर तलाश करें',
        'h6_address': 'पता', 'h6_phone': 'फ़ोन', 'h6_whatsapp': 'व्हाट्सऐप', 'h6_email': 'ईमेल',
        'placeholder_name': 'आपका नाम', 'placeholder_email': 'आपका ईमेल', 'placeholder_message': 'आपका पैग़ाम / सवाल',
        'btn_submit_message': 'पैग़ाम सबमिट करें',
        'toast_success': 'पैग़ाम कामयाबी के साथ भेज दिया गया!',
        'toast_error': 'पैग़ाम भेजने में नाकामी। कृपया फिर से कोशिश करें।',
        'toast_config': 'कृपया वेबसाइट में EmailJS कीज़ सेट करें।',

        // Footer
        'footer_contact': 'हमसे संपर्क करें',
        'footer_links': 'त्वरित लिंक',
        'footer_connect': 'जुड़ें',
        'footer_newsletter': 'हमारे न्यूज़लेटर को सब्सक्राइब करें',
    }
};

/**
 * Fetches translated text for a given key, defaulting to English if the current language lacks the key.
 */
function getLangText(key) {
    return translations[currentLang]?.[key] || translations['en'][key] || key;
}

/**
 * Updates the text content of the Navbar and the Floating Donate button, and footer.
 */
function updateNavbar() {
    const isRTL = isRTLLanguage();
    const html = document.documentElement;
    const body = document.body;

    html.setAttribute('lang', currentLang);
    html.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
    body.style.direction = isRTL ? 'rtl' : 'ltr';

    body.classList.remove('lang-en', 'lang-ur', 'lang-ar', 'lang-hi', 'lang-gu');
    body.classList.add('lang-' + currentLang);

    document.querySelectorAll('[data-key]').forEach(el => {
        const key = el.getAttribute('data-key');
        if (key) el.textContent = getLangText(key);
    });
    const donateBtnText = document.getElementById('donate-btn-text');
    if (donateBtnText) donateBtnText.textContent = getLangText('btn_donate');
    updateLanguageSelector();
}

function updateLanguageSelector() {
    const codes = ['en', 'ur', 'gu', 'ar', 'hi'];
    const html = codes.map(code => {
        const label = getLangText('lang_option_' + code);
        const selected = code === currentLang ? ' selected' : '';
        return `<option value="${code}"${selected}>${label}</option>`;
    }).join('');
    document.querySelectorAll('#language-switcher, #language-switcher-mobile').forEach(sel => {
        sel.innerHTML = html;
        sel.value = currentLang;
    });

    const list = document.getElementById('menuLangDropdown');
    const currentSpan = document.getElementById('menuLangCurrent');
    if (list && currentSpan) {
        list.innerHTML = codes
            .map((code) => {
                const label = getLangText('lang_option_' + code);
                const isSel = code === currentLang;
                return `<li role="option" data-value="${code}" class="menu-lang-item${isSel ? ' is-active' : ''}" aria-selected="${isSel}">${label}</li>`;
            })
            .join('');
        currentSpan.textContent = getLangText('lang_option_' + currentLang);
    }
}

function closeMobileLangDropdown() {
    const wrap = document.querySelector('.menu-footer .language-wrapper');
    const list = document.getElementById('menuLangDropdown');
    const toggle = document.getElementById('menuLangToggle');
    if (wrap) wrap.classList.remove('is-open');
    if (list) list.setAttribute('aria-hidden', 'true');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
}

/**
 * Custom language picker in mobile drawer (avoids native select clipping / overflow issues).
 */
function initMobileLangDropdown() {
    const toggle = document.getElementById('menuLangToggle');
    const list = document.getElementById('menuLangDropdown');
    const wrap = document.querySelector('.menu-footer .language-wrapper');
    const mobileSel = document.getElementById('language-switcher-mobile');
    if (!toggle || !list || !wrap || !mobileSel) return;

    function openDropdown() {
        wrap.classList.add('is-open');
        list.setAttribute('aria-hidden', 'false');
        toggle.setAttribute('aria-expanded', 'true');
    }

    function closeDropdown() {
        closeMobileLangDropdown();
    }

    toggle.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (wrap.classList.contains('is-open')) closeDropdown();
        else openDropdown();
    });

    list.addEventListener('click', (e) => {
        const li = e.target.closest('.menu-lang-item[data-value]');
        if (!li) return;
        const v = li.getAttribute('data-value');
        if (!v || v === mobileSel.value) {
            closeDropdown();
            return;
        }
        mobileSel.value = v;
        mobileSel.dispatchEvent(new Event('change', { bubbles: true }));
        closeDropdown();
    });

    document.addEventListener(
        'click',
        (e) => {
            if (!wrap.classList.contains('is-open')) return;
            const t = e.target;
            if (t instanceof Node && wrap.contains(t)) return;
            closeDropdown();
        },
        true
    );
}


// --- Dynamic Background Slideshow ---

const heroImages = [
    'https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=1920', // Islamic Architecture 1
    'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=1920', // Islamic Architecture 2
    'https://images.unsplash.com/photo-1564121211835-e88c852648a2?q=80&w=1920'  // Quranic/Peaceful Theme
];

let currentImgIndex = 0;

function changeHeroBackground() {
    const heroSection = document.getElementById('hero');
    if (heroSection) {
currentImgIndex = (currentImgIndex + 1) % heroImages.length;
// Keep the overlay gradient while changing the image
heroSection.style.backgroundImage = `linear-gradient(rgba(0, 100, 0, 0.75), rgba(0, 100, 0, 0.75)), url('${heroImages[currentImgIndex]}')`;
    }
}



// Background slideshow disabled - using carousel as background instead
// setInterval(changeHeroBackground, 5000);


// --- Content Rendering Functions (Simulated Pages) ---

const renderHome = () => {
    const isRTL = isRTLLanguage();
    const alignClass = isRTL ? 'text-end' : 'text-start';
    const rtlDirection = isRTL ? 'dir="rtl"' : '';
    
    // Hero carousel images (gallery + WhatsApp madrasa / campus photos)
    const images = [
        'gallery-1.png',
        'gallery-2.png',
        'gallery-3.png',
        'gallery-4.png',
        'gallery-5.png',
        'gallery-6.png',
        'WhatsApp Image 2025-11-18 at 5.25.58 PM.jpeg',
        'WhatsApp Image 2025-11-18 at 5.25.59 PM (1).jpeg',
        'WhatsApp Image 2025-11-18 at 5.25.59 PM.jpeg',
        'WhatsApp Image 2025-11-18 at 5.26.00 PM.jpeg',
        'WhatsApp Image 2025-11-18 at 5.26.01 PM (2).jpeg',
        'WhatsApp Image 2025-11-18 at 5.26.01 PM.jpeg',
        'WhatsApp Image 2025-11-18 at 5.26.02 PM (1).jpeg',
        'WhatsApp Image 2025-11-18 at 5.30.47 PM.jpeg'
    ];
    
    // Generate carousel indicators HTML
    let carouselIndicators = '';
    images.forEach((_, index) => {
        carouselIndicators += `<button type="button" data-bs-target="#homeCarousel" data-bs-slide-to="${index}" ${index === 0 ? 'class="active" aria-current="true"' : ''} aria-label="Slide ${index + 1}"></button>`;
    });
    
    // Generate carousel items HTML
    let carouselItems = '';
    images.forEach((img, index) => {
        const encodedPath = encodeURIComponent(img);
        carouselItems += `<div class="carousel-item ${index === 0 ? 'active' : ''}"><a href="#gallery" class="hero-slide-link"><img src="images/${encodedPath}" class="d-block hero-slide-img" alt="Campus Image ${index + 1}"></a></div>`;
    });

    contentContainer.innerHTML = `
        <!-- Hero Section with Carousel Background - Full-width immersive -->
        <div id="hero" class="hero-fullscreen position-relative">
            <!-- Carousel as Background -->
            <div id="homeCarousel" class="carousel slide carousel-fade" data-bs-ride="carousel" data-bs-interval="3000">
                <div class="carousel-indicators">
                    ${carouselIndicators}
                </div>
                <div class="carousel-inner">
                    ${carouselItems}
                </div>
                <button class="carousel-control-prev" type="button" data-bs-target="#homeCarousel" data-bs-slide="prev">
                    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span class="visually-hidden">Previous</span>
                </button>
                <button class="carousel-control-next" type="button" data-bs-target="#homeCarousel" data-bs-slide="next">
                    <span class="carousel-control-next-icon" aria-hidden="true"></span>
                    <span class="visually-hidden">Next</span>
                </button>
            </div>
            <!-- Dark gradient overlay for text visibility -->
            <div class="hero-overlay-gradient"></div>
            <!-- Floating particles (decorative) -->
            <div class="hero-particles" aria-hidden="true"></div>
            <!-- Content Overlay: centered text -->
            <div class="hero-overlay d-flex align-items-center justify-content-center">
                <div class="hero-content-box text-center hero-fade-in">
                    <p class="hero-pretitle fs-5 mb-2 typing-text" data-text="${getLangText('hero_pretitle')}"></p>
                    <h1 class="hero-title fw-bold typing-text" data-text="${getLangText('hero_title')}"></h1>
                    <p class="hero-address typing-text" data-text="${getLangText('hero_address')}"></p>
                    <div class="text-center mt-4">
                        <a href="#about" class="btn btn-warning btn-lg btn-explore text-dark fw-bold">${getLangText('btn_explore')} <i class="fas fa-arrow-right ms-2"></i></a>
                    </div>
                </div>
            </div>
        </div>

        <!-- Intro + premium feature cards -->
        <section class="home-intro-section section-bg mb-4 mb-md-5">
            <div class="container">
                <div class="row page-section scroll-reveal mb-0 pb-2">
                    <div class="col-12 text-center">
                        <h2 class="section-title">${getLangText('welcome_title')}</h2>
                        <div class="intro-content" ${rtlDirection}>
                            <p>${getLangText('intro_p1')}</p>
                            <ul class="intro-points">
                                <li>${getLangText('intro_point_1')}</li>
                                <li>${getLangText('intro_point_2')}</li>
                                <li>${getLangText('intro_point_3')}</li>
                                <li>${getLangText('intro_point_4')}</li>
                            </ul>
                            <p class="highlight-line">${getLangText('intro_highlight')}</p>
                        </div>
                    </div>
                </div>
                <div class="home-sadaqah-wrapper">
                    <button type="button" class="home-sadaqah-btn" onclick="scrollToDonation()">
                        <span aria-hidden="true">❤️</span> <span data-key="charity_btn_sadaqah">${getLangText('charity_btn_sadaqah')}</span>
                    </button>
                </div>
                <div class="row g-4 feature-cards-row home-intro-cards pb-1">
                    <div class="col-md-4">
                        <div class="feature-card text-center h-100">
                            <div class="feature-icon icon" aria-hidden="true"><i class="fas fa-quran"></i></div>
                            <h3 class="home-feature-card-title">${getLangText('quran_title')}</h3>
                            <p class="home-feature-card-text text-muted small mb-0 ${alignClass}" ${rtlDirection}>${getLangText('quran_desc')}</p>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="feature-card text-center h-100">
                            <div class="feature-icon icon" aria-hidden="true"><i class="fas fa-book-open"></i></div>
                            <h3 class="home-feature-card-title">${getLangText('academic_title')}</h3>
                            <p class="home-feature-card-text text-muted small mb-0 ${alignClass}" ${rtlDirection}>${getLangText('academic_desc')}</p>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="feature-card text-center h-100">
                            <div class="feature-icon icon" aria-hidden="true"><i class="fas fa-handshake"></i></div>
                            <h3 class="home-feature-card-title">${getLangText('community_title')}</h3>
                            <p class="home-feature-card-text text-muted small mb-0 ${alignClass}" ${rtlDirection}>${getLangText('community_desc')}</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Events Section -->
        <div class="card mb-4 events-card border-0 shadow-sm overflow-hidden">
            <div class="card-header bg-green-700 text-white fw-semibold">${getLangText('events_header')}</div>
            <div class="card-body">
                <div class="row g-3" ${rtlDirection}>
                    <div class="col-md-6">
                        <div class="events-card-item">
                            <h5 class="${alignClass}">${getLangText('event_milad')}</h5>
                            <p class="text-muted ${alignClass}"><i class="far fa-calendar-alt me-2"></i> October 2024 | <i class="fas fa-map-marker-alt me-2"></i> Campus Auditorium</p>
                            <p class="${alignClass}">${getLangText('event_milad_desc')}</p>
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="events-card-item">
                            <h5 class="${alignClass}">${getLangText('event_hadith')}</h5>
                            <p class="text-muted ${alignClass}"><i class="fas fa-clock me-2"></i> Every Friday After Maghrib | <i class="fas fa-users me-2"></i> Masjid</p>
                            <p class="${alignClass}">${getLangText('event_hadith_desc')}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Initialize Bootstrap Carousel after HTML is inserted
    // Wait for next tick to ensure DOM is ready
    setTimeout(() => {
        const carouselElement = document.getElementById('homeCarousel');
        if (carouselElement) {
            // Dispose of existing carousel instance if any
            const existingCarousel = bootstrap.Carousel.getInstance(carouselElement);
            if (existingCarousel) {
                existingCarousel.dispose();
            }
            // Initialize new carousel instance
            new bootstrap.Carousel(carouselElement, {
                interval: 3000,
                ride: 'carousel',
                wrap: true
            });
        }
        
        // Initialize typing animation
        initTypingAnimation();

        // Hero parallax on scroll
        initHeroParallax();
    }, 0);
    setTimeout(() => updateHomeSadaqahGlow(), 0);
}

function initHeroParallax() {
    const hero = document.getElementById('hero');
    if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const activeSlide = () => hero.querySelector('.carousel-item.active .hero-slide-link');
    let ticking = false;

    function updateParallax() {
        const slide = activeSlide();
        if (!slide) { ticking = false; return; }

        const heroRect = hero.getBoundingClientRect();
        const scrollProgress = Math.max(0, Math.min(1, -heroRect.top / (heroRect.height + 200)));
        const parallaxY = scrollProgress * 25;

        slide.style.transform = `translate3d(0, ${parallaxY}px, 0)`;
        ticking = false;
    }

    function onScroll() {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    const carousel = hero.querySelector('#homeCarousel');
    if (carousel) carousel.addEventListener('slid.bs.carousel', updateParallax);
    updateParallax();
}

// Typing animation function
function initTypingAnimation() {
    const typingElements = document.querySelectorAll('.typing-text');
    if (typingElements.length === 0) return;
    
    function typeText(element, text, speed = 50) {
        return new Promise((resolve) => {
            let index = 0;
            element.textContent = '';
            element.classList.add('typing-active');
            element.classList.remove('typing-complete');
            
            function type() {
                if (index < text.length) {
                    element.textContent += text.charAt(index);
                    index++;
                    setTimeout(type, speed);
                } else {
                    element.classList.remove('typing-active');
                    element.classList.add('typing-complete');
                    resolve();
                }
            }
            
            type();
        });
    }
    
    // Type each element sequentially
    async function typeAll() {
        for (let i = 0; i < typingElements.length; i++) {
            const element = typingElements[i];
            const text = element.getAttribute('data-text');
            if (text) {
                await typeText(element, text, 50);
                // Small delay between lines
                await new Promise(resolve => setTimeout(resolve, 300));
            }
        }
    }
    
    typeAll();
}

const renderAbout = () => {
    const isRTL = isRTLLanguage();
    const alignClass = isRTL ? 'text-end' : 'text-start';
    const rtlDirection = isRTL ? 'dir="rtl"' : '';

    contentContainer.innerHTML = `
        <div class="page-section scroll-reveal about-page" ${rtlDirection}>
            <h2 class="about-section-title text-center">${getLangText('about_title')}</h2>
            <p class="about-emotional-quote text-center">${getLangText('about_quote')}</p>
            
            <div class="row about-main-row align-items-stretch g-4">
                <div class="col-lg-6 order-lg-1 order-2">
                    <div class="about-content-card">
                        <p class="about-pretitle"><i class="fas fa-mosque text-gold me-2"></i>${getLangText('about_pretitle')}</p>
                        <h3 class="about-heading">${getLangText('history_mission')}</h3>
                        <p class="about-paragraph">${getLangText('history_desc_1')}</p>
                        <p class="about-paragraph">${getLangText('history_desc_2')}</p>

                        <div class="about-section">
                        <div class="about-feature-blocks">
                            <div class="about-feature-block about-card">
                                <div class="about-feature-icon icon"><i class="fas fa-bullseye" aria-hidden="true"></i></div>
                                <h3 class="about-feature-title">${getLangText('about_mission')}</h3>
                                <p class="about-feature-desc">${getLangText('about_mission_desc')}</p>
                            </div>
                            <div class="about-feature-block about-card">
                                <div class="about-feature-icon icon"><i class="fas fa-eye" aria-hidden="true"></i></div>
                                <h3 class="about-feature-title">${getLangText('about_vision')}</h3>
                                <p class="about-feature-desc">${getLangText('about_vision_desc')}</p>
                            </div>
                            <div class="about-feature-block about-card">
                                <div class="about-feature-icon icon"><i class="fas fa-gem" aria-hidden="true"></i></div>
                                <h3 class="about-feature-title">${getLangText('about_values')}</h3>
                                <ul class="about-values-list list-unstyled mb-0">
                                    <li>${getLangText('values_taqwa')}</li>
                                    <li>${getLangText('values_ikhlas')}</li>
                                    <li>${getLangText('values_service')}</li>
                                    <li>${getLangText('values_excellence')}</li>
                                </ul>
                            </div>
                        </div>
                        </div>
                    </div>
                </div>
                <div class="col-lg-6 order-lg-2 order-1 text-center">
                    <div class="about-image-wrapper">
                        <img src="images/${encodeURIComponent('WhatsApp Image 2025-11-18 at 5.25.59 PM.jpeg')}" class="about-main-photo gallery-img" alt="AAIN Jamia Islamia Rashidul Uloom Campus">
                        <p class="about-image-caption">AAIN Jamia Islamia Rashidul Uloom Campus</p>
                    </div>
                </div>
            </div>

            <div class="row my-5 justify-content-center principal-section" ${rtlDirection}>
                <div class="col-lg-10 col-xl-8">
                    <div class="principal-card text-center">
                        <div class="principal-geo-bg"></div>
                        <div class="principal-card-body">
                            <h3 class="principal-heading">${getLangText('principal_intro')}</h3>
                            <div class="principal-divider">
                                <span></span><i class="fas fa-star-and-crescent"></i><span></span>
                            </div>
                            <div class="principal-image">
                                <img src="images/${encodeURIComponent('WhatsApp Image 2025-11-18 at 5.26.01 PM.jpeg')}" class="principal-photo" alt="Principal's Photo">
                            </div>
                            <h4 class="principal-name">${getLangText('principal_name')}</h4>
                            <p class="principal-title mb-3">${getLangText('principal_title')}</p>
                            <blockquote class="principal-quote mb-3"><i class="fas fa-quote-left me-2 text-gold"></i>${getLangText('principal_quote')}</blockquote>
                            <button type="button" onclick="openPrincipalTestimonial()" class="btn btn-sm btn-outline-success principal-read-more">${getLangText('btn_read_testimonial')} <i class="fas fa-arrow-right ms-1"></i></button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

const renderCertificate = () => {
    const isRTL = isRTLLanguage();
    const alignClass = isRTL ? 'text-end' : 'text-start';
    const rtlDirection = isRTL ? 'dir="rtl"' : '';

    contentContainer.innerHTML = `
        <div class="page-section scroll-reveal certificate-section" ${rtlDirection}>
            <h2 class="section-title text-center">${getLangText('cert_title')}</h2>
            <p class="lead text-center text-secondary">${getLangText('cert_lead')}</p>

            <div class="row row-cols-1 row-cols-md-3 g-4 my-4 certificate-cards-row">
                <!-- Certificate 1 -->
                <div class="col">
                    <div class="card certificate-card h-100">
                        <span class="cert-badge" data-key="cert_badge_verified">${getLangText('cert_badge_verified')}</span>
                        <div class="certificate-image">
                            <img src="https://placehold.co/600x400/006400/ffffff?text=Affiliation+Certificate+1" alt="${getLangText('cert_1_title')}">
                        </div>
                        <div class="card-body text-center">
                            <h3 class="certificate-card-title">${getLangText('cert_1_title')}</h3>
                            <p class="card-text ${alignClass} certificate-card-text">${getLangText('cert_1_desc_placeholder')}</p>
                            <a href="#" target="_blank" class="btn certificate-btn">${getLangText('btn_view_cert')}</a>
                        </div>
                    </div>
                </div>
                <!-- Certificate 2 -->
                <div class="col">
                    <div class="card certificate-card h-100">
                        <span class="cert-badge" data-key="cert_badge_verified">${getLangText('cert_badge_verified')}</span>
                        <div class="certificate-image">
                            <img src="https://placehold.co/600x400/d4af37/006400?text=Affiliation+Certificate+2" alt="${getLangText('cert_2_title')}">
                        </div>
                        <div class="card-body text-center">
                            <h3 class="certificate-card-title">${getLangText('cert_2_title')}</h3>
                            <p class="card-text ${alignClass} certificate-card-text">${getLangText('cert_2_desc_placeholder')}</p>
                            <a href="#" target="_blank" class="btn certificate-btn">${getLangText('btn_view_cert')}</a>
                        </div>
                    </div>
                </div>
                <!-- Certificate 3 -->
                <div class="col">
                    <div class="card certificate-card h-100">
                        <span class="cert-badge" data-key="cert_badge_verified">${getLangText('cert_badge_verified')}</span>
                        <div class="certificate-image">
                            <img src="https://placehold.co/600x400/006400/ffffff?text=Affiliation+Certificate+3" alt="${getLangText('cert_3_title')}">
                        </div>
                        <div class="card-body text-center">
                            <h3 class="certificate-card-title">${getLangText('cert_3_title')}</h3>
                            <p class="card-text ${alignClass} certificate-card-text">${getLangText('cert_3_desc_placeholder')}</p>
                            <a href="#" target="_blank" class="btn certificate-btn">${getLangText('btn_view_cert')}</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

const renderGallery = () => {
    const isRTL = isRTLLanguage();
    const alignClass = isRTL ? 'text-end' : 'text-start';
    const rtlDirection = isRTL ? 'dir="rtl"' : '';

    const whatsappReligiousImages = [
        'WhatsApp Image 2025-11-18 at 5.25.58 PM.jpeg',
        'WhatsApp Image 2025-11-18 at 5.26.01 PM (2).jpeg',
        'WhatsApp Image 2025-11-18 at 5.26.01 PM.jpeg'
    ];
    const whatsappReligiousHtml = whatsappReligiousImages.map((name, i) =>
        `<div class="col-md-6 col-lg-4 col-xl-3"><img src="images/${encodeURIComponent(name)}" class="img-fluid rounded-3 shadow-sm w-100 gallery-img" alt="Religious event ${i + 1}" loading="lazy"></div>`
    ).join('');

    const whatsappInfraImages = [
        'WhatsApp Image 2025-11-18 at 5.25.59 PM.jpeg',
        'WhatsApp Image 2025-11-18 at 5.26.00 PM.jpeg',
        'WhatsApp Image 2025-11-18 at 5.26.02 PM (1).jpeg'
    ];
    const whatsappInfraHtml = whatsappInfraImages.map((name, i) =>
        `<div class="col-md-6 col-lg-4"><img src="images/${encodeURIComponent(name)}" class="img-fluid rounded-3 shadow-sm w-100 gallery-img" alt="Infrastructure ${i + 1}" loading="lazy"></div>`
    ).join('');

    const activitiesExtraImages = [
        { name: 'WhatsApp Image 2025-11-18 at 5.25.59 PM (1).jpeg', alt: 'Student activity', rotateCw: true },
        { name: 'WhatsApp Image 2025-11-18 at 5.30.47 PM.jpeg', alt: 'Student activity' },
        { name: 'gallery-7.png', alt: 'Prayer and religious instruction' }
    ];
    const activitiesExtraHtml = activitiesExtraImages.map((item, i) => {
        const imgClasses = 'img-fluid rounded-3 shadow-sm w-100 gallery-img' + (item.rotateCw ? ' gallery-img-rotate-cw' : '');
        const imgHtml = `<img src="images/${encodeURIComponent(item.name)}" class="${imgClasses}" alt="${item.alt} ${i + 1}" loading="lazy">`;
        const cellContent = item.rotateCw ? `<div class="gallery-img-rotate-wrapper">${imgHtml}</div>` : imgHtml;
        return `<div class="col-md-6 col-lg-4 col-xl-3">${cellContent}</div>`;
    }).join('');

    contentContainer.innerHTML = `
        <div class="page-section scroll-reveal" ${rtlDirection}>
            <h2 class="section-title text-center">${getLangText('gallery_title')}</h2>
            <p class="lead text-center text-secondary">${getLangText('gallery_lead')}</p>

            <ul class="nav nav-pills justify-content-center gap-2 mb-4 flex-wrap" id="galleryTabs" role="tablist">
                <li class="nav-item" role="presentation"><button class="nav-link active" id="campus-tab" data-bs-toggle="tab" data-bs-target="#campus" type="button" role="tab">${getLangText('tab_campus')}</button></li>
                <li class="nav-item" role="presentation"><button class="nav-link" id="events-tab" data-bs-toggle="tab" data-bs-target="#events" type="button" role="tab">${getLangText('tab_events')}</button></li>
                <li class="nav-item" role="presentation"><button class="nav-link" id="activities-tab" data-bs-toggle="tab" data-bs-target="#activities" type="button" role="tab">${getLangText('tab_activities')}</button></li>
                <li class="nav-item" role="presentation"><button class="nav-link" id="infra-tab" data-bs-toggle="tab" data-bs-target="#infra" type="button" role="tab">${getLangText('tab_infra')}</button></li>
            </ul>

            <div class="tab-content" id="galleryTabsContent">
                <!-- Campus Life -->
                <div class="tab-pane fade show active" id="campus" role="tabpanel">
                    <div class="row g-4">
                        <div class="col-md-6 col-lg-4 col-xl-3"><img src="images/gallery-1.png" class="img-fluid rounded-3 shadow-sm w-100 gallery-img" alt="Students studying in the hall" loading="lazy"></div>
                        <div class="col-md-6 col-lg-4 col-xl-3"><img src="images/gallery-2.png" class="img-fluid rounded-3 shadow-sm w-100 gallery-img" alt="Study session with religious texts" loading="lazy"></div>
                        <div class="col-md-6 col-lg-4 col-xl-3"><img src="images/gallery-3.png" class="img-fluid rounded-3 shadow-sm w-100 gallery-img" alt="Students engaged in Quranic studies" loading="lazy"></div>
                        <div class="col-md-6 col-lg-4 col-xl-3"><img src="images/gallery-4.png" class="img-fluid rounded-3 shadow-sm w-100 gallery-img" alt="Classroom learning environment" loading="lazy"></div>
                    </div>
                </div>
                <!-- Religious Events (includes WhatsApp gathering/event photos) -->
                <div class="tab-pane fade" id="events" role="tabpanel">
                    <div class="row g-4">
                        <div class="col-md-6 col-lg-4 col-xl-3"><img src="images/gallery-5.png" class="img-fluid rounded-3 shadow-sm w-100 gallery-img" alt="Religious assembly with students" loading="lazy"></div>
                        <div class="col-md-6 col-lg-4 col-xl-3"><img src="images/gallery-6.png" class="img-fluid rounded-3 shadow-sm w-100 gallery-img" alt="Students in congregational supplication" loading="lazy"></div>
                        <div class="col-md-6 col-lg-4 col-xl-3"><img src="images/gallery-8.png" class="img-fluid rounded-3 shadow-sm w-100 gallery-img" alt="Scholarly address to students" loading="lazy"></div>
                        ${whatsappReligiousHtml}
                    </div>
                </div>
                <!-- Students Activities -->
                <div class="tab-pane fade" id="activities" role="tabpanel">
                    <div class="row g-4">
                        <div class="col-md-6 col-lg-4 col-xl-3"><img src="images/gallery-9.png" class="img-fluid rounded-3 shadow-sm w-100 gallery-img" alt="Students studying with book stands" loading="lazy"></div>
                        <div class="col-md-6 col-lg-4 col-xl-3"><img src="images/gallery-10.png" class="img-fluid rounded-3 shadow-sm w-100 gallery-img" alt="Community gathering and learning" loading="lazy"></div>
                        ${activitiesExtraHtml}
                    </div>
                </div>
                <!-- Infrastructure & Facilities -->
                <div class="tab-pane fade" id="infra" role="tabpanel">
                    <div class="row g-4">
                        ${whatsappInfraHtml}
                    </div>
                </div>
            </div>
        </div>
    `;
}

const renderSuccess = () => {
    const isRTL = isRTLLanguage();
    const alignClass = isRTL ? 'text-end' : 'text-start';
    const rtlDirection = isRTL ? 'dir="rtl"' : '';

    contentContainer.innerHTML = `
        <div class="page-section scroll-reveal" ${rtlDirection}>
            <h2 class="section-title text-center">${getLangText('success_title')}</h2>
            <p class="lead text-center text-secondary">${getLangText('success_lead')}</p>

            <section class="achievement-section mt-5" aria-labelledby="achievement-heading">
                <h3 id="achievement-heading" class="achievement-section-title text-center">${getLangText('recent_achievements')}</h3>
                <div class="achievement-table-wrap d-none d-md-block">
                    <table class="achievement-table">
                        <thead>
                            <tr>
                                <th scope="col">${getLangText('success_th_name')}</th>
                                <th scope="col">${getLangText('success_th_course')}</th>
                                <th scope="col">${getLangText('success_th_achievement')}</th>
                                <th scope="col">${getLangText('success_th_year')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${[1, 2, 3, 4, 5, 6]
                                .map(
                                    (i) =>
                                        `<tr>
                                <td>${getLangText('success_row_' + i + '_name')}</td>
                                <td>${getLangText('success_row_' + i + '_course')}</td>
                                <td>${getLangText('success_row_' + i + '_achievement')}</td>
                                <td><span class="year-badge">${getLangText('success_row_' + i + '_year')}</span></td>
                            </tr>`
                                )
                                .join('')}
                        </tbody>
                    </table>
                </div>
                <div class="achievement-cards-mobile d-md-none" role="list">
                    ${[1, 2, 3, 4, 5, 6]
                        .map(
                            (i) =>
                                `<article class="achievement-card-item" role="listitem">
                        <div class="achievement-card-item__row">
                            <span class="achievement-label">${getLangText('success_th_name')}</span>
                            <span class="achievement-value">${getLangText('success_row_' + i + '_name')}</span>
                        </div>
                        <div class="achievement-card-item__row">
                            <span class="achievement-label">${getLangText('success_th_course')}</span>
                            <span class="achievement-value">${getLangText('success_row_' + i + '_course')}</span>
                        </div>
                        <div class="achievement-card-item__row achievement-card-item__row--highlight">
                            <span class="achievement-label">${getLangText('success_th_achievement')}</span>
                            <span class="achievement-value">${getLangText('success_row_' + i + '_achievement')}</span>
                        </div>
                        <div class="achievement-card-item__row">
                            <span class="achievement-label">${getLangText('success_th_year')}</span>
                            <span class="year-badge">${getLangText('success_row_' + i + '_year')}</span>
                        </div>
                    </article>`
                        )
                        .join('')}
                </div>
            </section>

            <h3 class="h5 fw-bold text-green-700 mt-5 ${alignClass}">${getLangText('notable_alumni')}</h3>
            <div class="row g-4">
                <div class="col-md-4">
                    <div class="card text-center h-100 border-0 shadow-sm">
                        <div class="card-body p-4">
                            <i class="fas fa-graduation-cap fa-3x text-gold mb-3"></i>
                            <h5 class="card-title">${getLangText('success_alumni_1_name')}</h5>
                            <p class="card-text text-muted">${getLangText('success_alumni_1_batch')}</p>
                            <p class="card-text ${alignClass}">${getLangText('success_alumni_1_desc')}</p>
                        </div>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="card text-center h-100 border-0 shadow-sm">
                        <div class="card-body p-4">
                            <i class="fas fa-quran fa-3x text-gold mb-3"></i>
                            <h5 class="card-title">${getLangText('success_alumni_2_name')}</h5>
                            <p class="card-text text-muted">${getLangText('success_alumni_2_batch')}</p>
                            <p class="card-text ${alignClass}">${getLangText('success_alumni_2_desc')}</p>
                        </div>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="card text-center h-100 border-0 shadow-sm">
                        <div class="card-body p-4">
                            <i class="fas fa-mosque fa-3x text-gold mb-3"></i>
                            <h5 class="card-title">${getLangText('success_alumni_3_name')}</h5>
                            <p class="card-text text-muted">${getLangText('success_alumni_3_batch')}</p>
                            <p class="card-text ${alignClass}">${getLangText('success_alumni_3_desc')}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

const renderCharity = () => {
    const isRTL = isRTLLanguage();
    const alignClass = isRTL ? 'text-end' : 'text-start';
    const rtlDirection = isRTL ? 'dir="rtl"' : '';

    contentContainer.innerHTML = `
        <div class="page-section scroll-reveal charity-page charity-section" ${rtlDirection} id="charity-section">
            <span class="charity-sparkle" aria-hidden="true"></span>
            <span class="charity-sparkle" aria-hidden="true"></span>
            <span class="charity-sparkle" aria-hidden="true"></span>
            <span class="charity-sparkle" aria-hidden="true"></span>
            <span class="charity-sparkle" aria-hidden="true"></span>
            <span class="charity-sparkle" aria-hidden="true"></span>
            <h2 class="section-title text-center charity-section-title">${getLangText('charity_title')}</h2>
            <p class="lead text-center text-secondary charity-section-lead">${getLangText('charity_lead')}</p>

            <div class="charity-hadith-card charity-quote">
                <div class="charity-hadith-quote-icon" aria-hidden="true"><i class="fas fa-quote-right"></i></div>
                <div class="charity-hadith-body">
                    <p class="charity-hadith-text mb-3">${getLangText('charity_hadith_text')}</p>
                    <p class="charity-hadith-ref mb-1">— Prophet Muhammad ﷺ</p>
                    <p class="charity-hadith-source small text-muted mb-3">(Sahih Muslim)</p>
                    <p class="charity-hadith-support mb-0">${getLangText('charity_hadith_support')}</p>
                    <p class="charity-sadaqah-tagline mt-3 mb-0">${getLangText('charity_sadaqah_tagline')}</p>
                    <p class="charity-light-tagline mb-0">${getLangText('charity_light_tagline')}</p>
                </div>
            </div>

            <div class="row charity-two-cards g-4 my-5">
                <div class="col-lg-6">
                    <div class="charity-glass-card charity-card charity-card-help">
                        <h3 class="charity-glass-title">${getLangText('how_donation_helps')}</h3>
                        <p class="charity-glass-intro">${getLangText('p_rely_on_support')}</p>
                        <div class="charity-sub-cards">
                            <div class="charity-sub-card ${alignClass}">
                                <i class="fas fa-utensils charity-sub-icon"></i>
                                <div>
                                    <h5 class="charity-sub-title">${getLangText('campaign_food')}</h5>
                                    <p class="charity-sub-desc mb-0">${getLangText('donation_food')}</p>
                                </div>
                            </div>
                            <div class="charity-sub-card ${alignClass}">
                                <i class="fas fa-book charity-sub-icon"></i>
                                <div>
                                    <h5 class="charity-sub-title">${getLangText('campaign_edu')}</h5>
                                    <p class="charity-sub-desc mb-0">${getLangText('donation_edu')}</p>
                                </div>
                            </div>
                            <div class="charity-sub-card ${alignClass}">
                                <i class="fas fa-mosque charity-sub-icon"></i>
                                <div>
                                    <h5 class="charity-sub-title">${getLangText('campaign_infra')}</h5>
                                    <p class="charity-sub-desc mb-0">${getLangText('donation_infra')}</p>
                                </div>
                            </div>
                            <div class="charity-sub-card ${alignClass}">
                                <i class="fas fa-hand-holding-heart charity-sub-icon"></i>
                                <div>
                                    <h5 class="charity-sub-title">${getLangText('campaign_sadaqah')}</h5>
                                    <p class="charity-sub-desc mb-0">${getLangText('donation_sadaqah')}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <section id="donation-section" class="col-lg-6">
                    <div class="charity-glass-card charity-card charity-card-methods">
                        <span class="charity-heart-float" aria-hidden="true"><i class="fas fa-heart"></i></span>
                        <h3 class="charity-glass-title">${getLangText('secure_methods')}</h3>
                        <p class="charity-blessing">${getLangText('may_allah_reward')}</p>
                        <div class="charity-methods-inner">
                            <div class="charity-method-block">
                                <h5 class="charity-method-heading"><i class="fas fa-university me-2"></i>${getLangText('bank_transfer')}</h5>
                                <p class="mb-1"><strong>${getLangText('h5_account_name')}</strong> AAIN JAMIA ISLAMIA RASHIDUL ULOOM</p>
                                <p class="mb-1"><strong>${getLangText('h5_ac_no')}</strong> XXXXXXXXXX</p>
                                <p class="mb-0"><strong>${getLangText('h5_ifsc_code')}</strong> YYYYYYYYY</p>
                            </div>
                            <hr class="charity-methods-hr">
                            <div class="charity-method-block d-flex flex-column flex-md-row flex-md-wrap align-items-md-start gap-3">
                                <div class="flex-grow-1">
                                    <h5 class="charity-method-heading"><i class="fas fa-qrcode me-2"></i>${getLangText('upi_paytm')}</h5>
                                    <p class="mb-1"><strong>${getLangText('h5_upi_id')}</strong> madarsarashidul@bank</p>
                                    <p class="small text-muted mb-0">${getLangText('small_placeholder_payment_text')}</p>
                                </div>
                                <div class="charity-qr-wrap">
                                    <div class="charity-qr-code">
                                        <img src="https://placehold.co/120x120/f5f0e6/0f5132?text=QR" alt="UPI QR Code" class="charity-qr-img">
                                        <i class="fas fa-heart charity-qr-heart"></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    `;
}

const renderGuests = () => {
    const isRTL = isRTLLanguage();
    const alignClass = isRTL ? 'text-end' : 'text-start';
    const rtlDirection = isRTL ? 'dir="rtl"' : '';

    const guestCards = [1, 2, 3, 4, 5, 6].map((i) => {
        const category = getLangText(`guest_${i}_category`);
        const name = getLangText(`guest_${i}_name`);
        const date = getLangText(`guest_${i}_date`);
        const purpose = getLangText(`guest_${i}_purpose`);
        return `
                <div class="col">
                    <div class="card guest-card h-100 border-0 overflow-hidden">
                        <div class="guest-card-header">${category}</div>
                        <div class="card-body ${alignClass}">
                            <span class="badge bg-green-700 text-white mb-2">${category}</span>
                            <h5 class="guest-card-title text-green-700">${name}</h5>
                            <p class="card-text mb-1 text-muted small"><i class="far fa-calendar-alt me-2 text-gold"></i>${date}</p>
                            <p class="card-text mb-2">${purpose}</p>
                            <a href="#guest-overview-${i}" class="btn btn-sm guest-card-btn mt-2">${getLangText('btn_read_testimonial')} <i class="fas fa-arrow-right"></i></a>
                        </div>
                    </div>
                </div>`;
    }).join('');

    contentContainer.innerHTML = `
        <div class="page-section scroll-reveal" ${rtlDirection}>
            <h2 class="section-title text-center">${getLangText('guests_title')}</h2>
            <p class="lead text-center text-secondary">${getLangText('guests_lead')}</p>
            
            <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 my-4">
                ${guestCards}
            </div>
        </div>
    `;
}

const renderGuestOverview = (hash) => {
    const isRTL = isRTLLanguage();
    const alignClass = isRTL ? 'text-end' : 'text-start';
    const rtlDirection = isRTL ? 'dir="rtl"' : '';

    const activeTestimonial = localStorage.getItem('activeTestimonial');
    const showPrincipalTestimonial = activeTestimonial === 'principal';
    if (showPrincipalTestimonial) {
        localStorage.removeItem('activeTestimonial');
    }

    const principalTestimonialHTML = showPrincipalTestimonial ? `
            <div class="col-12 mb-5">
                <div class="testimonial-full card border-0 shadow-sm">
                    <div class="card-body p-4 p-lg-5">
                        <h2 class="h4 fw-bold text-green-700 mb-4 ${alignClass}">${getLangText('principal_testimonial_title')}</h2>
                        <p id="testimonialContent" class="mb-0 testimonial-full-text ${alignClass}" style="white-space: pre-line;">${getLangText('principal_testimonial') || ''}</p>
                        <div class="mt-4 ${alignClass}">
                            <p class="text-muted mb-0">— ${getLangText('principal_name')}</p>
                        </div>
                    </div>
                </div>
            </div>` : '';

    const testimonialCards = [1, 2, 3, 4, 5, 6].map((i) => {
        const name = getLangText(`guest_${i}_name`);
        const category = getLangText(`guest_${i}_category`);
        const detail = getLangText(`test_detail_${i}`);
        const initial = (name || '').charAt(0) || String(i);
        return `
                <div class="col-12 testimonial-col" id="testimonial-${i}">
                    <div class="testimonial-card card ${alignClass}">
                        <div class="testimonial-quote-icon" aria-hidden="true"><i class="fas fa-quote-right"></i></div>
                        <div class="testimonial-body">
                            <p class="testimonial-quote mb-0" style="white-space: pre-line;">${detail}</p>
                            <div class="testimonial-author">
                                <div class="testimonial-avatar" aria-hidden="true">${initial}</div>
                                <div class="testimonial-author-info">
                                    <h6 class="testimonial-name mb-0">${name}</h6>
                                    <small class="testimonial-role">${category}</small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>`;
    }).join('');

    contentContainer.innerHTML = `
        <div class="page-section scroll-reveal testimonials-section" ${rtlDirection}>
            <h2 class="section-title text-center">${getLangText('testimonials_title')}</h2>
            <p class="lead text-center text-secondary testimonials-lead">${getLangText('testimonials_lead')}</p>

            <div class="row g-4 my-4 testimonials-row">
                ${principalTestimonialHTML}
                ${testimonialCards}
            </div>
        </div>
    `;

    const scrollMatch = (hash || '').match(/guest-overview-(\d)/);
    if (scrollMatch) {
        const el = document.getElementById(`testimonial-${scrollMatch[1]}`);
        if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    } else if (showPrincipalTestimonial) {
        const principalEl = contentContainer.querySelector('.testimonial-full');
        if (principalEl) setTimeout(() => principalEl.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    }
}

/* EmailJS config – replace with your values from https://dashboard.emailjs.com */
const EMAILJS_CONFIG = {
    PUBLIC_KEY: "YOUR_PUBLIC_KEY",
    SERVICE_ID: "YOUR_SERVICE_ID",
    TEMPLATE_ID: "YOUR_TEMPLATE_ID"
};

function handleContactSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const btn = form.querySelector(".contact-submit-btn, .submit-btn") || form.querySelector('button[type="submit"]');
    if (!btn || btn.disabled) return;

    const submitText = (getLangText && getLangText('btn_submit_message')) || 'Submit Message';
    const originalBtnHTML = btn.innerHTML;

    if (typeof emailjs === 'undefined') {
        alert('Failed to send. EmailJS not loaded.');
        return;
    }

    const config = EMAILJS_CONFIG;
    if (!config.PUBLIC_KEY || config.PUBLIC_KEY === 'YOUR_PUBLIC_KEY') {
        alert('Please configure EmailJS keys (PUBLIC_KEY, SERVICE_ID, TEMPLATE_ID) in js/main.js');
        return;
    }

    btn.innerHTML = 'Sending...';
    btn.disabled = true;
    btn.classList.add('is-loading');

    emailjs.send(
        config.SERVICE_ID,
        config.TEMPLATE_ID,
        {
            from_name: form.name.value.trim(),
            from_email: form.email.value.trim(),
            message: form.message.value.trim(),
            to_email: "mdosamaaman@gmail.com"
        }
    )
    .then(function() {
        alert(getLangText ? (getLangText('toast_success') || 'Message sent successfully!') : 'Message sent successfully!');
        form.reset();
    })
    .catch(function() {
        alert(getLangText ? (getLangText('toast_error') || 'Failed to send message. Please try again.') : 'Failed to send message. Please try again.');
    })
    .finally(function() {
        btn.disabled = false;
        btn.innerHTML = originalBtnHTML;
        btn.classList.remove('is-loading');
    });
}

const renderContact = () => {
    const isRTL = isRTLLanguage();
    const alignClass = isRTL ? 'text-end' : 'text-start';
    const rtlDirection = isRTL ? 'dir="rtl"' : '';

    contentContainer.innerHTML = `
        <div class="page-section scroll-reveal contact-page" ${rtlDirection}>
            <h2 class="section-title text-center">${getLangText('contact_title')}</h2>
            <p class="lead text-center text-secondary">${getLangText('contact_lead')}</p>

            <div class="row my-4 g-4">
                <div class="col-lg-5 ${alignClass}">
                    <h3 class="h4 fw-bold text-green-700 mb-4">${getLangText('our_details')}</h3>
                    <div class="contact-card">
                        <div class="list-group list-group-flush">
                            <div class="list-group-item d-flex align-items-center">
                                <span class="contact-highlight-icon me-3"><i class="fas fa-map-marker-alt"></i></span>
                                <div>
                                    <h6 class="mb-1 fw-bold text-dark">${getLangText('h6_address')}</h6>
                                    <p class="mb-0 text-muted small">QASBA CHAMPANAGAR, BHAGALPUR, BIHAR, INDIA</p>
                                </div>
                            </div>
                            <div class="list-group-item d-flex align-items-center">
                                <span class="contact-highlight-icon me-3"><i class="fas fa-phone-alt"></i></span>
                                <div>
                                    <h6 class="mb-1 fw-bold text-dark">${getLangText('h6_phone')}</h6>
                                    <p class="mb-0"><a href="tel:+919097469703" class="text-decoration-none text-dark">+91 90974 69703</a></p>
                                </div>
                            </div>
                            <div class="list-group-item d-flex align-items-center">
                                <span class="contact-highlight-icon me-3"><i class="fab fa-whatsapp"></i></span>
                                <div>
                                    <h6 class="mb-1 fw-bold text-dark">${getLangText('h6_whatsapp')}</h6>
                                    <a href="https://wa.me/919097469703" target="_blank" rel="noopener noreferrer" class="text-decoration-none text-dark">+91 90974 69703</a>
                                </div>
                            </div>
                            <div class="list-group-item d-flex align-items-center">
                                <span class="contact-highlight-icon me-3"><i class="fas fa-envelope"></i></span>
                                <div>
                                    <h6 class="mb-1 fw-bold text-dark">${getLangText('h6_email')}</h6>
                                    <a href="mailto:mdosamaaman@gmail.com" class="text-decoration-none text-dark">mdosamaaman@gmail.com</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-lg-7 ${alignClass}">
                    <h3 class="h4 fw-bold text-green-700 mb-4">${getLangText('send_message')}</h3>
                    <form id="contactForm" class="contact-form-card">
                        <div class="mb-3 contact-input-wrapper">
                            <i class="fas fa-user input-icon"></i>
                            <input type="text" name="name" class="form-control" placeholder="${getLangText('placeholder_name')}" required autocomplete="name">
                        </div>
                        <div class="mb-3 contact-input-wrapper">
                            <i class="fas fa-envelope input-icon"></i>
                            <input type="email" name="email" class="form-control" placeholder="${getLangText('placeholder_email')}" required autocomplete="email">
                        </div>
                        <div class="mb-4 contact-input-wrapper">
                            <i class="fas fa-comment-alt input-icon textarea-icon"></i>
                            <textarea name="message" class="form-control" rows="4" placeholder="${getLangText('placeholder_message')}" required></textarea>
                        </div>
                        <button type="submit" class="btn contact-submit-btn submit-btn btn-lg w-100 fw-semibold">
                            <i class="fas fa-circle-notch btn-spinner"></i>
                            <span class="btn-text">${getLangText('btn_submit_message')}</span>
                            <i class="fas fa-paper-plane ms-2 btn-icon-send"></i>
                        </button>
                    </form>
                </div>
            </div>

            <h3 class="h4 fw-bold text-green-700 mt-5 mb-3 text-center">${getLangText('find_on_map')}</h3>
            <p class="text-center">
                <a href="https://www.google.com/maps/search/?api=1&query=AAIN+JAMIA+ISLAMIA+RASHIDUL+ULOOM%2C+CT+Ln%2C+KASBA+CHAMPANGAR%2C+Nathnagar%2C+Bhagalpur%2C+Bihar+812006" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline-light border-2">
                    <i class="fas fa-external-link-alt me-1"></i> ${getLangText('btn_view_larger_map')}
                </a>
            </p>
            <div class="ratio ratio-16x9 shadow-lg rounded">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.7456740637175!2d86.9658257750875!3d25.22308643034917!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f12d6a5c2f885f%3A0x3359d9c228d4429!2sAAIN%20JAMIA%20ISLAMIA%20RASHIDUL%20ULOOM!5e0!3m2!1sen!2sin!4v1709299200000!5m2!1sen!2sin" 
                allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade" style="border:0;"></iframe>
            </div>
        </div>
    `;

    const form = contentContainer.querySelector('#contactForm');
    if (form) form.addEventListener('submit', handleContactSubmit);
}

// --- Principal Testimonial Redirect ---
function openPrincipalTestimonial() {
    localStorage.setItem('activeTestimonial', 'principal');
    window.location.hash = '#guest-overview';
}

// --- Routing and Navigation Logic ---

/**
 * Sync Academics / Media accordion open state with current route (mobile drawer).
 */
function syncMobileAccordionFromHash() {
    const menu = document.getElementById('mobileMenu');
    if (!menu) return;
    const hash = (window.location.hash || '#home').slice(1);
    const acc = menu.querySelector('.menu-item[data-submenu="academics"]');
    const med = menu.querySelector('.menu-item[data-submenu="media"]');
    const openAcademics = hash === 'certificate' || hash === 'success';
    const openMedia =
        hash === 'gallery' ||
        hash === 'guests' ||
        hash === 'guest-overview' ||
        hash.startsWith('guest-overview');
    if (acc) {
        acc.classList.toggle('is-open', openAcademics);
        acc.classList.toggle('active', openAcademics);
        acc.querySelector('.mobile-submenu')?.classList.toggle('open', openAcademics);
        const b = acc.querySelector('.menu-accordion-trigger');
        if (b) b.setAttribute('aria-expanded', openAcademics ? 'true' : 'false');
    }
    if (med) {
        med.classList.toggle('is-open', openMedia);
        med.classList.toggle('active', openMedia);
        med.querySelector('.mobile-submenu')?.classList.toggle('open', openMedia);
        const b = med.querySelector('.menu-accordion-trigger');
        if (b) b.setAttribute('aria-expanded', openMedia ? 'true' : 'false');
    }
}

/**
 * Toggle mobile accordion section (Academics / Media). Exposed as window.toggleSubmenu for inline use.
 */
function toggleMobileAccordion(triggerEl) {
    const li = triggerEl && triggerEl.closest ? triggerEl.closest('.menu-item.has-submenu') : null;
    if (!li) return;
    const menuEl = document.getElementById('mobileMenu');
    const accItems = menuEl?.querySelectorAll('.menu-item.has-submenu');
    const submenu = li.querySelector('.mobile-submenu');
    const isCurrentlyOpen = li.classList.contains('is-open');
    accItems?.forEach((other) => {
        if (other !== li) {
            other.classList.remove('is-open', 'active');
            other.querySelector('.mobile-submenu')?.classList.remove('open');
            const ob = other.querySelector('.menu-accordion-trigger');
            if (ob) ob.setAttribute('aria-expanded', 'false');
        }
    });
    if (isCurrentlyOpen) {
        li.classList.remove('is-open', 'active');
        submenu?.classList.remove('open');
        li.querySelector('.menu-accordion-trigger')?.setAttribute('aria-expanded', 'false');
    } else {
        li.classList.add('is-open', 'active');
        submenu?.classList.add('open');
        li.querySelector('.menu-accordion-trigger')?.setAttribute('aria-expanded', 'true');
    }
}

window.toggleSubmenu = function (el) {
    toggleMobileAccordion(el);
};

/**
 * Mobile side drawer (≤991px): opens from the right, overlay dimmer.
 */
function initMobileDrawer() {
    const menu = document.getElementById('mobileMenu');
    const overlay = document.getElementById('menuOverlay');
    const toggler = document.getElementById('mobileDrawerToggler');
    const closeBtn = document.getElementById('mobileMenuClose');
    if (!menu || !overlay || !toggler) return;

    let menuLeaveTimeout = null;
    const MENU_LEAVE_DELAY_MS = 200;

    function clearMenuLeaveTimeout() {
        if (menuLeaveTimeout !== null) {
            clearTimeout(menuLeaveTimeout);
            menuLeaveTimeout = null;
        }
    }

    function isMobileDrawerViewport() {
        return window.matchMedia('(max-width: 991.98px)').matches;
    }

    function openMobileMenu() {
        if (!isMobileDrawerViewport()) return;
        clearMenuLeaveTimeout();
        menu.classList.add('active');
        overlay.classList.add('active');
        menu.setAttribute('aria-hidden', 'false');
        overlay.setAttribute('aria-hidden', 'false');
        document.body.classList.add('mobile-drawer-open');
        toggler.setAttribute('aria-expanded', 'true');
        syncMobileAccordionFromHash();
        closeBtn?.focus({ preventScroll: true });
    }

    function closeMobileMenu() {
        clearMenuLeaveTimeout();
        closeMobileLangDropdown();
        menu.classList.remove('active');
        overlay.classList.remove('active');
        menu.setAttribute('aria-hidden', 'true');
        overlay.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('mobile-drawer-open');
        toggler.setAttribute('aria-expanded', 'false');
    }

    toggler.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!isMobileDrawerViewport()) return;
        if (menu.classList.contains('active')) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    });

    overlay.addEventListener('click', closeMobileMenu);
    closeBtn?.addEventListener('click', closeMobileMenu);

    // Pointer leaves drawer: debounced close (hover devices only — avoids touch quirks)
    if (window.matchMedia('(hover: hover)').matches) {
        menu.addEventListener('mouseenter', clearMenuLeaveTimeout);
        menu.addEventListener('mouseleave', () => {
            if (!isMobileDrawerViewport() || !menu.classList.contains('active')) return;
            clearMenuLeaveTimeout();
            menuLeaveTimeout = window.setTimeout(() => {
                menuLeaveTimeout = null;
                if (menu.classList.contains('active')) closeMobileMenu();
            }, MENU_LEAVE_DELAY_MS);
        });
    }

    // Outside tap/click closes (toggler uses stopPropagation so open/close toggle is unaffected)
    document.addEventListener('click', (e) => {
        if (!menu.classList.contains('active') || !isMobileDrawerViewport()) return;
        const t = e.target;
        if (!(t instanceof Node)) return;
        if (menu.contains(t)) return;
        if (toggler.contains(t) || t.closest('#mobileDrawerToggler')) return;
        closeMobileMenu();
    });

    menu.querySelectorAll('a.menu-link').forEach((link) => {
        link.addEventListener('click', () => {
            window.requestAnimationFrame(() => closeMobileMenu());
        });
    });

    menu.querySelectorAll('.menu-accordion-trigger').forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleMobileAccordion(btn);
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape' || !menu.classList.contains('active')) return;
        const langWrap = document.querySelector('.menu-footer .language-wrapper');
        if (langWrap?.classList.contains('is-open')) {
            closeMobileLangDropdown();
            e.preventDefault();
            return;
        }
        closeMobileMenu();
        toggler.focus({ preventScroll: true });
    });

    window.addEventListener('resize', () => {
        if (!isMobileDrawerViewport()) closeMobileMenu();
    });
}

/**
 * Determines which page content to load based on the URL hash.
 */
function router() {
    const hash = window.location.hash.substring(1) || 'home';
    
    updateNavbar();

    document.querySelectorAll('.navbar-nav .nav-link, .navbar-nav .dropdown-item, .mobile-menu a.menu-link').forEach((link) => {
        const href = link.getAttribute('href') || '';
        const targetHash = href.startsWith('#') ? href.substring(1) : '';
        link.classList.remove('active', 'text-gold');
        if (targetHash === hash || (targetHash === 'guest-overview' && hash.startsWith('guest-overview'))) {
            link.classList.add('active', 'text-gold');
        }
    });

    syncMobileAccordionFromHash();

    switch (hash) {
        case 'about': renderAbout(); break;
        case 'certificate': renderCertificate(); break;
        case 'gallery': renderGallery(); break;
        case 'success': renderSuccess(); break;
        case 'charity': renderCharity(); break;
        case 'guests': renderGuests(); break;
        case 'guest-overview':
        case 'guest-overview-1':
        case 'guest-overview-2':
        case 'guest-overview-3':
        case 'guest-overview-4':
        case 'guest-overview-5':
        case 'guest-overview-6': renderGuestOverview(hash); break;
        case 'contact': renderContact(); break;
        case 'home':
        default: renderHome(); break;
    }
    const scrollToDonationAfterCharity = window._pendingScrollToDonation && hash === 'charity';
    if (scrollToDonationAfterCharity) {
        window._pendingScrollToDonation = false;
    } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    initScrollReveal();
    if (scrollToDonationAfterCharity) {
        requestAnimationFrame(() => {
            setTimeout(() => {
                document.getElementById('donation-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        });
    }
    requestAnimationFrame(() => updateHomeSadaqahGlow());
}

function initScrollReveal() {
    if (window._scrollRevealObserver) window._scrollRevealObserver.disconnect();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.querySelectorAll('.scroll-reveal').forEach((el) => el.classList.add('revealed'));
        return;
    }
    const opts = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
    window._scrollRevealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('revealed'); });
    }, opts);
    document.querySelectorAll('.page-section.scroll-reveal').forEach(el => window._scrollRevealObserver.observe(el));
}

// --- Utility Functions ---

/** Home “Give Sadaqah” CTA: subtle glow only after user scrolls past hero (skipped when reduced motion). Works for any language. */
function updateHomeSadaqahGlow() {
    const buttons = document.querySelectorAll('.home-sadaqah-btn');
    if (!buttons.length) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const y = window.scrollY ?? document.documentElement.scrollTop ?? 0;
    const on = y > 150 && !reduceMotion;
    buttons.forEach((btn) => {
        btn.classList.toggle('glow', on);
    });
}

// Scroll to top button visibility + home Sadaqah glow
window.onscroll = function() {
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        document.getElementById("scrollTopBtn").style.display = "block";
    } else {
        document.getElementById("scrollTopBtn").style.display = "none";
    }
    updateHomeSadaqahGlow();
};

// Scroll to top function
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/** Smooth-scroll to donation block on Charity page; from Home, navigate to #charity then scroll (see router). */
function scrollToDonation() {
    const section = document.getElementById('donation-section');
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
    }
    window._pendingScrollToDonation = true;
    window.location.hash = 'charity';
}
window.scrollToDonation = scrollToDonation;


// --- Event Listeners and Initialization ---

// Listen for hash changes (navigation)
window.addEventListener('hashchange', router);

window.addEventListener('load', () => {
    const switcher = document.getElementById('language-switcher');
    currentLang = switcher ? switcher.value : 'en';
    router();

    // Initialize EmailJS once (must have valid PUBLIC_KEY)
    if (typeof emailjs !== 'undefined' && EMAILJS_CONFIG.PUBLIC_KEY && EMAILJS_CONFIG.PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
        emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
    }

    // Navbar shrink on scroll (> 50px)
    const navbar = document.querySelector('.navbar-modern');
    if (navbar) {
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('navbar-scrolled', window.scrollY > 50);
        }, { passive: true });
    }

    // Dropdown hover for mobile simulator / devices with mouse – show submenu on hover, hide on leave
    function initDropdownHover() {
        if (!window.matchMedia('(hover: hover)').matches) return;
        const dropdowns = document.querySelectorAll('.navbar-modern .dropdown');
        dropdowns.forEach(dropdown => {
            let hideTimeout;
            dropdown.addEventListener('mouseenter', () => {
                clearTimeout(hideTimeout);
                dropdown.classList.add('show');
            });
            dropdown.addEventListener('mouseleave', () => {
                hideTimeout = setTimeout(() => {
                    dropdown.classList.remove('show');
                }, 200);
            });
        });
    }
    initDropdownHover();

    initMobileDrawer();
    initMobileLangDropdown();

    document.querySelectorAll('#language-switcher, #language-switcher-mobile').forEach(sel => {
        sel.addEventListener('change', function() {
            currentLang = this.value;
            document.querySelectorAll('#language-switcher, #language-switcher-mobile').forEach(s => {
                s.value = currentLang;
            });
            router();
        });
    });

    // Gallery lightbox: open full-size image on click
    const lightbox = document.getElementById('galleryLightbox');
    const lightboxImg = document.getElementById('galleryLightboxImg');
    const lightboxClose = document.getElementById('galleryLightboxClose');

    function openLightbox(src, rotateCw) {
        if (!lightbox || !lightboxImg) return;
        lightboxImg.src = src;
        lightboxImg.alt = 'Full size view';
        if (rotateCw) lightboxImg.classList.add('gallery-img-rotate-cw');
        else lightboxImg.classList.remove('gallery-img-rotate-cw');
        lightbox.classList.add('is-open');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        if (!lightbox) return;
        lightbox.classList.remove('is-open');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    document.addEventListener('click', (e) => {
        const img = e.target.closest('.gallery-img');
        if (img && img.tagName === 'IMG' && img.currentSrc) {
            e.preventDefault();
            openLightbox(img.currentSrc || img.src, img.classList.contains('gallery-img-rotate-cw'));
        }
    });

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightbox) {
        const backdrop = lightbox.querySelector('.gallery-lightbox-backdrop');
        if (backdrop) backdrop.addEventListener('click', closeLightbox);
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox && lightbox.classList.contains('is-open')) closeLightbox();
    });
});

