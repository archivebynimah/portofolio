let currentLang = localStorage.getItem('portfolio_lang') || 'id';
let currentFilter = 'all';
let currentProjectFilter = 'all';

const i18n = {
  id: {
    nav_about: 'Tentang',
    nav_projects: 'Proyek',
    nav_skills: 'Keahlian',
    nav_exp: 'Pengalaman',
    nav_committee: 'Kepanitiaan',
    nav_contact: 'Kontak',
    hero_badge: 'Mahasiswa D4 Kearsipan & Informasi Digital • UNAIR',
    hero_desc: 'Mahasiswa D4 Kearsipan dan Informasi Digital yang adaptif dengan minat kuat pada penulisan terstruktur, dokumentasi teknis, dan perancangan sistem informasi. Memadukan pengalaman kepemimpinan sebagai Ketua Himpunan Mahasiswa dengan ketelitian tinggi untuk menghasilkan solusi dokumentasi dan pengarsipan digital yang terorganisasi.',
    btn_view_projects: 'Lihat Proyek',
    btn_contact: 'Hubungi Saya',
    card_degree: 'Sarjana Terapan',
    card_focus_label: 'Fokus Utama',
    tag_1: 'Kearsipan Digital',
    tag_2: 'Metadata & Retensi',
    tag_3: 'Sistem Informasi',
    card_major_label: 'Program Studi',
    card_major_val: 'Kearsipan & Informasi Digital',
    card_intern: 'Terbuka Magang',
    stat_members: 'Pengurus Himpunan Dipimpin',
    stat_programs: 'Program Kerja Utama',
    stat_participants: 'Peserta Terjangkau',
    stat_committees: 'Pengalaman Kepanitiaan',
    eyebrow_about: '01. Profil & Akademik',
    title_about: 'Tentang Saya & Pendidikan',
    sub_about: 'Latar belakang akademik, fokus bidang studi, dan perjalanan pendidikan saya.',
    about_card_title: 'Ringkasan Profil',
    about_p1: 'Saya adalah mahasiswa Program Studi D4 Kearsipan dan Informasi Digital di Universitas Airlangga (IPK 3,52/4,00) yang berfokus pada penulisan terstruktur, dokumentasi teknis, serta perancangan dan pengembangan sistem informasi dasar.',
    about_p2: 'Melalui peran aktif sebagai Ketua Himpunan Mahasiswa Kearsipan dan Informasi Digital, staf BEM Fakultas Vokasi, dan berbagai posisi Penanggung Jawab (PIC) kepanitiaan, saya terbiasa mengelola koordinasi tim, administrasi resmi, serta pemecahan masalah secara terstruktur.',
    edu_card_title: 'Riwayat Pendidikan',
    edu1_period: 'Agu 2024 – Sekarang',
    edu1_desc: 'D4 Kearsipan dan Informasi Digital — IPK: 3,52/4,00 • Surabaya, Indonesia',
    edu2_period: 'Jun 2021 – Mei 2024',
    edu2_desc: 'Matematika dan Ilmu Pengetahuan Alam (MIPA) • Demak, Indonesia',
    eyebrow_projects: '02. Proyek & Praktikum',
    title_projects: 'Proyek Kearsipan Digital & Perancangan Sistem Informasi',
    sub_projects: 'Filter berdasarkan kategori atau klik kartu untuk melihat alur kerja perancangan dan hal yang dipelajari.',
    pfilter_all: 'Semua',
    pfilter_system: 'Sistem Informasi',
    pfilter_archive: 'Arsip Digital',
    pfilter_course: 'Tugas Kuliah',
    modal_workflow_label: 'Alur Kerja & Hal yang Dipelajari',
    modal_open_doc: 'Lihat Dokumentasi Proyek ↗',
    eyebrow_skills: '03. Kompetensi',
    title_skills: 'Keahlian Utama',
    sub_skills: 'Perpaduan keahlian teknis (hard skills) di bidang kearsipan serta kemampuan interpersonal (soft skills).',
    hard_skills_title: 'Keahlian Teknis (Hard Skills)',
    soft_skills_title: 'Keahlian Interpersonal (Soft Skills)',
    eyebrow_exp: '04. Rekam Jejak',
    title_exp: 'Pengalaman Organisasi & Magang',
    sub_exp: 'Pengalaman kepemimpinan, kesekretariatan, kajian strategis, dan praktik lapangan di instansi kearsipan.',
    eyebrow_comm: '05. Aktivitas Kampus',
    title_comm: 'Kepanitiaan & Pengalaman Lainnya',
    sub_comm: 'Klik kartu untuk melihat detail peran dan tanggung jawab.',
    filter_all: 'Semua (15)',
    filter_lead: 'PIC & Steering',
    filter_admin: 'Sekretaris & Humas',
    filter_ops: 'Acara, Keamanan & Lainnya',
    detail_cta: 'Detail →',
    eyebrow_contact: '06. Mari Terhubung',
    title_contact: 'Hubungi Saya',
    sub_contact: 'Terbuka untuk diskusi proyek kearsipan, perancangan sistem informasi sederhana, kolaborasi kegiatan, maupun peluang magang.',
    contact_info_title: 'Informasi Kontak',
    btn_copy: 'Salin',
    label_loc: 'Domisili',
    btn_send_email: 'Kirim Email',
    form_title: 'Kirim Pesan Cepat',
    form_name: 'Nama Anda',
    form_email: 'Email Anda',
    form_msg: 'Pesan',
    form_submit: 'Kirim Pesan via Email',
    placeholder_name: 'Masukkan nama Anda',
    placeholder_email: 'nama@email.com',
    placeholder_msg: 'Tuliskan pesan atau ajakan kolaborasi...',
    toast_copied: 'Berhasil disalin ke clipboard!',
    toast_mail: 'Membuka aplikasi email Anda...',
    footer_text: 'D4 Kearsipan dan Informasi Digital, Universitas Airlangga.',
    typing_roles: [
      'Mahasiswa D4 Kearsipan & Informasi Digital',
      'Ketua Himpunan Mahasiswa (2026)',
      'Pengelola Arsip & Dokumentasi Teknis',
      'Peminat Perancangan Sistem Informasi'
    ]
  },
  en: {
    nav_about: 'About',
    nav_projects: 'Projects',
    nav_skills: 'Skills',
    nav_exp: 'Experience',
    nav_committee: 'Committees',
    nav_contact: 'Contact',
    hero_badge: 'Archive & Digital Information Student • UNAIR',
    hero_desc: 'Adaptable Archive and Digital Information student with a strong passion for structured writing, technical documentation, and information system design. Combines proven leadership experience as Student Association Chairman with a keen eye for detail to deliver clear, well-organized documentation and digital archiving solutions.',
    btn_view_projects: 'View Projects',
    btn_contact: 'Contact Me',
    card_degree: 'Applied Bachelor',
    card_focus_label: 'Core Focus',
    tag_1: 'Digital Archives',
    tag_2: 'Metadata & Retention',
    tag_3: 'Info Systems',
    card_major_label: 'Major',
    card_major_val: 'Archival & Digital Information',
    card_intern: 'Open to Intern',
    stat_members: 'Committee Members Led',
    stat_programs: 'Major Work Programs',
    stat_participants: 'Participants Reached',
    stat_committees: 'Committee Experiences',
    eyebrow_about: '01. Profile & Academic',
    title_about: 'About Me & Education',
    sub_about: 'My academic background, focus areas, and educational journey.',
    about_card_title: 'Profile Summary',
    about_p1: 'I am an Archive and Digital Information student at Universitas Airlangga (GPA 3.52/4.00) focusing on structured writing, technical documentation, and basic information system design and development.',
    about_p2: 'Through active roles as Chairman of the Student Association, staff at BEM Faculty of Vocational Studies, and Person in Charge across major campus events, I am experienced in team coordination, official administration, and structured problem solving.',
    edu_card_title: 'Education',
    edu1_period: 'Aug 2024 – Present',
    edu1_desc: 'Archive and Digital Information — GPA: 3.52/4.00 • Surabaya, Indonesia',
    edu2_period: 'Jun 2021 – May 2024',
    edu2_desc: 'Math and Science • Demak, Indonesia',
    eyebrow_projects: '02. Projects & Practicum',
    title_projects: 'Digital Archiving & Information System Design Projects',
    sub_projects: 'Filter by category or click any card to inspect the design workflow and key takeaways.',
    pfilter_all: 'All',
    pfilter_system: 'Information Systems',
    pfilter_archive: 'Digital Archives',
    pfilter_course: 'Coursework',
    modal_workflow_label: 'Workflow & Key Takeaways',
    modal_open_doc: 'View Project Documentation ↗',
    eyebrow_skills: '03. Competencies',
    title_skills: 'Core Skills',
    sub_skills: 'A blend of technical hard skills in digital archiving and strong interpersonal soft skills.',
    hard_skills_title: 'Hard Skills',
    soft_skills_title: 'Soft Skills',
    eyebrow_exp: '04. Track Record',
    title_exp: 'Organization & Internship Experience',
    sub_exp: 'Leadership, secretarial administration, socio-political studies, and field internship in public archives.',
    eyebrow_comm: '05. Campus Activities',
    title_comm: 'Committees & Other Experiences',
    sub_comm: 'Click any card to view detailed roles and responsibilities.',
    filter_all: 'All (15)',
    filter_lead: 'PIC & Steering',
    filter_admin: 'Secretary & PR',
    filter_ops: 'Events, Security & Other',
    detail_cta: 'Details →',
    eyebrow_contact: '06. Get in Touch',
    title_contact: 'Contact Me',
    sub_contact: 'Open to discussions on digital archiving projects, basic information system design, collaborations, or internship opportunities.',
    contact_info_title: 'Contact Information',
    btn_copy: 'Copy',
    label_loc: 'Location',
    btn_send_email: 'Send Email',
    form_title: 'Send a Quick Message',
    form_name: 'Your Name',
    form_email: 'Your Email',
    form_msg: 'Message',
    form_submit: 'Send via Email App',
    placeholder_name: 'Enter your name',
    placeholder_email: 'name@email.com',
    placeholder_msg: 'Write your message or collaboration idea...',
    toast_copied: 'Copied to clipboard!',
    toast_mail: 'Opening your email app...',
    footer_text: 'Archive and Digital Information, Universitas Airlangga.',
    typing_roles: [
      'Archive & Digital Information Student',
      'Student Association Chairman (2026)',
      'Digital Archiving & Documentation',
      'Information System Design Enthusiast'
    ]
  }
};

