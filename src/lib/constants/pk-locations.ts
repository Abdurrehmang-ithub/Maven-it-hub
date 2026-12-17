export const PK_PROVINCES = [
  "Punjab",
  "Sindh",
  "Khyber Pakhtunkhwa",
  "Balochistan",
  "Gilgit-Baltistan",
  "Azad Kashmir",
  "Islamabad Capital Territory"
];

export const PK_CITIES_BY_PROVINCE: Record<string, string[]> = {
  "Punjab": [
    "Lahore", "Faisalabad", "Rawalpindi", "Multan", "Gujranwala", "Sialkot", "Jhang", "Bahawalpur", "Sargodha", 
    "Gujrat", "Sheikhupura", "Rahim Yar Khan", "Sahiwal", "Okara", "Kasur", "Dera Ghazi Khan", "Chiniot", 
    "Hafizabad", "Jhelum", "Vehari", "Kamoke", "Mandi Bahauddin", "Muzaffargarh", "Attock", "Chakwal", 
    "Mianwali", "Toba Tek Singh", "Pakpattan", "Bhakkar", "Khushab", "Layyah", "Lodhran", "Narowal", 
    "Rajanpur", "Hasan Abdal", "Taxila", "Murree"
  ],
  "Sindh": [
    "Karachi", "Hyderabad", "Sukkur", "Larkana", "Nawabshah", "Mirpur Khas", "Shikarpur", "Jacobabad", 
    "Dadu", "Tando Adam", "Tando Allahyar", "Khairpur", "Badin", "Ghotki", "Thatta", "Jamshoro", "Kashmore", 
    "Umerkot", "Tharparkar", "Matiari", "Sanghar", "Naushahro Feroze", "Shahdadkot", "Tando Muhammad Khan"
  ],
  "Khyber Pakhtunkhwa": [
    "Peshawar", "Mardan", "Abbottabad", "Mingora", "Kohat", "Bannu", "Swabi", "Dera Ismail Khan", "Charsadda", 
    "Nowshera", "Mansehra", "Haripur", "Dir", "Chitral", "Batkhela", "Hangu", "Karak", "Swat", "Buner", 
    "Shangla", "Kohistan", "Tank", "Lakki Marwat", "Malakand", "Timargara"
  ],
  "Balochistan": [
    "Quetta", "Gwadar", "Turbat", "Khuzdar", "Chaman", "Hub", "Zhob", "Loralai", "Sibi", "Dera Murad Jamali", 
    "Usta Muhammad", "Kalat", "Mastung", "Nushki", "Panjgur", "Kharan", "Dera Bugti", "Chagai", "Bela", 
    "Awaran", "Barkhan", "Dalbandin", "Jiwani", "Mach", "Pasni", "Pishin", "Kohlu", "Ziarat"
  ],
  "Gilgit-Baltistan": [
    "Gilgit", "Skardu", "Chilas", "Hunza", "Khaplu", "Shigar", "Gahkuch", "Astore", "Tolti", "Nagar", "Gupis"
  ],
  "Azad Kashmir": [
    "Muzaffarabad", "Mirpur", "Rawalakot", "Kotli", "Bagh", "Pallandri", "Bhimber", "Hajira", "Athmuqam"
  ],
  "Islamabad Capital Territory": [
    "Islamabad"
  ]
};

