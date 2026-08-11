export const departments = [
  'Cardiology',
  'Neurology',
  'Orthopedics',
  'Pediatrics',
  'General Medicine',
  'Emergency',
  'Dermatology',
  'Oncology',
  'Gynecology',
];

export const seedDoctors = [
  { name: 'Dr. Ananya Iyer', specialization: 'Cardiologist', department: 'Cardiology', phone: '98765-43210', email: 'ananya.iyer@arogya.in', experience: 15, availability: 'available' },
  { name: 'Dr. Rajesh Kumar', specialization: 'Neurologist', department: 'Neurology', phone: '98765-43211', email: 'rajesh.kumar@arogya.in', experience: 12, availability: 'available' },
  { name: 'Dr. Meera Patel', specialization: 'Pediatrician', department: 'Pediatrics', phone: '98765-43212', email: 'meera.patel@arogya.in', experience: 8, availability: 'available' },
  { name: 'Dr. Vikram Singh', specialization: 'Orthopedic Surgeon', department: 'Orthopedics', phone: '98765-43213', email: 'vikram.singh@arogya.in', experience: 20, availability: 'on-leave' },
  { name: 'Dr. Priya Sharma', specialization: 'General Physician', department: 'General Medicine', phone: '98765-43214', email: 'priya.sharma@arogya.in', experience: 10, availability: 'available' },
  { name: 'Dr. Arjun Reddy', specialization: 'Emergency Specialist', department: 'Emergency', phone: '98765-43215', email: 'arjun.reddy@arogya.in', experience: 14, availability: 'available' },
  { name: 'Dr. Kavita Nair', specialization: 'Dermatologist', department: 'Dermatology', phone: '98765-43216', email: 'kavita.nair@arogya.in', experience: 9, availability: 'available' },
  { name: 'Dr. Suresh Menon', specialization: 'Oncologist', department: 'Oncology', phone: '98765-43217', email: 'suresh.menon@arogya.in', experience: 18, availability: 'available' },
  { name: 'Dr. Lakshmi Reddy', specialization: 'Gynecologist', department: 'Gynecology', phone: '98765-43218', email: 'lakshmi.reddy@arogya.in', experience: 13, availability: 'available' },
  { name: 'Dr. Swathi Nambiar', specialization: 'Obstetrician & Gynecologist', department: 'Gynecology', phone: '98765-43219', email: 'swathi.nambiar@arogya.in', experience: 11, availability: 'available' },
];

export const seedPatients = [
  { name: 'Ramesh Gupta', age: 45, gender: 'Male', bloodGroup: 'O+', phone: '91234-56780', email: 'ramesh.gupta@gmail.com', address: '12 MG Road, Bengaluru', condition: 'Hypertension', status: 'admitted', admissionDate: '2026-08-08' },
  { name: 'Sneha Desai', age: 32, gender: 'Female', bloodGroup: 'A+', phone: '91234-56781', email: 'sneha.desai@gmail.com', address: '45 Linking Road, Mumbai', condition: 'Migraine', status: 'outpatient', admissionDate: '2026-08-09' },
  { name: 'Harish Joshi', age: 67, gender: 'Male', bloodGroup: 'B-', phone: '91234-56782', email: 'harish.joshi@gmail.com', address: '78 Connaught Place, Delhi', condition: 'Fractured hip', status: 'admitted', admissionDate: '2026-08-07' },
  { name: 'Pooja Verma', age: 28, gender: 'Female', bloodGroup: 'AB+', phone: '91234-56783', email: 'pooja.verma@gmail.com', address: '23 Park Street, Kolkata', condition: 'Pregnancy checkup', status: 'outpatient', admissionDate: '2026-08-10' },
  { name: 'Mohammed Farooq', age: 55, gender: 'Male', bloodGroup: 'O-', phone: '91234-56784', email: 'm.farooq@gmail.com', address: '56 Charminar Road, Hyderabad', condition: 'Diabetes Type 2', status: 'admitted', admissionDate: '2026-08-06' },
  { name: 'Aaradhya Pillai', age: 8, gender: 'Female', bloodGroup: 'A-', phone: '91234-56785', email: 'aaradhya.p@gmail.com', address: '89 Marine Drive, Kochi', condition: 'Asthma', status: 'outpatient', admissionDate: '2026-08-10' },
  { name: 'Balaji Rao', age: 72, gender: 'Male', bloodGroup: 'B+', phone: '91234-56786', email: 'balaji.rao@gmail.com', address: '34 Anna Salai, Chennai', condition: 'Heart arrhythmia', status: 'admitted', admissionDate: '2026-08-05' },
  { name: 'Divya Kulkarni', age: 41, gender: 'Female', bloodGroup: 'O+', phone: '91234-56787', email: 'divya.kulkarni@gmail.com', address: '67 FC Road, Pune', condition: 'Skin rash', status: 'discharged', admissionDate: '2026-08-01' },
];