const projectsData = [
  {
    cat: 'system',
    image: 'images/hmkid store.png', 
    coverClass: 'project-cover-sys',
    icon: '🛒',
    badge: { id: 'Sistem Informasi', en: 'Information Systems' },
    type: { id: 'Perancangan Sistem Informasi Sederhana', en: 'Simple Information System Design' },
    title: {
      id: 'Website E-Commerce HMKID UNAIR',
      en: 'HMKID UNAIR E-Commerce Website (HMKID Store)'
    },
    desc: {
      id: 'Merancang sistem informasi sederhana yang memuat pencatatan transaksi dengan minimal dua peran (role) di dalam sistem. Website bernama HMKID Store ini merupakan sistem informasi e-commerce milik HMKID UNAIR yang dikelola oleh bidang Ekonomi Kreatif.',
      en: 'Designed a simple information system supporting transaction recording with at least two user roles. Named HMKID Store, this e-commerce system belongs to HMKID UNAIR and is managed by the Creative Economy division.'
    },
    tools: 'ERD • XAMPP • VS Code • PHP',
    link: 'https://drive.google.com/drive/folders/1a_Y1SDyFgWYoqqVhqUr0LBJdq-2ZaIzT?usp=drive_link',
    highlights: {
      id: [
        'Merancang alur kerja sistem, fitur-fitur yang akan dibuat, serta desain antarmuka pengguna (UI/UX).',
        'Membuat ERD menggunakan PowerDesigner sebagai fondasi basis data (database), lalu mengimpor PDM dari ERD tersebut ke phpMyAdmin dan mengisi data pada setiap tabel.',
        'Menghubungkan basis data dengan berkas PHP menggunakan VS Code, membuat berkas PHP sesuai kebutuhan sistem, dan menjalankan website di localhost menggunakan XAMPP.'
      ],
      en: [
        'Designed the system workflow, core features, and user interface/experience (UI/UX).',
        'Built the ERD in PowerDesigner as the database foundation, then imported the PDM into phpMyAdmin and populated each table.',
        'Connected the database with PHP files in VS Code, developed the required PHP modules, and ran the website locally using XAMPP.'
      ]
    }
  },
  {
    cat: 'system',
    image: 'images/planigo.png',
    coverClass: 'project-cover-crs',
    icon: '✈️',
    badge: { id: 'Sistem Informasi', en: 'Information Systems' },
    type: { id: 'Perancangan Bisnis Berbasis Informasi', en: 'Information-Based Business Design' },
    title: {
      id: 'Planigo (Website Travel Planner dan Itinerary Maker)',
      en: 'Planigo (Travel Planner & Itinerary Maker Website)'
    },
    desc: {
      id: 'Merancang sistem informasi berbasis website sebagai produk nyata (actual product) dari konsep bisnis yang dikembangkan oleh kelompok kami. Website bernama Planigo (akronim dari Plan Your Trip, Ready to Go) ini menyediakan fitur interaktif serta basis data informasi destinasi wisata, penginapan, kuliner, hingga mobilitas.',
      en: 'Designed a web-based information system as the actual product of our team’s business concept. Planigo (Plan Your Trip, Ready to Go) provides interactive features and a database of travel destinations, accommodations, culinary spots, and mobility options.'
    },
    tools: 'ERD • XAMPP • VS Code • Canva • IDCloudHost',
    link: 'https://drive.google.com/file/d/1ijoXFss3qb_ctjSVd4tAPdF6b_cdeL79/view?usp=drive_link',
    highlights: {
      id: [
        'Merancang alur kerja sistem, fitur-fitur yang akan dikembangkan, serta desain antarmuka pengguna (UI/UX).',
        'Membuat ERD dengan bantuan PowerDesigner untuk menyusun kerangka basis data, lalu mengimpornya dalam bentuk PDM ke phpMyAdmin dan memasukkan baris data ke setiap tabel.',
        'Menghubungkan basis data ke berkas PHP menggunakan VS Code, mengembangkan berkas PHP sesuai kebutuhan sistem, serta menjalankan website secara lokal (localhost) menggunakan XAMPP.'
      ],
      en: [
        'Designed the system workflow, feature roadmap, and user interface/experience (UI/UX).',
        'Built the ERD using PowerDesigner to structure the database schema, imported it as a PDM into phpMyAdmin, and populated data across tables.',
        'Connected the database to PHP files in VS Code, developed the required backend logic, and tested the website locally using XAMPP.'
      ]
    }
  },
  {
    cat: 'system',
    image: 'images/profile hmkid ua.png',
    coverClass: 'project-cover-sys',
    icon: '🌐',
    badge: { id: 'Sistem Informasi', en: 'Information Systems' },
    type: { id: 'Perancangan UI/UX Sistem Informasi Sederhana', en: 'Simple Information System UI/UX Design' },
    title: {
      id: 'Website Profil HMKID UNAIR Kabinet Sinergi Aksi',
      en: 'HMKID UNAIR Profile Website — Sinergi Aksi Cabinet'
    },
    desc: {
      id: 'Merancang desain antarmuka dan alur kerja sistem (UI/UX) untuk website profil HMKID UNAIR Kabinet Sinergi Aksi menggunakan HTML, CSS, dan JavaScript.',
      en: 'Designed the user interface and system workflow (UI/UX) for the HMKID UNAIR Sinergi Aksi Cabinet profile website using HTML, CSS, and JavaScript.'
    },
    tools: 'VS Code • Canva • Microsoft Edge',
    link: 'https://drive.google.com/drive/folders/1v_3Q5DtaoNyXBiOlCqKLERGe7VEyeW0I?usp=drive_link',
    highlights: {
      id: [
        'Merancang desain antarmuka pengguna (UI) menggunakan Canva serta menyusun alur kerja sistem.',
        'Membuat berkas HTML, CSS, dan JavaScript sesuai kebutuhan sistem.',
        'Membuka berkas HTML melalui Microsoft Edge untuk meninjau pratinjau (preview) tampilan website.'
      ],
      en: [
        'Designed the user interface (UI) using Canva and outlined the system workflow.',
        'Built HTML, CSS, and JavaScript files according to the website requirements.',
        'Previewed and reviewed the rendered HTML pages using Microsoft Edge.'
      ]
    }
  },
  {
    cat: 'archive',
    image: 'images/preservasi arsip digital.png',
    coverClass: 'project-cover-arc',
    icon: '📜',
    badge: { id: 'Arsip Digital', en: 'Digital Archives' },
    type: { id: 'Preservasi Arsip Digital', en: 'Digital Archive Preservation' },
    title: {
      id: 'Restorasi Visual Dokumen Kuno (Manuskrip Lontar)',
      en: 'Visual Restoration of Ancient Documents (Lontar Manuscript)'
    },
    desc: {
      id: 'Proyek ini berfokus pada proses restorasi citra digital manuskrip lontar menggunakan perangkat lunak Fiji (ImageJ) sebagai bagian dari upaya preservasi arsip digital.',
      en: 'This project focuses on the digital image restoration of lontar manuscripts using Fiji (ImageJ) software as part of digital archive preservation efforts.'
    },
    tools: 'Fiji (ImageJ)',
    link: 'https://drive.google.com/drive/folders/16n8hS_Odo8WlCBffkuQaFVuX2giGGOG8?usp=drive_link',
    highlights: {
      id: [
        'Menginput berkas digital manuskrip lontar satu per satu untuk setiap halaman dan mengonversi gambar ke format 8-bit.',
        'Menjalankan fitur pengolahan citra secara kondisional sesuai dengan kondisi masing-masing dokumen.',
        'Menyimpan hasil restorasi dan membandingkannya dengan kondisi dokumen sebelum direstorasi.'
      ],
      en: [
        'Imported digital lontar manuscript files page by page and converted images into 8-bit format.',
        'Applied conditional image processing adjustments tailored to the condition of each document.',
        'Saved the restored outputs and compared them against the original pre-restoration condition.'
      ]
    }
  }
];

