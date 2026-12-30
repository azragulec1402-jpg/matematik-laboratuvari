export const GRADES = [
  "1. Sınıf",
  "2. Sınıf",
  "3. Sınıf",
  "4. Sınıf",
  "5. Sınıf",
  "6. Sınıf",
  "7. Sınıf",
  "8. Sınıf",
];

export function getOptionCount(grade) {
  const num = parseInt(String(grade || "1"), 10);
  return num <= 4 ? 3 : 4;
}

export const INITIAL_CASES = [
  // 1. SINIF
  { id: "g1-add", grade: "1. Sınıf", topic: "Toplama İşlemi", misconceptionTag: "Sayma yönü karıştırma", hint: "Büyük sayıdan başlayarak ileri say.", solution: "İki grubun toplamını buluruz." },
  { id: "g1-sub", grade: "1. Sınıf", topic: "Çıkarma İşlemi", misconceptionTag: "Eksileni ve çıkanı karıştırma", hint: "Başlangıçtaki miktardan ayrılanı çıkar.", solution: "Kalan miktarı buluruz." },
  { id: "g1-count", grade: "1. Sınıf", topic: "Ritmik Sayma (1, 2, 5, 10)", misconceptionTag: "Atlama adımını şaşırma", hint: "Her adımda aynı sayıyı ekle.", solution: "Sıradaki sayıyı buluruz." },
  { id: "g1-spatial", grade: "1. Sınıf", topic: "Uzamsal İlişkiler ve Geometrik Cisimler", misconceptionTag: "Konum/şekil karıştırma", hint: "İç-dış, alt-üst ve köşe sayılarına bak.", solution: "Nesne özelliklerini eşleştiririz." },
  { id: "g1-compare", grade: "1. Sınıf", topic: "Nesne Sayılarını Karşılaştırma ve Sıralama", misconceptionTag: "Az-çok sembolü karıştırma", hint: "Büyük olanı önce seç.", solution: "Sayıları karşılaştırırız." },
  { id: "g1-patterns", grade: "1. Sınıf", topic: "Süslemeler ve Örüntüler", misconceptionTag: "Tekrar birimini bulamama", hint: "Baştaki tekrarlayan grubu belirle.", solution: "Örüntünün kuralına göre devam ederiz." },

  // 2. SINIF
  { id: "g2-place", grade: "2. Sınıf", topic: "Basamak ve Bölük Değeri", misconceptionTag: "Sayı ve basamak değeri karıştırma", hint: "Onluk × 10, birlik × 1.", solution: "Basamak değerini hesaplarız." },
  { id: "g2-carry-add", grade: "2. Sınıf", topic: "Eldeli Toplama", misconceptionTag: "Eldeyi eklememe", hint: "10 ve üzeri birlikten elde çıkar.", solution: "Elde kuralıyla toplarız." },
  { id: "g2-borrow-sub", grade: "2. Sınıf", topic: "Onluk Bozarak Çıkarma", misconceptionTag: "Onluk bozarken azaltmama", hint: "Onlar basamağından 1 onluk al.", solution: "Onluk bozarak çıkarırız." },
  { id: "g2-money", grade: "2. Sınıf", topic: "Paralarımız (TL - Kuruş)", misconceptionTag: "Lira-kuruş dönüşümü", hint: "1 TL = 100 kuruş.", solution: "Aynı birime çevirip işleriz." },
  { id: "g2-length", grade: "2. Sınıf", topic: "Uzunluk Ölçme", misconceptionTag: "0'a hizalamama", hint: "Başlangıç ve bitiş farkına bak.", solution: "Uzunluğu ölçeriz." },
  { id: "g2-time-basic", grade: "2. Sınıf", topic: "Saat Okuma (Tam ve Yarım)", misconceptionTag: "Akrep-yelkovan karıştırma", hint: "Kısa kol saat, uzun kol dakika.", solution: "Saati okuruz." },

  // 3. SINIF
  { id: "g3-shapes", grade: "3. Sınıf", topic: "Geometrik Şekiller ve Cisimler", misconceptionTag: "Kenar/köşe/yüz karıştırma", hint: "Kenar ve köşe sayısını say.", solution: "Şekil özelliklerini buluruz." },
  { id: "g3-mul", grade: "3. Sınıf", topic: "Çarpma İşlemi", misconceptionTag: "Tekrarlı toplamayı yanlış kurma", hint: "Grup × adet.", solution: "Çarpma ile buluruz." },
  { id: "g3-div", grade: "3. Sınıf", topic: "Bölme İşlemi", misconceptionTag: "Bölüm-bölen karıştırma", hint: "Eşit paylaştırma yap.", solution: "Bölümü buluruz." },
  { id: "g3-time", grade: "3. Sınıf", topic: "Zaman Ölçme ve Problemler", misconceptionTag: "60'lık sistem hatası", hint: "1 saat = 60 dk.", solution: "Süreyi dönüştürürüz." },
  { id: "g3-liquid", grade: "3. Sınıf", topic: "Sıvı Ölçme", misconceptionTag: "Yarım/çeyrek litre hatası", hint: "1 L = 2 yarım = 4 çeyrek.", solution: "Litre hesabını yaparız." },
  { id: "g3-mass", grade: "3. Sınıf", topic: "Tartma (Kilogram - Gram)", misconceptionTag: "kg-g dönüşümü", hint: "1 kg = 1000 g.", solution: "Kütle dönüşümü yaparız." },
  { id: "g3-frac-intro", grade: "3. Sınıf", topic: "Bütün, Yarım, Çeyrek", misconceptionTag: "Eşit olmayan bölme", hint: "Parçalar eş olmalıdır.", solution: "Bütün-parça ilişkisini kurarız." },

  // 4. SINIF
  { id: "g4-frac", grade: "4. Sınıf", topic: "Kesirler ve Birim Kesir", misconceptionTag: "Pay-payda karıştırma", hint: "Payda bütün, pay boyalı.", solution: "Kesri yazarız." },
  { id: "g4-div", grade: "4. Sınıf", topic: "Bölme İşlemi ve Kalan", misconceptionTag: "Kalanı bölüm sanma", hint: "Bölünen = Bölen × Bölüm + Kalan.", solution: "Kalanı buluruz." },
  { id: "g4-perim", grade: "4. Sınıf", topic: "Çevre Ölçme", misconceptionTag: "Tüm kenarları toplamama", hint: "2 × (kısa + uzun).", solution: "Çevreyi hesaplarız." },
  { id: "g4-area-intro", grade: "4. Sınıf", topic: "Alan Ölçme (Standart Olmayan)", misconceptionTag: "Birim kare saymama", hint: "İçteki kareleri say.", solution: "Alanı buluruz." },
  { id: "g4-angles", grade: "4. Sınıf", topic: "Açılar ve Simetri", misconceptionTag: "Dik açı ölçüsü", hint: "Dik açı 90°.", solution: "Açıyı belirleriz." },
  { id: "g4-data", grade: "4. Sınıf", topic: "Veri Toplama ve Sıklık Tablosu", misconceptionTag: "Tablo okuma hatası", hint: "Çetele/şekilleri topla.", solution: "Veriyi yorumlarız." },
  { id: "g4-round", grade: "4. Sınıf", topic: "Yuvarlama ve Tahmin", misconceptionTag: "Basamak kuralını atlama", hint: "5 ve yukarısı yukarı yuvarlanır.", solution: "Yuvarlama yaparız." },

  // 5. SINIF
  { id: "g5-frac", grade: "5. Sınıf", topic: "Kesirlerle İşlemler", misconceptionTag: "Payda eşitlemeden toplama", hint: "Önce paydaları eşitle.", solution: "Ortak paydada işleriz." },
  { id: "g5-area", grade: "5. Sınıf", topic: "Alan ve Çevre", misconceptionTag: "Alan-çevre karıştırma", hint: "Alan = kısa × uzun.", solution: "Alanı hesaplarız." },
  { id: "g5-dec", grade: "5. Sınıf", topic: "Ondalık Gösterim", misconceptionTag: "Virgül hizalamama", hint: "Virgülleri alt alta getir.", solution: "Ondalık işlemi yaparız." },
  { id: "g5-pct", grade: "5. Sınıf", topic: "Kesir-Ondalık-Yüzde İlişkisi", misconceptionTag: "Paydayı 100 yapmama", hint: "%p = p/100.", solution: "Yüzdeye çeviririz." },
  { id: "g5-geom", grade: "5. Sınıf", topic: "Temel Geometrik Kavramlar ve Üçgenler", misconceptionTag: "İç açı toplamı", hint: "Üçgen iç açıları 180°.", solution: "Eksik açıyı buluruz." },
  { id: "g5-ops", grade: "5. Sınıf", topic: "Doğal Sayılarla İşlem Önceliği", misconceptionTag: "Soldan sağa rastgele işlem", hint: "Parantez, üs, çarpma/bölme, toplama/çıkarma.", solution: "İşlem önceliğini uygularız." },
  { id: "g5-data", grade: "5. Sınıf", topic: "Veri Toplama ve Sütun Grafiği", misconceptionTag: "Eksen ölçeğini atlama", hint: "Sütun yüksekliğini oku.", solution: "Grafik farkını buluruz." },

  // 6. SINIF
  { id: "g6-ratio", grade: "6. Sınıf", topic: "Oran ve Orantı", misconceptionTag: "Oran sırasını ters çevirme", hint: "Sırayı koru.", solution: "Orantı sabitini kullanırız." },
  { id: "g6-int", grade: "6. Sınıf", topic: "Tam Sayılarla İşlemler", misconceptionTag: "Negatif işaret hatası", hint: "Sayı doğrusunda yönü kontrol et.", solution: "Tam sayıları işleriz." },
  { id: "g6-data", grade: "6. Sınıf", topic: "Veri Analizi ve Aritmetik Ortalama", misconceptionTag: "Adede bölmeyi unutma", hint: "Toplam / adet.", solution: "Ortalamayı buluruz." },
  { id: "g6-factors", grade: "6. Sınıf", topic: "Doğal Sayılarda Çarpanlar ve Katlar", misconceptionTag: "Asal sayı karıştırma", hint: "Yalnızca 2 böleni olan asaldır.", solution: "Asal sayıyı belirleriz." },
  { id: "g6-alg", grade: "6. Sınıf", topic: "Cebirsel İfadeler", misconceptionTag: "Değişkene yanlış değer koyma", hint: "Değeri yerine yaz.", solution: "İfadeyi hesaplarız." },
  { id: "g6-frac-ops", grade: "6. Sınıf", topic: "Kesirlerle Bölme ve Çok Adımlı İşlemler", misconceptionTag: "Ters çevirip çarpmama", hint: "İkinci kesri ters çevirip çarp.", solution: "Kesir bölmesini yaparız." },
  { id: "g6-volume", grade: "6. Sınıf", topic: "Dikdörtgenler Prizmasının Hacmi", misconceptionTag: "3 boyutu çarpmama", hint: "Hacim = en × boy × yükseklik.", solution: "Hacmi hesaplarız." },

  // 7. SINIF
  { id: "g7-eq", grade: "7. Sınıf", topic: "Eşitlik ve Denklem Çözme", misconceptionTag: "İşaret değiştirmeden aktarma", hint: "İki tarafa aynı işlemi yap.", solution: "Bilinmeyeni buluruz." },
  { id: "g7-pct", grade: "7. Sınıf", topic: "Yüzdeler ve Kar-Zarar/İndirim", misconceptionTag: "Yüzdeyi ondalığa yanlış çevirme", hint: "Sayı × (oran/100).", solution: "Yüzdeyi hesaplarız." },
  { id: "g7-angles", grade: "7. Sınıf", topic: "Doğrular ve Açılar", misconceptionTag: "Tümler-bütünler karıştırma", hint: "90° ve 180°.", solution: "Açıyı buluruz." },
  { id: "g7-rat", grade: "7. Sınıf", topic: "Rasyonel Sayılarla İşlemler", misconceptionTag: "İşaret çarpımı hatası", hint: "Aynı işaret +, zıt -.", solution: "Rasyonel sonucu buluruz." },
  { id: "g7-poly", grade: "7. Sınıf", topic: "Çokgenler ve Dörtgenler", misconceptionTag: "İç açı formülü hatası", hint: "(n − 2) × 180°.", solution: "Açı toplamını buluruz." },
  { id: "g7-circle", grade: "7. Sınıf", topic: "Çember ve Daire (Çevre - Alan)", misconceptionTag: "r yerine çap kullanma", hint: "Çevre = 2πr, Alan = πr².", solution: "Çevre/alan hesaplarız." },
  { id: "g7-prop", grade: "7. Sınıf", topic: "Doğru ve Ters Orantı", misconceptionTag: "Ters orantıda çapraz çarpma", hint: "Ters orantıda çarpım sabit.", solution: "Orantıyı çözeriz." },

  // 8. SINIF
  { id: "g8-prime", grade: "8. Sınıf", topic: "Asal Sayılar ve Aralarında Asallık", misconceptionTag: "1'i asal sanma / ortak bölen atlama", hint: "1 asal değildir; aralarında asallıkta ortak bölen yalnızca 1'dir.", solution: "Asal çarpan ve ortak bölen kontrolü yaparız." },
  { id: "g8-ebob-ekok", grade: "8. Sınıf", topic: "Çarpanlar ve Katlar (EBOB - EKOK)", misconceptionTag: "EBOB-EKOK karıştırma", hint: "Ortak bölen / ortak kat.", solution: "EBOB veya EKOK buluruz." },
  { id: "g8-exp", grade: "8. Sınıf", topic: "Üslü İfadeler", misconceptionTag: "Tabanla üssü çarpma", hint: "Üs kurallarını uygula.", solution: "Değeri buluruz." },
  { id: "g8-sqrt", grade: "8. Sınıf", topic: "Kareköklü İfadeler", misconceptionTag: "Kök içinde toplama", hint: "Tam kare çarpanları ayır.", solution: "Karekökü sadeleştiririz." },
  { id: "g8-prob", grade: "8. Sınıf", topic: "Basit Olayların Olma Olasılığı", misconceptionTag: "İstenmeyen durumu paya yazma", hint: "İstenen / tümü.", solution: "Olasılığı buluruz." },
  { id: "g8-linear", grade: "8. Sınıf", topic: "Doğrusal Denklemler ve Eğim", misconceptionTag: "Eğim yönü hatası", hint: "Eğim = dikey / yatay.", solution: "Eğimi buluruz." },
  { id: "g8-alg-id", grade: "8. Sınıf", topic: "Cebirsel İfadeler ve Özdeşlikler", misconceptionTag: "Tam kare açılımı hatası", hint: "(a+b)² = a² + 2ab + b².", solution: "Özdeşliği açarız." },
  { id: "g8-geom-tri", grade: "8. Sınıf", topic: "Üçgenler, Pisagor ve Dönüşüm Geometrisi", misconceptionTag: "Hipotenüsü yanlış alma", hint: "a² + b² = c².", solution: "Kenarı buluruz." },
];

