// Global Banking Simulation System
class GlobalBankingSimulation {
    constructor() {
        this.isPlaying = false;
        this.simulationSpeed = 3;
        this.is3D = false;
        this.totalVolume = 0;
        this.transactionCount = 0;
        this.tps = 0;
        this.avgTransaction = 0;
        this.particles = [];
        this.banks = [];
        this.transactions = [];
        this.map = null;
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.globe = null;
        this.animationId = null;
        this.lastTime = 0;
        this.transactionLog = [];
        this.bgScene = null;
        this.bgCamera = null;
        this.bgRenderer = null;
        this.bgGlobe = null;
        this.bgAnimationId = null;
        this.bgMarkersGroup = null;
        this.bgFlowsGroup = null;
        this.bgFlows = [];
        this.bgAccumulatorGroup = null;
        this.accumulatorDots = [];
        this.targetNormal = null;
        this.targetBasisU = null;
        this.targetBasisV = null;
        this.bgComposer = null;
        this.bgRenderPass = null;
        this.bgBloomPass = null;
        
        // Bank Davit Kurniawan Indonesia coordinates (Jakarta)
        this.targetBank = {
            name: "Bank Davit Kurniawan Indonesia",
            swift: "BDKIIDJA",
            city: "Jakarta",
            country: "Indonesia",
            lat: -6.2088,
            lon: 106.8456,
            flag: "https://flagcdn.com/w40/id.png"
        };
        
        this.init();
    }
    
    async init() {
        this.setupEventListeners();
        this.generateBanks();
        this.setupMap();
        this.updateDashboard();
        this.initEarthBackground();
        this.hideLoading();
    }
    