const skillsData = {
  hard: {
    id: [
      'Riset Akademik & Pengumpulan Data',
      'Pengarsipan Digital & Manajemen Informasi',
      'Microsoft Office (Word, Excel, PowerPoint)',
      'Desain Grafis Dasar (Canva, CorelDraw)',
      'Perancangan & Pengembangan Sistem Informasi Dasar'
    ],
    en: [
      'Academic Research and Data Collection',
      'Digital Archiving and Information Management',
      'Microsoft Office (Word, Excel, PowerPoint)',
      'Basic Graphic Design (Canva, CorelDraw)',
      'Basic Information System Design and Development'
    ]
  },
  soft: {
    id: [
      'Kepemimpinan',
      'Komunikasi',
      'Kolaborasi Tim',
      'Manajemen Waktu',
      'Ketelitian',
      'Pemecahan Masalah',
      'Adaptabilitas'
    ],
    en: [
      'Leadership',
      'Communication',
      'Team Collaboration',
      'Time Management',
      'Attention to Detail',
      'Problem Solving',
      'Adaptability'
    ]
  }
};

const orgAndInternships = [
  {
    org: 'Himpunan Mahasiswa Kearsipan dan Informasi Digital',
    role: { id: 'Ketua Himpunan', en: 'Chairman' },
    date: { id: 'Jan 2026 – Des 2026', en: 'Jan 2026 – Dec 2026' },
    dotClass: 'dot-purple',
    bullets: {
      id: [
        'Memimpin pengurus eksekutif yang terdiri dari 60+ anggota untuk merencanakan dan melaksanakan 8 program kerja utama jurusan dengan jangkauan lebih dari 500 peserta.',
        'Menjadi perwakilan dan juru bicara utama dalam diskusi bersama fakultas, pimpinan program studi, dan mitra eksternal.'
      ],
      en: [
        'Led an executive committee of 60+ members to plan and execute 8 major departmental work programs, reaching over 500 participants.',
        'Served as the primary representative and spokesperson in discussions with faculty, department heads, and external partners.'
      ]
    }
  },
  {
    org: 'Badan Eksekutif Mahasiswa Fakultas Vokasi Universitas Airlangga',
    role: { id: 'Staf Kementerian Sosial dan Politik', en: 'Staff of the Ministry of Social and Political Affairs' },
    date: { id: 'Jan 2025 – Des 2026', en: 'Jan 2025 – Dec 2026' },
    dotClass: 'dot-teal',
    bullets: {
      id: [
        'Melaksanakan kajian terhadap isu-isu sosial dan politik terkini di Indonesia.'
      ],
      en: [
        'Carried out studies on socio-political issues in Indonesia.'
      ]
    }
  },
  {
    org: 'Airlangga University Bidikmisi Organization (AUBMO)',
    role: { id: 'Staf Kementerian Administrasi dan Kesekretariatan', en: 'Staff of the Ministry of Administration and Secretariat' },
    date: { id: 'Mei 2025 – Feb 2026', en: 'May 2025 – Feb 2026' },
    dotClass: 'dot-purple',
    bullets: {
      id: [
        'Menyusun dan mengelola proposal organisasi, surat-menyurat resmi, serta laporan pertanggungjawaban (LPJ).',
        'Mencatat dan mengarsipkan notulensi rapat serta berita acara kegiatan untuk menjamin akurasi dokumentasi administrasi.'
      ],
      en: [
        'Drafted and managed organizational proposals, official correspondence, and accountability reports (LPJ).',
        'Recorded and archived meeting and event minutes to ensure accurate administrative documentation.'
      ]
    }
  },
  {
    org: 'Magang SIKN FKMSA Jawa Timur',
    role: { id: 'Peserta Magang — Dinas Perpustakaan dan Kearsipan Kabupaten Demak', en: 'Intern — Dinas Perpustakaan dan Kearsipan Kabupaten Demak' },
    date: { id: 'Jan 2025', en: 'Jan 2025' },
    dotClass: 'dot-teal',
    bullets: {
      id: [
        'Melaksanakan kegiatan magang di Dinas Perpustakaan dan Kearsipan Kabupaten Demak.'
      ],
      en: [
        'Served as an intern at Dinas Perpustakaan dan Kearsipan Kabupaten Demak.'
      ]
    }
  }
];