export const seedAppointments = [
  { patientId: 1, doctorId: 1, date: '2026-08-11', time: '09:00', type: 'follow-up', status: 'scheduled', notes: 'Blood pressure monitoring' },
  { patientId: 2, doctorId: 2, date: '2026-08-11', time: '10:30', type: 'checkup', status: 'scheduled', notes: 'MRI results review' },
  { patientId: 3, doctorId: 4, date: '2026-08-11', time: '11:00', type: 'follow-up', status: 'scheduled', notes: 'Post-surgery check' },
  { patientId: 4, doctorId: 9, date: '2026-08-11', time: '14:00', type: 'checkup', status: 'scheduled', notes: 'Routine prenatal visit with gynecologist' },
  { patientId: 5, doctorId: 5, date: '2026-08-11', time: '15:30', type: 'follow-up', status: 'completed', notes: 'Insulin dosage adjustment' },
  { patientId: 6, doctorId: 3, date: '2026-08-12', time: '09:30', type: 'checkup', status: 'scheduled', notes: 'Inhaler prescription renewal' },
  { patientId: 7, doctorId: 1, date: '2026-08-12', time: '10:00', type: 'emergency', status: 'scheduled', notes: 'Irregular heartbeat episode' },
  { patientId: 8, doctorId: 7, date: '2026-08-10', time: '16:00', type: 'checkup', status: 'completed', notes: 'Allergy patch test results' },
  { patientId: 2, doctorId: 10, date: '2026-08-12', time: '11:30', type: 'checkup', status: 'scheduled', notes: 'Women\'s health consultation' },
];

export const medicineCategories = [
  'Pain Relief',
  'Antibiotics',
  'Diabetes',
  'Cardiac',
  'Respiratory',
  'Neurology',
  'Orthopedics',
  'Gynecology',
  'Vitamins',
  'Skin Care',
  'General',
  'Ayurveda',
];