    generateBanks() {
        // 200 central banks from around the world with real data
        const centralBanks = [
            // Major Central Banks
            { name: "Federal Reserve", swift: "FRBBUS33", city: "Washington D.C.", country: "United States", lat: 38.9072, lon: -77.0369, flag: "https://flagcdn.com/w40/us.png" },
            { name: "European Central Bank", swift: "ECBIDEFF", city: "Frankfurt", country: "Germany", lat: 50.1109, lon: 8.6821, flag: "https://flagcdn.com/w40/eu.png" },
            { name: "Bank of England", swift: "BKENGB2L", city: "London", country: "United Kingdom", lat: 51.5074, lon: -0.1278, flag: "https://flagcdn.com/w40/gb.png" },
            { name: "Bank of Japan", swift: "BOJPJPJT", city: "Tokyo", country: "Japan", lat: 35.6762, lon: 139.6503, flag: "https://flagcdn.com/w40/jp.png" },
            { name: "Swiss National Bank", swift: "SNBZCHZZ", city: "Zurich", country: "Switzerland", lat: 47.3769, lon: 8.5417, flag: "https://flagcdn.com/w40/ch.png" },
            { name: "Bank of Canada", swift: "BOFACATT", city: "Ottawa", country: "Canada", lat: 45.4215, lon: -75.6972, flag: "https://flagcdn.com/w40/ca.png" },
            { name: "Reserve Bank of Australia", swift: "RBAUAT2S", city: "Sydney", country: "Australia", lat: -33.8688, lon: 151.2093, flag: "https://flagcdn.com/w40/au.png" },
            { name: "Reserve Bank of New Zealand", swift: "RBNZNZ22", city: "Wellington", country: "New Zealand", lat: -41.2865, lon: 174.7762, flag: "https://flagcdn.com/w40/nz.png" },
            
            // European Central Banks
            { name: "Deutsche Bundesbank", swift: "MARKDEF1", city: "Frankfurt", country: "Germany", lat: 50.1109, lon: 8.6821, flag: "https://flagcdn.com/w40/de.png" },
            { name: "Banque de France", swift: "BDFEFRPP", city: "Paris", country: "France", lat: 48.8566, lon: 2.3522, flag: "https://flagcdn.com/w40/fr.png" },
            { name: "Banca d'Italia", swift: "BITAITRR", city: "Rome", country: "Italy", lat: 41.9028, lon: 12.4964, flag: "https://flagcdn.com/w40/it.png" },
            { name: "Banco de España", swift: "ESPBESMM", city: "Madrid", country: "Spain", lat: 40.4168, lon: -3.7038, flag: "https://flagcdn.com/w40/es.png" },
            { name: "Netherlands Bank", swift: "FLORNAN2", city: "Amsterdam", country: "Netherlands", lat: 52.3676, lon: 4.9041, flag: "https://flagcdn.com/w40/nl.png" },
            { name: "Sveriges Riksbank", swift: "RIKSSKSA", city: "Stockholm", country: "Sweden", lat: 59.3293, lon: 18.0686, flag: "https://flagcdn.com/w40/se.png" },
            { name: "Norges Bank", swift: "NORBNOKK", city: "Oslo", country: "Norway", lat: 59.9139, lon: 10.7522, flag: "https://flagcdn.com/w40/no.png" },
            { name: "Danmarks Nationalbank", swift: "DANBDKKK", city: "Copenhagen", country: "Denmark", lat: 55.6761, lon: 12.5683, flag: "https://flagcdn.com/w40/dk.png" },
            { name: "National Bank of Belgium", swift: "NBBEBEBB", city: "Brussels", country: "Belgium", lat: 50.8503, lon: 4.3517, flag: "https://flagcdn.com/w40/be.png" },
            { name: "Bank of Greece", swift: "BNGRGRAA", city: "Athens", country: "Greece", lat: 37.9838, lon: 23.7275, flag: "https://flagcdn.com/w40/gr.png" },
            { name: "Bank of Portugal", swift: "BGALPTPL", city: "Lisbon", country: "Portugal", lat: 38.7223, lon: -9.1393, flag: "https://flagcdn.com/w40/pt.png" },
            { name: "Central Bank of Ireland", swift: "IRCEIE2D", city: "Dublin", country: "Ireland", lat: 53.3498, lon: -6.2603, flag: "https://flagcdn.com/w40/ie.png" },
            { name: "Bank of Finland", swift: "HELSFIHH", city: "Helsinki", country: "Finland", lat: 60.1699, lon: 24.9384, flag: "https://flagcdn.com/w40/fi.png" },
            { name: "Austrian National Bank", swift: "NATBATWW", city: "Vienna", country: "Austria", lat: 48.2082, lon: 16.3738, flag: "https://flagcdn.com/w40/at.png" },
            
            // Asian Central Banks
            { name: "People's Bank of China", swift: "PBOCCNBJ", city: "Beijing", country: "China", lat: 39.9042, lon: 116.4074, flag: "https://flagcdn.com/w40/cn.png" },
            { name: "Reserve Bank of India", swift: "RBISINBB", city: "Mumbai", country: "India", lat: 19.0760, lon: 72.8777, flag: "https://flagcdn.com/w40/in.png" },
            { name: "Bank of Korea", swift: "BOKOKRSE", city: "Seoul", country: "South Korea", lat: 37.5665, lon: 126.9780, flag: "https://flagcdn.com/w40/kr.png" },
            { name: "Bangko Sentral ng Pilipinas", swift: "PHCBPHMM", city: "Manila", country: "Philippines", lat: 14.5995, lon: 120.9842, flag: "https://flagcdn.com/w40/ph.png" },
            { name: "Bank Negara Malaysia", swift: "BNMAMYK1", city: "Kuala Lumpur", country: "Malaysia", lat: 3.1390, lon: 101.6869, flag: "https://flagcdn.com/w40/my.png" },
            { name: "Bank of Thailand", swift: "BOTHTHBK", city: "Bangkok", country: "Thailand", lat: 13.7563, lon: 100.5018, flag: "https://flagcdn.com/w40/th.png" },
            { name: "State Bank of Vietnam", swift: "SBVNVNVX", city: "Hanoi", country: "Vietnam", lat: 21.0285, lon: 105.8542, flag: "https://flagcdn.com/w40/vn.png" },
            { name: "Central Bank of Sri Lanka", swift: "CBCELKLX", city: "Colombo", country: "Sri Lanka", lat: 6.9271, lon: 79.8612, flag: "https://flagcdn.com/w40/lk.png" },
            { name: "Bank Indonesia", swift: "INDOIDJA", city: "Jakarta", country: "Indonesia", lat: -6.2088, lon: 106.8456, flag: "https://flagcdn.com/w40/id.png" },
            { name: "Central Bank of Myanmar", swift: "CBMYMMMY", city: "Naypyidaw", country: "Myanmar", lat: 19.7633, lon: 96.0785, flag: "https://flagcdn.com/w40/mm.png" },
            { name: "National Bank of Cambodia", swift: "NBCAKHPP", city: "Phnom Penh", country: "Cambodia", lat: 11.5564, lon: 104.9282, flag: "https://flagcdn.com/w40/kh.png" },
            { name: "Bank of Laos", swift: "BOLALAOA", city: "Vientiane", country: "Laos", lat: 17.9757, lon: 102.6331, flag: "https://flagcdn.com/w40/la.png" },
            { name: "Monetary Authority of Singapore", swift: "MASASGSG", city: "Singapore", country: "Singapore", lat: 1.3521, lon: 103.8198, flag: "https://flagcdn.com/w40/sg.png" },
            { name: "Hong Kong Monetary Authority", swift: "HKMAHKHH", city: "Hong Kong", country: "Hong Kong", lat: 22.3193, lon: 114.1694, flag: "https://flagcdn.com/w40/hk.png" },
            { name: "Central Bank of Taiwan", swift: "CBCTTWTW", city: "Taipei", country: "Taiwan", lat: 25.0330, lon: 121.5654, flag: "https://flagcdn.com/w40/tw.png" },
            
            // Middle East Central Banks
            { name: "Saudi Central Bank", swift: "SAMAUS33", city: "Riyadh", country: "Saudi Arabia", lat: 24.7136, lon: 46.6753, flag: "https://flagcdn.com/w40/sa.png" },
            { name: "Central Bank of UAE", swift: "CBAUAEAA", city: "Abu Dhabi", country: "UAE", lat: 24.4539, lon: 54.3773, flag: "https://flagcdn.com/w40/ae.png" },
            { name: "Central Bank of Kuwait", swift: "CBKUUS33", city: "Kuwait City", country: "Kuwait", lat: 29.3759, lon: 47.9774, flag: "https://flagcdn.com/w40/kw.png" },
            { name: "Central Bank of Qatar", swift: "QCBQAQAQ", city: "Doha", country: "Qatar", lat: 25.2854, lon: 51.5310, flag: "https://flagcdn.com/w40/qa.png" },
            { name: "Central Bank of Bahrain", swift: "CBBHBHBM", city: "Manama", country: "Bahrain", lat: 26.2285, lon: 50.5860, flag: "https://flagcdn.com/w40/bh.png" },
            { name: "Central Bank of Oman", swift: "CBOOOMRU", city: "Muscat", country: "Oman", lat: 23.6139, lon: 58.5426, flag: "https://flagcdn.com/w40/om.png" },
            { name: "Israel Bank", swift: "ISRAILIT", city: "Jerusalem", country: "Israel", lat: 31.7683, lon: 35.2137, flag: "https://flagcdn.com/w40/il.png" },
            { name: "Central Bank of Iran", swift: "CBIRTHTR", city: "Tehran", country: "Iran", lat: 35.6892, lon: 51.3890, flag: "https://flagcdn.com/w40/ir.png" },
            { name: "Central Bank of Iraq", swift: "CBIQIQBA", city: "Baghdad", country: "Iraq", lat: 33.3152, lon: 44.3661, flag: "https://flagcdn.com/w40/iq.png" },
            { name: "Central Bank of Jordan", swift: "CBJOJOAM", city: "Amman", country: "Jordan", lat: 31.9454, lon: 35.9284, flag: "https://flagcdn.com/w40/jo.png" },
            { name: "Central Bank of Lebanon", swift: "BDLLLBBX", city: "Beirut", country: "Lebanon", lat: 33.8938, lon: 35.5018, flag: "https://flagcdn.com/w40/lb.png" },
            { name: "Central Bank of Syria", swift: "CBSYSYDA", city: "Damascus", country: "Syria", lat: 33.5138, lon: 36.2765, flag: "https://flagcdn.com/w40/sy.png" },
            { name: "Central Bank of Yemen", swift: "CBYIYESA", city: "Sana'a", country: "Yemen", lat: 15.3694, lon: 44.1910, flag: "https://flagcdn.com/w40/ye.png" },
            { name: "Central Bank of Turkey", swift: "TCMBTR2A", city: "Ankara", country: "Turkey", lat: 39.9334, lon: 32.8597, flag: "https://flagcdn.com/w40/tr.png" },
            
            // African Central Banks
            { name: "South African Reserve Bank", swift: "SARBZAJJ", city: "Pretoria", country: "South Africa", lat: -25.7479, lon: 28.2293, flag: "https://flagcdn.com/w40/za.png" },
            { name: "Central Bank of Egypt", swift: "CBEGEGCX", city: "Cairo", country: "Egypt", lat: 30.0444, lon: 31.2357, flag: "https://flagcdn.com/w40/eg.png" },
            { name: "Central Bank of Nigeria", swift: "CBNINGLA", city: "Abuja", country: "Nigeria", lat: 9.0765, lon: 7.3986, flag: "https://flagcdn.com/w40/ng.png" },
            { name: "Central Bank of Kenya", swift: "CBKEKENX", city: "Nairobi", country: "Kenya", lat: -1.2921, lon: 36.8219, flag: "https://flagcdn.com/w40/ke.png" },
            { name: "Bank of Ghana", swift: "BAGHGHA4", city: "Accra", country: "Ghana", lat: 5.6037, lon: -0.1870, flag: "https://flagcdn.com/w40/gh.png" },
            { name: "Central Bank of Morocco", swift: "BKAMMAMC", city: "Rabat", country: "Morocco", lat: 34.0209, lon: -6.8416, flag: "https://flagcdn.com/w40/ma.png" },
            { name: "Bank of Algeria", swift: "BALGDZAL", city: "Algiers", country: "Algeria", lat: 36.7538, lon: 3.0588, flag: "https://flagcdn.com/w40/dz.png" },
            { name: "Central Bank of Tunisia", swift: "BCTNTNTT", city: "Tunis", country: "Tunisia", lat: 36.8065, lon: 10.1815, flag: "https://flagcdn.com/w40/tn.png" },
            { name: "Central Bank of Libya", swift: "CBLTLYLT", city: "Tripoli", country: "Libya", lat: 32.8872, lon: 13.1913, flag: "https://flagcdn.com/w40/ly.png" },
            { name: "Central Bank of Sudan", swift: "CBSDSDKH", city: "Khartoum", country: "Sudan", lat: 15.5007, lon: 32.5599, flag: "https://flagcdn.com/w40/sd.png" },
            { name: "National Bank of Ethiopia", swift: "NBETETAA", city: "Addis Ababa", country: "Ethiopia", lat: 9.1450, lon: 40.4897, flag: "https://flagcdn.com/w40/et.png" },
            { name: "Bank of Tanzania", swift: "TANZTZTB", city: "Dar es Salaam", country: "Tanzania", lat: -6.7924, lon: 39.2083, flag: "https://flagcdn.com/w40/tz.png" },
            { name: "Bank of Uganda", swift: "BAUGUGKA", city: "Kampala", country: "Uganda", lat: 0.3476, lon: 32.5825, flag: "https://flagcdn.com/w40/ug.png" },
            { name: "Central Bank of Rwanda", swift: "BRRWRWRW", city: "Kigali", country: "Rwanda", lat: -1.9441, lon: 30.0619, flag: "https://flagcdn.com/w40/rw.png" },
            { name: "Bank of Mauritius", swift: "BMUSMUMU", city: "Port Louis", country: "Mauritius", lat: -20.1609, lon: 57.5019, flag: "https://flagcdn.com/w40/mu.png" },
            { name: "Central Bank of Seychelles", swift: "CBSASCSC", city: "Victoria", country: "Seychelles", lat: -4.6191, lon: 55.4513, flag: "https://flagcdn.com/w40/sc.png" },
            { name: "Bank of Botswana", swift: "BBOTBWAG", city: "Gaborone", country: "Botswana", lat: -24.6282, lon: 25.9231, flag: "https://flagcdn.com/w40/bw.png" },
            { name: "Central Bank of Namibia", swift: "CBNKNANX", city: "Windhoek", country: "Namibia", lat: -22.5609, lon: 17.0658, flag: "https://flagcdn.com/w40/na.png" },
            { name: "Bank of Zambia", swift: "BAZAZMLX", city: "Lusaka", country: "Zambia", lat: -15.3875, lon: 28.3228, flag: "https://flagcdn.com/w40/zm.png" },
            { name: "Reserve Bank of Zimbabwe", swift: "RBZIZWHX", city: "Harare", country: "Zimbabwe", lat: -17.8252, lon: 31.0335, flag: "https://flagcdn.com/w40/zw.png" },
            { name: "Bank of Mozambique", swift: "BOMMMZMX", city: "Maputo", country: "Mozambique", lat: -25.9692, lon: 32.5732, flag: "https://flagcdn.com/w40/mz.png" },
            { name: "Bank of Madagascar", swift: "BAMGMGMG", city: "Antananarivo", country: "Madagascar", lat: -18.8792, lon: 47.5079, flag: "https://flagcdn.com/w40/mg.png" },
            { name: "Central Bank of Angola", swift: "BCBAOLUL", city: "Luanda", country: "Angola", lat: -8.8368, lon: 13.2343, flag: "https://flagcdn.com/w40/ao.png" },
            { name: "Bank of Central African States", swift: "BEACCMCH", city: "Yaoundé", country: "Cameroon", lat: 3.8480, lon: 11.5021, flag: "https://flagcdn.com/w40/cm.png" },
            { name: "Central Bank of West African States", swift: "BCEAOCV1", city: "Dakar", country: "Senegal", lat: 14.6928, lon: -17.4467, flag: "https://flagcdn.com/w40/sn.png" },
            { name: "Central Bank of Comoros", swift: "BCCCKMKM", city: "Moroni", country: "Comoros", lat: -11.7172, lon: 43.2476, flag: "https://flagcdn.com/w40/km.png" },
            { name: "Central Bank of Djibouti", swift: "CBDUDJDD", city: "Djibouti", country: "Djibouti", lat: 11.8251, lon: 42.5903, flag: "https://flagcdn.com/w40/dj.png" },
            { name: "Central Bank of São Tomé and Príncipe", swift: "BCSTSTST", city: "São Tomé", country: "São Tomé and Príncipe", lat: 0.3302, lon: 6.7333, flag: "https://flagcdn.com/w40/st.png" },
            { name: "Bank of Cape Verde", swift: "BCVDCVDC", city: "Praia", country: "Cape Verde", lat: 14.9331, lon: -23.5133, flag: "https://flagcdn.com/w40/cv.png" },
            { name: "Central Bank of Gambia", swift: "CBGMGMGM", city: "Banjul", country: "Gambia", lat: 13.4549, lon: -16.5790, flag: "https://flagcdn.com/w40/gm.png" },
            { name: "Central Bank of Guinea-Bissau", swift: "BCGBGWGW", city: "Bissau", country: "Guinea-Bissau", lat: 11.8636, lon: -15.5846, flag: "https://flagcdn.com/w40/gw.png" },
            { name: "Central Bank of Guinea", swift: "BCRGGIGI", city: "Conakry", country: "Guinea", lat: 9.6412, lon: -13.5784, flag: "https://flagcdn.com/w40/gn.png" },
            { name: "Bank of Sierra Leone", swift: "BSLSSLSS", city: "Freetown", country: "Sierra Leone", lat: 8.4657, lon: -13.2317, flag: "https://flagcdn.com/w40/sl.png" },
            { name: "Central Bank of Liberia", swift: "CBLRLRLR", city: "Monrovia", country: "Liberia", lat: 6.3004, lon: -10.7969, flag: "https://flagcdn.com/w40/lr.png" },
            { name: "Bank of Mali", swift: "BMLMLIML", city: "Bamako", country: "Mali", lat: 12.6392, lon: -8.0029, flag: "https://flagcdn.com/w40/ml.png" },
            { name: "Central Bank of Niger", swift: "BNNENENE", city: "Niamey", country: "Niger", lat: 13.5116, lon: 2.1251, flag: "https://flagcdn.com/w40/ne.png" },
            { name: "Central Bank of Burkina Faso", swift: "BCBFBFBF", city: "Ouagadougou", country: "Burkina Faso", lat: 12.3714, lon: -1.5197, flag: "https://flagcdn.com/w40/bf.png" },
            { name: "Bank of Chad", swift: "BCHTDJDJ", city: "N'Djamena", country: "Chad", lat: 12.1348, lon: 15.0557, flag: "https://flagcdn.com/w40/td.png" },
            { name: "Bank of Central African Republic", swift: "BCARCFGF", city: "Bangui", country: "Central African Republic", lat: 4.3947, lon: 18.5582, flag: "https://flagcdn.com/w40/cf.png" },
            { name: "Bank of Equatorial Guinea", swift: "BGEGQGQG", city: "Malabo", country: "Equatorial Guinea", lat: 3.7509, lon: 8.7361, flag: "https://flagcdn.com/w40/gq.png" },
            { name: "Bank of Gabon", swift: "BGBNGAGA", city: "Libreville", country: "Gabon", lat: 0.4162, lon: 9.4673, flag: "https://flagcdn.com/w40/ga.png" },
            { name: "Bank of Congo", swift: "BCGNCFCF", city: "Brazzaville", country: "Republic of Congo", lat: -4.2634, lon: 15.2429, flag: "https://flagcdn.com/w40/cg.png" },
            { name: "Central Bank of Democratic Republic of Congo", swift: "BCCDCFKN", city: "Kinshasa", country: "DR Congo", lat: -4.4419, lon: 15.2663, flag: "https://flagcdn.com/w40/cd.png" },
            { name: "Bank of Burundi", swift: "BBUBIBIB", city: "Bujumbura", country: "Burundi", lat: -3.3614, lon: 29.3599, flag: "https://flagcdn.com/w40/bi.png" },
            { name: "National Bank of Rwanda", swift: "NBRWRWRW", city: "Kigali", country: "Rwanda", lat: -1.9441, lon: 30.0619, flag: "https://flagcdn.com/w40/rw.png" },
            { name: "Bank of South Sudan", swift: "BSSSSSKN", city: "Juba", country: "South Sudan", lat: 4.8594, lon: 31.5712, flag: "https://flagcdn.com/w40/ss.png" },
            { name: "Bank of Eritrea", swift: "BERERERE", city: "Asmara", country: "Eritrea", lat: 15.3229, lon: 38.9251, flag: "https://flagcdn.com/w40/er.png" },
            { name: "National Bank of Ethiopia", swift: "NBEETETT", city: "Addis Ababa", country: "Ethiopia", lat: 9.1450, lon: 40.4897, flag: "https://flagcdn.com/w40/et.png" },
            { name: "Central Bank of Somalia", swift: "CBSOSOSO", city: "Mogadishu", country: "Somalia", lat: 2.0469, lon: 45.3182, flag: "https://flagcdn.com/w40/so.png" },
            { name: "Central Bank of Kenya", swift: "CBKEKENK", city: "Nairobi", country: "Kenya", lat: -1.2921, lon: 36.8219, flag: "https://flagcdn.com/w40/ke.png" },
            { name: "Bank of Tanzania", swift: "BOTBTZTZ", city: "Dar es Salaam", country: "Tanzania", lat: -6.7924, lon: 39.2083, flag: "https://flagcdn.com/w40/tz.png" },
            { name: "Bank of Uganda", swift: "BOUUGUGU", city: "Kampala", country: "Uganda", lat: 0.3476, lon: 32.5825, flag: "https://flagcdn.com/w40/ug.png" },
            { name: "Bank of Malawi", swift: "BMWKWKWK", city: "Lilongwe", country: "Malawi", lat: -13.9633, lon: 33.7741, flag: "https://flagcdn.com/w40/mw.png" },
            { name: "Bank of Zambia", swift: "BZAAZAZA", city: "Lusaka", country: "Zambia", lat: -15.3875, lon: 28.3228, flag: "https://flagcdn.com/w40/zm.png" },
            { name: "Bank of Zimbabwe", swift: "BZIMZWHZ", city: "Harare", country: "Zimbabwe", lat: -17.8252, lon: 31.0335, flag: "https://flagcdn.com/w40/zw.png" },
            { name: "Bank of Botswana", swift: "BBOTBWAB", city: "Gaborone", country: "Botswana", lat: -24.6282, lon: 25.9231, flag: "https://flagcdn.com/w40/bw.png" },
            { name: "Bank of Namibia", swift: "BONMNANX", city: "Windhoek", country: "Namibia", lat: -22.5609, lon: 17.0658, flag: "https://flagcdn.com/w40/na.png" },
            { name: "Bank of Lesotho", swift: "BLSLLELS", city: "Maseru", country: "Lesotho", lat: -29.3142, lon: 27.4833, flag: "https://flagcdn.com/w40/ls.png" },
            { name: "Central Bank of Eswatini", swift: "CBEESZSZ", city: "Mbabane", country: "Eswatini", lat: -26.3054, lon: 31.1367, flag: "https://flagcdn.com/w40/sz.png" },
            { name: "Bank of Mozambique", swift: "BOMMMZMM", city: "Maputo", country: "Mozambique", lat: -25.9692, lon: 32.5732, flag: "https://flagcdn.com/w40/mz.png" },
            { name: "Bank of Madagascar", swift: "BAMGMGMG", city: "Antananarivo", country: "Madagascar", lat: -18.8792, lon: 47.5079, flag: "https://flagcdn.com/w40/mg.png" },
            { name: "Bank of Mauritius", swift: "BMUSMUMU", city: "Port Louis", country: "Mauritius", lat: -20.1609, lon: 57.5019, flag: "https://flagcdn.com/w40/mu.png" },
            { name: "Bank of Seychelles", swift: "BOSCS CSC", city: "Victoria", country: "Seychelles", lat: -4.6191, lon: 55.4513, flag: "https://flagcdn.com/w40/sc.png" },
            { name: "Bank of Comoros", swift: "BCOMKMKM", city: "Moroni", country: "Comoros", lat: -11.7172, lon: 43.2476, flag: "https://flagcdn.com/w40/km.png" },
            { name: "Bank of Cape Verde", swift: "BCVDCVDC", city: "Praia", country: "Cape Verde", lat: 14.9331, lon: -23.5133, flag: "https://flagcdn.com/w40/cv.png" },
            { name: "Bank of São Tomé and Príncipe", swift: "BSTPSTST", city: "São Tomé", country: "São Tomé and Príncipe", lat: 0.3302, lon: 6.7333, flag: "https://flagcdn.com/w40/st.png" },
            { name: "Bank of Equatorial Guinea", swift: "BGEGQGQG", city: "Malabo", country: "Equatorial Guinea", lat: 3.7509, lon: 8.7361, flag: "https://flagcdn.com/w40/gq.png" },
            { name: "Bank of Gabon", swift: "BGBNGAGA", city: "Libreville", country: "Gabon", lat: 0.4162, lon: 9.4673, flag: "https://flagcdn.com/w40/ga.png" },
            { name: "Bank of Chad", swift: "BCHTDJDJ", city: "N'Djamena", country: "Chad", lat: 12.1348, lon: 15.0557, flag: "https://flagcdn.com/w40/td.png" },
            { name: "Bank of Central African Republic", swift: "BCARCFGF", city: "Bangui", country: "Central African Republic", lat: 4.3947, lon: 18.5582, flag: "https://flagcdn.com/w40/cf.png" },
            { name: "Bank of Democratic Republic of Congo", swift: "BCDDCFKN", city: "Kinshasa", country: "DR Congo", lat: -4.4419, lon: 15.2663, flag: "https://flagcdn.com/w40/cd.png" },
            { name: "Bank of Republic of Congo", swift: "BCGNCFCF", city: "Brazzaville", country: "Republic of Congo", lat: -4.2634, lon: 15.2429, flag: "https://flagcdn.com/w40/cg.png" },
            { name: "Bank of Burundi", swift: "BBUBIBIB", city: "Bujumbura", country: "Burundi", lat: -3.3614, lon: 29.3599, flag: "https://flagcdn.com/w40/bi.png" },
            { name: "Bank of Angola", swift: "BAOAAOLU", city: "Luanda", country: "Angola", lat: -8.8368, lon: 13.2343, flag: "https://flagcdn.com/w40/ao.png" },
            
            // Latin American Central Banks
            { name: "Central Bank of Brazil", swift: "BCBRBRCR", city: "Brasília", country: "Brazil", lat: -15.7801, lon: -47.9292, flag: "https://flagcdn.com/w40/br.png" },
            { name: "Bank of Mexico", swift: "BANXMXMM", city: "Mexico City", country: "Mexico", lat: 19.4326, lon: -99.1332, flag: "https://flagcdn.com/w40/mx.png" },
            { name: "Central Bank of Argentina", swift: "BCRAARBA", city: "Buenos Aires", country: "Argentina", lat: -34.6037, lon: -58.3816, flag: "https://flagcdn.com/w40/ar.png" },
            { name: "Central Bank of Chile", swift: "BCCHTHTH", city: "Santiago", country: "Chile", lat: -33.4489, lon: -70.6693, flag: "https://flagcdn.com/w40/cl.png" },
            { name: "Bank of the Republic of Colombia", swift: "BRCOCOBB", city: "Bogotá", country: "Colombia", lat: 4.7110, lon: -74.0721, flag: "https://flagcdn.com/w40/co.png" },
            { name: "Central Bank of Peru", swift: "BCRPPEPL", city: "Lima", country: "Peru", lat: -12.0464, lon: -77.0428, flag: "https://flagcdn.com/w40/pe.png" },
            { name: "Central Bank of Venezuela", swift: "BCVEVEVE", city: "Caracas", country: "Venezuela", lat: 10.4806, lon: -66.9036, flag: "https://flagcdn.com/w40/ve.png" },
            { name: "Central Bank of Ecuador", swift: "BCECECEB", city: "Quito", country: "Ecuador", lat: -0.1807, lon: -78.4678, flag: "https://flagcdn.com/w40/ec.png" },
            { name: "Central Bank of Bolivia", swift: "BCBOBOBL", city: "La Paz", country: "Bolivia", lat: -16.5000, lon: -68.1193, flag: "https://flagcdn.com/w40/bo.png" },
            { name: "Central Bank of Paraguay", swift: "BCPYPYPY", city: "Asunción", country: "Paraguay", lat: -25.2637, lon: -57.5759, flag: "https://flagcdn.com/w40/py.png" },
            { name: "Central Bank of Uruguay", swift: "BCAUUYUY", city: "Montevideo", country: "Uruguay", lat: -34.9011, lon: -56.1645, flag: "https://flagcdn.com/w40/uy.png" },
            { name: "Central Bank of Guyana", swift: "BCGBGYGY", city: "Georgetown", country: "Guyana", lat: 6.8013, lon: -58.1551, flag: "https://flagcdn.com/w40/gy.png" },
            { name: "Central Bank of Suriname", swift: "CBSESRSE", city: "Paramaribo", country: "Suriname", lat: 5.8520, lon: -55.2038, flag: "https://flagcdn.com/w40/sr.png" },
            { name: "Bank of Guatemala", swift: "BAGUGTGZ", city: "Guatemala City", country: "Guatemala", lat: 14.6349, lon: -90.5069, flag: "https://flagcdn.com/w40/gt.png" },
            { name: "Central Bank of Honduras", swift: "BCHHHNHN", city: "Tegucigalpa", country: "Honduras", lat: 14.0723, lon: -87.1921, flag: "https://flagcdn.com/w40/hn.png" },
            { name: "Central Bank of Nicaragua", swift: "BCNININI", city: "Managua", country: "Nicaragua", lat: 12.1145, lon: -86.2362, flag: "https://flagcdn.com/w40/ni.png" },
            { name: "Central Bank of Costa Rica", swift: "BCCR CRCR", city: "San José", country: "Costa Rica", lat: 9.9281, lon: -84.0907, flag: "https://flagcdn.com/w40/cr.png" },
            { name: "Central Bank of Panama", swift: "BPNTPAPA", city: "Panama City", country: "Panama", lat: 8.9824, lon: -79.5199, flag: "https://flagcdn.com/w40/pa.png" },
            { name: "Central Bank of Dominican Republic", swift: "BCRDMDMD", city: "Santo Domingo", country: "Dominican Republic", lat: 18.4861, lon: -69.9312, flag: "https://flagcdn.com/w40/do.png" },
            { name: "Central Bank of Cuba", swift: "BCCUCUCU", city: "Havana", country: "Cuba", lat: 23.1136, lon: -82.3666, flag: "https://flagcdn.com/w40/cu.png" },
            { name: "Central Bank of Jamaica", swift: "BCJAJMKA", city: "Kingston", country: "Jamaica", lat: 17.9712, lon: -76.7936, flag: "https://flagcdn.com/w40/jm.png" },
            { name: "Central Bank of Trinidad and Tobago", swift: "CBTTTTTT", city: "Port of Spain", country: "Trinidad and Tobago", lat: 10.6596, lon: -61.5217, flag: "https://flagcdn.com/w40/tt.png" },
            { name: "Central Bank of Bahamas", swift: "CBBABABA", city: "Nassau", country: "Bahamas", lat: 25.0443, lon: -77.3504, flag: "https://flagcdn.com/w40/bs.png" },
            { name: "Central Bank of Barbados", swift: "CBBDBDBD", city: "Bridgetown", country: "Barbados", lat: 13.1939, lon: -59.5432, flag: "https://flagcdn.com/w40/bb.png" },
            { name: "Eastern Caribbean Central Bank", swift: "ECCBKNKA", city: "Basseterre", country: "Saint Kitts and Nevis", lat: 17.3026, lon: -62.7177, flag: "https://flagcdn.com/w40/kn.png" },
            { name: "Central Bank of Belize", swift: "CBBZBZBZ", city: "Belmopan", country: "Belize", lat: 17.2510, lon: -88.7590, flag: "https://flagcdn.com/w40/bz.png" },
            { name: "Central Bank of Haiti", swift: "CBHTHTHT", city: "Port-au-Prince", country: "Haiti", lat: 18.5944, lon: -72.3074, flag: "https://flagcdn.com/w40/ht.png" },
            
            // Pacific Island Central Banks
            { name: "Reserve Bank of Fiji", swift: "RBVUVUVU", city: "Suva", country: "Fiji", lat: -18.1416, lon: 178.4419, flag: "https://flagcdn.com/w40/fj.png" },
            { name: "Central Bank of Samoa", swift: "CBSWSWSW", city: "Apia", country: "Samoa", lat: -13.8310, lon: -171.7518, flag: "https://flagcdn.com/w40/ws.png" },
            { name: "Bank of Papua New Guinea", swift: "BPNGPGPG", city: "Port Moresby", country: "Papua New Guinea", lat: -9.4438, lon: 147.1803, flag: "https://flagcdn.com/w40/pg.png" },
            { name: "Central Bank of Solomon Islands", swift: "CBSISBSB", city: "Honiara", country: "Solomon Islands", lat: -9.4280, lon: 159.9559, flag: "https://flagcdn.com/w40/sb.png" },
            { name: "Central Bank of Vanuatu", swift: "CBVUVUVU", city: "Port Vila", country: "Vanuatu", lat: -17.7348, lon: 168.3221, flag: "https://flagcdn.com/w40/vu.png" },
            { name: "Central Bank of Tonga", swift: "CBTNTNTN", city: "Nuku'alofa", country: "Tonga", lat: -21.1390, lon: -175.1799, flag: "https://flagcdn.com/w40/to.png" },
            { name: "Central Bank of Kiribati", swift: "CBKIKIKI", city: "Tarawa", country: "Kiribati", lat: 1.4518, lon: 173.0171, flag: "https://flagcdn.com/w40/ki.png" },
            { name: "Central Bank of Tuvalu", swift: "CBTVTVTV", city: "Funafuti", country: "Tuvalu", lat: -8.5240, lon: 179.1989, flag: "https://flagcdn.com/w40/tv.png" },
            { name: "Central Bank of Nauru", swift: "CBNRNRNR", city: "Yaren", country: "Nauru", lat: -0.5473, lon: 166.9207, flag: "https://flagcdn.com/w40/nr.png" },
            { name: "Central Bank of Palau", swift: "CBPWPWPW", city: "Ngerulmud", country: "Palau", lat: 7.5000, lon: 134.6244, flag: "https://flagcdn.com/w40/pw.png" },
            { name: "Central Bank of Marshall Islands", swift: "CBMHMHMH", city: "Majuro", country: "Marshall Islands", lat: 7.1164, lon: 171.1845, flag: "https://flagcdn.com/w40/mh.png" },
            { name: "Central Bank of Micronesia", swift: "CBFMFMFM", city: "Palikir", country: "Micronesia", lat: 6.9240, lon: 158.1619, flag: "https://flagcdn.com/w40/fm.png" }
        ];
        
        // Add the target bank (Bank Davit Kurniawan Indonesia) to the list
        this.banks = [...centralBanks, this.targetBank];
        this.renderBanksList();
    }
    