const committees = [
  {
    cat: 'lead',
    badge: { id: 'Kepanitiaan', en: 'Committee' },
    title: 'ARCAFEST 2026',
    role: { id: 'Penanggung Jawab (Person in Charge)', en: 'Person in Charge' },
    date: { id: 'Sep 2026 – Nov 2026', en: 'Sep – Nov 2026' },
    summary: {
      id: 'Mengawasi 6 divisi (30+ panitia) untuk festival dengan 120+ peserta.',
      en: 'Oversaw 6 divisions (30+ members) delivering a festival for 120+ attendees.'
    },
    bullets: {
      id: [
        'Mengawasi perencanaan dan pelaksanaan secara menyeluruh di 6 divisi yang terdiri dari 30+ panitia untuk menyelenggarakan festival tepat waktu dan sesuai anggaran.',
        'Mengambil keputusan operasional utama serta menyelesaikan kendala di lapangan selama hari pelaksanaan guna memastikan kelancaran acara bagi 120+ peserta.'
      ],
      en: [
        'Oversaw end-to-end planning and execution across 6 divisions comprising 30+ committee members to deliver the festival on schedule and within budget.',
        'Made key operational decisions and resolved on-site bottlenecks during event days to ensure a smooth experience for 120+ attendees.'
      ]
    }
  },
  {
    cat: 'lead',
    badge: { id: 'Kepanitiaan', en: 'Committee' },
    title: 'Archiviesto 2026',
    role: { id: 'Panitia Pengarah (Steering Committee)', en: 'Steering Committee' },
    date: { id: 'Jul 2026 – Sep 2026', en: 'July – Sep 2026' },
    summary: {
      id: 'Memberikan arahan strategis dan pendampingan bagi panitia pelaksana.',
      en: 'Provided strategic guidance and advisory support to the Event Committee.'
    },
    bullets: {
      id: [
        'Memberikan arahan strategis dan dukungan kepada panitia pelaksana kegiatan.',
        'Berperan sebagai tim penasihat dalam menyelesaikan berbagai permasalahan terkait pelaksanaan acara.'
      ],
      en: [
        'Responsible for providing strategic guidance and support to the Event Committee.',
        'Served as an advisory body in resolving event-related issues.'
      ]
    }
  },
  {
    cat: 'lead',
    badge: { id: 'Kepanitiaan', en: 'Committee' },
    title: 'AIRLC 6.0 (National Conference)',
    role: { id: 'Penanggung Jawab (Person in Charge)', en: 'Person in Charge' },
    date: { id: 'Jun 2026 – Agu 2026', en: 'June – Aug 2026' },
    summary: {
      id: 'Mengarahkan konferensi nasional bagi 90+ peserta dari 10+ institusi.',
      en: 'Directed a national conference with 90+ participants from 10+ institutions.'
    },
    bullets: {
      id: [
        'Mengarahkan persiapan dan pelaksanaan konferensi tingkat nasional yang dihadiri oleh 90+ peserta dari 10+ institusi/perguruan tinggi.'
      ],
      en: [
        'Directed the preparation and execution of a national-level conference attended by 90+ participants from 10+ institutions/universities.'
      ]
    }
  },
  {
    cat: 'lead',
    badge: { id: 'Kepanitiaan', en: 'Committee' },
    title: 'AKSARA 2026 (Community Service)',
    role: { id: 'Penanggung Jawab (Person in Charge)', en: 'Person in Charge' },
    date: { id: 'Mei 2026 – Jul 2026', en: 'May – July 2026' },
    summary: {
      id: 'Memimpin 30 panitia pengabdian masyarakat untuk 100+ warga Desa Tambaksari.',
      en: 'Led 30 committee members in community service benefiting 100+ residents.'
    },
    bullets: {
      id: [
        'Memimpin 30 anggota panitia dalam merencanakan dan melaksanakan program pengabdian masyarakat di Desa Tambaksari, Pasuruan, yang memberikan manfaat bagi 100+ warga setempat.',
        'Berkoordinasi langsung dengan tokoh masyarakat dan pemangku kepentingan untuk menyelaraskan kegiatan dengan kebutuhan lokal, diikuti evaluasi dampak pascakegiatan secara terstruktur.'
      ],
      en: [
        'Led 30 member committee in planning and executing community service programs in Desa Tambaksari Pasuruan benefiting 100+ local residents.',
        'Coordinated directly with community leaders and stakeholders to align program activities with local needs, followed by a structured post-event impact evaluation.'
      ]
    }
  },
  {
    cat: 'lead',
    badge: { id: 'Kepanitiaan', en: 'Committee' },
    title: 'Kidspiration Talks 2.0',
    role: { id: 'Penanggung Jawab (Person in Charge)', en: 'Person in Charge' },
    date: { id: 'Apr 2026 – Mei 2026', en: 'April – May 2026' },
    summary: {
      id: 'Mengelola lini masa, sumber daya, dan alur talk show bagi 100+ peserta.',
      en: 'Managed timelines, resources, and flow for a talk show with 100+ participants.'
    },
    bullets: {
      id: [
        'Mengelola lini masa proyek, alokasi sumber daya, dan delegasi tugas di seluruh tahapan talk show yang melibatkan 100+ peserta.',
        'Mengawasi gladi resik, alur acara, dan pelaporan pascakegiatan untuk memastikan seluruh tujuan tercapai dan terdokumentasi bagi pelaksanaan berikutnya.'
      ],
      en: [
        'Managed project timelines, resource allocation, and task delegation across all stages of the talk show, engaging 100+ participants.',
        'Supervised rehearsals, event flow, and post-event reporting to ensure all objectives were met and documented for future editions.'
      ]
    }
  },
  {
    cat: 'ops',
    badge: { id: 'Kepanitiaan', en: 'Committee' },
    title: 'Archiviesto 2025',
    role: { id: 'Divisi Acara', en: 'Event Division' },
    date: { id: 'Jul 2025 – Okt 2025', en: 'July – Oct 2025' },
    summary: {
      id: 'Mengembangkan dan mengeksekusi konsep acara sesuai rencana.',
      en: 'Developed and executed event concepts according to plan.'
    },
    bullets: {
      id: [
        'Mengembangkan dan mengeksekusi konsep acara yang dirancang oleh ketua pelaksana.',
        'Memastikan seluruh rangkaian acara berjalan sesuai rencana.'
      ],
      en: [
        'Executed and developed event concepts designed by the chief executive.',
        'Ensured that the event ran according to plan.'
      ]
    }
  },
  {
    cat: 'admin',
    badge: { id: 'Kepanitiaan', en: 'Committee' },
    title: 'Vocational Aspiration Stage (VAS) 2.0 2025',
    role: { id: 'Sekretaris', en: 'Secretary' },
    date: { id: 'Agu 2025 – Sep 2025', en: 'Aug – Sep 2025' },
    summary: {
      id: 'Menyusun proposal, surat resmi, LPJ, notulensi, dan daftar hadir.',
      en: 'Prepared proposals, official letters, LPJ, meeting minutes, and attendance lists.'
    },
    bullets: {
      id: [
        'Menyusun proposal, surat-menyurat resmi, dan laporan pertanggungjawaban (LPJ).',
        'Mencatat notulensi rapat dan daftar hadir selama pertemuan berlangsung.'
      ],
      en: [
        'Made proposals, correspondence, and accountability reports.',
        'Recorded meeting minutes and the attendance list during the meetings.'
      ]
    }
  },
  {
    cat: 'admin',
    badge: { id: 'Kepanitiaan', en: 'Committee' },
    title: 'Social Action Pengmas AUBMO (SAPA) 2025',
    role: { id: 'Divisi Humas & Perizinan', en: 'Public Relations and Licensing Division' },
    date: { id: 'Jun 2025 – Agu 2025', en: 'Jun – Aug 2025' },
    summary: {
      id: 'Menjadi narahubung pihak eksternal dan promosi donasi media sosial.',
      en: 'Served as external liaison and promoted donation campaigns on social media.'
    },
    bullets: {
      id: [
        'Menjadi narahubung (liaison) antara panitia dengan pihak eksternal.',
        'Mempromosikan kampanye donasi terbuka melalui media sosial.'
      ],
      en: [
        'Served as liaison with external parties.',
        'Promoted open donation campaigns through social media.'
      ]
    }
  },
  {
    cat: 'ops',
    badge: { id: 'Kepanitiaan', en: 'Committee' },
    title: 'Laskar Vokasi 2025',
    role: { id: 'Divisi Keamanan & Perizinan', en: 'Security and Licensing Division' },
    date: { id: 'Jun 2025 – Agu 2025', en: 'Jun – Aug 2025' },
    summary: {
      id: 'Menjaga keamanan, ketertiban, serta akses lokasi selama acara.',
      en: 'Ensured safety, order, and monitored venue access during the event.'
    },
    bullets: {
      id: [
        'Menjaga keamanan dan ketertiban seluruh rangkaian kegiatan acara.',
        'Memantau akses lokasi serta menerapkan protokol pengamanan untuk menjaga lingkungan acara tetap kondusif.'
      ],
      en: [
        'Ensured the safety and order of all event activities.',
        'Monitored venue access and implemented protocols to maintain a secure environment.'
      ]
    }
  },
  {
    cat: 'admin',
    badge: { id: 'Kepanitiaan', en: 'Committee' },
    title: 'Ekspedisi Vokasi Universitas Airlangga 2025',
    role: { id: 'Divisi Humas & Kesekretariatan', en: 'Public Relations and Secretarial Division' },
    date: { id: 'Apr 2025 – Mei 2025', en: 'Apr – May 2025' },
    summary: {
      id: 'Mengoordinasikan komunikasi pembicara tamu, mitra, dan panitia internal.',
      en: 'Coordinated communication between speakers, external partners, and committees.'
    },
    bullets: {
      id: [
        'Mengoordinasikan komunikasi antara pembicara tamu, mitra eksternal, dan panitia internal guna memastikan kelancaran pelaksanaan acara.'
      ],
      en: [
        'Coordinated communication between guest speakers, external partners, and internal committee members to ensure seamless event execution.'
      ]
    }
  },
  {
    cat: 'admin',
    badge: { id: 'Kepanitiaan', en: 'Committee' },
    title: 'Upgrading TEA 2024',
    role: { id: 'Sekretaris', en: 'Secretary' },
    date: { id: 'Nov 2024', en: 'November 2024' },
    summary: {
      id: 'Menyusun proposal, surat, LPJ, notulensi, dan berita acara kegiatan.',
      en: 'Drafted proposals, correspondence, LPJ, meeting and event minutes.'
    },
    bullets: {
      id: [
        'Menyusun proposal, surat-menyurat, dan laporan pertanggungjawaban (LPJ).',
        'Mencatat notulensi rapat serta berita acara kegiatan.'
      ],
      en: [
        'Drafted proposals, correspondence, and accountability reports.',
        'Recorded meeting minutes and event minutes.'
      ]
    }
  },
  {
    cat: 'admin',
    badge: { id: 'Kepanitiaan', en: 'Committee' },
    title: 'Harmony Night TEA 2024',
    role: { id: 'Divisi Kesekretariatan', en: 'Secretarial Division' },
    date: { id: 'Okt 2024', en: 'October 2024' },
    summary: {
      id: 'Membuat formulir RSVP dan mencatat kehadiran peserta acara.',
      en: 'Created RSVP forms and recorded attendance of each participant.'
    },
    bullets: {
      id: [
        'Membuat formulir RSVP dan mencatat kehadiran setiap peserta acara.'
      ],
      en: [
        'Created RSVPs and recorded the attendance of each event participant.'
      ]
    }
  },
  {
    cat: 'ops',
    badge: { id: 'Lainnya', en: 'Other' },
    title: 'Speaker – PSDM Goes to School Vol. 3',
    role: { id: 'Pembicara / Narasumber', en: 'Speaker' },
    date: { id: 'Okt 2026', en: 'Oct 2026' },
    summary: {
      id: 'Membawakan sesi Kepemimpinan & Personal Branding di SMA 17 Agustus 1945 Surabaya.',
      en: 'Delivered Leadership & Personal Branding session at SMA 17 Agustus 1945 Surabaya.'
    },
    bullets: {
      id: [
        'Membawakan sesi materi mengenai Kepemimpinan dan Pengembangan Personal Branding di SMA 17 Agustus 1945 Surabaya.'
      ],
      en: [
        'Delivered a session on Leadership and Personal Branding Development at SMA 17 Agustus 1945 Surabaya.'
      ]
    }
  },
  {
    cat: 'ops',
    badge: { id: 'Pelatihan', en: 'Training' },
    title: 'LKMM-TD Fakultas Vokasi Tahun 2025',
    role: { id: 'Peserta Lulus', en: 'Graduate Participant' },
    date: { id: 'Mei 2025', en: 'May 2025' },
    summary: {
      id: 'Menyelesaikan Latihan Keterampilan Manajemen Mahasiswa Tingkat Dasar.',
      en: 'Completed Basic Student Management Skills Training.'
    },
    bullets: {
      id: [
        'Menyelesaikan Latihan Keterampilan Manajemen Mahasiswa Tingkat Dasar (LKMM-TD) dengan baik.'
      ],
      en: [
        'Successfully completed the Basic Student Management Skills Training.'
      ]
    }
  },
  {
    cat: 'ops',
    badge: { id: 'Magang Organisasi', en: 'Org Internship' },
    title: 'Try an Experience with AUBMO',
    role: { id: 'Staf Magang Administrasi & Kesekretariatan', en: 'Internship Staff of Administration & Secretariat' },
    date: { id: 'Sep 2024 – Des 2024', en: 'Sep – Dec 2024' },
    summary: {
      id: 'Staf magang Kementerian Administrasi dan Kesekretariatan AUBMO.',
      en: 'Internship staff of the Ministry of Administration and Secretariat.'
    },
    bullets: {
      id: [
        'Staf Magang Kementerian Administrasi dan Kesekretariatan.'
      ],
      en: [
        'Internship Staff of the Ministry of Administration and Secretariat.'
      ]
    }
  }
];