export const seedExtraMedicines = [
  // Hypertension & Cardiac (Ramesh Gupta, Balaji Rao)
  { name: 'Telmisartan 40mg', genericName: 'Telmisartan', category: 'Cardiac', price: 42, stock: 130, unit: '10 tablets', prescriptionRequired: true, description: 'Hypertension and heart protection' },
  { name: 'Losartan 50mg', genericName: 'Losartan', category: 'Cardiac', price: 38, stock: 115, unit: '10 tablets', prescriptionRequired: true, description: 'High blood pressure control' },
  { name: 'Metoprolol 50mg', genericName: 'Metoprolol', category: 'Cardiac', price: 48, stock: 90, unit: '10 tablets', prescriptionRequired: true, description: 'Heart arrhythmia and hypertension' },
  { name: 'Clopidogrel 75mg', genericName: 'Clopidogrel', category: 'Cardiac', price: 95, stock: 85, unit: '10 tablets', prescriptionRequired: true, description: 'Blood thinner for heart patients' },
  { name: 'Digoxin 0.25mg', genericName: 'Digoxin', category: 'Cardiac', price: 55, stock: 60, unit: '10 tablets', prescriptionRequired: true, description: 'Irregular heartbeat management' },
  { name: 'Enalapril 5mg', genericName: 'Enalapril', category: 'Cardiac', price: 32, stock: 100, unit: '10 tablets', prescriptionRequired: true, description: 'ACE inhibitor for hypertension' },

  // Migraine & Neurology (Sneha Desai)
  { name: 'Sumatriptan 50mg', genericName: 'Sumatriptan', category: 'Neurology', price: 145, stock: 70, unit: '3 tablets', prescriptionRequired: true, description: 'Acute migraine attack relief' },
  { name: 'Rizatriptan 10mg', genericName: 'Rizatriptan', category: 'Neurology', price: 165, stock: 55, unit: '3 tablets', prescriptionRequired: true, description: 'Fast migraine headache relief' },
  { name: 'Propranolol 40mg', genericName: 'Propranolol', category: 'Neurology', price: 35, stock: 95, unit: '10 tablets', prescriptionRequired: true, description: 'Migraine prevention' },
  { name: 'Flunarizine 10mg', genericName: 'Flunarizine', category: 'Neurology', price: 58, stock: 80, unit: '10 tablets', prescriptionRequired: true, description: 'Chronic migraine prophylaxis' },

  // Fractures & Orthopedics (Harish Joshi)
  { name: 'Diclofenac Gel 1%', genericName: 'Diclofenac', category: 'Orthopedics', price: 85, stock: 75, unit: '30g tube', prescriptionRequired: false, description: 'Joint and muscle pain relief gel' },
  { name: 'Tramadol 50mg', genericName: 'Tramadol', category: 'Orthopedics', price: 72, stock: 65, unit: '10 capsules', prescriptionRequired: true, description: 'Moderate to severe bone pain' },
  { name: 'Calcium + Vitamin D3', genericName: 'Calcium Carbonate', category: 'Orthopedics', price: 145, stock: 110, unit: '30 tablets', prescriptionRequired: false, description: 'Bone strength after fracture' },
  { name: 'Collagen Peptide', genericName: 'Collagen', category: 'Orthopedics', price: 520, stock: 40, unit: '250g powder', prescriptionRequired: false, description: 'Bone and joint recovery support' },
  { name: 'Aceclofenac 100mg', genericName: 'Aceclofenac', category: 'Orthopedics', price: 45, stock: 120, unit: '10 tablets', prescriptionRequired: false, description: 'Post-surgery joint inflammation' },

  // Pregnancy & Gynecology (Pooja Verma)
  { name: 'Folic Acid 5mg', genericName: 'Folic Acid', category: 'Gynecology', price: 35, stock: 150, unit: '30 tablets', prescriptionRequired: false, description: 'Essential for pregnancy and fetal development' },
  { name: 'Iron + Folic Acid (Ferrous)', genericName: 'Ferrous Sulfate', category: 'Gynecology', price: 55, stock: 130, unit: '30 tablets', prescriptionRequired: false, description: 'Pregnancy anemia prevention' },
  { name: 'Prenatal Multivitamin', genericName: 'Prenatal blend', category: 'Gynecology', price: 285, stock: 70, unit: '30 capsules', prescriptionRequired: false, description: 'Complete nutrition during pregnancy' },
  { name: 'Progesterone 200mg', genericName: 'Progesterone', category: 'Gynecology', price: 195, stock: 45, unit: '10 capsules', prescriptionRequired: true, description: 'Hormonal support in pregnancy' },
  { name: 'Calcium Sandoz (Pregnancy)', genericName: 'Calcium + Vit D', category: 'Gynecology', price: 165, stock: 85, unit: '20 tablets', prescriptionRequired: false, description: 'Calcium for pregnant women' },

  // Diabetes (Mohammed Farooq)
  { name: 'Sitagliptin 100mg', genericName: 'Sitagliptin', category: 'Diabetes', price: 185, stock: 75, unit: '10 tablets', prescriptionRequired: true, description: 'Type 2 diabetes — DPP-4 inhibitor' },
  { name: 'Gliclazide 80mg', genericName: 'Gliclazide', category: 'Diabetes', price: 48, stock: 100, unit: '10 tablets', prescriptionRequired: true, description: 'Stimulates insulin release' },
  { name: 'Empagliflozin 10mg', genericName: 'Empagliflozin', category: 'Diabetes', price: 220, stock: 55, unit: '10 tablets', prescriptionRequired: true, description: 'Blood sugar control with heart benefits' },
  { name: 'Glucose Test Strips', genericName: 'Glucometer strips', category: 'Diabetes', price: 850, stock: 35, unit: '50 strips', prescriptionRequired: false, description: 'Home blood sugar monitoring' },

  // Asthma & Respiratory (Aaradhya Pillai)
  { name: 'Budesonide Inhaler', genericName: 'Budesonide', category: 'Respiratory', price: 320, stock: 55, unit: '1 inhaler', prescriptionRequired: true, description: 'Long-term asthma control' },
  { name: 'Montelukast 10mg', genericName: 'Montelukast', category: 'Respiratory', price: 95, stock: 90, unit: '10 tablets', prescriptionRequired: true, description: 'Asthma and allergy prevention' },
  { name: 'Ambroxol Syrup', genericName: 'Ambroxol', category: 'Respiratory', price: 65, stock: 100, unit: '100ml bottle', prescriptionRequired: false, description: 'Chest congestion and cough in children' },
  { name: 'Levocetirizine 5mg', genericName: 'Levocetirizine', category: 'Respiratory', price: 38, stock: 110, unit: '10 tablets', prescriptionRequired: false, description: 'Allergic asthma and rhinitis' },

  // Skin rash & Dermatology (Divya Kulkarni)
  { name: 'Hydrocortisone Cream 1%', genericName: 'Hydrocortisone', category: 'Skin Care', price: 55, stock: 95, unit: '15g tube', prescriptionRequired: false, description: 'Mild skin rash and itching' },
  { name: 'Calamine Lotion', genericName: 'Calamine', category: 'Skin Care', price: 75, stock: 80, unit: '100ml bottle', prescriptionRequired: false, description: 'Soothes skin rash and irritation' },
  { name: 'Betamethasone Cream', genericName: 'Betamethasone', category: 'Skin Care', price: 62, stock: 70, unit: '15g tube', prescriptionRequired: true, description: 'Eczema and severe skin inflammation' },
  { name: 'Mupirocin Ointment', genericName: 'Mupirocin', category: 'Skin Care', price: 115, stock: 60, unit: '5g tube', prescriptionRequired: true, description: 'Bacterial skin infections' },
  { name: 'Moisturizing Lotion (Cetaphil)', genericName: 'Emollient', category: 'Skin Care', price: 450, stock: 50, unit: '250ml', prescriptionRequired: false, description: 'Dry and sensitive skin care' },

  // General / Infections / Pain
  { name: 'Dolo 650mg', genericName: 'Paracetamol', category: 'Pain Relief', price: 32, stock: 250, unit: '15 tablets', prescriptionRequired: false, description: 'Fever and body pain' },
  { name: 'Combiflam Tablet', genericName: 'Ibuprofen + Paracetamol', category: 'Pain Relief', price: 45, stock: 180, unit: '10 tablets', prescriptionRequired: false, description: 'Combined pain and inflammation relief' },
  { name: 'Ciprofloxacin 500mg', genericName: 'Ciprofloxacin', category: 'Antibiotics', price: 78, stock: 85, unit: '10 tablets', prescriptionRequired: true, description: 'Urinary and gastrointestinal infections' },
  { name: 'Cefixime 200mg', genericName: 'Cefixime', category: 'Antibiotics', price: 92, stock: 70, unit: '10 tablets', prescriptionRequired: true, description: 'Respiratory and throat infections' },
  { name: 'ORS Powder', genericName: 'Oral Rehydration', category: 'General', price: 22, stock: 200, unit: '1 sachet', prescriptionRequired: false, description: 'Dehydration and diarrhea recovery' },
  { name: 'Domperidone 10mg', genericName: 'Domperidone', category: 'General', price: 28, stock: 140, unit: '10 tablets', prescriptionRequired: false, description: 'Nausea and vomiting relief' },
  { name: 'B-Complex Forte', genericName: 'B Vitamins', category: 'Vitamins', price: 65, stock: 120, unit: '30 tablets', prescriptionRequired: false, description: 'Energy and nerve health support' },
  { name: 'Iron + B12 Tonic', genericName: 'Ferrous + Cyanocobalamin', category: 'Vitamins', price: 135, stock: 75, unit: '200ml syrup', prescriptionRequired: false, description: 'Anemia and weakness recovery' },
];