    renderBanksList() {
        const banksList = document.getElementById('banksList');
        banksList.innerHTML = '';
        
        this.banks.forEach((bank, index) => {
            const bankItem = document.createElement('div');
            bankItem.className = 'bank-item';
            bankItem.innerHTML = `
                <img src="${bank.flag}" alt="${bank.country}" class="bank-flag">
                <div class="bank-info">
                    <div class="bank-name">${bank.name}</div>
                    <div class="bank-details">
                        <div>${bank.city}, ${bank.country}</div>
                        <div class="bank-swift">SWIFT: ${bank.swift}</div>
                    </div>
                </div>
            `;
            
            bankItem.addEventListener('click', () => {
                this.triggerManualTransfer(bank);
            });
            
            banksList.appendChild(bankItem);
        });
    }
    
    setupMap() {
        const canvas = document.getElementById('mapCanvas');
        const ctx = canvas.getContext('2d');
        
        // Set canvas size
        const resizeCanvas = () => {
            const container = canvas.parentElement;
            canvas.width = container.clientWidth;
            canvas.height = container.clientHeight;
            this.drawMap();
        };
        
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();
        
        this.drawMap();
    }
    
    drawMap() {
        const canvas = document.getElementById('mapCanvas');
        const ctx = canvas.getContext('2d');
        
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Menghapus grid dan koneksi; kanvas dibiarkan kosong
    }
    