function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  const list = currentProjectFilter === 'all' ? projectsData : projectsData.filter(p => p.cat === currentProjectFilter);
  grid.innerHTML = list.map((p) => {
    const realIdx = projectsData.indexOf(p);
    return `
      <article class="project-card" data-pidx="${realIdx}" tabindex="0">
        <div class="project-cover ${p.coverClass}">
          ${p.image
            ? `<img src="${p.image}" alt="${p.title[currentLang]}" class="project-cover-img" />`
            : `<span class="project-cover-icon">${p.icon}</span>`
          }
          <span class="project-cover-badge">${p.badge[currentLang]}</span>
        </div>
        <div class="project-body">
          <div class="project-type">${p.type[currentLang]}</div>
          <h3>${p.title[currentLang]}</h3>
          <p>${p.desc[currentLang]}</p>
          <div class="project-meta-row">
            <span>${p.tools}</span>
            <span class="detail-link">${i18n[currentLang].detail_cta}</span>
          </div>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => openProjectModal(Number(card.dataset.pidx)));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProjectModal(Number(card.dataset.pidx));
      }
    });
  });
}

function renderDynamicSections() {
  renderProjects();

  const hardEl = document.getElementById('hardSkillsList');
  const softEl = document.getElementById('softSkillsList');
  hardEl.innerHTML = skillsData.hard[currentLang].map(s => `<span class="skill-pill">${s}</span>`).join('');
  softEl.innerHTML = skillsData.soft[currentLang].map(s => `<span class="skill-pill">${s}</span>`).join('');

  // Render Alternating Vertical Timeline for Organizations & Internship
  const expEl = document.getElementById('orgInternshipList');
  expEl.innerHTML = orgAndInternships.map((item, idx) => {
    const alignClass = idx % 2 === 0 ? 'meta-left' : 'meta-right';
    return `
      <div class="timeline-row ${alignClass} ${item.dotClass} reveal visible">
        <span class="timeline-dot"></span>
        <div class="timeline-meta">
          <span class="timeline-period-badge">${item.date[currentLang]}</span>
          <h3>${item.role[currentLang]}</h3>
          <div class="timeline-org">${item.org}</div>
        </div>
        <article class="timeline-card">
          <ul class="exp-bullets">
            ${item.bullets[currentLang].map(b => `<li>${b}</li>`).join('')}
          </ul>
        </article>
      </div>
    `;
  }).join('');

  renderCommittees();
}

function renderCommittees() {
  const grid = document.getElementById('committeeGrid');
  const list = currentFilter === 'all' ? committees : committees.filter(c => c.cat === currentFilter);
  grid.innerHTML = list.map((item) => {
    const realIdx = committees.indexOf(item);
    return `
      <article class="committee-card" data-idx="${realIdx}" tabindex="0">
        <div>
          <span class="chip ${item.cat === 'ops' ? 'chip-teal' : ''}">${item.badge[currentLang]}</span>
          <h4>${item.title}</h4>
          <div class="committee-role">${item.role[currentLang]}</div>
          <p class="committee-summary">${item.summary[currentLang]}</p>
        </div>
        <div class="card-footer-row">
          <span>${item.date[currentLang]}</span>
          <span class="detail-link">${i18n[currentLang].detail_cta}</span>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('.committee-card').forEach(card => {
    card.addEventListener('click', () => openModal(Number(card.dataset.idx)));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(Number(card.dataset.idx));
      }
    });
  });
}