export const seedAyurvedicMedicines = [
  { name: 'Chyawanprash', genericName: 'Amla & Herbs', category: 'Ayurveda', price: 320, stock: 85, unit: '500g jar', prescriptionRequired: false, description: 'Immunity booster and daily rejuvenative tonic' },
  { name: 'Triphala Churna', genericName: 'Triphala', category: 'Ayurveda', price: 95, stock: 120, unit: '100g powder', prescriptionRequired: false, description: 'Digestive cleanse and bowel regularity' },
  { name: 'Ashwagandha Tablets', genericName: 'Withania somnifera', category: 'Ayurveda', price: 180, stock: 100, unit: '60 tablets', prescriptionRequired: false, description: 'Stress relief, strength and vitality' },
  { name: 'Brahmi Syrup', genericName: 'Bacopa monnieri', category: 'Ayurveda', price: 145, stock: 70, unit: '200ml bottle', prescriptionRequired: false, description: 'Memory support and mental clarity' },
  { name: 'Tulsi Drops', genericName: 'Ocimum sanctum', category: 'Ayurveda', price: 110, stock: 90, unit: '30ml drops', prescriptionRequired: false, description: 'Respiratory wellness and immunity' },
  { name: 'Dashmoolarishta', genericName: 'Dashmool', category: 'Ayurveda', price: 165, stock: 55, unit: '450ml bottle', prescriptionRequired: false, description: 'Joint pain and post-illness recovery' },
  { name: 'Sitopaladi Churna', genericName: 'Sitopaladi', category: 'Ayurveda', price: 75, stock: 110, unit: '50g powder', prescriptionRequired: false, description: 'Cough, cold and throat comfort' },
  { name: 'Mahayograj Guggul', genericName: 'Guggul', category: 'Ayurveda', price: 195, stock: 65, unit: '40 tablets', prescriptionRequired: false, description: 'Joint health and inflammation support' },
  { name: 'Neem Capsules', genericName: 'Azadirachta indica', category: 'Ayurveda', price: 130, stock: 80, unit: '60 capsules', prescriptionRequired: false, description: 'Blood purification and skin health' },
  { name: 'Aloe Vera Juice', genericName: 'Aloe barbadensis', category: 'Ayurveda', price: 220, stock: 60, unit: '1 litre', prescriptionRequired: false, description: 'Digestion, acidity and skin nourishment' },
  { name: 'Amritarishta', genericName: 'Amrita', category: 'Ayurveda', price: 155, stock: 50, unit: '450ml bottle', prescriptionRequired: false, description: 'Fever management and liver support' },
  { name: 'Kumaryasava', genericName: 'Kumari (Aloe)', category: 'Ayurveda', price: 140, stock: 45, unit: '450ml bottle', prescriptionRequired: false, description: 'Women\'s wellness and digestive tonic' },
  { name: 'Liv.52 Tablets', genericName: 'Hepatic blend', category: 'Ayurveda', price: 125, stock: 95, unit: '100 tablets', prescriptionRequired: false, description: 'Liver protection and appetite support' },
  { name: 'Septilin Tablets', genericName: 'Immuno blend', category: 'Ayurveda', price: 135, stock: 88, unit: '60 tablets', prescriptionRequired: false, description: 'Natural immunity and infection resistance' },
  { name: 'Shatavari Granules', genericName: 'Asparagus racemosus', category: 'Ayurveda', price: 210, stock: 55, unit: '200g granules', prescriptionRequired: false, description: 'Hormonal balance and general tonic for women' },
  { name: 'Giloy Ghan Vati', genericName: 'Tinospora cordifolia', category: 'Ayurveda', price: 90, stock: 100, unit: '40 tablets', prescriptionRequired: false, description: 'Immunity, fever and detox support' },
  { name: 'Panch Tulsi Drops', genericName: 'Five Tulsi blend', category: 'Ayurveda', price: 120, stock: 75, unit: '30ml drops', prescriptionRequired: false, description: 'Cough, congestion and natural antibiotic effect' },
  { name: 'Maha Narayan Tel', genericName: 'Medicated oil', category: 'Ayurveda', price: 185, stock: 40, unit: '100ml oil', prescriptionRequired: false, description: 'Massage oil for joint and muscle pain relief' },
];