    lonToX(lon, width) {
        return ((lon + 180) / 360) * width;
    }
    
    latToY(lat, height) {
        return ((90 - lat) / 180) * height;
    }
    
    drawConnections(ctx, canvas) {
        // Dinonaktifkan
    }
    
    setupEventListeners() {
        // Play/Pause button
        document.getElementById('playPause').addEventListener('click', () => {
            this.togglePlayPause();
        });
        
        // Reset button
        document.getElementById('reset').addEventListener('click', () => {
            this.resetSimulation();
        });
        
        // 3D Toggle button
        document.getElementById('toggle3D').addEventListener('click', () => {
            this.toggle3D();
        });
        
        // Speed slider
        const speedSlider = document.getElementById('speedSlider');
        speedSlider.addEventListener('input', (e) => {
            this.simulationSpeed = parseInt(e.target.value);
            document.getElementById('speedValue').textContent = this.simulationSpeed + 'x';
        });
        
        // Refresh banks button
        document.getElementById('refreshBanks').addEventListener('click', () => {
            this.refreshBanks();
        });
    }
    
    togglePlayPause() {
        this.isPlaying = !this.isPlaying;
        const button = document.getElementById('playPause');
        const icon = button.querySelector('i');
        
        if (this.isPlaying) {
            icon.className = 'fas fa-pause';
            this.startSimulation();
        } else {
            icon.className = 'fas fa-play';
            this.stopSimulation();
        }
    }
    