function applyLanguage(lang, animate = true) {
  currentLang = lang;
  localStorage.setItem('portfolio_lang', lang);
  document.documentElement.lang = lang;
  document.getElementById('langSwitch').setAttribute('data-lang', lang);

  const main = document.getElementById('mainContent');
  const updateTexts = () => {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (i18n[lang][key] !== undefined) {
        el.textContent = i18n[lang][key];
      }
    });
    document.getElementById('senderName').placeholder = i18n[lang].placeholder_name;
    document.getElementById('senderEmail').placeholder = i18n[lang].placeholder_email;
    document.getElementById('senderMsg').placeholder = i18n[lang].placeholder_msg;
    renderDynamicSections();
    restartTyping();
  };

  if (animate) {
    main.classList.add('switching');
    setTimeout(() => {
      updateTexts();
      main.classList.remove('switching');
    }, 160);
  } else {
    updateTexts();
  }
}

// Typing effect
let typingTimer = null;
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function restartTyping() {
  clearTimeout(typingTimer);
  roleIndex = 0;
  charIndex = 0;
  deleting = false;
  typeLoop();
}

function typeLoop() {
  const roles = i18n[currentLang].typing_roles;
  const current = roles[roleIndex % roles.length];
  const el = document.getElementById('typingText');

  if (!deleting) {
    el.textContent = current.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) {
      deleting = true;
      typingTimer = setTimeout(typeLoop, 1800);
      return;
    }
  } else {
    el.textContent = current.substring(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  typingTimer = setTimeout(typeLoop, deleting ? 32 : 58);
}

// Modal (shared for Committees & Projects)
const modal = document.getElementById('detailModal');
function openModal(idx) {
  const item = committees[idx];
  if (!item) return;
  document.getElementById('modalBadge').textContent = item.badge[currentLang];
  document.getElementById('modalTitle').textContent = item.title;
  document.getElementById('modalRole').textContent = item.role[currentLang];
  document.getElementById('modalDate').textContent = item.date[currentLang];
  document.getElementById('modalDesc').style.display = 'none';
  document.getElementById('modalSubtitle').style.display = 'none';
  document.getElementById('modalBullets').innerHTML = item.bullets[currentLang].map(b => `<li>${b}</li>`).join('');
  const actionsEl = document.getElementById('modalActions');
  if (actionsEl) actionsEl.style.display = 'none';
  modal.classList.add('open');
}

function openProjectModal(idx) {
  const p = projectsData[idx];
  if (!p) return;
  document.getElementById('modalBadge').textContent = p.badge[currentLang];
  document.getElementById('modalTitle').textContent = p.title[currentLang];
  document.getElementById('modalRole').textContent = p.type[currentLang];
  document.getElementById('modalDate').textContent = p.tools;
  const descEl = document.getElementById('modalDesc');
  descEl.textContent = p.desc[currentLang];
  descEl.style.display = 'block';
  const subEl = document.getElementById('modalSubtitle');
  subEl.textContent = i18n[currentLang].modal_workflow_label;
  subEl.style.display = 'block';
  document.getElementById('modalBullets').innerHTML = p.highlights[currentLang].map(h => `<li>${h}</li>`).join('');
  const actionsEl = document.getElementById('modalActions');
  const linkEl = document.getElementById('modalLink');
  if (actionsEl && linkEl) {
    if (p.link) {
      linkEl.href = p.link;
      linkEl.textContent = i18n[currentLang].modal_open_doc;
      actionsEl.style.display = 'block';
    } else {
      actionsEl.style.display = 'none';
    }
  }
  modal.classList.add('open');
}

document.getElementById('modalClose').addEventListener('click', () => modal.classList.remove('open'));
modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') modal.classList.remove('open'); });

// Toast
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

// Copy buttons
document.querySelectorAll('.copy-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    navigator.clipboard.writeText(btn.dataset.copy).then(() => {
      showToast(i18n[currentLang].toast_copied);
    });
  });
});