export const PK_AREAS_BY_CITY: Record<string, string[]> = {
  "Lahore": [
    "DHA (Phase 1-8)", "Johar Town", "Gulberg", "Model Town", "Bahria Town", "Wapda Town", "Cantonment", 
    "Satellite Town", "Allama Iqbal Town", "Township", "Faisal Town", "Garden Town", "Samanabad", 
    "Mughalpura", "Baghbanpura", "Shadbagh", "Shahdara", "Thokar Niaz Baig", "Raiwind Road", "Multan Road",
    "Jail Road", "Mall Road", "Cavalry Ground", "Askari (I-XI)", "Gajjumata", "Chung", "Kahyaban-e-Amin"
  ],
  "Karachi": [
    "Clifton", "DHA", "Gulshan-e-Iqbal", "North Nazimabad", "Saddar", "Korangi", "Tariq Road", "Malir", 
    "PECHS", "Lyari", "Federal B Area", "Gulistan-e-Johar", "Nazimabad", "Site Area", "Defense View", 
    "Bahria Town Karachi", "Orangi Town", "Liaquatabad", "Keamari", "Baldia Town", "Bin Qasim", "Gadap",
    "Scheme 33", "Safoora Goth", "Surjani Town", "Jamshed Quarters", "Lines Area"
  ],
  "Islamabad": [
    "F-6", "F-7", "F-8", "F-10", "F-11", "G-6", "G-7", "G-8", "G-9", "G-10", "G-11", "G-13", "G-14", 
    "E-7", "E-11", "I-8", "I-9", "I-10", "Blue Area", "DHA Islamabad", "Bahria Town", "Bani Gala", 
    "Chak Shahzad", "Diplomatic Enclave", "Sector H-11", "Sector H-12"
  ],
  "Rawalpindi": [
    "Bahria Town", "Saddar", "Satellite Town", "Commercial Market", "Westridge", "Raja Bazaar", 
    "Peshawar Road", "Murree Road", "DHA Phase 1", "Askari 14", "Chaklala Scheme 3", "Tench Bhatta", 
    "Adiala Road", "Lalkurti", "Sadiqabad", "Shamsabad", "Airport Housing Society"
  ],
  "Faisalabad": [
    "D-Ground", "Peoples Colony", "Kohinoor City", "Madina Town", "Samanabad", "Ghulam Muhammad Abad", 
    "Gulberg", "Mansoorabad", "Batala Colony", "Amin Town", "Civil Lines", "Sargodha Road", "Jaranwala Road"
  ],
  "Multan": [
    "Gulgasht Colony", "Bosan Road", "Cantonment", "DHA Multan", "Shah Rukn-e-Alam Colony", "New Multan", 
    "Shamsabad", "Mumtazabad", "Chungi No 9", "Chungi No 6", "Qasim Bela", "Nawabpur Road", "Wapda Town"
  ],
  "Peshawar": [
    "Hayatabad", "Saddar", "University Town", "Karkhano Market", "Warsak Road", "Kohat Road", "GT Road", 
    "Gulbahar", "Dalazak Road", "Ring Road", "DHA Peshawar", "Regi Model Town", "Bara Market"
  ],
  "Quetta": [
    "Cantonment", "Satellite Town", "Zarghoon Road", "Jinnah Road", "Alamdar Road", "Brewery Road", 
    "Sariab Road", "Chaman Housing Scheme", "Liaquat Bazar", "Meezan Chowk", "Spini Road", "Hazara Town"
  ],
  "Gujranwala": [
    "Satellite Town", "Model Town", "Wapda Town", "DC Colony", "Peoples Colony", "Rahwali Cantonment", 
    "City Housing", "Fazal Centre", "Climaxabad", "Faisal Colony", "Khiali", "Aroop"
  ],
  "Sialkot": [
    "Cantonment", "Kashmir Road", "Defence Road", "Paris Road", "Sambrial", "Daska Road", "Hajipura", 
    "Mubarik Pura", "Khadim Ali Road", "Saddar Bazar"
  ],
  "Bahawalpur": [
    "Model Town", "Satellite Town", "Cantonment", "Dubai Mahal Road", "One Unit Chowk", "Yazman Road", 
    "DHA Bahawalpur", "Welcome Chowk", "Fariq Town"
  ],
  "Hyderabad": [
    "Latifabad (Unit 1-12)", "Qasimabad", "Saddar", "Cantonment", "Hussainabad", "Defence", "Auto Bhan Road", 
    "Gari Khata", "Hirabad", "Sita Road", "Tando Jam"
  ],
  "Sukkur": [
    "Barrage Colony", "Military Road", "Minara Road", "Bunder Road", "Golf Course Road", "Airport Road", 
    "Saleh Pat", "Rohri"
  ],
  "Gwadar": [
    "Sanghar Housing Scheme", "Marine Drive", "New Town", "Port Area", "Sardar Gouhram", "Jinnah Avenue"
  ],
  "Jhang": ["Satellite Town", "Saddar", "Gojra Road", "Ayub Chowk", "Nawaz Square", "Bhakkar Road"],
  "Sargodha": ["Satellite Town", "University Road", "Cantonment", "Farooq Colony", "Bhalwal Road"],
  "Gujrat": ["GT Road", "Bhimber Road", "Jalalpur Jattan Road", "Model Town", "Shadman Colony"],
  "Sheikhupura": ["Lahore Road", "Civil Lines", "Bhikhi Road", "Housing Colony", "Tariq Road"],
  "Rahim Yar Khan": ["Abbasia Town", "Canal Bank", "Satellite Town", "Gulshan-e-Iqbal", "Factory Area"],
  "Sahiwal": ["Farid Town", "Tariq Bin Ziad Colony", "Kacha Pakka Noor Shah", "High Street"],
  "Okara": ["District Complex", "MA Jinnah Road", "Depalpur Road", "Rehman Colony"],
  "Larkana": ["VIP Road", "Baqrani Road", "Sacham Sarmast", "Resham Gali"],
  "Mardan": ["Cantonment", "Sheikh Maltoon Town", "Nowshera Road", "Par Hoti"],
  "Abbottabad": ["Jinnahabad", "Mandian", "Cantonment", "Kakul", "Nawanshehr"],
  "Mingora": ["Saidu Sharif", "Makanbagh", "Fizagat", "Green Chowk", "GT Road"],
  "Gilgit": ["Jutial", "Kashrote", "NLI Market", "River View Road", "Danyor"],
  "Skardu": ["Hussainabad", "Satellite Town", "Main Bazaar", "Airport Road"],
  "Kasur": ["Shahbaz Khan Road", "Railway Road", "Lalyani", "Niaz Nagar"],
  "Dera Ghazi Khan": ["Saddar", "Faridabad", "Model Town", "Colony"],
  "Chiniot": ["Sargodha Road", "Faisalabad Road", "Chiniot Bazaar"],
  "Hafizabad": ["Gujranwala Road", "Jalalpur Road", "Qila Deedar Singh"],
  "Jhelum": ["Civil Lines", "Machine Mohallah", "Jada", "Kala Gujran"],
  "Vehari": ["Luddan Road", "Club Road", "Sharqi Colony"],
  "Kamoke": ["GT Road", "Saddar", "City Area"],
  "Mandi Bahauddin": ["Gojra Road", "Phalia Road", "Sufi City"],
  "Muzaffargarh": ["Jhang Road", "Multan Road", "City Center"],
  "Attock": ["Kamra Road", "Civil Bazaar", "Meena Bazaar"],
  "Chakwal": ["Talagang Road", "Rawalpindi Road", "Pinwal"],
  "Mianwali": ["Ballo Khel Road", "PAF Road", "Zaka Centre"],
  "Toba Tek Singh": ["Gojra Road", "Jhang Road", "Rajana Road", "Shorkot Cantt"],
  "Pakpattan": ["Dargah Road", "Depalpur Road", "City Center"],
  "Dadu": ["Station Road", "Moundar Road", "Sita Road"],
  "Tando Adam": ["Joharabad", "Station Road"],
  "Tando Allahyar": ["Hyderabad Road", "Mirpur Khas Road"],
  "Khairpur": ["Mall Road", "Shah Abdul Latif Uni Area"],
  "Badin": ["Seaview Road", "Main Bazaar"],
  "Ghotki": ["National Highway", "City Area"],
  "Thatta": ["Makli", "Shah Jahan Mosque Area"],
  "Jamshoro": ["LUMHS Area", "Sindh Uni Area", "Thermal Power Area"],
  "Kashmore": ["Guddu Barrage Road", "City Center"],
  "Umerkot": ["Fort Area", "Main Bazaar"],
  "Charsadda": ["Tehsil Bazaar", "Peshawar Road", "Tangi Road"],
  "Nowshera": ["Cantonment", "GT Road", "Pabbi"],
  "Mansehra": ["Kashmir Road", "Shinkiari Road", "Ghazikot"],
  "Haripur": ["TIP Housing", "Hattar", "GT Road"],
  "Dir": ["Upper Dir", "Lower Dir", "Timergara"],
  "Chitral": ["Chew Bridge", "Shahi Bazaar", "Drosh"],
  "Batkhela": ["Malakand Road", "Main Bazaar"],
  "Hangu": ["Kohat Road", "Main Bazaar"],
  "Karak": ["Indus Highway", "City Center"],
  "Loralai": ["Zhob Road", "Quetta Road"],
  "Sibi": ["Chakar Khan Road", "Residency Road"],
  "Dera Murad Jamali": ["National Highway", "City Center"],
  "Usta Muhammad": ["Main Bazaar"],
  "Kalat": ["Mastung Road", "City Center"],
  "Mastung": ["Quetta Road", "City Area"],
  "Nushki": ["Taftan Road", "City Area"],
  "Panjgur": ["Washuk Road", "City Area"],
  "Kharan": ["City Area", "Main Bazaar"],
  "Chilas": ["KKH", "City Center"],
  "Hunza": ["Aliabad", "Karimabad", "Ganish"],
  "Khaplu": ["Khaplu Fort Area", "Main Bazaar"],
  "Shigar": ["Shigar Fort Area", "City Area"],
  "Gahkuch": ["Main Bazaar", "River View"],
  "Astore": ["Rama Road", "Main Bazaar"],
  "Tolti": ["City Center"]
};