    startSimulation() {
        this.clearGlobeFlows();
        this.spawnAllGlobeFlows(true);
        this.simulationInterval = setInterval(() => {
            if (this.isPlaying) {
                this.generateTransaction();
            }
        }, 2000 / this.simulationSpeed);
        
        this.particleAnimation();
    }
    
    stopSimulation() {
        if (this.simulationInterval) {
            clearInterval(this.simulationInterval);
        }
    }
    
    resetSimulation() {
        this.stopSimulation();
        this.isPlaying = false;
        this.totalVolume = 0;
        this.transactionCount = 0;
        this.tps = 0;
        this.avgTransaction = 0;
        this.transactions = [];
        this.particles = [];
        this.transactionLog = [];
        
        document.getElementById('playPause').querySelector('i').className = 'fas fa-play';
        document.getElementById('transactionLog').innerHTML = '';
        this.updateDashboard();
        this.clearParticles();
        this.clearGlobeFlows();
    }
    
    toggle3D() {
        this.is3D = !this.is3D;
        const button = document.getElementById('toggle3D');
        button.classList.toggle('active', this.is3D);
        
        if (this.is3D) {
            this.init3DGlobe();
        } else {
            this.destroy3DGlobe();
        }
    }
    
    init3DGlobe() {
        // Initialize Three.js 3D globe (simplified implementation)
        console.log('3D Globe mode activated');
    }
    