export const seedMedicines = [
  { name: 'Paracetamol 500mg', genericName: 'Paracetamol', category: 'Pain Relief', price: 15, stock: 200, unit: '10 tablets', prescriptionRequired: false, description: 'Fever and pain relief' },
  { name: 'Ibuprofen 400mg', genericName: 'Ibuprofen', category: 'Pain Relief', price: 28, stock: 150, unit: '10 tablets', prescriptionRequired: false, description: 'Anti-inflammatory pain relief' },
  { name: 'Azithromycin 500mg', genericName: 'Azithromycin', category: 'Antibiotics', price: 85, stock: 80, unit: '3 tablets', prescriptionRequired: true, description: 'Bacterial infections' },
  { name: 'Amoxicillin 500mg', genericName: 'Amoxicillin', category: 'Antibiotics', price: 65, stock: 100, unit: '10 capsules', prescriptionRequired: true, description: 'Broad spectrum antibiotic' },
  { name: 'Metformin 500mg', genericName: 'Metformin', category: 'Diabetes', price: 45, stock: 120, unit: '15 tablets', prescriptionRequired: true, description: 'Type 2 diabetes management' },
  { name: 'Glimepiride 2mg', genericName: 'Glimepiride', category: 'Diabetes', price: 55, stock: 90, unit: '10 tablets', prescriptionRequired: true, description: 'Blood sugar control' },
  { name: 'Amlodipine 5mg', genericName: 'Amlodipine', category: 'Cardiac', price: 35, stock: 110, unit: '10 tablets', prescriptionRequired: true, description: 'Hypertension treatment' },
  { name: 'Atorvastatin 10mg', genericName: 'Atorvastatin', category: 'Cardiac', price: 75, stock: 95, unit: '10 tablets', prescriptionRequired: true, description: 'Cholesterol management' },
  { name: 'Salbutamol Inhaler', genericName: 'Salbutamol', category: 'Respiratory', price: 180, stock: 60, unit: '1 inhaler', prescriptionRequired: true, description: 'Asthma and breathing relief' },
  { name: 'Cetirizine 10mg', genericName: 'Cetirizine', category: 'General', price: 25, stock: 180, unit: '10 tablets', prescriptionRequired: false, description: 'Allergy and hay fever' },
  { name: 'Omeprazole 20mg', genericName: 'Omeprazole', category: 'General', price: 55, stock: 140, unit: '10 capsules', prescriptionRequired: false, description: 'Acidity and GERD relief' },
  { name: 'Vitamin D3 60k', genericName: 'Cholecalciferol', category: 'Vitamins', price: 120, stock: 75, unit: '4 capsules', prescriptionRequired: false, description: 'Vitamin D supplement' },
  { name: 'Zincovit Tablet', genericName: 'Multivitamin', category: 'Vitamins', price: 95, stock: 100, unit: '15 tablets', prescriptionRequired: false, description: 'Multivitamin with zinc' },
  { name: 'Clobetasol Cream', genericName: 'Clobetasol', category: 'Skin Care', price: 68, stock: 70, unit: '15g tube', prescriptionRequired: true, description: 'Skin inflammation and rash' },
  { name: 'Insulin Glargine', genericName: 'Insulin Glargine', category: 'Diabetes', price: 650, stock: 40, unit: '1 pen', prescriptionRequired: true, description: 'Long-acting insulin' },
  ...seedExtraMedicines,
  ...seedAyurvedicMedicines,
];

export const seedOrders = [
  { patientId: 1, items: [{ medicineId: 7, quantity: 2, price: 35 }, { medicineId: 1, quantity: 1, price: 15 }], total: 85, status: 'dispensed', orderDate: '2026-08-09' },
  { patientId: 5, items: [{ medicineId: 5, quantity: 3, price: 45 }, { medicineId: 15, quantity: 1, price: 650 }], total: 785, status: 'pending', orderDate: '2026-08-11' },
  { patientId: 6, items: [{ medicineId: 9, quantity: 1, price: 180 }], total: 180, status: 'dispensed', orderDate: '2026-08-10' },
  { patientId: 2, items: [{ medicineId: 16, quantity: 1, price: 320 }, { medicineId: 17, quantity: 2, price: 95 }], total: 510, status: 'dispensed', orderDate: '2026-08-11' },
  { patientId: 7, items: [{ medicineId: 18, quantity: 1, price: 180 }, { medicineId: 20, quantity: 1, price: 110 }], total: 290, status: 'pending', orderDate: '2026-08-11' },
];