function rotateWithCorrect(correct, distractors, optionCount, seed) {
  const unique = [String(correct)];
  for (const item of distractors) {
    const s = String(item);
    if (!unique.includes(s)) unique.push(s);
    if (unique.length >= optionCount) break;
  }
  let offset = 1;
  while (unique.length < optionCount) {
    const candidate = String(
      Number.isFinite(Number(correct)) ? Number(correct) + offset : `${correct}-${offset}`
    );
    if (!unique.includes(candidate)) unique.push(candidate);
    offset += 1;
  }
  const slice = unique.slice(0, optionCount);
  const shift = Math.abs(seed) % slice.length;
  const options = slice.map((_, i) => slice[(i + shift) % slice.length]);
  return {
    options,
    correctIndex: options.indexOf(String(correct)),
  };
}

function gcd(a, b) {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

const CONTEXTUAL_BANK = {
  "g1-add": [
    { q: "Kumbarada 6 lira varken dedesi 5 lira daha verdi. Kumbarada kaç lira oldu?", ans: "11", dist: ["1", "10", "12"], type: "Kumbara", sol: "6 + 5 = 11." },
    { q: "Sıranın önündeki 4 öğrencinin arkasına 7 öğrenci daha geldi. Sırada kaç öğrenci var?", ans: "11", dist: ["3", "10", "12"], type: "Sıra", sol: "4 + 7 = 11." },
    { q: "İki sepette toplam 13 elma var. Birinde 8 elma varsa diğerinde kaç elma vardır?", ans: "5", dist: ["21", "6", "4"], type: "Eksik Parça", sol: "13 − 8 = 5." },
  ],
  "g1-sub": [
    { q: "14 kuşun 5 tanesi uçup gitti. Ağaçta kaç kuş kaldı?", ans: "9", dist: ["19", "10", "8"], type: "Kalan", sol: "14 − 5 = 9." },
    { q: "Otobüsteki yolcuların 6'sı inince 11 yolcu kaldı. Başlangıçta kaç yolcu vardı?", ans: "17", dist: ["5", "16", "18"], type: "Geriye Doğru", sol: "11 + 6 = 17." },
    { q: "15 sayfalık öykünün bir kısmını okuyan Efe'nin 7 sayfası kaldı. Kaç sayfa okudu?", ans: "8", dist: ["22", "9", "7"], type: "Fark", sol: "15 − 7 = 8." },
  ],
  "g1-count": [
    { q: "Bilet gişesinde 5, 10, 15, ... diye beşer sayan biri 4. sırada hangi sayıyı söyler?", ans: "20", dist: ["25", "18", "16"], type: "Beşer Sayma", sol: "15 + 5 = 20." },
    { q: "Her adımda 2 basamak çıkan çocuk 6. basamaktan sonra hangi basamağa gelir?", ans: "8", dist: ["7", "10", "12"], type: "İkişer Sayma", sol: "6 + 2 = 8." },
    { q: "10, 20, 30 saymalarında 20'den hemen önce gelen sayı kaçtır?", ans: "10", dist: ["5", "15", "25"], type: "Onar Sayma", sol: "20 − 10 = 10." },
  ],
  "g1-spatial": [
    { q: "Karton kutunun üstünde duran topun konumu hangisidir?", ans: "Üstünde", dist: ["İçinde", "Altında", "Solunda"], type: "Konum", sol: "Top kutunun üstündedir." },
    { q: "Düz yuvarlanabilen ama köşesi olmayan cisim hangisidir?", ans: "Küre", dist: ["Küp", "Prizma", "Üçgen"], type: "Cisim", sol: "Kürenin köşesi yoktur." },
    { q: "Masadaki defterin solunda kalem, sağında silgi varsa silgi nerededir?", ans: "Sağında", dist: ["Solunda", "Üstünde", "Altında"], type: "Yön", sol: "Silgi sağdadır." },
  ],
  "g1-compare": [
    { q: "Ali'nin 9, Zeynep'in 12 çıkartması var. Kimde kaç tane fazla çıkartma var?", ans: "3", dist: ["21", "2", "4"], type: "Fark", sol: "12 − 9 = 3." },
    { q: "7, 11 ve 5 sayılarından en az olanı hangisidir?", ans: "5", dist: ["7", "11", "6"], type: "En Az", sol: "5 < 7 < 11." },
    { q: "8'den büyük, 11'den küçük tam sayı hangisidir?", ans: "9", dist: ["7", "12", "8"], type: "Aralık", sol: "8 < 9 < 11." },
  ],
  "g1-patterns": [
    { q: "Yıldız, Ay, Yıldız, Ay diziliminde 5. sıraya hangi şekil gelir?", ans: "Yıldız", dist: ["Ay", "Güneş", "Kare"], type: "Sıra", sol: "Tek sıralar Yıldız'dır." },
    { q: "Kırmızı-Mavi-Mavi tekrarlayan dizilimde 4. renk hangisidir?", ans: "Kırmızı", dist: ["Mavi", "Sarı", "Yeşil"], type: "Periyot", sol: "3'lü grup baştan başlar." },
    { q: "A-B-A-B-A diziliminde bozulan kural olmaması için 6. harf ne olmalıdır?", ans: "B", dist: ["A", "C", "D"], type: "Tamamlama", sol: "A ve B dönüşümlüdür." },
  ],
  "g2-place": [
    { q: "47 sayısında onlar basamağındaki rakam 2 artarsa yeni sayı kaç olur?", ans: "67", dist: ["49", "57", "77"], type: "Basamak Değişimi", sol: "47 + 20 = 67." },
    { q: "Onlar ve birler basamağındaki rakamları yer değiştirince 35 olan sayı ilk hâlinde neydi?", ans: "53", dist: ["35", "63", "45"], type: "Yer Değiştirme", sol: "53 → 35." },
    { q: "84 sayısındaki 8 ile 4'ün basamak değerleri toplamı kaçtır?", ans: "84", dist: ["12", "80", "40"], type: "Değer Toplamı", sol: "80 + 4 = 84." },
  ],
  "g2-carry-add": [
    { q: "Sabah 28, öğleden sonra 17 sayfa okuyan öğrenci toplam kaç sayfa okudu?", ans: "45", dist: ["35", "315", "55"], type: "Toplam", sol: "28 + 17 = 45." },
    { q: "Bir sayıyla 19'un toplamı 52 ise o sayı kaçtır?", ans: "33", dist: ["71", "43", "23"], type: "Ters İşlem", sol: "52 − 19 = 33." },
    { q: "29 + 16 işleminde birler basamağı toplamı 15 çıkarsa ne yapılır?", ans: "1 onluk elde verilir", dist: ["15 yazılır", "0 sayılır", "Çıkarılır"], type: "Elde Kuralı", sol: "15'in 5'i yazılır, 1 elde." },
  ],
  "g2-borrow-sub": [
    { q: "62 sayfalık kitabın 27 sayfasını okuyan öğrencinin kaç sayfası kaldı?", ans: "35", dist: ["45", "41", "89"], type: "Kalan Sayfa", sol: "62 − 27 = 35." },
    { q: "50 TL'den 26 TL harcayınca kasada kaç TL kalır?", ans: "24", dist: ["34", "26", "76"], type: "Para Üstü", sol: "50 − 26 = 24." },
    { q: "73 − 38 işleminde onlar basamağındaki 7, onluk bozulunca kaça düşer?", ans: "6", dist: ["7", "5", "8"], type: "Onluk Bozma", sol: "7 − 1 = 6." },
  ],
  "g2-money": [
    { q: "3 TL 50 kuruş veren biri 2 TL 75 kuruşluk defter alırsa kaç kuruş para üstü alır?", ans: "75", dist: ["125", "25", "175"], type: "Para Üstü", sol: "350 − 275 = 75 kr." },
    { q: "4 adet 50 kuruş toplam kaç TL eder?", ans: "2 TL", dist: ["200 TL", "4 TL", "1 TL"], type: "Birim Dönüşüm", sol: "200 kr = 2 TL." },
    { q: "6 TL'ye ulaşmak için 450 kuruşa kaç kuruş daha eklenmelidir?", ans: "150", dist: ["50", "250", "1050"], type: "Eksik Tutar", sol: "600 − 450 = 150 kr." },
  ],
  "g2-length": [
    { q: "24 cm'lik kurdelenin 9 cm'si kesilirse kalan parça kaç cm'dir?", ans: "15", dist: ["33", "16", "14"], type: "Kesme", sol: "24 − 9 = 15." },
    { q: "18 cm'lik iki şerit uç uca eklenirse toplam uzunluk kaç cm olur?", ans: "36", dist: ["28", "18", "46"], type: "Birleştirme", sol: "18 + 18 = 36." },
    { q: "30 cm'lik cetvelde 5 ile 21 arasındaki uzaklık kaç cm'dir?", ans: "16", dist: ["26", "15", "17"], type: "Aralık", sol: "21 − 5 = 16." },
  ],
  "g2-time-basic": [
    { q: "Ders 09.00'da başlayıp yarım saat sürerse ne zaman biter?", ans: "09.30", dist: ["10.00", "09.15", "08.30"], type: "Süre Ekleme", sol: "09.00 + 30 dk = 09.30." },
    { q: "14.30'da başlayan film 1 saat sonra kaçta biter?", ans: "15.30", dist: ["15.00", "16.30", "14.00"], type: "Saat İlerletme", sol: "14.30 + 1 saat = 15.30." },
    { q: "Yelkovan 12'de, akrep 7'deyken 30 dakika geçerse yelkovan hangi sayıda olur?", ans: "6", dist: ["12", "3", "7"], type: "Yelkovan", sol: "30 dk = 6." },
  ],
  "g3-shapes": [
    { q: "Üçgen prizmanın yan yüzü kaç dikdörtgenden oluşur?", ans: "3", dist: ["2", "4", "6"], type: "Yüz Sayısı", sol: "3 yan yüzü vardır." },
    { q: "Küpün tüm ayrıt uzunlukları eşitse 12 ayrıtın toplamı 60 cm olan küpün bir ayrıtı kaç cm'dir?", ans: "5", dist: ["12", "6", "10"], type: "Ayrıt", sol: "60 ÷ 12 = 5." },
    { q: "Köşesi olmayan ve iki dairesel tabanı bulunan cisim hangisidir?", ans: "Silindir", dist: ["Küp", "Koni", "Piramit"], type: "Cisim Tanıma", sol: "Silindir." },
  ],
  "g3-mul": [
    { q: "Her rafta 8 kitap bulunan 5 raftaki kitapların 6'sı ödünç verilirse kaç kitap kalır?", ans: "34", dist: ["46", "40", "19"], type: "Çok Adımlı", sol: "40 − 6 = 34." },
    { q: "Bir sayıyı 4 ile çarpmak yerine 4 kez toplarsak sonuç nasıl değişir?", ans: "Değişmez", dist: ["4 kat artar", "Azalır", "2 kat olur"], type: "Çarpma Anlamı", sol: "Tekrarlı toplam çarpmadır." },
    { q: "6 × □ = 42 eşitliğinde □ yerine hangi sayı gelir?", ans: "7", dist: ["6", "8", "36"], type: "Eksik Çarpan", sol: "42 ÷ 6 = 7." },
  ],
  "g3-div": [
    { q: "56 cevizi 7 arkadaş eşit paylaşırsa kişi başı kaç ceviz düşer?", ans: "8", dist: ["7", "9", "49"], type: "Paylaştırma", sol: "56 ÷ 7 = 8." },
    { q: "Her kutuya 6 kurabiye konarak 9 kutu doluyorsa toplam kurabiye sayısı kaçtır?", ans: "54", dist: ["15", "45", "63"], type: "Ters İşlem", sol: "9 × 6 = 54." },
    { q: "36 ÷ □ = 4 ise bölen sayı kaçtır?", ans: "9", dist: ["8", "6", "32"], type: "Bölen Bulma", sol: "36 ÷ 4 = 9." },
  ],
  "g3-time": [
    { q: "18.40'ta yola çıkan otobüs 50 dakika sonra varırsa varış saati nedir?", ans: "19.30", dist: ["19.90", "19.20", "18.90"], type: "60'lık Geçiş", sol: "40 + 50 = 90 dk = 1 sa 30 dk." },
    { q: "2 saat 15 dakika ile 1 saat 50 dakikanın toplamı nedir?", ans: "4 saat 5 dk", dist: ["3 saat 65 dk", "3 sa 5 dk", "4 sa 15 dk"], type: "Saat Toplama", sol: "135 + 110 = 245 dk." },
    { q: "135 dakika kaç saat kaç dakikadır?", ans: "2 saat 15 dk", dist: ["1 saat 35 dk", "2 saat 35 dk", "3 saat 15 dk"], type: "Dönüşüm", sol: "120 + 15." },
  ],
  "g3-liquid": [
    { q: "3 litrelik sürahiden 250 mL'lik bardaklarla en fazla kaç bardak tam dolar?", ans: "12", dist: ["6", "8", "10"], type: "Kapasite", sol: "3000 ÷ 250 = 12." },
    { q: "5 yarım litre su ile 2 çeyrek litre suyun toplamı kaç litredir?", ans: "3", dist: ["7", "2,5", "4"], type: "Birleştirme", sol: "2,5 + 0,5 = 3 L." },
    { q: "4 litrelik bidonun yarısı kullanılırsa kaç çeyrek litre kalır?", ans: "8", dist: ["2", "4", "16"], type: "Kalan Hacim", sol: "2 L = 8 çeyrek." },
  ],
  "g3-mass": [
    { q: "2 kg unun 750 gramı kullanılırsa kaç gram un kalır?", ans: "1250", dist: ["750", "1750", "250"], type: "Kalan Kütle", sol: "2000 − 750 = 1250 g." },
    { q: "4 adet 250 gramlık paket toplam kaç kilogram eder?", ans: "1", dist: ["1000", "2", "4"], type: "kg Çevirme", sol: "1000 g = 1 kg." },
    { q: "3 kg 400 g ile 1 kg 800 g'ın toplamı kaç gramdır?", ans: "5200", dist: ["4200", "51200", "4800"], type: "Kütle Toplamı", sol: "3400 + 1800 = 5200 g." },
  ],
  "g3-frac-intro": [
    { q: "Bir pizzanın çeyreğini yiyen kişi pizzanın ne kadarını yemiştir?", ans: "1/4", dist: ["1/2", "3/4", "1/3"], type: "Çeyrek", sol: "4 eş parçadan 1'i." },
    { q: "İki yarım ekmek ile bir çeyrek ekmek toplam kaç çeyrek eder?", ans: "5", dist: ["3", "4", "6"], type: "Parça Sayma", sol: "4 + 1 = 5." },
    { q: "Bütün bir kurdelenin yarısı 18 cm ise tamamı kaç cm'dir?", ans: "36", dist: ["9", "27", "54"], type: "Bütün Bulma", sol: "18 × 2 = 36." },
  ],
  "g4-frac": [
    { q: "Payı 3, paydası 8 olan kesrin birim kesri hangisidir?", ans: "1/8", dist: ["1/3", "3/8", "8/1"], type: "Birim Kesir", sol: "Paydaya 1 yazılır." },
    { q: "2/5 kesri ile denk olan kesir hangisidir?", ans: "4/10", dist: ["4/5", "2/10", "5/2"], type: "Denklik", sol: "Pay ve payda 2 ile çarpılır." },
    { q: "1/4, 1/6 ve 1/3 birim kesirlerinden en büyüğü hangisidir?", ans: "1/3", dist: ["1/6", "1/4", "Hepsi eşit"], type: "Sıralama", sol: "Payda küçüldükçe kesir büyür." },
  ],
  "g4-div": [
    { q: "Bir bölme işleminde bölen 9 ise kalan en fazla kaç olabilir?", ans: "8", dist: ["9", "10", "1"], type: "Kalan Sınırı", sol: "Kalan < bölen." },
    { q: "145 şeker 12 kutuya eşit paylaştırılırsa kutu başına düşen sayı kaçtır?", ans: "12", dist: ["1", "13", "11"], type: "Bölüm", sol: "145 = 12×12 + 1." },
    { q: "Bölünen 74, bölüm 8, kalan 2 ise bölen kaçtır?", ans: "9", dist: ["8", "7", "10"], type: "Bölen", sol: "(74 − 2) ÷ 8 = 9." },
  ],
  "g4-perim": [
    { q: "Çevresi 36 cm olan karenin bir kenarı kaç cm'dir?", ans: "9", dist: ["81", "18", "6"], type: "Kare Çevre", sol: "36 ÷ 4 = 9." },
    { q: "Dikdörtgen bahçenin etrafına 2 sıra tel çekilecekse çevre 30 m için kaç m tel gerekir?", ans: "60", dist: ["30", "45", "90"], type: "Tel Hesabı", sol: "30 × 2 = 60 m." },
    { q: "Kenarları 7 cm, 8 cm ve 9 cm olan üçgenin çevresi kaç cm'dir?", ans: "24", dist: ["21", "16", "27"], type: "Üçgen Çevre", sol: "7 + 8 + 9 = 24." },
  ],
  "g4-area-intro": [
    { q: "Birim karelerle kaplı bir şeklin alanı 15 birimkare ise kısa kenar 3 birimken uzun kenar kaç birimdir?", ans: "5", dist: ["12", "45", "6"], type: "Kenar Bulma", sol: "15 ÷ 3 = 5." },
    { q: "Tam kare 12, yarım kare 4 olan bölgenin tahmini alanı kaç birimkaredir?", ans: "14", dist: ["16", "12", "20"], type: "Tahmin", sol: "12 + 2 = 14." },
    { q: "Aynı çevreye sahip iki şeklin alanları her zaman eşit midir?", ans: "Hayır", dist: ["Evet", "Yalnız karede", "Bilinmez"], type: "Kavram", sol: "Farklı alanlar çıkabilir." },
  ],
  "g4-angles": [
    { q: "Saat 03.00'te akrep ile yelkovan arasındaki açı kaç derecedir?", ans: "90°", dist: ["60°", "180°", "45°"], type: "Saat Açısı", sol: "Dik açıdır." },
    { q: "Doğru açının yarısı kaç derecedir?", ans: "90°", dist: ["180°", "45°", "60°"], type: "Açı Bölme", sol: "180° ÷ 2 = 90°." },
    { q: "Simetri doğrusu dikey olan bir harfte sol yarı 4 cm ise sağ yarı kaç cm'dir?", ans: "4 cm", dist: ["8 cm", "2 cm", "6 cm"], type: "Simetri", sol: "Eş uzaklıktadır." },
  ],
  "g4-data": [
    { q: "Sıklık tablosunda çilek 14, muz 9 ise çilek sevenler muz sevenlerden kaç fazladır?", ans: "5", dist: ["23", "4", "6"], type: "Karşılaştırma", sol: "14 − 9 = 5." },
    { q: "Her simge 3 öğrenciyi gösterdiğine göre 5 simge kaç öğrenci eder?", ans: "15", dist: ["8", "12", "18"], type: "Şekil Grafiği", sol: "5 × 3 = 15." },
    { q: "Toplam 30 kişilik sınıfta 3 meyvenin ikisi 11 ve 9 ise üçüncüsü kaçtır?", ans: "10", dist: ["20", "12", "8"], type: "Eksik Veri", sol: "30 − 20 = 10." },
  ],
  "g4-round": [
    { q: "En yakın yüzlüğe yuvarlandığında 400 olan en küçük doğal sayı kaçtır?", ans: "350", dist: ["349", "400", "399"], type: "Alt Sınır", sol: "350 → 400." },
    { q: "348 + 251 işlemini en yakın yüzlüğe yuvarlayarak tahmin et.", ans: "600", dist: ["500", "700", "550"], type: "Tahmin Toplam", sol: "300 + 300 = 600." },
    { q: "684 sayısını en yakın onluğa yuvarlarsak hangi sayı elde edilir?", ans: "680", dist: ["690", "700", "685"], type: "Onluk Yuvarlama", sol: "4 < 5 olduğu için 680." },
  ],
  "g5-frac": [
    { q: "1/2 + 1/4 işleminin sonucu kaçtır?", ans: "3/4", dist: ["2/6", "1/6", "1/2"], type: "Payda Eşitleme", sol: "2/4 + 1/4 = 3/4." },
    { q: "Pastanın 3/5'i yendiyse kalan miktarın 1/2'si pastanın kaçta kaçıdır?", ans: "1/5", dist: ["2/5", "3/10", "1/10"], type: "Kalanın Kesri", sol: "(2/5) × (1/2) = 1/5." },
    { q: "7/8 − 1/4 işleminin sonucu kaçtır?", ans: "5/8", dist: ["6/4", "3/4", "1/2"], type: "Çıkarma", sol: "7/8 − 2/8 = 5/8." },
  ],
  "g5-area": [
    { q: "Alanı 48 cm² olan dikdörtgenin kenarları tam sayıysa çevre en az kaç cm olabilir?", ans: "28", dist: ["100", "32", "24"], type: "En Küçük Çevre", sol: "6 × 8 ⇒ 2(6+8) = 28." },
    { q: "Bir kenarı 9 cm olan karenin alanı ile çevresi karşılaştırıldığında hangisi büyüktür?", ans: "Alan (81 cm²)", dist: ["Çevre (36 cm)", "Eşit", "Kıyaslanamaz"], type: "Kıyas", sol: "81 > 36." },
    { q: "12 m²'lik salonu 400 cm²'lik karolarla kaplamak için kaç karo gerekir?", ans: "300", dist: ["30", "3000", "120"], type: "Birim Uyumu", sol: "120000 ÷ 400 = 300." },
  ],
  "g5-dec": [
    { q: "3,45 sayısının yüzde birler basamağındaki rakam kaçtır?", ans: "5", dist: ["4", "3", "0,05"], type: "Basamak", sol: "5 yüzde birlerdedir." },
    { q: "12,5 − 3,75 işleminin sonucu kaçtır?", ans: "8,75", dist: ["9,25", "8,25", "9,75"], type: "Hizalama", sol: "12,50 − 3,75 = 8,75." },
    { q: "0,6 ile 0,06 arasındaki fark kaçtır?", ans: "0,54", dist: ["0,0", "0,66", "0,44"], type: "Ondalık Fark", sol: "0,60 − 0,06 = 0,54." },
  ],
  "g5-pct": [
    { q: "3/4 kesrinin yüzde karşılığı nedir?", ans: "%75", dist: ["%34", "%40", "%25"], type: "Kesir-Yüzde", sol: "75/100 = %75." },
    { q: "0,08 ondalık gösterimi yüzde kaçtır?", ans: "%8", dist: ["%80", "%0,8", "%18"], type: "Ondalık-Yüzde", sol: "8/100 = %8." },
    { q: "200 soruluk denemenin %65'i doğruysa kaç yanlış vardır?", ans: "70", dist: ["130", "65", "35"], type: "Ters Yüzde", sol: "200 − 130 = 70." },
  ],
  "g5-geom": [
    { q: "İkizkenar üçgenin tepe açısı 80° ise taban açılarından biri kaç derecedir?", ans: "50°", dist: ["100°", "80°", "40°"], type: "İkizkenar", sol: "(180 − 80) ÷ 2 = 50°." },
    { q: "Kenar uzunlukları 5 cm, 5 cm ve 12 cm olan bir üçgen çizilebilir mi?", ans: "Hayır", dist: ["Evet", "Yalnız dikse", "Bilinmez"], type: "Üçgen Eşitsizliği", sol: "5 + 5 = 10 < 12." },
    { q: "Eşkenar üçgenin bir iç açısı kaç derecedir?", ans: "60°", dist: ["90°", "45°", "120°"], type: "Eşkenar", sol: "180° ÷ 3 = 60°." },
  ],
  "g5-ops": [
    { q: "48 ÷ 6 × 2 işleminin sonucu kaçtır?", ans: "16", dist: ["4", "8", "24"], type: "Soldan Sağa", sol: "8 × 2 = 16." },
    { q: "3² + 4 × 5 işleminin sonucu kaçtır?", ans: "29", dist: ["65", "45", "14"], type: "Üs ve Çarpma", sol: "9 + 20 = 29." },
    { q: "100 − (24 + 16) ÷ 2 işleminin sonucu kaçtır?", ans: "80", dist: ["30", "60", "20"], type: "Parantez-Bölme", sol: "100 − 20 = 80." },
  ],
  "g5-data": [
    { q: "Grafikte Mart satışları 40, Nisan satışları 50 ise artış yüzdesi kaçtır?", ans: "%25", dist: ["%10", "%20", "%50"], type: "Artış Oranı", sol: "10 / 40 = %25." },
    { q: "5 günlük ortalaması 18 olan bir sütun grafiğinde 4 günün toplamı 70 ise 5. gün kaçtır?", ans: "20", dist: ["18", "90", "10"], type: "Eksik Sütun", sol: "90 − 70 = 20." },
    { q: "Dikey ekseni 10'ar artan grafikte 3,5 birim yüksekliğindeki sütun kaçtır?", ans: "35", dist: ["350", "13,5", "30"], type: "Ölçek Okuma", sol: "3,5 × 10 = 35." },
  ],
  "g6-ratio": [
    { q: "2 su + 3 limon oranlı limonatada 12 bardak su varsa kaç bardak limon gerekir?", ans: "18", dist: ["8", "15", "20"], type: "Orantı", sol: "k = 6 ⇒ 3×6 = 18." },
    { q: "Harita ölçeği 1/50000 olan haritada 4 cm gerçekte kaç km'dir?", ans: "2 km", dist: ["20 km", "200 m", "0,2 km"], type: "Ölçek", sol: "200000 cm = 2 km." },
    { q: "A/B = 3/5 ve B/C = 5/7 ise A/C oranı nedir?", ans: "3/7", dist: ["5/7", "3/5", "7/3"], type: "Zincir Oran", sol: "B ortak olduğu için 3/7." },
  ],
  "g6-int": [
    { q: "Sıcaklık −4°C'den 7°C artarsa yeni sıcaklık kaç °C olur?", ans: "3°C", dist: ["-11°C", "11°C", "-3°C"], type: "Sıcaklık", sol: "−4 + 7 = 3." },
    { q: "(−12) − (−5) işleminin sonucu kaçtır?", ans: "−7", dist: ["-17", "7", "17"], type: "İşaret Dönüşümü", sol: "−12 + 5 = −7." },
    { q: "Mutlak değeri 9 olan tam sayıların toplamı kaçtır?", ans: "0", dist: ["18", "9", "-9"], type: "Mutlak Değer", sol: "9 + (−9) = 0." },
  ],
  "g6-data": [
    { q: "Veri grubuna 20 eklendiğinde ortalama 12'den 14'e çıkıyorsa grupta önce kaç sayı vardı?", ans: "3", dist: ["4", "5", "2"], type: "Ortalama Ters", sol: "(20−14)/(14−12) = 3." },
    { q: "4, 8, 12, 16 veri grubunun açıklığı kaçtır?", ans: "12", dist: ["10", "4", "40"], type: "Açıklık", sol: "16 − 4 = 12." },
    { q: "5 sayının ortalaması 10 iken sayılardan biri 25 ise diğer 4 sayının ortalaması nedir?", ans: "6,25", dist: ["5", "7,5", "10"], type: "Alt Grup", sol: "25 ÷ 4 = 6,25." },
  ],
  "g6-factors": [
    { q: "36 sayısının kaç tane pozitif tam sayı böleni vardır?", ans: "9", dist: ["6", "8", "12"], type: "Bölen Sayısı", sol: "2²·3² ⇒ 3×3 = 9." },
    { q: "İki basamaklı en küçük asal sayı ile en büyük asal sayının toplamı kaçtır?", ans: "108", dist: ["110", "109", "107"], type: "Asal Uçlar", sol: "11 + 97 = 108." },
    { q: "Hem 2'ye hem 3'e tam bölünebilen en küçük üç basamaklı sayı kaçtır?", ans: "102", dist: ["100", "105", "108"], type: "Bölünebilme", sol: "6'nın katı: 102." },
  ],
  "g6-alg": [
    { q: "4x + 2x − 5 ifadesinin sadeleşmiş hâli hangisidir?", ans: "6x − 5", dist: ["x", "6x + 5", "2x − 5"], type: "Benzer Terim", sol: "4x + 2x = 6x." },
    { q: "Bir sayının 2 fazlasının 3 katını veren cebirsel ifade hangisidir?", ans: "3(x + 2)", dist: ["3x + 2", "x + 6", "2(x + 3)"], type: "Sözel-Cebir", sol: "Parantez gerekir." },
    { q: "x = 4 için x² − 2x ifadesinin değeri kaçtır?", ans: "8", dist: ["0", "16", "12"], type: "Yerine Koyma", sol: "16 − 8 = 8." },
  ],
  "g6-frac-ops": [
    { q: "(3/4) ÷ (3/8) işleminin sonucu kaçtır?", ans: "2", dist: ["1/2", "9/32", "4"], type: "Kesir Bölme", sol: "(3/4)·(8/3) = 2." },
    { q: "1 − (1/2) ÷ (1/4) işleminin sonucu kaçtır?", ans: "−1", dist: ["3", "1/2", "0"], type: "İşlem Sırası", sol: "1 − 2 = −1." },
    { q: "Hangi sayının 2/3'ü 18'dir?", ans: "27", dist: ["12", "36", "24"], type: "Bütünü Bulma", sol: "18 × 3/2 = 27." },
  ],
  "g6-volume": [
    { q: "Taban alanı 24 cm², yüksekliği 5 cm olan prizmanın hacmi kaç cm³'tür?", ans: "120", dist: ["29", "58", "60"], type: "Taban×Yükseklik", sol: "24 × 5 = 120." },
    { q: "Ayrıtı 4 cm olan küpün hacmi kaç cm³'tür?", ans: "64", dist: ["16", "48", "96"], type: "Küp Hacmi", sol: "4³ = 64." },
    { q: "Boyutları 20 cm, 30 cm ve 40 cm olan akvaryum kaç litre su alır?", ans: "24 L", dist: ["24000 L", "90 L", "2,4 L"], type: "Litre Hacim", sol: "24000 cm³ = 24 L." },
  ],
  "g7-eq": [
    { q: "Sabit 20 TL kargo ve 15 TL'lik defterlerle 95 TL ödendiyse kaç defter alınmıştır?", ans: "5", dist: ["6", "7", "4"], type: "Model Kurma", sol: "15x + 20 = 95 ⇒ x = 5." },
    { q: "Ardışık üç tam sayının toplamı 48 ise en büyüğü kaçtır?", ans: "17", dist: ["16", "15", "18"], type: "Ardışık", sol: "x = 16 ⇒ x+1 = 17." },
    { q: "3x − 4 = 2x + 5 denkleminde x kaçtır?", ans: "9", dist: ["1", "5", "11"], type: "İki Taraflı", sol: "x = 9." },
  ],
  "g7-pct": [
    { q: "%20 indirimle 160 TL'ye satılan defterin indirimsiz fiyatı kaç TL'dir?", ans: "200 TL", dist: ["192 TL", "180 TL", "240 TL"], type: "Geriye Yüzde", sol: "%80 = 160 ⇒ %100 = 200." },
    { q: "300 TL'lik ürüne önce %10 zam, sonra %10 indirim yapılırsa son fiyat nedir?", ans: "297 TL", dist: ["300 TL", "270 TL", "303 TL"], type: "Ardışık Oran", sol: "300×1,1×0,9 = 297." },
    { q: "80 TL'ye alınıp 100 TL'ye satılan ürünün kâr yüzdesi kaçtır?", ans: "%25", dist: ["%20", "%80", "%125"], type: "Kâr Oranı", sol: "20/80 = %25." },
  ],
  "g7-angles": [
    { q: "Paralel iki doğrunun bir kesenle yaptığı karşı durumlu açılardan biri 70° ise diğeri kaçtır?", ans: "110°", dist: ["70°", "20°", "90°"], type: "Karşı Durumlu", sol: "180° − 70° = 110°." },
    { q: "Bütünleri, tümlerinin 3 katı olan açının ölçüsü kaç derecedir?", ans: "45°", dist: ["60°", "30°", "75°"], type: "Denklemli Açı", sol: "180−x = 3(90−x) ⇒ x = 45." },
    { q: "İç ters açıların ölçülerinin eşit olmasının sebebi nedir?", ans: "Doğruların paralelliği", dist: ["Açıortay", "Dik kesişim", "Bütünlerlik"], type: "Kural", sol: "Paralel doğrular." },
  ],
  "g7-rat": [
    { q: "(−2/3)² işleminin sonucu kaçtır?", ans: "4/9", dist: ["-4/9", "4/6", "-2/9"], type: "Kuvvet", sol: "Çift üs pozitif yapar." },
    { q: "(−1/2) + (3/4) işleminin sonucu kaçtır?", ans: "1/4", dist: ["-5/4", "5/4", "-1/4"], type: "Rasyonel Toplam", sol: "−2/4 + 3/4 = 1/4." },
    { q: "0,25 rasyonel sayısının toplama işlemine göre tersi nedir?", ans: "−1/4", dist: ["4", "1/4", "-4"], type: "Ters Eleman", sol: "−0,25 = −1/4." },
  ],
  "g7-poly": [
    { q: "Düzgün altıgenin bir iç açısı kaç derecedir?", ans: "120°", dist: ["108°", "135°", "60°"], type: "Düzgün Çokgen", sol: "720° ÷ 6 = 120°." },
    { q: "Bir dış açısı 40° olan düzgün çokgen kaç kenarlıdır?", ans: "9", dist: ["8", "10", "6"], type: "Kenar Sayısı", sol: "360 ÷ 40 = 9." },
    { q: "Eşkenar dörtgenin köşegenleri nasıl kesişir?", ans: "Dik ortalar", dist: ["Eşit uzunlukta", "Paralel", "Çakışık"], type: "Dörtgen Özellik", sol: "Köşegenler dik kesişir." },
  ],
  "g7-circle": [
    { q: "Çapı 10 cm olan dairenin alanı (π = 3) kaç cm²'dir?", ans: "75", dist: ["300", "30", "150"], type: "Çaptan Alan", sol: "r = 5 ⇒ 3·5² = 75." },
    { q: "Merkez açısı 60° olan daire diliminin alanı (r = 6, π = 3) kaç cm²'dir?", ans: "18", dist: ["108", "36", "54"], type: "Dilim Alanı", sol: "(60/360)·108 = 18." },
    { q: "Çevresi 36 cm olan çemberin yarıçapı (π = 3) kaç cm'dir?", ans: "6", dist: ["12", "3", "9"], type: "Yarıçap", sol: "2·3·r = 36 ⇒ r = 6." },
  ],
  "g7-prop": [
    { q: "120 km yolu 80 km/sa hızla 1,5 saatte alan araç, 60 km/sa hızla kaç saatte alır?", ans: "2", dist: ["1,125", "3", "1,5"], type: "Hız-Zaman", sol: "120 ÷ 60 = 2 saat." },
    { q: "x ile y ters orantılıdır; x = 6 iken y = 10 ise x = 15 iken y kaçtır?", ans: "4", dist: ["25", "6", "9"], type: "Sabit Çarpım", sol: "6·10 = 15·y ⇒ y = 4." },
    { q: "Aşağıdakilerden hangisi doğru orantı grafiğidir?", ans: "Orijinden geçen doğru", dist: ["Hiperbol", "Yatay ışın", "Parabol"], type: "Grafik", sol: "y = kx." },
  ],
  "g8-prime": [
    { q: "n ve 15 aralarında asal ise n aşağıdakilerden hangisi olamaz?", ans: "21", dist: ["8", "14", "22"], type: "Ortak Bölen", sol: "21 ile 15'in ortak böleni 3'tür." },
    { q: "x ile y aralarında asal ve x/y = 12/18 ise sadeleşmiş oran nedir?", ans: "2/3", dist: ["4/6", "6/9", "3/2"], type: "Sadeleştirme", sol: "EBOB(12,18) = 6." },
    { q: "1 sayısı her doğal sayıyla aralarında asal mıdır?", ans: "Evet", dist: ["Hayır", "Yalnız asallarla", "Yalnız çiftlerle"], type: "Özel Durum", sol: "EBOB(1, n) = 1." },
  ],
  "g8-ebob-ekok": [
    { q: "Kenarları 18 m ve 24 m olan dikdörtgen bahçenin çevresine eşit aralıkla direk dikilecekse aralık en fazla kaç m olur?", ans: "6", dist: ["72", "3", "12"], type: "EBOB Uygulama", sol: "EBOB(18, 24) = 6." },
    { q: "4 ve 6 saatte bir çalan iki zil birlikte çaldıktan en az kaç saat sonra tekrar birlikte çalar?", ans: "12", dist: ["2", "24", "10"], type: "EKOK Uygulama", sol: "EKOK(4, 6) = 12." },
    { q: "İki sayının EBOB'u 6, EKOK'u 72 ise çarpımları kaçtır?", ans: "432", dist: ["78", "66", "12"], type: "Çarpım Kuralı", sol: "6 × 72 = 432." },
  ],
  "g8-exp": [
    { q: "(2³)⁴ üslü ifadesinin değeri aşağıdakilerden hangisine eşittir?", ans: "2¹²", dist: ["2⁷", "8⁴", "2⁶⁴"], type: "Üssün Üssü", sol: "3 × 4 = 12." },
    { q: "0,00045 sayısının bilimsel gösterimi hangisidir?", ans: "4,5 × 10⁻⁴", dist: ["45 × 10⁻⁵", "4,5 × 10⁻⁵", "0,45 × 10⁻³"], type: "Bilimsel", sol: "1 ≤ a < 10 kuralı." },
    { q: "8⁵ ÷ 4⁵ işleminin sonucu kaçtır?", ans: "2⁵", dist: ["2¹⁰", "2", "4⁵"], type: "Eşit Üs Bölme", sol: "(8/4)⁵ = 2⁵." },
  ],
  "g8-sqrt": [
    { q: "Alanı 72 cm² olan karenin bir kenar uzunluğu kaç cm'dir?", ans: "6√2", dist: ["36√2", "8√3", "12"], type: "Alandan Kenar", sol: "√72 = 6√2." },
    { q: "√20 + √45 işleminin sonucu kaçtır?", ans: "5√5", dist: ["√65", "6√5", "3√5"], type: "Kök Toplama", sol: "2√5 + 3√5 = 5√5." },
    { q: "√50 sayısı hangi iki ardışık tam sayı arasındadır?", ans: "7 ile 8", dist: ["6 ile 7", "8 ile 9", "5 ile 6"], type: "Yaklaşık Değer", sol: "49 < 50 < 64." },
  ],
  "g8-prob": [
    { q: "1'den 20'ye kadar numaralandırılmış kartlardan rastgele seçilenin asal olma olasılığı nedir?", ans: "2/5", dist: ["8/20", "7/20", "9/20"], type: "Asal Olasılık", sol: "8/20 = 2/5." },
    { q: "İmkânsız olayın olasılığı kaçtır?", ans: "0", dist: ["1", "1/2", "-1"], type: "Olasılık Sınırı", sol: "0 ≤ P ≤ 1." },
    { q: "Bir zar atıldığında üst yüze gelen sayının 7'den küçük olma olasılığı nedir?", ans: "1", dist: ["6/7", "0", "1/6"], type: "Kesin Olay", sol: "Tüm yüzler 7'den küçüktür." },
  ],
  "g8-linear": [
    { q: "y = 3x − 2 doğrusunun eğimi kaçtır?", ans: "3", dist: ["-2", "2", "-3"], type: "Denklemden Eğim", sol: "x'in katsayısı eğimdir." },
    { q: "A(1, 2) ve B(5, 10) noktalarından geçen doğrunun eğimi kaçtır?", ans: "2", dist: ["1/2", "8", "4"], type: "İki Nokta", sol: "(10−2)/(5−1) = 2." },
    { q: "Yatay eksene paralel bir doğrunun eğimi kaçtır?", ans: "0", dist: ["Tanımsız", "1", "-1"], type: "Yatay Doğru", sol: "Dikey değişim 0'dır." },
  ],
  "g8-alg-id": [
    { q: "x² − 9 cebirsel ifadesinin çarpanlarına ayrılmış hâli hangisidir?", ans: "(x − 3)(x + 3)", dist: ["(x − 3)²", "(x − 9)(x + 1)", "(x + 3)²"], type: "İki Kare Farkı", sol: "a² − b² = (a−b)(a+b)." },
    { q: "103² − 97² işleminin değeri özdeşlikle nasıl kolay bulunur?", ans: "1200", dist: ["36", "600", "200"], type: "Pratik Özdeşlik", sol: "6 × 200 = 1200." },
    { q: "(2x − 1)² açılımındaki ortanca terim hangisidir?", ans: "−4x", dist: ["4x", "−2x", "1"], type: "Tam Kare", sol: "2·(2x)·(−1) = −4x." },
  ],
  "g8-geom-tri": [
    { q: "Dik üçgen biçimindeki bahçenin dik kenarları 6 m ve 8 m ise köşegen boyunca en uzun kenar kaç m'dir?", ans: "10 m", dist: ["14 m", "2 m", "12 m"], type: "Bahçe Köşegeni", sol: "6² + 8² = 10²." },
    { q: "Duvara dayalı 13 m'lik merdivenin alt ucu duvardan 5 m uzaktaysa duvarda kaç m yükseğe çıkar?", ans: "12 m", dist: ["8 m", "18 m", "10 m"], type: "Tersinden Pisagor", sol: "13² − 5² = 12²." },
    { q: "Dik kenarları 8 cm ve 15 cm olan gergi telinin uzunluğu kaç cm'dir?", ans: "17 cm", dist: ["23 cm", "7 cm", "16 cm"], type: "Gergi Teli", sol: "8² + 15² = 17²." },
  ],
};

function pickContextualTemplate(activeCase, baseSeed, variantIndex, optCount) {
  const pool = CONTEXTUAL_BANK[activeCase?.id];
  if (!Array.isArray(pool) || pool.length === 0) return null;
  const idx = (Math.abs(variantIndex) + Math.abs(baseSeed)) % pool.length;
  const item = pool[idx];
  const dist = Array.isArray(item.dist2) ? [...item.dist, ...item.dist2] : item.dist;
  const { options, correctIndex } = rotateWithCorrect(item.ans, dist, optCount, baseSeed + variantIndex);
  return {
    question: item.q,
    options,
    correctIndex,
    typeName: item.type,
    solution: item.sol,
    visualSpec: null,
  };
}

export function generateQuizForCase(activeCase, prevQuestion = "", variantIndex = 0) {
  const gradeNum = parseInt(String(activeCase?.grade || "1"), 10);
  const optCount = getOptionCount(activeCase?.grade);
  const baseSeed =
    (prevQuestion ? prevQuestion.length * 13 : 7) +
    variantIndex * 37 +
    Math.floor(Math.random() * 997);

  if (variantIndex % 2 !== 0 || variantIndex < 3) {
    const contextual = pickContextualTemplate(activeCase, baseSeed, variantIndex, optCount);
    if (contextual) return contextual;
  }

  switch (activeCase?.id) {
    case "g1-sub": {
      const total = 10 + (baseSeed % 9);
      const remove = 2 + (baseSeed % 5);
      const ans = total - remove;
      const { options, correctIndex } = rotateWithCorrect(ans, [total + remove, ans + 1, Math.max(0, ans - 1)], optCount, baseSeed);
      return { question: `${total} elmanın ${remove} tanesi alınırsa kaç elma kalır?`, options, correctIndex, typeName: "Çıkarma", solution: `${total} - ${remove} = ${ans}.`, visualSpec: { kind: "sub_apples", total, remove } };
    }
    case "g1-count": {
      const step = [2, 5, 10][baseSeed % 3];
      const start = step * (1 + (baseSeed % 4));
      const ans = start + step * 3;
      const { options, correctIndex } = rotateWithCorrect(ans, [ans - step, ans + step, start + step], optCount, baseSeed);
      return { question: `${start}, ${start + step}, ${start + 2 * step}, ... ritmik saymasında sıradaki sayı kaçtır?`, options, correctIndex, typeName: "Ritmik Sayma", solution: `${start + 2 * step} + ${step} = ${ans}.`, visualSpec: null };
    }
    case "g1-spatial": {
      const sides = baseSeed % 2 === 0 ? 3 : 4;
      const { options, correctIndex } = rotateWithCorrect(sides, [sides + 1, sides + 2, 6], optCount, baseSeed);
      return { question: sides === 3 ? "Üçgenin köşe sayısı kaçtır?" : "Karenin köşe sayısı kaçtır?", options, correctIndex, typeName: "Geometrik Cisimler", solution: `${sides} köşesi vardır.`, visualSpec: { kind: "shape_sides", sides } };
    }
    case "g1-compare": {
      const a = 6 + (baseSeed % 6);
      const b = a + 3;
      const { options, correctIndex } = rotateWithCorrect(b, [a, a - 1, b + 2], optCount, baseSeed);
      return { question: `${a} ile ${b} sayılarından hangisi daha büyüktür?`, options, correctIndex, typeName: "Karşılaştırma", solution: `${b} > ${a}.`, visualSpec: null };
    }
    case "g1-patterns": {
      const seq = ["Kırmızı", "Mavi", "Kırmızı", "Mavi"];
      const { options, correctIndex } = rotateWithCorrect("Kırmızı", ["Mavi", "Sarı", "Yeşil"], optCount, baseSeed);
      return { question: `${seq.join(" - ")} - ... örüntüsünde sıradaki renk hangisidir?`, options, correctIndex, typeName: "Örüntü", solution: "Kırmızı ve Mavi dönüşümlü gelir.", visualSpec: null };
    }
    case "g2-place": {
      const tens = 2 + (baseSeed % 7);
      const ones = 1 + (baseSeed % 8);
      const num = tens * 10 + ones;
      const ans = tens * 10;
      const { options, correctIndex } = rotateWithCorrect(ans, [tens, ones, num], optCount, baseSeed);
      return { question: `${num} sayısındaki ${tens} rakamının basamak değeri kaçtır?`, options, correctIndex, typeName: "Basamak Değeri", solution: `${tens} × 10 = ${ans}.`, visualSpec: { kind: "place_value", tens, ones } };
    }
    case "g2-carry-add": {
      const a = 18 + (baseSeed % 25);
      const b = 17 + (baseSeed % 19);
      const ans = a + b;
      const { options, correctIndex } = rotateWithCorrect(ans, [ans - 10, ans + 10, Math.abs(a - b)], optCount, baseSeed);
      return { question: `${a} + ${b} işleminin sonucu kaçtır?`, options, correctIndex, typeName: "Eldeli Toplama", solution: `${a} + ${b} = ${ans}.`, visualSpec: null };
    }
    case "g2-borrow-sub": {
      const a = 42 + (baseSeed % 18);
      const b = 17 + (baseSeed % 10);
      const ans = a - b;
      const { options, correctIndex } = rotateWithCorrect(ans, [ans + 10, Math.max(0, ans - 10), a + b], optCount, baseSeed);
      return { question: `${a} − ${b} işleminin sonucu kaçtır?`, options, correctIndex, typeName: "Onluk Bozarak Çıkarma", solution: `${a} − ${b} = ${ans}.`, visualSpec: null };
    }
    case "g2-money": {
      const liras = 2 + (baseSeed % 5);
      const ans = liras * 100;
      const { options, correctIndex } = rotateWithCorrect(ans, [liras * 10, ans + 50, liras], optCount, baseSeed);
      return { question: `${liras} Türk lirası kaç kuruştur?`, options, correctIndex, typeName: "Paralarımız", solution: `${ans} kuruş.`, visualSpec: null };
    }
    case "g2-length": {
      const cm = 15 + (baseSeed % 35);
      const { options, correctIndex } = rotateWithCorrect(cm, [cm + 5, Math.max(1, cm - 5), cm * 2], optCount, baseSeed);
      return { question: `Cetvelde 0 cm ile ${cm} cm arası kaç santimetredir?`, options, correctIndex, typeName: "Uzunluk Ölçme", solution: `${cm} cm.`, visualSpec: null };
    }
    case "g2-time-basic": {
      const h = 1 + (baseSeed % 10);
      const { options, correctIndex } = rotateWithCorrect(`${h}.30`, [`${h}.00`, `${(h % 12) + 1}.00`, `${h}.15`], optCount, baseSeed);
      return { question: `Akrep ${h} ile ${h + 1} arasında, yelkovan 6'da ise saat kaçtır?`, options, correctIndex, typeName: "Saat Okuma", solution: "Yelkovan 6'da 30 dakikayı gösterir.", visualSpec: null };
    }
    case "g3-shapes": {
      const sides = baseSeed % 2 === 0 ? 3 : 4;
      const { options, correctIndex } = rotateWithCorrect(sides, [sides + 1, sides + 2, 5], optCount, baseSeed);
      return { question: sides === 3 ? "Üçgenin kaç kenarı vardır?" : "Dikdörtgenin kaç kenarı vardır?", options, correctIndex, typeName: "Geometri", solution: `${sides} kenar.`, visualSpec: { kind: "shape_sides", sides } };
    }
    case "g3-mul": {
      const g = 3 + (baseSeed % 6);
      const n = 2 + (baseSeed % 7);
      const ans = g * n;
      const { options, correctIndex } = rotateWithCorrect(ans, [g + n, ans + n, Math.max(1, ans - g)], optCount, baseSeed);
      return { question: `Her kutuda ${n} kalem bulunan ${g} kutuda toplam kaç kalem vardır?`, options, correctIndex, typeName: "Çarpma", solution: `${g} × ${n} = ${ans}.`, visualSpec: null };
    }
    case "g3-div": {
      const divisor = 3 + (baseSeed % 5);
      const quotient = 4 + (baseSeed % 8);
      const dividend = divisor * quotient;
      const { options, correctIndex } = rotateWithCorrect(quotient, [dividend - divisor, quotient + 1, divisor], optCount, baseSeed);
      return { question: `${dividend} ÷ ${divisor} işleminin bölümü kaçtır?`, options, correctIndex, typeName: "Bölme", solution: `${quotient}.`, visualSpec: null };
    }
    case "g3-time": {
      const hours = 1 + (baseSeed % 4);
      const mins = 15 * (1 + (baseSeed % 3));
      const ans = hours * 60 + mins;
      const { options, correctIndex } = rotateWithCorrect(ans, [hours * 100 + mins, ans - 30, hours * 60], optCount, baseSeed);
      return { question: `${hours} saat ${mins} dakika toplam kaç dakikadır?`, options, correctIndex, typeName: "Zaman Ölçme", solution: `${ans} dakika.`, visualSpec: null };
    }
    case "g3-liquid": {
      const l = 2 + (baseSeed % 4);
      const ans = l * 2;
      const { options, correctIndex } = rotateWithCorrect(ans, [l, l * 4, ans + 1], optCount, baseSeed);
      return { question: `${l} litre süt kaç yarım litredir?`, options, correctIndex, typeName: "Sıvı Ölçme", solution: `${ans} yarım litre.`, visualSpec: null };
    }
    case "g3-mass": {
      const kg = 2 + (baseSeed % 4);
      const ans = kg * 1000;
      const { options, correctIndex } = rotateWithCorrect(ans, [kg * 100, ans + 500, kg * 10], optCount, baseSeed);
      return { question: `${kg} kilogram kaç gramdır?`, options, correctIndex, typeName: "Tartma", solution: `${ans} g.`, visualSpec: null };
    }
    case "g3-frac-intro": {
      const whole = 2 + (baseSeed % 4);
      const ans = whole * 4;
      const { options, correctIndex } = rotateWithCorrect(ans, [whole * 2, whole, ans + 2], optCount, baseSeed);
      return { question: `${whole} bütünde kaç çeyrek vardır?`, options, correctIndex, typeName: "Kesir Giriş", solution: `${whole} × 4 = ${ans}.`, visualSpec: null };
    }
    case "g4-frac":
    case "g5-frac": {
      const den = 4 + (baseSeed % 5);
      const shaded = 1 + (baseSeed % (den - 1));
      const ans = `${shaded}/${den}`;
      const { options, correctIndex } = rotateWithCorrect(ans, [`${den}/${shaded}`, `${shaded}/${den + 1}`, `${Math.max(1, shaded - 1)}/${den}`], optCount, baseSeed);
      return { question: `${den} eş parçaya ayrılan şeklin ${shaded} parçası boyanırsa kesir hangisidir?`, options, correctIndex, typeName: "Kesirler", solution: `Kesir ${ans}.`, visualSpec: { kind: "fraction_bar", den, shaded } };
    }
    case "g4-div": {
      const divisor = 3 + (baseSeed % 5);
      const quotient = 4 + (baseSeed % 8);
      const rem = 1 + (baseSeed % (divisor - 1));
      const dividend = divisor * quotient + rem;
      const { options, correctIndex } = rotateWithCorrect(rem, [quotient, divisor, rem + 1], optCount, baseSeed);
      return { question: `${dividend} sayısının ${divisor} ile bölümünden kalan kaçtır?`, options, correctIndex, typeName: "Bölme", solution: `Kalan ${rem}.`, visualSpec: null };
    }
    case "g4-perim": {
      const w = 4 + (baseSeed % 6);
      const h = 6 + (baseSeed % 7);
      const ans = 2 * (w + h);
      const { options, correctIndex } = rotateWithCorrect(ans, [w * h, w + h, ans + 4], optCount, baseSeed);
      return { question: `Kenarları ${w} cm ve ${h} cm olan dikdörtgenin çevresi kaç cm'dir?`, options, correctIndex, typeName: "Çevre", solution: `${ans} cm.`, visualSpec: { kind: "area_grid", rows: Math.min(w, 6), cols: Math.min(h, 8), mode: "perimeter" } };
    }
    case "g4-area-intro": {
      const r = 2 + (baseSeed % 3);
      const c = 3 + (baseSeed % 3);
      const ans = r * c;
      const { options, correctIndex } = rotateWithCorrect(ans, [r + c, ans + 2, ans - 1], optCount, baseSeed);
      return { question: `${r} satır ve ${c} sütundan oluşan birim kareli bölgenin alanı kaç birimkaredir?`, options, correctIndex, typeName: "Alan Giriş", solution: `${r} × ${c} = ${ans}.`, visualSpec: { kind: "area_grid", rows: r, cols: c, mode: "area" } };
    }
    case "g4-angles": {
      const ang = 25 + (baseSeed % 40);
      const ans = 90 - ang;
      const { options, correctIndex } = rotateWithCorrect(ans, [180 - ang, ang + 15, 90], optCount, baseSeed);
      return { question: `${ang}° açının tümleri kaç derecedir?`, options, correctIndex, typeName: "Açılar", solution: `${ans}°.`, visualSpec: null };
    }
    case "g4-data": {
      const a = 4 + (baseSeed % 5);
      const b = 6 + (baseSeed % 6);
      const ans = a + b;
      const { options, correctIndex } = rotateWithCorrect(ans, [Math.abs(a - b), ans + 2, a * 2], optCount, baseSeed);
      return { question: `Tabloda A grubu ${a}, B grubu ${b} öğrenci ise toplam kaç öğrenci vardır?`, options, correctIndex, typeName: "Veri", solution: `${ans}.`, visualSpec: { kind: "bar_chart", bars: [{ label: "A", value: a }, { label: "B", value: b }] } };
    }
    case "g4-round": {
      const n = 35 + (baseSeed % 14);
      const ans = Math.round(n / 10) * 10;
      const { options, correctIndex } = rotateWithCorrect(ans, [ans - 10, ans + 10, n], optCount, baseSeed);
      return { question: `${n} sayısı en yakın onluğa yuvarlandığında kaç olur?`, options, correctIndex, typeName: "Yuvarlama", solution: `${ans}.`, visualSpec: null };
    }
    case "g5-area": {
      const rows = 3 + (baseSeed % 4);
      const cols = 4 + (baseSeed % 4);
      const ans = rows * cols;
      const { options, correctIndex } = rotateWithCorrect(ans, [2 * (rows + cols), rows + cols, ans + cols], optCount, baseSeed);
      return { question: `Kenar uzunlukları ${rows} ve ${cols} birim olan dikdörtgenin alanı kaç birimkaredir?`, options, correctIndex, typeName: "Alan", solution: `${ans}.`, visualSpec: { kind: "area_grid", rows, cols, mode: "area" } };
    }
    case "g5-dec": {
      const a = (1.2 + (baseSeed % 5) * 0.5).toFixed(1);
      const b = (0.4 + (baseSeed % 4) * 0.3).toFixed(1);
      const ans = (Number(a) + Number(b)).toFixed(1);
      const { options, correctIndex } = rotateWithCorrect(ans, [(Number(a) + Number(b) + 0.6).toFixed(1), (Number(a) - Number(b)).toFixed(1), (Number(a) + Number(b) + 1.0).toFixed(1)], optCount, baseSeed);
      return { question: `${a} + ${b} işleminin sonucu kaçtır?`, options, correctIndex, typeName: "Ondalık", solution: `${ans}.`, visualSpec: null };
    }
    case "g5-pct": {
      const pct = [10, 20, 25, 50][baseSeed % 4];
      const { options, correctIndex } = rotateWithCorrect(`%${pct}`, [`%${pct / 2}`, `${pct}/10`, `%${Math.min(100, pct + 10)}`], optCount, baseSeed);
      return { question: `${pct}/100 kesrinin yüzde gösterimi hangisidir?`, options, correctIndex, typeName: "Yüzde", solution: `%${pct}.`, visualSpec: null };
    }
    case "g5-geom": {
      const a = 50 + (baseSeed % 30);
      const b = 40 + (baseSeed % 30);
      const ans = 180 - (a + b);
      const { options, correctIndex } = rotateWithCorrect(ans, [90 - a, a + b, 180 - a], optCount, baseSeed);
      return { question: `İki iç açısı ${a}° ve ${b}° olan üçgenin üçüncü açısı kaç derecedir?`, options, correctIndex, typeName: "Üçgenler", solution: `${ans}°.`, visualSpec: null };
    }
    case "g5-ops": {
      const a = 4 + (baseSeed % 4);
      const b = 3 + (baseSeed % 3);
      const c = 2 + (baseSeed % 4);
      const ans = a + b * c;
      const { options, correctIndex } = rotateWithCorrect(ans, [(a + b) * c, a + b + c, ans + c], optCount, baseSeed);
      return { question: `${a} + ${b} × ${c} işleminin sonucu kaçtır?`, options, correctIndex, typeName: "İşlem Önceliği", solution: `Önce çarpma: ${ans}.`, visualSpec: null };
    }
    case "g5-data": {
      const x = 12 + (baseSeed % 8);
      const y = 7 + (baseSeed % 5);
      const ans = x - y;
      const { options, correctIndex } = rotateWithCorrect(ans, [x + y, ans + 3, y], optCount, baseSeed);
      return { question: `Sütun grafiğinde Pazartesi ${x}, Salı ${y} ise farkları kaçtır?`, options, correctIndex, typeName: "Grafik", solution: `${ans}.`, visualSpec: { kind: "bar_chart", bars: [{ label: "Pzt", value: x }, { label: "Sal", value: y }] } };
    }
    case "g6-ratio": {
      const k = 2 + (baseSeed % 4);
      const ans = 3 * k;
      const { options, correctIndex } = rotateWithCorrect(ans, [2 * k, 5 * k, 2 + k], optCount, baseSeed);
      return { question: `Oranı 2/3 olan iki çokluktan küçüğü ${2 * k} ise büyüğü kaçtır?`, options, correctIndex, typeName: "Oran", solution: `${ans}.`, visualSpec: null };
    }
    case "g6-int": {
      const a = -(3 + (baseSeed % 6));
      const b = 5 + (baseSeed % 5);
      const ans = a + b;
      const { options, correctIndex } = rotateWithCorrect(ans, [a - b, -(a + b), b - a], optCount, baseSeed);
      return { question: `(${a}) + (${b}) işleminin sonucu kaçtır?`, options, correctIndex, typeName: "Tam Sayılar", solution: `${ans}.`, visualSpec: null };
    }
    case "g6-data": {
      const avg = 10 + (baseSeed % 8);
      const d = 2 + (baseSeed % 3);
      const s1 = avg - d;
      const s2 = avg;
      const s3 = avg + d;
      const { options, correctIndex } = rotateWithCorrect(avg, [s1 + s2 + s3, avg + d, avg - d], optCount, baseSeed);
      return { question: `${s1}, ${s2}, ${s3} sayılarının aritmetik ortalaması kaçtır?`, options, correctIndex, typeName: "Ortalama", solution: `${avg}.`, visualSpec: { kind: "bar_chart", bars: [{ label: "1", value: s1 }, { label: "2", value: s2 }, { label: "3", value: s3 }], showAvg: true, avg } };
    }
    case "g6-factors": {
      const p = [11, 13, 17, 19, 23][baseSeed % 5];
      const { options, correctIndex } = rotateWithCorrect(p, [p + 2, 15, 21], optCount, baseSeed);
      return { question: "Aşağıdakilerden hangisi asal sayıdır?", options, correctIndex, typeName: "Asal Sayılar", solution: `${p} asal sayıdır.`, visualSpec: null };
    }
    case "g6-alg": {
      const x = 3 + (baseSeed % 6);
      const ans = 3 * x + 2;
      const { options, correctIndex } = rotateWithCorrect(ans, [3 + x + 2, 3 * (x + 2), ans - 2], optCount, baseSeed);
      return { question: `x = ${x} için 3x + 2 cebirsel ifadesinin değeri kaçtır?`, options, correctIndex, typeName: "Cebirsel İfade", solution: `${ans}.`, visualSpec: null };
    }
    case "g6-frac-ops": {
      const k = 2 + (baseSeed % 3);
      const ans = k * 2;
      const { options, correctIndex } = rotateWithCorrect(ans, [k, ans + 2, k * 4], optCount, baseSeed);
      return { question: `${k} sayısının 1/2'ye bölümü kaçtır?`, options, correctIndex, typeName: "Kesir Bölme", solution: `${k} × 2 = ${ans}.`, visualSpec: null };
    }
    case "g6-volume": {
      const a = 2 + (baseSeed % 3);
      const b = 3 + (baseSeed % 3);
      const c = 4 + (baseSeed % 2);
      const ans = a * b * c;
      const { options, correctIndex } = rotateWithCorrect(ans, [a + b + c, a * b, ans + c], optCount, baseSeed);
      return { question: `Ayrıtları ${a}, ${b} ve ${c} birim olan prizmanın hacmi kaç birimküptür?`, options, correctIndex, typeName: "Hacim", solution: `${ans}.`, visualSpec: null };
    }
    case "g7-eq": {
      const x = 2 + (baseSeed % 7);
      const b = 3 + (baseSeed % 6);
      const total = 2 * x + b;
      const { options, correctIndex } = rotateWithCorrect(x, [x + b, total - b, x + 2], optCount, baseSeed);
      return { question: `2x + ${b} = ${total} denkleminde x kaçtır?`, options, correctIndex, typeName: "Denklem", solution: `x = ${x}.`, visualSpec: null };
    }
    case "g7-pct": {
      const pct = [10, 20, 25, 50][baseSeed % 4];
      const base = 40 + (baseSeed % 5) * 20;
      const ans = (base * pct) / 100;
      const { options, correctIndex } = rotateWithCorrect(ans, [base - ans, ans + 10, pct], optCount, baseSeed);
      return { question: `${base} sayısının %${pct}'si kaçtır?`, options, correctIndex, typeName: "Yüzdeler", solution: `${ans}.`, visualSpec: null };
    }
    case "g7-angles": {
      const ang = 25 + (baseSeed % 45);
      const ans = 180 - ang;
      const { options, correctIndex } = rotateWithCorrect(ans, [90 - (ang % 80), ang + 20, 180 + ang], optCount, baseSeed);
      return { question: `${ang}° ölçüsündeki açının bütünleri kaç derecedir?`, options, correctIndex, typeName: "Açılar", solution: `${ans}°.`, visualSpec: null };
    }
    case "g7-rat": {
      const a = -(1 + (baseSeed % 3));
      const b = 2 + (baseSeed % 4);
      const ans = a * b;
      const { options, correctIndex } = rotateWithCorrect(ans, [-ans, a + b, b - a], optCount, baseSeed);
      return { question: `(${a}) × (${b}) işleminin sonucu kaçtır?`, options, correctIndex, typeName: "Rasyonel Sayılar", solution: `${ans}.`, visualSpec: null };
    }
    case "g7-poly": {
      const n = 5 + (baseSeed % 4);
      const ans = (n - 2) * 180;
      const { options, correctIndex } = rotateWithCorrect(ans, [360, n * 180, ans - 180], optCount, baseSeed);
      return { question: `${n} kenarlı bir çokgenin iç açıları toplamı kaç derecedir?`, options, correctIndex, typeName: "Çokgenler", solution: `${ans}°.`, visualSpec: null };
    }
    case "g7-circle": {
      const r = 2 + (baseSeed % 5);
      const ans = 6 * r;
      const { options, correctIndex } = rotateWithCorrect(ans, [3 * r * r, 3 * r, ans + 6], optCount, baseSeed);
      return { question: `π = 3 alındığında yarıçapı ${r} cm olan çemberin çevresi kaç cm'dir?`, options, correctIndex, typeName: "Çember", solution: `2 × 3 × ${r} = ${ans}.`, visualSpec: null };
    }
    case "g7-prop": {
      const a = 4 + (baseSeed % 4);
      const b = 6;
      const c = 2;
      const ans = (a * b) / c;
      const { options, correctIndex } = rotateWithCorrect(ans, [a + b, (a * c) / b, ans + 4], optCount, baseSeed);
      return { question: `${a} işçi bir işi ${b} günde bitiriyorsa aynı hızdaki ${c} işçi kaç günde bitirir?`, options, correctIndex, typeName: "Ters Orantı", solution: `${ans} gün.`, visualSpec: null };
    }
    case "g8-prime": {
      const pairs = [
        { a: 8, b: 15, ans: "Evet" },
        { a: 9, b: 14, ans: "Evet" },
        { a: 12, b: 18, ans: "Hayır" },
        { a: 10, b: 25, ans: "Hayır" },
      ];
      const item = pairs[baseSeed % pairs.length];
      const { options, correctIndex } = rotateWithCorrect(
        item.ans,
        [item.ans === "Evet" ? "Hayır" : "Evet", "Yalnızca 1", "Belirsiz"],
        optCount,
        baseSeed
      );
      return {
        question: `${item.a} ve ${item.b} sayıları aralarında asal mıdır?`,
        options,
        correctIndex,
        typeName: "Aralarında Asallık",
        solution: `EBOB(${item.a}, ${item.b}) = ${gcd(item.a, item.b)}.`,
        visualSpec: null,
      };
    }
    case "g8-ebob-ekok": {
      const a = 12 + (baseSeed % 12);
      const b = 18 + (baseSeed % 12);
      const g = gcd(a, b);
      const { options, correctIndex } = rotateWithCorrect(g, [a + b, (a * b) / g, 1], optCount, baseSeed);
      return { question: `${a} ve ${b} sayılarının EBOB'u kaçtır?`, options, correctIndex, typeName: "EBOB", solution: `EBOB(${a}, ${b}) = ${g}.`, visualSpec: null };
    }
    case "g8-exp": {
      const base = 2 + (baseSeed % 3);
      const exp = 2 + (baseSeed % 3);
      const val = Math.pow(base, exp);
      const { options, correctIndex } = rotateWithCorrect(val, [base * exp, val + base, val * 2], optCount, baseSeed);
      return { question: `${base}^${exp} işleminin değeri kaçtır?`, options, correctIndex, typeName: "Üslü İfade", solution: `${val}.`, visualSpec: null };
    }
    case "g8-sqrt": {
      const k = 2 + (baseSeed % 4);
      const n = k * k * 2;
      const ans = `${k}√2`;
      const { options, correctIndex } = rotateWithCorrect(ans, [`${k * 2}√2`, `√${n}`, `${k}√3`], optCount, baseSeed);
      return { question: `√${n} ifadesinin a√b biçimindeki yazılışı hangisidir?`, options, correctIndex, typeName: "Karekök Sadeleştirme", solution: `√(${k * k}×2) = ${ans}.`, visualSpec: null };
    }
    case "g8-prob": {
      const target = 2 + (baseSeed % 4);
      const other = 3 + (baseSeed % 4);
      const total = target + other;
      const ans = `${target}/${total}`;
      const { options, correctIndex } = rotateWithCorrect(ans, [`${other}/${total}`, `${target}/${other}`, `1/${total}`], optCount, baseSeed);
      return { question: `Torbada ${target} kırmızı ve ${other} mavi top vardır. Rastgele çekilen topun kırmızı olma olasılığı kaçtır?`, options, correctIndex, typeName: "Olasılık", solution: `${ans}.`, visualSpec: { kind: "prob_bars", target, other, targetLabel: "Kırmızı", otherLabel: "Mavi" } };
    }
    case "g8-linear": {
      const v = 4 + (baseSeed % 6);
      const h = 2 + (baseSeed % 4);
      const slope = `${v}/${h}`;
      const { options, correctIndex } = rotateWithCorrect(slope, [`${h}/${v}`, `-${slope}`, `${v + h}`], optCount, baseSeed);
      return { question: `Dikey uzunluğu ${v} birim, yatay uzunluğu ${h} birim olan doğrunun eğimi kaçtır?`, options, correctIndex, typeName: "Eğim", solution: `Eğim = dikey / yatay = ${slope}.`, visualSpec: null };
    }
    case "g8-alg-id": {
      const a = 2 + (baseSeed % 3);
      const ans = `x² + ${2 * a}x + ${a * a}`;
      const { options, correctIndex } = rotateWithCorrect(ans, [`x² + ${a * a}`, `x² + ${a}x + ${a * a}`, `x² - ${2 * a}x + ${a * a}`], optCount, baseSeed);
      return { question: `(x + ${a})² özdeşliğinin açılımı hangisidir?`, options, correctIndex, typeName: "Tam Kare", solution: `${ans}.`, visualSpec: null };
    }
    case "g8-geom-tri": {
      const triples = [
        [3, 4, 5],
        [6, 8, 10],
        [5, 12, 13],
      ];
      const [a, b, c] = triples[baseSeed % triples.length];
      const { options, correctIndex } = rotateWithCorrect(c, [a + b, Math.abs(b - a), c + 2], optCount, baseSeed);
      return { question: `Dik kenarları ${a} cm ve ${b} cm olan dik üçgenin hipotenüsü kaç cm'dir?`, options, correctIndex, typeName: "Pisagor", solution: `${a}² + ${b}² = ${c}².`, visualSpec: null };
    }
    default: {
      const a = 4 + (baseSeed % 8);
      const b = 3 + (baseSeed % 6);
      const ans = gradeNum <= 2 ? a + b : a * b;
      const { options, correctIndex } = rotateWithCorrect(ans, [ans + 2, Math.max(1, ans - 2), a + b], optCount, baseSeed);
      return { question: `${activeCase?.topic || "Matematik"} için örnek soru: ${a} ve ${b} ile elde edilen değer nedir?`, options, correctIndex, typeName: "Genel", solution: `${ans}.`, visualSpec: null };
    }
  }
}