    destroy3DGlobe() {
        // Clean up 3D globe
        console.log('3D Globe mode deactivated');
    }

    clearGlobeFlows() {
        if (this.bgFlowsGroup) {
            while (this.bgFlowsGroup.children.length) {
                const obj = this.bgFlowsGroup.children.pop();
                if (obj.geometry) obj.geometry.dispose();
                if (obj.material) obj.material.dispose();
            }
        }
        if (this.bgAccumulatorGroup) {
            while (this.bgAccumulatorGroup.children.length) {
                const obj = this.bgAccumulatorGroup.children.pop();
                if (obj.geometry) obj.geometry.dispose();
                if (obj.material) obj.material.dispose();
            }
        }
        this.bgFlows = [];
        this.accumulatorDots = [];
    }
    
    generateTransaction() {
        // Select random source bank
        const sourceBanks = this.banks.filter(bank => bank.name !== this.targetBank.name);
        const sourceBank = sourceBanks[Math.floor(Math.random() * sourceBanks.length)];
        
        // Generate random transaction amount (in millions USD)
        const amount = Math.floor(Math.random() * 500) + 50; // 50-550 million USD
        
        // Create transaction
        const transaction = {
            id: Date.now() + Math.random(),
            source: sourceBank,
            target: this.targetBank,
            amount: amount,
            timestamp: new Date(),
            status: 'pending'
        };
        
        this.transactions.push(transaction);
        this.transactionCount++;
        this.totalVolume += amount;
        
        this.createGlobeArcFlow(transaction, { showLabel: true, icon: false, compact: true });
        
        // Add to transaction log
        this.addToTransactionLog(transaction);
        
        // Update dashboard
        this.updateDashboard();
        
        // Update TPS
        this.updateTPS();
    }
    
    createMoneyParticle(transaction) {
        const particle = document.createElement('div');
        particle.className = 'money-particle';
        particle.innerHTML = `
            <i class="fas fa-money-bill-wave particle-icon"></i>
            <span class="particle-amount">$${transaction.amount}M</span>
        `;
        
        // Calculate start and end positions
        const startX = Math.random() * (window.innerWidth - 200);
        const startY = Math.random() * (window.innerHeight - 100);
        const endX = window.innerWidth - 200;
        const endY = window.innerHeight - 150;
        
        particle.style.left = startX + 'px';
        particle.style.top = startY + 'px';
        
        document.getElementById('particleContainer').appendChild(particle);
        
        // Animate particle
        this.animateParticle(particle, startX, startY, endX, endY, transaction);
    }
    
