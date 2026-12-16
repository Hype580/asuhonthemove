import NannyCard from './NannyCard';

const nannies = [
  {
    name: 'Siti Hajidahfaezah Binti Samsani',
    image: '/New_Nannies/Siti Hajidahfaezah Binti Samsani.jpg',
    background: {
      label: 'Background',
      items: ['Childcare']
    },
    education: {
      label: 'Education',
      value: 'Business in Business Administration'
    },
    experience: {
      label: 'Experience',
      value: ''
    },
    specialty: {
      label: 'Specialty',
      value: 'Montessori Education'
    },
    zoom: false
  },
  {
    name: 'Amal Amirah Binti Mohammad Asri',
    image: '/New_Nannies/Amal Amirah Binti Mohammad Asri.jpg',
    background: {
      label: 'Background',
      items: ['Midwifery']
    },
    education: {
      label: 'Education',
      value: 'Bachelor of Health in Midwifery'
    },
    experience: {
      label: 'Experience',
      value: ''
    },
    specialty: {
      label: 'Specialty',
      value: 'Newborn Care'
    },
    zoom: true,
    objectPosition: '50% 40%'
  },
  {
    name: 'Siti Nurezlynn Binti Haji Zulkiffli',
    image: '/New_Nannies/Siti Nurezlynn Binti Haji Zulkiffli.jpg',
    background: {
      label: 'Background',
      items: ['Nursing']
    },
    education: {
      label: 'Education',
      value: 'Bachelor of Health in Nursing'
    },
    experience: {
      label: 'Experience',
      value: 'Peadiatric Unit at Ripas Hospital'
    },
    specialty: {
      label: 'Specialty',
      value: 'Newborn & Childcare, Certified Pediatric First Aider'
    },
    zoom: true,
    zoomLevel: 1.1,
    objectPosition: '50% 30%'
  },
  {
    name: 'Nur Syifaa Syafiqah Binti Mukrin',
    image: '/New_Nannies/Nur Syifaa Syafiqah Binti Mukrin.jpg',
    background: {
      label: 'Background',
      items: ['Childcare', 'Business Management', 'Community Service']
    },
    education: {
      label: 'Education',
      value: 'Bachelor of Business Management UNISSA'
    },
    experience: {
      label: 'Experience',
      value: 'Volunteering through various community programme'
    },
    specialty: {
      label: 'Specialty',
      value: 'Reliable & Caring'
    },
    zoom: false,
  },
  {
    name: 'Erna Dynatasya Binti Duming',
    image: '/New_Nannies/Erna Dynatasya Binti Duming.jpg',
    background: {
      label: 'Background',
      items: ['Environmental Health']
    },
    education: {
      label: 'Education',
      value: 'Level 5 Diploma in Environmental Health'
    },
    experience: {
      label: 'Experience',
      value: 'Personal babysitter'
    },
    specialty: {
      label: 'Specialty',
      value: 'Committed & Reliable, Certified Pediatric First Aider'
    },
    zoom: true,
    zoomLevel: 1.1,
    objectPosition: '50% 50%'
  },
  {
    name: 'Qurratul\'Ain Syukriyah Binti Haji Shamsul Ariffin',
    image: '/New_Nannies/Qurratul\'Ain Syukriyah Binti Haji Shamsul Ariffin.jpg',
    background: {
      label: 'Background',
      items: ['Technician']
    },
    education: {
      label: 'Education',
      value: 'HNtec in Instrumentation and Control Engineering'
    },
    experience: {
      label: 'Experience',
      value: 'a mother'
    },
    specialty: {
      label: 'Specialty',
      value: 'Newborn Care'
    },
    zoom: false,
  },
  {
    name: 'Dayangku Hani Azimah binti Pengiran Haji Mohd Yussof',
    image: '/New_Nannies/Dayangku Hani Azimah binti Pengiran Haji Mohd Yussof.jpg',
    background: {
      label: 'Background',
      items: ['Childcare', 'Teacher']
    },
    education: {
      label: 'Education',
      value: 'Bachelor Degree of Science in Mathematics'
    },
    experience: {
      label: 'Experience',
      value: 'Primary Teacher'
    },
    specialty: {
      label: 'Specialty',
      value: 'An Educator'
    },
    zoom: false,
  },
  {
    name: 'Munirah Binti Madeli',
    image: '/New_Nannies/Munirah Binti Madeli.jpg',
    background: {
      label: 'Background',
      items: ['Teacher']
    },
    education: {
      label: 'Education',
      value: 'Bachelor Of Education in Islamic Studies with a Minor in Early Childhood Education'
    },
    experience: {
      label: 'Experience',
      value: 'Tuition Teacher'
    },
    specialty: {
      label: 'Specialty',
      value: 'Islamic & Early Childhood Education'
    },
    zoom: true,
    zoomLevel: 1.1,
    objectPosition: '50% 90%'
  },
  {
    name: 'Dk Nur Haziah Binti Pg Hassani',
    image: '/New_Nannies/Dk Nur Haziah Binti Pg Hassani.jpg',
    background: {
      label: 'Background',
      items: ['Nursing']
    },
    education: {
      label: 'Education',
      value: 'Bachelor of Health Science in Midwifery'
    },
    experience: {
      label: 'Experience',
      value: 'Midwife, CDC & SMARTER'
    },
    specialty: {
      label: 'Specialty',
      value: 'Special Needs Care & Nursing Support'
    },
    zoom: true,
    zoomLevel: 1.1,
    objectPosition: '50% 90%'
  },
  {
    name: 'Didi Iswanie Syahira',
    image: '/New_Nannies/Didi Iswanie Syahira.jpg',
    background: {
      label: 'Background',
      items: ["Caregiver's Assistant"]
    },
    education: {
      label: 'Education',
      value: 'Level 5 Diploma in Interior Design'
    },
    experience: {
      label: 'Experience',
      value: 'SMARTER BACA GIFT Centre'
    },
    specialty: {
      label: 'Specialty',
      value: 'Therapeutic and Educational Activities'
    },
    zoom: true,
    zoomLevel: 1.1,
    objectPosition: '50% 70%'
  },
  {
    name: 'Hanisah Hannah',
    image: '/New_Nannies/Hanisah Hannah.png',
    background: {
      label: 'Background',
      items: ['Daycare', 'Youth Camps', 'Community Programmes']
    },
    education: {
      label: 'Education',
      value: 'Bachelor of Islamic Development Management'
    },
    experience: {
      label: 'Experience',
      value: 'Daycare'
    },
    specialty: {
      label: 'Specialty',
      value: 'Toddlers and Outdoor Activities'
    },
    zoom: true,
    zoomLevel: 1.1,
    objectPosition: '50% 40%'
  },
  {
    name: 'Shahirah Sutiran',
    image: '/New_Nannies/Shahirah Sutiran.jpg',
    background: {
      label: 'Background',
      items: ['Islamic Educator']
    },
    education: {
      label: 'Education',
      value: "Bachelor's Degree, Minor in Bimbingan Dan Kaunseling Islam"
    },
    experience: {
      label: 'Experience',
      value: 'Teaching'
    },
    specialty: {
      label: 'Specialty',
      value: 'Islamic Value'
    },
    zoom: true,
    zoomLevel: 1.1,
    objectPosition: '50% 80%'
  },
  {
    name: 'Hjh Bazlaa',
    image: '/New_Nannies/Hjh Bazlaa.jpg',
    background: {
      label: 'Background',
      items: ['Islamic Teaching']
    },
    education: {
      label: 'Education',
      value: 'Bachelor of Islamic Development Management'
    },
    experience: {
      label: 'Experience',
      value: 'Personal Babysitter'
    },
    specialty: {
      label: 'Specialty',
      value: 'Infant Care'
    },
    zoom: true,
    zoomLevel: 1.1,
    objectPosition: '50% 40%'
  },
  {
    name: 'Nur Nabiilah',
    image: '/New_Nannies/Nur Nabiilah.jpg',
    background: {
      label: 'Background',
      items: ['Halal Law']
    },
    education: {
      label: 'Education',
      value: 'Master of Halal Science (Halal Laws)'
    },
    experience: {
      label: 'Experience',
      value: 'Brunei Darussalam Red Cross Society'
    },
    specialty: {
      label: 'Specialty',
      value: ''
    },
    zoom: true,
    zoomLevel: 1.1,
    objectPosition: '50% 85%'
  },
  {
    name: 'Husniyah Hassani',
    image: '/New_Nannies/Husniyah Hassani.png',
    background: {
      label: 'Background',
      items: ['Law']
    },
    education: {
      label: 'Education',
      value: 'Bachelor of Law'
    },
    experience: {
      label: 'Experience',
      value: 'Daycare'
    },
    specialty: {
      label: 'Specialty',
      value: ''
    },
    objectPosition: '50% 30%'
  },
  {
    name: 'Nurameera Jumat',
    image: '/New_Nannies/Nurameera Jumat.png',
    background: {
      label: 'Background',
      items: ['Islamic Early Childhood']
    },
    education: {
      label: 'Education',
      value: 'Degree with Minor in Early Childhood'
    },
    experience: {
      label: 'Experience',
      value: ''
    },
    specialty: {
      label: 'Specialty',
      value: ''
    },
    zoom: true,
    zoomLevel: 0.96,
    objectPosition: '50% -10%'
  },
  {
    name: 'Wafa Watsiqah',
    image: '/New_Nannies/Wafa Watsiqah.png',
    background: {
      label: 'Background',
      items: ['Assistant Nurse']
    },
    education: {
      label: 'Education',
      value: ''
    },
    experience: {
      label: 'Experience',
      value: 'Caregiver'
    },
    specialty: {
      label: 'Specialty',
      value: ''
    },
    objectPosition: '50% 70%',
    zoom: true,
    zoomLevel: 1.3,
  },
  {
    name: 'Alicia Lim',
    image: '/New_Nannies/Alicia Lim.JPEG',
    background: {
      label: 'Background',
      items: ['Childcare Experience']
    },
    education: {
      label: 'Education',
      value: 'A Level'
    },
    experience: {
      label: 'Experience',
      value: ''
    },
    specialty: {
      label: 'Specialty',
      value: ''
    },
    objectPosition: '50% 30%'
  },
  {
    name: 'Norsyahindah Sulaiman',
    image: '/New_Nannies/Norsyahindah Sulaiman.png',
    background: {
      label: 'Background',
      items: ['Islamic Religious Teacher']
    },
    education: {
      label: 'Education',
      value: 'Ijazah Sarjana Muda Perguruan Islam'
    },
    experience: {
      label: 'Experience',
      value: ''
    },
    specialty: {
      label: 'Specialty',
      value: ''
    },
    objectPosition: '50% 80%',
    zoom: true,
    zoomLevel: 1.05,
  },
  {
    name: 'Nur Aiman Syahirah',
    image: '/New_Nannies/Nur Aiman Syahirah.jpg',
    background: {
      label: 'Background',
      items: ['Intern at Pusat Dakwah']
    },
    education: {
      label: 'Education',
      value: 'Bachelor Of Arts In Islamic and Arabic Studies'
    },
    experience: {
      label: 'Experience',
      value: ''
    },
    specialty: {
      label: 'Specialty',
      value: ''
    },
    objectPosition: '50% 35%'
  },
  {
    name: 'Nurul Musyfa\'atul',
    image: '/New_Nannies/Nurul Musyfaatul.png',
    background: {
      label: 'Background',
      items: ['Primary English Teacher']
    },
    education: {
      label: 'Education',
      value: 'Bachelor of Arts in Sociology & Anthropology'
    },
    experience: {
      label: 'Experience',
      value: ''
    },
    specialty: {
      label: 'Specialty',
      value: ''
    },
    zoom: true,
    zoomLevel: 1.3,
    objectPosition: '50% 80%'
  },
  {
    name: 'Angel Goh',
    image: '/New_Nannies/Angel Goh.png',
    background: {
      label: 'Background',
      items: ['Childcare (younger sibling since age 9)', 'Willing to learn']
    },
    education: {
      label: 'Education',
      value: 'Maktab Duli A\'Level'
    },
    experience: {
      label: 'Experience',
      value: ''
    },
    specialty: {
      label: 'Specialty',
      value: ''
    },
    zoom: true,
    zoomLevel: 1.3,
    objectPosition: '50% 50%'
  },
  {
    name: 'Nur Aiman Fatihah binti Abdullatip',
    image: '/New_Nannies/Nur Aiman Fatihah binti Abdullatip.png',
    background: {
      label: 'Background',
      items: ['Mother', 'Pre-school Assistant Teacher']
    },
    education: {
      label: 'Education',
      value: 'Travel and Tourism'
    },
    experience: {
      label: 'Experience',
      value: ''
    },
    specialty: {
      label: 'Specialty',
      value: ''
    },
    zoom: true,
    zoomLevel: 1.2,
    objectPosition: '50% 55%'
  },
  {
    name: 'Nur Syahirah Fitri Binti Ibrahim',
    image: '/New_Nannies/Nur Syahirah Fitri Binti Ibrahim.png',
    background: {
      label: 'Background',
      items: ['Caregiver']
    },
    education: {
      label: 'Education',
      value: 'Bachelor in Health Sciences in Nursing'
    },
    experience: {
      label: 'Experience',
      value: ''
    },
    specialty: {
      label: 'Specialty',
      value: ''
    },
    zoom: true,
    zoomLevel: 1.15,
    objectPosition: '50% 80%'
  },
  {
    name: 'Dk Nur Amiira Pg Hj Hamni',
    image: '/New_Nannies/Profile_Picture_Dk_Nur_Amiira_Pg_Hj_Hamni.png',
    background: {
      label: 'Background',
      items: ['Clinical Placements']
    },
    education: {
      label: 'Education',
      value: 'Bachelor in Health Sciences in Nursing'
    },
    experience: {
      label: 'Experience',
      value: ''
    },
    specialty: {
      label: 'Specialty',
      value: ''
    },
    zoom: true,
    zoomLevel: 1.2,
    objectPosition: '50% 60%'
  },
  {
    name: 'Jazilah Binti Haji Abdul Aziz',
    image: '/New_Nannies/Jazilah Binti Haji Abdul Aziz.jpeg',
    background: {
      label: 'Background',
      items: ['Midwifery']
    },
    education: {
      label: 'Education',
      value: 'Bachelor in Health Sciences in Nursing'
    },
    experience: {
      label: 'Experience',
      value: ''
    },
    specialty: {
      label: 'Specialty',
      value: ''
    },
    zoom: true,
    zoomLevel: 1,
    objectPosition: '50% 30%'
  },
  {
    name: 'Nurul Azyyati Binti Noor Mohammad Azreen',
    image: '/New_Nannies/Nurul Azyyati Binti Noor Mohammad Azreen.png',
    background: {
      label: 'Background',
      items: ['Nursing']
    },
    education: {
      label: 'Education',
      value: 'Bachelor in Health Sciences in Nursing'
    },
    experience: {
      label: 'Experience',
      value: ''
    },
    specialty: {
      label: 'Specialty',
      value: ''
    },
    zoom: true,
    zoomLevel: 1.1,
    objectPosition: '50% 60%'
  },
  {
    name: 'Nurul Aisyah Syakinah binti Rodzay',
    image: '/New_Nannies/Nurul Aisyah Syakinah binti Rodzay.png',
    background: {
      label: 'Background',
      items: ['Clinical Psychology', 'Autism', 'Neuropsychology']
    },
    education: {
      label: 'Education',
      value: 'BSc (Hons) Psychology and Cognitive Neuroscience'
    },
    experience: {
      label: 'Experience',
      value: ''
    },
    specialty: {
      label: 'Specialty',
      value: ''
    },
    zoom: true,
    zoomLevel: 1.2,
    objectPosition: '50% 60%'
  },
  {
    name: 'Nur Afiqah Hidayati',
    image: '/New_Nannies/Nur Afiqah Hidayati.jpg',
    background: {
      label: 'Background',
      items: ['Nursing']
    },
    education: {
      label: 'Education',
      value: 'Bachelor in Health Sciences in Nursing'
    },
    experience: {
      label: 'Experience',
      value: ''
    },
    specialty: {
      label: 'Specialty',
      value: ''
    },
    zoom: true,
    zoomLevel: 1.1,
    objectPosition: '50% 30%'
  },
  {
    name: 'Mas Nur Basyirah binti Abu Bakar',
    image: '/New_Nannies/Mas Nur Basyirah binti Abu Bakar.jpg',
    background: {
      label: 'Background',
      items: ['Teacher']
    },
    education: {
      label: 'Education',
      value: 'Master of Teaching'
    },
    experience: {
      label: 'Experience',
      value: ''
    },
    specialty: {
      label: 'Specialty',
      value: ''
    },
    zoom: true,
    zoomLevel: 1.1,
    objectPosition: '50% 30%'
  },
  {
    name: 'Rabiatul Atiyah Binti Haji Mahli',
    image: '/New_Nannies/Rabiatul Atiyah Binti Haji Mahli.png',
    background: { label: 'Background', items: ['Nurse'] },
    education: { label: 'Education', value: 'Bachelor of Health Science in Nursing' },
    experience: { label: 'Experience', value: '' },
    zoom: true,
    zoomLevel: 1.1,
    objectPosition: '50% 30%'
  },
  {
    name: 'Nur Syafiqah Syakirah Binti Haji Sahrin',
    image: '/New_Nannies/Nur Syafiqah Syakirah Binti Haji Sahrin.png',
    background: { label: 'Background', items: ['Caregiver'] },
    education: { label: 'Education', value: 'School of Hospitality And Tourism' },
    experience: { label: 'Experience', value: '' },
    zoom: true,
    zoomLevel: 1.3,
    objectPosition: '50% 30%'
  },
  {
    name: 'Nornazura Binti Abdullah Najli',
    image: '/New_Nannies/Nornazura Binti Abdullah Najli.png',
    background: { label: 'Background', items: ['Teacher'] },
    education: { label: 'Education', value: 'Bachelor of Religious Teaching' },
    experience: { label: 'Experience', value: '' },
    zoom: true,
    zoomLevel: 1.1,
    objectPosition: '70% 30%'
  },
  {
    name: 'Siti Nur Amalina binti Haji Noor Jamal',
    image: '/New_Nannies/Siti Nur Amalina binti Haji Noor Jamal.png',
    background: { label: 'Background', items: ['Nurse'] },
    education: { label: 'Education', value: 'Bachelor of Health Science in Nursing' },
    experience: { label: 'Experience', value: '' },
    zoom: true,
    zoomLevel: 1.3,
    objectPosition: '50% 50%'
  },
  {
    name: 'Nurin Aliana Ali',
    image: '/New_Nannies/Nurin Aliana Ali.png',
    background: { label: 'Background', items: ['Learning Support Educator - Special Needs'] },
    education: { label: 'Education', value: 'Bachelor of Psychology' },
    experience: { label: 'Experience', value: '' },
    zoom: true,
    zoomLevel: 1.2,
    objectPosition: '50% 80%'
  },
  {
    name: 'Syahidah Najihah',
    image: '/New_Nannies/Syahidah Najihah.png',
    background: { label: 'Background', items: ['Nursing'] },
    education: { label: 'Education', value: 'Bachelor in Health Science in Nursing' },
    experience: { label: 'Experience', value: '' },
    zoom: true,
    zoomLevel: 1.3,
    objectPosition: '50% 70%'
  },
  {
    name: 'Nur Batrisyah',
    image: '/New_Nannies/Nur Batrisyah.jpeg',
    background: { label: 'Background', items: ['Assistant Teacher'] },
    education: { label: 'Education', value: 'Bachelor of Business in Administration' },
    experience: { label: 'Experience', value: '' },
    zoom: true,
    zoomLevel: 1,
    objectPosition: '50% 30%'
  },
  {
    name: 'Nurul Ashyikin Binti Alynor',
    image: '/New_Nannies/Nurul Ashyikin Binti Alynor.png',
    background: { label: 'Background', items: ['Nursing'] },
    education: { label: 'Education', value: 'Bachelor in Health Science in Nursing' },
    experience: { label: 'Experience', value: '' },
    zoom: true,
    zoomLevel: 1.1,
    objectPosition: '50% 30%'
  },
  {
    name: 'Noorazizah Johari',
    image: '/New_Nannies/Noorazizah Johari.png',
    background: { label: 'Background', items: ['Clinic Assistant & Caregiver'] },
    education: { label: 'Education', value: 'Diploma in Computing' },
    experience: { label: 'Experience', value: '' },
    zoom: true,
    zoomLevel: 1.1,
    objectPosition: '50% 30%'
  },
  {
    name: 'Ngien Ho Lee',
    image: '/New_Nannies/Ngien Ho Lee.jpg',
    background: { label: 'Background', items: ['Procurement'] },
    education: { label: 'Education', value: "BGCE O'Level" },
    experience: { label: 'Experience', value: '' },
    zoom: true,
    zoomLevel: 1.1,
    objectPosition: '50% 10%'
  },
  {
    name: 'Liyana Binti Rozman Azmi',
    image: '/New_Nannies/Liyana Binti Rozman Azmi.png',
    background: { label: 'Background', items: ['Caregiver'] },
    education: { label: 'Education', value: 'Diploma in Graphic Design' },
    experience: { label: 'Experience', value: '' },
    zoom: true,
    zoomLevel: 1.1,
    objectPosition: '50% 50%'
  },
  {
    name: 'Roslinda Anak Wong',
    image: '/New_Nannies/Roslinda Anak Wong.png',
    background: { label: 'Background', items: ['Clinical Care Assistant'] },
    education: { label: 'Education', value: 'NTec in Assistant Nurse' },
    experience: { label: 'Experience', value: '' },
    zoom: true,
    zoomLevel: 1.2,
    objectPosition: '35% 80%'
  },
  {
    name: 'Nasriyah Naderah @ Qwisha',
    image: '/New_Nannies/Nasriyah Naderah Qwisha.png',
    background: { label: 'Background', items: ['Student'] },
    education: { label: 'Education', value: 'Diploma in Midwifery' },
    experience: { label: 'Experience', value: '' },
    zoom: true,
    zoomLevel: 1.2,
    objectPosition: '44% 80%'
  },
];

export default function NannyList() {
  return (
    <div className="w-full flex flex-col items-center gap-6 md:gap-10 mt-8 md:mt-16 mb-16 md:mb-24">
      {nannies.map((nanny, index) => {
        // Determine colors based on odd/even index (0-based, so we add 1 to make it 1-based)
        const isOdd = (index + 1) % 2 === 1;
        const color = isOdd ? '#F8E6E6' : '#C5E6ED';
        const circleColor = isOdd ? '#E7ADAE' : '#44AEC5';

        return (
          <NannyCard
            key={nanny.name}
            {...nanny}
            color={color}
            circleColor={circleColor}
          />
        );
      })}
    </div>
  );
} 