// Contact form
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('senderName').value.trim();
  const email = document.getElementById('senderEmail').value.trim();
  const msg = document.getElementById('senderMsg').value.trim();
  const subject = encodeURIComponent(`[Portofolio] Pesan dari ${name}`);
  const body = encodeURIComponent(`Halo Khoirun Ni'mah,\n\n${msg}\n\nSalam,\n${name} (${email})`);
  showToast(i18n[currentLang].toast_mail);
  window.location.href = `mailto:khoirun.nimah-2024@vokasi.unair.ac.id?subject=${subject}&body=${body}`;
});

// Language switch events
document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (btn.dataset.set !== currentLang) {
      applyLanguage(btn.dataset.set, true);
    }
  });
});

// Theme toggle
const savedTheme = localStorage.getItem('portfolio_theme') || 'dark';
document.documentElement.setAttribute('data-theme', savedTheme);
const themeToggle = document.getElementById('themeToggle');
themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
themeToggle.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('portfolio_theme', next);
  themeToggle.textContent = next === 'dark' ? '☀️' : '🌙';
});

// Mobile menu
const navLinks = document.getElementById('navLinks');
document.getElementById('mobileMenuBtn').addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// Project filter buttons
document.querySelectorAll('[data-pfilter]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-pfilter]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentProjectFilter = btn.dataset.pfilter;
    renderProjects();
  });
});

// Committee filter buttons
document.querySelectorAll('[data-filter]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderCommittees();
  });
});

// Scroll progress bar
window.addEventListener('scroll', () => {
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
  document.getElementById('scrollProgress').style.width = `${pct}%`;
});

// Reveal observer & animated counters
let countersStarted = false;
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      if (!countersStarted && entry.target.classList.contains('stats-strip')) {
        countersStarted = true;
        document.querySelectorAll('.stat-num').forEach(numEl => {
          const target = Number(numEl.dataset.target);
          const suffix = numEl.dataset.suffix || '';
          let current = 0;
          const step = Math.max(1, Math.ceil(target / 35));
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              numEl.textContent = target + suffix;
              clearInterval(timer);
            } else {
              numEl.textContent = current + suffix;
            }
          }, 26);
        });
      }
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Init
document.getElementById('yearNow').textContent = new Date().getFullYear();
applyLanguage(currentLang, false);