    animateParticle(particle, startX, startY, endX, endY, transaction) {
        const duration = 3000 / this.simulationSpeed;
        const startTime = Date.now();
        
        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Cubic easing for smooth animation
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            
            const currentX = startX + (endX - startX) * easeProgress;
            const currentY = startY + (endY - startY) * easeProgress;
            
            particle.style.left = currentX + 'px';
            particle.style.top = currentY + 'px';
            
            // Change color based on progress
            const hue = 120 * (1 - progress); // Green to Red
            particle.style.borderColor = `hsl(${hue}, 70%, 50%)`;
            particle.style.boxShadow = `0 4px 20px hsla(${hue}, 70%, 50%, 0.3)`;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                // Particle reached destination
                this.createImpactEffect(endX, endY);
                particle.remove();
                
                // Update transaction status
                transaction.status = 'completed';
            }
        };
        
        animate();
    }
    
    createImpactEffect(x, y) {
        const impact = document.createElement('div');
        impact.className = 'impact-ring';
        impact.style.left = (x - 50) + 'px';
        impact.style.top = (y - 50) + 'px';
        
        document.getElementById('particleContainer').appendChild(impact);
        
        setTimeout(() => {
            impact.remove();
        }, 1000);
    }
    
    addToTransactionLog(transaction) {
        const logEntry = document.createElement('div');
        logEntry.className = 'log-entry';
        logEntry.innerHTML = `
            <img src="${transaction.source.flag}" alt="${transaction.source.country}" class="log-flag">
            <div class="log-details">
                <div class="log-source">${transaction.source.name}</div>
                <div class="log-amount">$${transaction.amount}M</div>
                <div class="log-time">${transaction.timestamp.toLocaleTimeString()}</div>
            </div>
        `;
        
        const logContainer = document.getElementById('transactionLog');
        logContainer.insertBefore(logEntry, logContainer.firstChild);
        
        // Keep only last 10 transactions
        if (logContainer.children.length > 10) {
            logContainer.removeChild(logContainer.lastChild);
        }
    }
    
    updateDashboard() {
        document.getElementById('totalVolume').textContent = `$${(this.totalVolume / 1000).toFixed(1)}B`;
        document.getElementById('transactionCount').textContent = this.transactionCount.toLocaleString();
        document.getElementById('tps').textContent = this.tps.toFixed(1);
        
        if (this.transactionCount > 0) {
            this.avgTransaction = this.totalVolume / this.transactionCount;
            document.getElementById('avgTransaction').textContent = `$${this.avgTransaction.toFixed(0)}M`;
        }
    }
    
    updateTPS() {
        // Calculate transactions per second based on last 10 seconds
        const now = Date.now();
        const recentTransactions = this.transactions.filter(t => 
            now - t.timestamp.getTime() < 10000
        );
        
        this.tps = recentTransactions.length / 10;
    }
    
    triggerManualTransfer(bank) {
        if (bank.name === this.targetBank.name) return;
        
        // Create immediate transfer
        const amount = Math.floor(Math.random() * 200) + 100;
        const transaction = {
            id: Date.now() + Math.random(),
            source: bank,
            target: this.targetBank,
            amount: amount,
            timestamp: new Date(),
            status: 'pending'
        };
        
        this.transactions.push(transaction);
        this.transactionCount++;
        this.totalVolume += amount;
        
        this.createGlobeArcFlow(transaction, { showLabel: true, icon: true, compact: false });
        this.addToTransactionLog(transaction);
        this.updateDashboard();
        this.updateTPS();
        
        // Highlight the bank
        this.highlightBank(bank);
    }
    
    highlightBank(bank) {
        const bankItems = document.querySelectorAll('.bank-item');
        bankItems.forEach(item => item.classList.remove('active'));
        
        // Find and highlight the clicked bank
        const bankIndex = this.banks.findIndex(b => b.name === bank.name);
        if (bankIndex !== -1 && bankIndex < bankItems.length) {
            bankItems[bankIndex].classList.add('active');
            
            setTimeout(() => {
                bankItems[bankIndex].classList.remove('active');
            }, 2000);
        }
    }
    
    refreshBanks() {
        this.renderBanksList();
        this.drawMap();
        
        // Show refresh animation
        const button = document.getElementById('refreshBanks');
        const icon = button.querySelector('i');
        icon.style.animation = 'spin 1s ease-in-out';
        
        setTimeout(() => {
            icon.style.animation = '';
        }, 1000);
    }
    
    clearParticles() {
        const container = document.getElementById('particleContainer');
        container.innerHTML = '';
    }
    
    particleAnimation() {
        if (!this.isPlaying) return;
        
        // Add some ambient particles for visual effect
        if (Math.random() < 0.1) {
            this.createAmbientParticle();
        }
        
        requestAnimationFrame(() => this.particleAnimation());
    }
    
    createAmbientParticle() {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = '2px';
        particle.style.height = '2px';
        particle.style.backgroundColor = 'rgba(0, 212, 255, 0.6)';
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '40';
        
        const startX = Math.random() * window.innerWidth;
        const startY = Math.random() * window.innerHeight;
        
        particle.style.left = startX + 'px';
        particle.style.top = startY + 'px';
        
        document.getElementById('particleContainer').appendChild(particle);
        
        // Animate ambient particle
        const duration = 5000 + Math.random() * 5000;
        const startTime = Date.now();
        
        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = elapsed / duration;
            
            if (progress < 1) {
                particle.style.opacity = 1 - progress;
                particle.style.transform = `scale(${1 - progress * 0.5})`;
                requestAnimationFrame(animate);
            } else {
                particle.remove();
            }
        };
        
        animate();
    }
    
    hideLoading() {
        const loadingOverlay = document.getElementById('loadingOverlay');
        loadingOverlay.style.opacity = '0';
        setTimeout(() => {
            loadingOverlay.style.display = 'none';
        }, 500);
    }

    initEarthBackground() {
        const container = document.querySelector('.app-container') || document.body;
        if (!container) return;
        this.bgScene = new THREE.Scene();
        const width = window.innerWidth;
        const height = window.innerHeight;
        this.bgCamera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
        this.bgCamera.position.set(0, 0, 3.2);
        this.bgRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        this.bgRenderer.setSize(width, height);
        this.bgRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.bgRenderer.domElement.style.position = 'fixed';
        this.bgRenderer.domElement.style.top = '0';
        this.bgRenderer.domElement.style.left = '0';
        this.bgRenderer.domElement.style.width = '100%';
        this.bgRenderer.domElement.style.height = '100%';
        this.bgRenderer.domElement.style.zIndex = '-1';
        this.bgRenderer.domElement.style.pointerEvents = 'none';
        container.appendChild(this.bgRenderer.domElement);
        if (THREE.EffectComposer && THREE.RenderPass && THREE.UnrealBloomPass) {
            this.bgComposer = new THREE.EffectComposer(this.bgRenderer);
            this.bgRenderPass = new THREE.RenderPass(this.bgScene, this.bgCamera);
            this.bgBloomPass = new THREE.UnrealBloomPass(new THREE.Vector2(width, height), 0.85, 0.5, 0.2);
            this.bgComposer.addPass(this.bgRenderPass);
            this.bgComposer.addPass(this.bgBloomPass);
        }
        const geometry = new THREE.SphereGeometry(1, 64, 64);
        const loader = new THREE.TextureLoader();
        const earthTex = loader.load('https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg');
        const specTex = loader.load('https://threejs.org/examples/textures/planets/earth_specular_2048.jpg');
        const material = new THREE.MeshPhongMaterial({
            map: earthTex,
            specularMap: specTex,
            shininess: 5
        });
        this.bgGlobe = new THREE.Mesh(geometry, material);
        this.bgScene.add(this.bgGlobe);
        this.bgMarkersGroup = new THREE.Group();
        this.bgFlowsGroup = new THREE.Group();
        this.bgAccumulatorGroup = new THREE.Group();
        this.bgGlobe.add(this.bgMarkersGroup);
        this.bgGlobe.add(this.bgFlowsGroup);
        this.bgGlobe.add(this.bgAccumulatorGroup);
        this.addGlobeBankMarkers();
        const targetPos = this.latLonToVector3(this.targetBank.lat, this.targetBank.lon, 1.001);
        this.targetNormal = targetPos.clone().normalize();
        let a = new THREE.Vector3(0, 1, 0);
        if (Math.abs(this.targetNormal.dot(a)) > 0.95) a = new THREE.Vector3(1, 0, 0);
        this.targetBasisU = new THREE.Vector3().crossVectors(this.targetNormal, a).normalize();
        this.targetBasisV = new THREE.Vector3().crossVectors(this.targetNormal, this.targetBasisU).normalize();
        const ambient = new THREE.AmbientLight(0x666666);
        this.bgScene.add(ambient);
        const dirLight = new THREE.DirectionalLight(0xffffff, 1.0);
        dirLight.position.set(5, 2, 3);
        this.bgScene.add(dirLight);
        const starGeo = new THREE.BufferGeometry();
        const starCount = 500;
        const positions = new Float32Array(starCount * 3);
        for (let i = 0; i < starCount; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 50;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 50;
            positions[i * 3 + 2] = -10 - Math.random() * 40;
        }
        starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const starMat = new THREE.PointsMaterial({ color: 0x00d4ff, size: 0.02, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending });
        const stars = new THREE.Points(starGeo, starMat);
        this.bgScene.add(stars);
        const onResize = () => {
            const w = window.innerWidth;
            const h = window.innerHeight;
            this.bgCamera.aspect = w / h;
            this.bgCamera.updateProjectionMatrix();
            this.bgRenderer.setSize(w, h);
            if (this.bgComposer) {
                this.bgComposer.setSize(w, h);
                this.bgBloomPass.setSize(w, h);
            }
        };
        window.addEventListener('resize', onResize);
        this.bgAnimationId = requestAnimationFrame(() => this.animateEarthBackground());
    }

    animateEarthBackground() {
        if (this.bgGlobe) {
            this.bgGlobe.rotation.y += 0.0008 * this.simulationSpeed;
        }
        if (this.bgFlows.length) {
            const now = performance.now();
            for (let i = this.bgFlows.length - 1; i >= 0; i--) {
                const flow = this.bgFlows[i];
                const elapsed = now - flow.startTime;
                let allDone = true;
                for (let j = 0; j < flow.particles.length; j++) {
                    const pElapsed = elapsed - flow.offsets[j];
                    const progress = Math.min(Math.max(pElapsed / flow.duration, 0), 1);
                    const ease = 1 - Math.pow(1 - progress, 3);
                    const pos = flow.curve.getPoint(ease);
                    flow.particles[j].position.copy(pos);
                    const hue = 120 * (1 - progress);
                    flow.particles[j].material.color.setHSL(hue / 360, 0.7, 0.5);
                    if (j === 0) {
                        const screen = this.worldToScreen(pos);
                        if (flow.label) {
                            flow.label.style.left = `${screen.x}px`;
                            flow.label.style.top = `${screen.y}px`;
                            flow.label.style.borderColor = `hsl(${hue}, 70%, 50%)`;
                            flow.label.style.boxShadow = `0 4px 20px hsla(${hue},70%,50%,0.3)`;
                        }
                    }
                    if (progress < 1) allDone = false;
                }
                if (allDone) {
                    if (flow.label) {
                        const endPos = flow.curve.getPoint(1);
                        const screen = this.worldToScreen(endPos);
                        this.createImpactEffect(screen.x, screen.y);
                        flow.label.remove();
                    }
                    this.bgFlowsGroup.remove(flow.line);
                    flow.line.geometry.dispose();
                    flow.line.material.dispose();
                    if (flow.arrow) {
                        this.bgFlowsGroup.remove(flow.arrow);
                        flow.arrow.geometry.dispose();
                        flow.arrow.material.dispose();
                    }
                    for (const pm of flow.particles) {
                        this.bgFlowsGroup.remove(pm);
                        pm.geometry.dispose();
                        pm.material.dispose();
                    }
                    this.bgFlows.splice(i, 1);
                    this.createAccumulatorDot(flow.amount);
                }
            }
        }
        if (this.accumulatorDots.length && this.targetNormal) {
            for (const dot of this.accumulatorDots) {
                dot.angle += dot.angularSpeed;
                const rSurface = 1.008;
                const pos = this.targetNormal.clone().multiplyScalar(rSurface)
                    .add(this.targetBasisU.clone().multiplyScalar(Math.cos(dot.angle) * dot.orbitRadius))
                    .add(this.targetBasisV.clone().multiplyScalar(Math.sin(dot.angle) * dot.orbitRadius));
                dot.mesh.position.copy(pos);
                dot.mesh.material.opacity = Math.min(1, dot.mesh.material.opacity + 0.01);
            }
            this.bgAccumulatorGroup.rotation.y += 0.0001 * this.simulationSpeed;
        }
        if (this.bgComposer) {
            this.bgComposer.render();
        } else if (this.bgRenderer && this.bgScene && this.bgCamera) {
            this.bgRenderer.render(this.bgScene, this.bgCamera);
        }
        this.bgAnimationId = requestAnimationFrame(() => this.animateEarthBackground());
    }

    destroyEarthBackground() {
        if (this.bgAnimationId) cancelAnimationFrame(this.bgAnimationId);
        if (this.bgRenderer) {
            this.bgRenderer.dispose();
            const container = document.querySelector('.background-grid');
            if (container) container.innerHTML = '';
        }
        this.bgScene = null;
        this.bgCamera = null;
        this.bgRenderer = null;
        this.bgGlobe = null;
        this.bgAnimationId = null;
    }

    addGlobeBankMarkers() {
        if (!this.bgMarkersGroup) return;
        this.bgMarkersGroup.clear();
        const radius = 1.001;
        this.banks.forEach(bank => {
            const pos = this.latLonToVector3(bank.lat, bank.lon, radius);
            const color = bank.name === this.targetBank.name ? 0xff6b6b : 0x51cf66;
            const geo = new THREE.SphereGeometry(0.015, 12, 12);
            const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending });
            const dot = new THREE.Mesh(geo, mat);
            dot.position.copy(pos);
            this.bgMarkersGroup.add(dot);
        });
    }

    latLonToVector3(lat, lon, radius = 1) {
        const phi = (90 - lat) * Math.PI / 180;
        const theta = (lon + 180) * Math.PI / 180;
        const x = -radius * Math.sin(phi) * Math.cos(theta);
        const y = radius * Math.cos(phi);
        const z = radius * Math.sin(phi) * Math.sin(theta);
        return new THREE.Vector3(x, y, z);
    }

    worldToScreen(vec3) {
        const v = vec3.clone().project(this.bgCamera);
        return {
            x: (v.x * 0.5 + 0.5) * window.innerWidth,
            y: (-v.y * 0.5 + 0.5) * window.innerHeight
        };
    }

    createGlobeArcFlow(transaction, options = { showLabel: true, icon: true, compact: false }) {
        if (!this.bgScene || !this.bgGlobe || !this.bgFlowsGroup) return;
        const rSurface = 1.001;
        const start = this.latLonToVector3(transaction.source.lat, transaction.source.lon, rSurface);
        const end = this.latLonToVector3(transaction.target.lat, transaction.target.lon, rSurface);
        const mid = start.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(1.25);
        const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
        const points = curve.getPoints(64);
        const geo = new THREE.BufferGeometry().setFromPoints(points);
        const colors = [];
        for (let i = 0; i < points.length; i++) {
            const t = i / (points.length - 1);
            const hue = 120 * (1 - t);
            const color = new THREE.Color();
            color.setHSL(hue / 360, 0.7, 0.5);
            colors.push(color.r, color.g, color.b);
        }
        geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
        const lineMat = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending });
        const line = new THREE.Line(geo, lineMat);
        this.bgFlowsGroup.add(line);
        const tangentEnd = curve.getTangent(1).clone().normalize();
        const coneGeo = new THREE.ConeGeometry(0.035, 0.12, 16);
        const coneMat = new THREE.MeshBasicMaterial({ color: 0xff6b6b, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending });
        const arrow = new THREE.Mesh(coneGeo, coneMat);
        arrow.position.copy(end.clone().add(tangentEnd.clone().multiplyScalar(0.05)));
        const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), tangentEnd);
        arrow.quaternion.copy(quat);
        this.bgFlowsGroup.add(arrow);
        const particles = [];
        const offsets = [];
        for (let i = 0; i < 3; i++) {
            const pGeo = new THREE.SphereGeometry(0.02, 12, 12);
            const pMat = new THREE.MeshBasicMaterial({ color: 0x51cf66, blending: THREE.AdditiveBlending, transparent: true, opacity: 0.95 });
            const pm = new THREE.Mesh(pGeo, pMat);
            pm.position.copy(start);
            this.bgFlowsGroup.add(pm);
            particles.push(pm);
            offsets.push(i * (400 / this.simulationSpeed));
        }
        let label = null;
        if (options.showLabel) {
            label = document.createElement('div');
            label.className = 'money-particle';
            if (options.icon) {
                label.innerHTML = `<i class="fas fa-money-bill-wave particle-icon"></i><span class="particle-amount">$${transaction.amount}M</span>`;
            } else {
                label.innerHTML = `<span class="particle-amount">$${transaction.amount}M</span>`;
            }
            if (options.compact) {
                label.style.fontSize = '11px';
                label.style.padding = '2px 6px';
                label.style.opacity = '0.9';
            }
            document.getElementById('particleContainer').appendChild(label);
        }
        const duration = 4000 / this.simulationSpeed;
        this.bgFlows.push({
            curve,
            line,
            arrow,
            particles,
            offsets,
            startTime: performance.now(),
            duration,
            label,
            amount: transaction.amount
        });
    }

    spawnAllGlobeFlows(showLabels = false) {
        if (!this.banks || !this.banks.length) return;
        const sourceBanks = this.banks.filter(b => b.name !== this.targetBank.name);
        sourceBanks.forEach((bank, idx) => {
            const amount = Math.floor(Math.random() * 400) + 100;
            const transaction = {
                id: Date.now() + Math.random(),
                source: bank,
                target: this.targetBank,
                amount,
                timestamp: new Date(),
                status: 'pending'
            };
            this.createGlobeArcFlow(transaction, { showLabel: showLabels, icon: false, compact: true });
        });
    }

    createAccumulatorDot(amount) {
        if (!this.bgAccumulatorGroup || !this.targetNormal) return;
        const size = Math.min(0.05, 0.02 + amount / 20000);
        const geo = new THREE.SphereGeometry(size, 12, 12);
        const mat = new THREE.MeshBasicMaterial({ color: 0xff6b6b, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending });
        const mesh = new THREE.Mesh(geo, mat);
        const rSurface = 1.008;
        const initialAngle = Math.random() * Math.PI * 2;
        const orbitRadius = 0.12 + Math.random() * 0.08;
        const pos = this.targetNormal.clone().multiplyScalar(rSurface)
            .add(this.targetBasisU.clone().multiplyScalar(Math.cos(initialAngle) * orbitRadius))
            .add(this.targetBasisV.clone().multiplyScalar(Math.sin(initialAngle) * orbitRadius));
        mesh.position.copy(pos);
        this.bgAccumulatorGroup.add(mesh);
        this.accumulatorDots.push({
            mesh,
            angle: initialAngle,
            orbitRadius,
            angularSpeed: 0.01 + Math.random() * 0.01
        });
        if (this.accumulatorDots.length > 150) {
            const old = this.accumulatorDots.shift();
            this.bgAccumulatorGroup.remove(old.mesh);
            old.mesh.geometry.dispose();
            old.mesh.material.dispose();
        }
    }
}

// Initialize the simulation when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new GlobalBankingSimulation();
});
