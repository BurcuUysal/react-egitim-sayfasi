import type { Lesson } from "../types/Lesson";

export const lessons: Lesson[] = [
{
    id: 1,
    title: "React Nedir?",
    category: "Temeller",
    difficulty: "Başlangıç",
    description: "React'in temel konseptlerini, tarihçesini ve neden kullanıldığını kapsamlı olarak öğrenin.",
    fullExplanation: `React, 2011 yılında Facebook tarafından geliştirilen ve halen Meta tarafından korunan açık kaynaklı bir JavaScript kütüphanesidir.

REACT NEDİR?
React, kullanıcı arayüzleri (UI) oluşturmak için JavaScript tabanlı bir kütüphanedir. Sadece View katmanına odaklanır (MVC mimarisi içinde).

NEDEN REACT KULLANILIR?
1. **Bileşen Tabanlı Mimari**: UI'yi küçük, yeniden kullanılabilir parçalara bölersiniz
2. **Performans**: Virtual DOM sayesinde sadece değişen kısımlar güncellenir
3. **Deklaratif Yaklaşım**: "Nasıl" yerine "Ne" göstereceğinizi belirtirsiniz
4. **Büyük Ekosistem**: Routing, state management vb. için hazır çözümler
5. **Öğrenme Kolaylığı**: JavaScript bilenlerin hızlıca öğrenebileceği yapı

REACT'İN TEMEL BİLEŞENLERİ:
- TSX: HTML benzeri TypeScript söz dizimi
- Components: Yeniden kullanılabilir UI yapı taşları
- Props: Bileşenler arası veri aktarımı
- State: Bileşenin içindeki değişken durum
- Hooks: Fonksiyon bileşenlerine özellik ekleme yöntemi

REACT'İN ÇALIŞMA PRENSİBİ:
1. State değişir
2. Bileşen yeniden render edilir
3. Virtual DOM hesaplanır
4. Fark bulunur (diffing)
5. Sadece değişen kısım gerçek DOM'a yazılır
6. Sayfa güncellenir`,
    code: `import React from 'react';

function App() {
  return (
    <div>
      <h1>Merhaba React!</h1>
      <p>React ile hoş geldiniz</p>
    </div>
  );
}

export default App;`,
    examples: [
      {
        title: "1. Basit Fonksiyonel Bileşen",
        code: `function Greeting() {
  return <h2>Merhaba Dünya!</h2>;
}

export default Greeting;`,
        output: "Merhaba Dünya!",
        explanation: "Bu örnekte en temel React bileşen yapısını görüyoruz. Bileşenler aslında TSX döndüren basit JavaScript fonksiyonlarıdır."
      },
      {
        title: "2. JSX İçinde Dinamik Veri Yönetimi",
        code: `function UserProfile() {
  const name = "Burcu";
  const projectCount = 5;

  return (
    <div className="profile-card">
      <h3>Geliştirici: {name}</h3>
      <p>Tamamlanan Projeler: {projectCount}</p>
    </div>
  );
}`,
        output: "Geliştirici: Burcu - Tamamlanan Projeler: 5",
        explanation: "Süslü parantez '{}' kullanarak JavaScript değişkenlerini doğrudan arayüze nasıl yansıtacağımızı görüyoruz."
      },
      {
        title: "3. React Fragments Kullanımı",
        code: `function Layout() {
  return (
    <>
      <header>Menü</header>
      <main>İçerik Alanı</main>
      <footer>Alt Bilgi</footer>
    </>
  );
}`,
        output: "DOM'da ekstra bir sarmalayıcı div olmadan üç element render edilir.",
        explanation: "React bileşenleri tek bir ana element döndürmek zorundadır. Fragment (<>...</>) kullanarak DOM'a gereksiz div eklemeden bu kuralı uygulayabiliriz."
      },
      {
        title: "4. Koşullu Render (Logical AND)",
        code: `function StatusBadge({ isOnline }) {
  return (
    <div>
      Kullanıcı Durumu: 
      {isOnline && <span style={{ color: 'green' }}> ● Çevrimiçi</span>}
    </div>
  );
}`,
        output: "isOnline true ise yeşil nokta görünür, değilse sadece metin görünür.",
        explanation: "&& operatörü ile bir elementin sadece belirli bir koşul doğruysa (true) ekranda görünmesini sağlıyoruz."
      },
      {
        title: "5. Stil Nesneleri ile Tasarım",
        code: `function StyledSection() {
  const customStyle = {
    padding: '24px',
    backgroundColor: '#f0f9ff',
    borderRadius: '12px',
    border: '1px solid #0ea5e9'
  };

  return <section style={customStyle}>React ile Stil Yönetimi</section>;
}`,
        output: "Mavi tonlarında, çerçeveli ve yuvarlatılmış bir alan.",
        explanation: "React'te inline stiller JavaScript nesnesi olarak tanımlanır. CSS özellik isimleri camelCase (backgroundColor) şeklinde yazılır."
      }
    ],
    tips: [
      "React bileşenleri JavaScript fonksiyonları gibi yazılır",
      "Bileşen adları büyük harfle başlamalıdır (örn: App, Header)",
      "Her bileşen TSX döndürmelidir",
      "npm install react react-dom ile başlayabilirsiniz"
    ],
    commonMistakes: [
      "Bileşen adını küçük harfle yazmak (hata yapılır: <app /> yerine <App />)",
      "TSX'te birden fazla root element döndürmeye çalışmak",
      "props'ı doğrudan değiştirmeye çalışmak"
    ],
    quiz: [
      {
        question: "React nedir?",
        options: [
          "Bir programlama dili",
          "Bir JavaScript kütüphanesi",
          "Bir veritabanı yönetim sistemi",
          "Bir işletim sistemi"
        ],
        correctAnswer: 1,
        explanation: "React, kullanıcı arayüzleri oluşturmak için kullanılan bir JavaScript kütüphanesidir."
      },
      {
        question: "React'in temel bileşenlerinden hangisi doğru değildir?",
        options: [
          "Components",
          "Props",
          "State",
          "Database"
        ],
        correctAnswer: 3,
        explanation: "React'in temel bileşenleri Components, Props, State ve Hooks'tur. Database React'in bir parçası değildir."
      },
      {
        question: "React bileşenleri nasıl yazılır?",
        options: [
          "Sadece sınıf olarak",
          "Sadece fonksiyon olarak",
          "Hem sınıf hem fonksiyon olarak",
          "Sadece HTML olarak"
        ],
        correctAnswer: 2,
        explanation: "React bileşenleri hem fonksiyon hem de sınıf olarak yazılabilir, ancak modern React'ta fonksiyon bileşenleri tercih edilir."
      }
    ]
  },
  {
    id: 2,
    title: "TSX Nedir?",
    category: "Temeller",
    difficulty: "Başlangıç",
    description: "TypeScript ile React komponentleri yazın, TSX söz dizimini ve tür güvenliğini öğrenin.",
    fullExplanation: `TSX (TypeScript XML), TypeScript'te JSX söz dizimi kullanmak demektir. React komponentlerinde tür güvenliği sağlar.

TSX NEDİR?
TSX, TypeScript ve JSX'in birleşimidir. React ile JavaScript yazmak yerine, türlü JavaScript (TypeScript) yazmanızı sağlar. Bu, hataları daha erken yakalamaya ve kod kalitesini artırmaya yardımcı olur.

TSX'İN FAYDALARI:
1. **Tür Güvenliği**: Props ve state'in türlerini belirleyerek hataları erken yakalarsınız
2. **Otomatik Tamamlama**: IDE'ler daha iyi kod önerileri verir
3. **Dökümantasyon**: Kod kendi başına dokümante edilir
4. **Refactoring**: Güvenli bir şekilde kod değişiklikleri yapabilirsiniz
5. **Büyük Projeler**: Kod organizasyonu daha iyi olur

TYPESCRIPT'İN TEMEL KONSEPTLERİ:
- **Types**: Primitive türler (string, number, boolean, etc.)
- **Interfaces**: Kompleks veri yapılarını tanımlamak
- **Generics**: Yeniden kullanılabilir, türsüz bileşenler yazma
- **Union Types**: Birden fazla türü kabul eden değişkenler
- **Optional Properties**: İsteğe bağlı özellikler (?)
- **Type Assertions**: Türü manuel olarak belirtme

TSX SÖZDIZIMI:
- HTML benzeri söz dizimi
- JavaScript ifadeleri {} içinde kullanılabilir
- Self-closing taglar desteklenir (<img />)
- className HTML class yerine kullanılır
- Stil nesneleri camelCase kullanır
- Type-safe bileşen özellikleri

TSX'TE TÜRLER:
Props'lar için interface veya type kullanılır:
- interface: Nesneler ve bileşenler için ideal
- type: Daha esnek, union types ve generics için iyi
- Props typing: Bileşenlere geçilen verilerin kontrolü
- State typing: useState ve useReducer'da tür güvenliği
- Event typing: Mouse, keyboard, form olaylarında tür güvenliği`,
    code: `// Interface tanımlama
interface UserProps {
  name: string;
  age: number;
  email: string;
  isActive: boolean;
}

interface User {
  id: number;
  name: string;
  email: string;
  city?: string; // Optional property
}

// TSX Bileşeni - TypeScript ile tür güvenliği
function UserCard({ name, age, email, isActive }: UserProps): JSX.Element {
  return (
    <div style={{
      border: '1px solid gray',
      padding: '16px',
      borderRadius: '8px',
      opacity: isActive ? 1 : 0.5
    }}>
      <h2>{name}</h2>
      <p>Yaş: {age}</p>
      <p>Email: {email}</p>
      <p>Durum: {isActive ? 'Aktif' : 'Pasif'}</p>
    </div>
  );
}

// Generic bileşen - birden fazla türde çalışır
interface CardProps<T> {
  data: T;
  renderContent: (item: T) => JSX.Element;
}

function GenericCard<T>({ data, renderContent }: CardProps<T>): JSX.Element {
  return <div style={{border: '1px solid blue'}}>{renderContent(data)}</div>;
}

// Union Types
type Status = 'loading' | 'success' | 'error';

function StatusIndicator({ status }: { status: Status }): JSX.Element {
  const statusColors = {
    loading: 'orange',
    success: 'green',
    error: 'red'
  };
  
  return <div style={{color: statusColors[status]}}>{status}</div>;
}`,
    examples: [
      {
        title: "Basit TSX Bileşeni",
        code: `interface Props {
  title: string;
  count: number;
}

function Greeting({ title, count }: Props): JSX.Element {
  return (
    <div>
      <h1>{title}</h1>
      <p>Sayı: {count}</p>
    </div>
  );
}

// Kullanım
<Greeting title="Merhaba" count={42} />`,
        output: "Merhaba başlığı ve 42 sayısı görüntülenir",
        explanation: "Props parametreleri interface ile tanımlanır. TypeScript, yanlış tip göndermeyi engeller. Örneğin, title yerine sayı gönderirseniz hata verir."
      },
      {
        title: "State ile TypeScript",
        code: `interface User {
  id: number;
  name: string;
  email: string;
}

function UserProfile(): JSX.Element {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  if (!user) return <p>Veri yüklenemedi</p>;

  return <div>{user.name}</div>;
}`,
        output: "User nesnesi type-safe şekilde kullanılır",
        explanation: "useState hook'una <User | null> türü vererek, user değişkeni User tipinde ya da null olabilir. TypeScript her türlü kontrolü sağlar."
      },
      {
        title: "Event Handling ile TypeScript",
        code: `interface ButtonProps {
  label: string;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

function CustomButton({ label, onClick }: ButtonProps): JSX.Element {
  return <button onClick={onClick}>{label}</button>;
}

// Form Input
interface FormInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

function Input({ value, onChange }: FormInputProps): JSX.Element {
  return <input value={value} onChange={onChange} />;
}`,
        output: "Event handler'lar Type-safe hale gelir",
        explanation: "React.MouseEvent ve React.ChangeEvent türleri event objesinin yapısını belirtir. Böylece event.target.value gibi özellikleri güvenle kullanabilirsiniz."
      },
      {
        title: "Generic Bileşen (Tekrar Kullanılabilir)",
        code: `interface ListProps<T> {
  items: T[];
  keyExtractor: (item: T) => string | number;
  renderItem: (item: T) => JSX.Element;
}

function List<T>({ items, keyExtractor, renderItem }: ListProps<T>): JSX.Element {
  return (
    <ul>
      {items.map((item) => (
        <li key={keyExtractor(item)}>{renderItem(item)}</li>
      ))}
    </ul>
  );
}

// Farklı tiplerde kullanma
const numbers = [1, 2, 3];
<List items={numbers} keyExtractor={(n) => n} renderItem={(n) => <span>{n}</span>} />`,
        output: "Türüne bakmaksızın herhangi bir liste render edilir",
        explanation: "Generics (<T>) ile bir bileşen herhangi bir veri tipini işleyebilir. Number, string, custom object - hepsi çalışır ve type-safe kalır."
      },
      {
        title: "Union Types ve Type Guards",
        code: `type Content = 
  | { type: 'text'; value: string }
  | { type: 'image'; url: string }
  | { type: 'video'; videoId: string };

function ContentRenderer({ content }: { content: Content }): JSX.Element {
  switch (content.type) {
    case 'text':
      return <p>{content.value}</p>;
    case 'image':
      return <img src={content.url} />;
    case 'video':
      return <video id={content.videoId} />;
  }
}`,
        output: "Content tipine göre farklı şey render edilir",
        explanation: "Union types ile farklı veri yapılarını temsil edebilirsiniz. TypeScript, her durumda doğru özellikleri kullandığınızı kontrol eder."
      }
    ],
    tips: [
      "Her zaman bileşen props'ları için interface tanımlayın",
      "useState'de başlangıç değerinin türü otomatik çıkarılır, ama her zaman açık yazın",
      "React.FC<Props> yerine Props parametreli fonksiyonlar yazın",
      "Kompleks prop'lar için nested interfaces kullanın",
      "Union types ile flexible ama type-safe kod yazın",
      "Generic bileşenler ile kod tekrarını azaltın",
      "React.ReactNode ve React.ReactElement farkını bilin",
      "as const kullanarak literal types yaratın"
    ],
    commonMistakes: [
      "Props türünü belirtmemek",
      "any türü kullanarak tür güvenliğinden vazgeçmek",
      "React.FC kullanmak (sadece props, children otomatik değildir)",
      "State türünü belirtmemek (void render hatası)",
      "Generic constraints'i kullanmamak",
      "Exported type'ları yeniden tanımlamak",
      "Event handler'ların türünü belirtmemek",
      "Optional properties (?) yerine undefined union yazıp gereksiz karmaşıklık"
    ]
  },
  {
    id: 3,
    title: "Bileşenler (Components)",
    category: "Temeller",
    difficulty: "Başlangıç",
    description: "Yeniden kullanılabilir bileşenleri nasıl oluşturacağınızı öğrenin.",
    fullExplanation: `Bileşenler React'in temel yapı taşlarıdır. Kodu modüler, yeniden kullanılabilir ve yönetilmesi kolay hale getirirler.

İki tür bileşen vardır:
1. Fonksiyon Bileşenleri: JavaScript fonksiyonları olarak yazılır
2. Sınıf Bileşenleri: React.Component sınıfından extend edilir

Fonksiyon bileşenleri daha modern ve tercih edilen yöntemdir.`,
    code: `// Fonksiyon Bileşeni
function Welcome({ name }) {
  return <h1>Merhaba {name}!</h1>;
}

// Bileşeni Kullanma
function App() {
  return (
    <div>
      <Welcome name="Ahmet" />
      <Welcome name="Ayşe" />
      <Welcome name="Can" />
    </div>
  );
}

export default App;`,
    examples: [
      {
        title: "Basit Bileşen",
        code: `function Button() {
  return <button>Tıkla Beni</button>;
}

export default Button;`,
        output: "[Tıkla Beni] düğmesi görüntülenir",
        explanation: "Bu en basit React bileşen örneğidir. Button adında bir fonksiyon tanımladık ve TSX ile bir button elementi döndürdük. Bu bileşen artık başka yerlerde kullanılabilir."
      },
      {
        title: "Bileşen Birleştirme",
        code: `function Card({ title, content }) {
  return (
    <div style={{border: '1px solid gray'}}>
      <h3>{title}</h3>
      <p>{content}</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <Card title="Kart 1" content="İçerik 1" />
      <Card title="Kart 2" content="İçerik 2" />
    </div>
  );
}`,
        output: "İki kart yan yana görüntülenir",
        explanation: "Card bileşeni props (title ve content) alır ve bunları kullanarak kart yapısı oluşturur. App bileşeninde aynı Card bileşenini farklı verilerle iki kez kullandık."
      }
    ],
    tips: [
      "Bileşen adları her zaman büyük harfle başlamalıdır",
      "Bir bileşen yalnızca bir root element döndürmelidir",
      "Bileşenleri ayrı dosyalarda tutun ve export edin",
      "Bileşenler prop'lar aracılığıyla veri alırlar"
    ],
    commonMistakes: [
      "Bileşen adını küçük harfle yazıp import etmek",
      "Props'ı mutasyona uğratmak (değiştirmeye çalışmak)",
      "Birden fazla root element döndürmeye çalışmak"
    ]
  },
  {
    id: 4,
    title: "Props - Bileşenler Arası Veri Geçişi",
    category: "Temeller",
    difficulty: "Başlangıç",
    description: "Props kullanarak bileşenler arasında veri nasıl geçirir hale getirilir.",
    fullExplanation: `Props (Properties), bileşenlere veri aktarmanın ana yoludur.
Props salt okunurdur ve parent bileşen tarafından kontrol edilir.

Props Özellikleri:
- Read-only (salt okunur) veridir
- Parent'tan child'a akış (tek yön)
- TypeScript ile type belirtebilirsiniz
- Destructuring ile kolayca kullanabilirsiniz`,
    code: `interface UserProps {
  name: string;
  age: number;
  city: string;
}

function UserCard({ name, age, city }: UserProps) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Yaş: {age}</p>
      <p>Şehir: {city}</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <UserCard name="Ahmet" age={30} city="İstanbul" />
      <UserCard name="Ayşe" age={28} city="Ankara" />
    </div>
  );
}`,
    examples: [
      {
        title: "Basit Props",
        code: `function Greeting({ message }) {
  return <h1>{message}</h1>;
}

function App() {
  return <Greeting message="Hoş geldiniz!" />;
}`,
        output: "Hoş geldiniz!",
        explanation: "Greeting bileşeni message prop'unu alır ve bunu TSX içinde kullanır. Props, bileşenler arası veri aktarımının temel yoludur."
      },
      {
        title: "Birden Fazla Props",
        code: `function Product({ name, price, inStock }) {
  return (
    <div>
      <h3>{name}</h3>
      <p>Fiyat: {price}₺</p>
      <p>Stok: {inStock ? 'Mevcut' : 'Tükendi'}</p>
    </div>
  );
}`,
        output: "Ürün bilgileri görüntülenir",
        explanation: "Product bileşeni name, price ve inStock olmak üzere üç farklı prop alır. Boolean props ile koşullu render yapabilirsiniz."
      },
      {
        title: "Props ile Stil",
        code: `function Button({ label, bgColor }) {
  return (
    <button style={{ backgroundColor: bgColor }}>
      {label}
    </button>
  );
}

function App() {
  return <Button label="Gönder" bgColor="blue" />;
}`,
        output: "Mavi arka planlı düğme görüntülenir",
        explanation: "Props ile stilleri dinamik olarak değiştirebilirsiniz. bgColor prop'u style nesnesinde kullanılır ve düğmeye mavi arka plan verir."
      }
    ],
    tips: [
      "Props her zaman parent'tan child'a akar",
      "Props'ı doğrudan değiştirmeyin (mutate etmeyin)",
      "TypeScript kullanıyorsanız prop'lar için interface tanımlayın",
      "Destructuring prop almayı temiz ve okunur kılar"
    ],
    commonMistakes: [
      "Props'ı child bileşen içinde değiştirmeye çalışmak",
      "Props'ları undefined kontrol etmeden kullanmak",
      "Çok sayıda prop yerine tek bir props nesnesi geçmemek"
    ]
  },
  {
    id: 5,
    title: "State ve Durum Yönetimi",
    category: "Hooks",
    difficulty: "Orta",
    description: "useState hook'u ile bileşen durumunu nasıl yönetilir öğrenin.",
    fullExplanation: `State, bileşenin zamanla değişen verisidir. Props'tan farklı olarak bileşen tarafından kontrol edilir.

UseState Hook'u:
- Bileşene state eklemenin yoludur
- Mevcut durumu ve onu güncelleyen bir fonksiyonu döndürür
- Her renderda işlev bağımsız olarak çağrılır`,
    code: `import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');

  return (
    <div>
      <p>Sayaç: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Artır
      </button>
      
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Adınızı yazın"
      />
      <p>Merhaba {name}</p>
    </div>
  );
}`,
    examples: [
      {
        title: "Basit Sayaç",
        code: `const [count, setCount] = useState(0);

return (
  <div>
    <p>Sayı: {count}</p>
    <button onClick={() => setCount(count + 1)}>+</button>
  </div>
);`,
        output: "Tıklandığında sayı artar"
      },
      {
        title: "Toggle (Aç/Kapa)",
        code: `const [isOpen, setIsOpen] = useState(false);

return (
  <div>
    <button onClick={() => setIsOpen(!isOpen)}>
      {isOpen ? 'Kapa' : 'Aç'}
    </button>
    {isOpen && <p>Açılmış durumda</p>}
  </div>
);`,
        output: "Düğmeye tıklanınca içerik göster/gizle"
      },
      {
        title: "Form İnput",
        code: `const [text, setText] = useState('');

return (
  <div>
    <input 
      value={text}
      onChange={(e) => setText(e.target.value)}
    />
    <p>Yazılan: {text}</p>
  </div>
);`,
        output: "Yazı yazıldıkça ekranda görünür"
      }
    ],
    tips: [
      "State değişkeni değiştirmek için setter fonksiyonu kullanın",
      "State'i doğrudan değiştirmeyin (mutate etmeyin)",
      "useState'ı sadece fonksiyon bileşenlerin en üst seviyesinde kullanın",
      "Her state değişiminde bileşen yeniden render edilir"
    ],
    commonMistakes: [
      "State'i doğrudan değiştirmeye çalışmak (count = count + 1 hata)",
      "useState'ı döngüler veya koşullar içinde kullanmak",
      "Aynı state değişkenine çok kez set etmek performans sorunları yaratır"
    ]
  },
  {
    id: 6,
    title: "useEffect Hook - Yan Etkiler",
    category: "Hooks",
    difficulty: "Orta",
    description: "useEffect ile API çağrıları, timer'lar ve cleanup işlemlerini yönetin.",
    fullExplanation: `useEffect, bileşen mount/unmount olduğunda veya bağımlılıklar değiştiğinde kod çalıştırmanıza izin verir.

Kommon use case'ler:
- API'den veri çekmek
- Document başlığını değiştirmek
- Event listener eklemek/kaldırmak
- Interval/Timeout ayarlamak
- Cleanup işlemleri yapmak`,
    code: `import { useState, useEffect } from 'react';

function DataFetcher() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // API çağrısı
    fetch('https://api.example.com/data')
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      });
  }, []); // Boş dependency array = mount olduğunda çalış

  if (loading) return <p>Yükleniyor...</p>;
  return <div>{JSON.stringify(data)}</div>;
}`,
    examples: [
      {
        title: "Mount Olduğunda Çalış",
        code: `useEffect(() => {
  console.log('Bileşen mount oldu');
}, []); // Boş array = bir kez çalış`,
        output: "Console: 'Bileşen mount oldu'"
      },
      {
        title: "State Değiştiğinde Çalış",
        code: `const [count, setCount] = useState(0);

useEffect(() => {
  console.log('Sayı değişti: ', count);
}, [count]); // count değişirse çalış`,
        output: "Count değiştiğinde tetiklenir"
      },
      {
        title: "Cleanup İşlemi",
        code: `useEffect(() => {
  const timer = setInterval(() => {
    console.log('Tick');
  }, 1000);

  return () => clearInterval(timer); // Cleanup
}, []);`,
        output: "Unmount olduğunda interval temizlenir"
      }
    ],
    tips: [
      "Boş dependency array [] = sadece mount olduğunda çalış",
      "Dependency array olmadan her render'da çalışır",
      "useEffect'te cleanup fonksiyonu döndürün (memory leak'i önlemek için)",
      "Koşullu çalıştırma için dependency array kullanın"
    ],
    commonMistakes: [
      "Dependency array atlamak (sonsuz loop'a neden olur)",
      "useEffect'te fetched veriye setState yapmak",
      "Cleanup fonksiyonu yazmamak (memory leak)"
    ]
  },
  {
    id: 7,
    title: "Koşullu Render (Conditional Rendering)",
    category: "Teknikler",
    difficulty: "Başlangıç",
    description: "Belirli koşullara göre UI elemanlarını nasıl gösterir/gizleriz.",
    fullExplanation: `Koşullu render, belirli koşullara bağlı olarak farklı JSX elemanlarını göstermeyi sağlar.

Yöntemler:
1. If/Else (component dışında)
2. Ternary operator (? :)
3. Logical AND (&&)
4. Switch statement`,
    code: `function LoginPage({ isLoggedIn, role }) {
  // Yöntem 1: If/Else
  if (!isLoggedIn) {
    return <div>Lütfen giriş yapın</div>;
  }

  // Yöntem 2: Ternary operator
  return (
    <div>
      {role === 'admin' ? (
        <div>Admin Panel</div>
      ) : (
        <div>Kullanıcı Paneli</div>
      )}
      
      {/* Yöntem 3: Logical AND */}
      {role === 'admin' && <button>Ayarlar</button>}
    </div>
  );
}`,
    examples: [
      {
        title: "If/Else Yöntemi",
        code: `function Greeting({ age }) {
  if (age < 18) {
    return <p>Henüz yetişkin değilsiniz</p>;
  }
  return <p>Hoş geldiniz</p>;
}`,
        output: "Yaşa göre farklı mesaj"
      },
      {
        title: "Ternary Operator",
        code: `function Status({ online }) {
  return <p>{online ? 'Çevrimiçi' : 'Çevrimdışı'}</p>;
}`,
        output: "Online durumuna göre text değişir"
      },
      {
        title: "Logical AND (&&)",
        code: `function Notification({ unread }) {
  return <div>{unread > 0 && <span>{unread} yeni mesaj</span>}</div>;
}`,
        output: "Unread > 0 ise göster"
      }
    ],
    tips: [
      "JSX return'ü önce component dışında düşünün",
      "Basit şartlar için && kullanın",
      "İki seçenek için ternary (?:) kullanın",
      "Karmaşık durumlar için enum/switch kullanın"
    ],
    commonMistakes: [
      "Logical AND'de ilk operand falsy olunca undefined render etmek",
      "Ternary operator'da side effect'ler yapmak",
      "Çok fazla iç içe ternary operator (readability problemi)"
    ]
  },
  {
    id: 8,
    title: "Liste Render Etme (map)",
    category: "Teknikler",
    difficulty: "Başlangıç",
    description: "Arrays ve nesneleri listeler olarak nasıl render ederiz.",
    fullExplanation: `React'te dinamik liste oluşturmak için array.map() kullanılır.

Önemli noktalar:
- Her item için unique key gereklidir
- Key'ler render performansını ve state'i korur
- Index key olarak kullanmaktan kaçının
- map() içinde JSX döndürün`,
    code: `function UserList({ users }) {
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>
          <h3>{user.name}</h3>
          <p>Email: {user.email}</p>
          <p>Şehir: {user.city}</p>
        </li>
      ))}
    </ul>
  );
}

const users = [
  { id: 1, name: 'Ahmet', email: 'ahmet@mail.com', city: 'İstanbul' },
  { id: 2, name: 'Ayşe', email: 'ayse@mail.com', city: 'Ankara' },
];

<UserList users={users} />`,
    examples: [
      {
        title: "Basit Liste",
        code: `const fruits = ['Elma', 'Muz', 'Portakal'];
const element = (
  <ul>
    {fruits.map((fruit, index) => <li key={index}>{fruit}</li>)}
  </ul>
);`,
        output: "Elma, Muz, Portakal listesi"
      },
      {
        title: "Nesneler Listesi",
        code: `const posts = [
  { id: 1, title: 'Post 1' },
  { id: 2, title: 'Post 2' }
];

const element = (
  <div>
    {posts.map(post => <div key={post.id}>{post.title}</div>)}
  </div>
);`,
        output: "Post başlıkları görüntülenir"
      },
      {
        title: "Filtreleme ile Liste",
        code: `const numbers = [1, 2, 3, 4, 5, 6];
const evenNumbers = numbers.filter(n => n % 2 === 0);

const element = (
  <ul>
    {evenNumbers.map(n => <li key={n}>{n}</li>)}
  </ul>
);`,
        output: "2, 4, 6 listesi"
      }
    ],
    tips: [
      "Her zaman unique key kullanın",
      "Key olarak array index kullanmayın (dinamik listeler için problem)",
      "map() kalıbını uzun satırlar için arrow function ile yazın",
      "Liste item'larının id'si varsa onu key olarak kullanın"
    ],
    commonMistakes: [
      "Key prop'u atlamak",
      "Index'i key olarak kullanmak (render sıkıntıları)",
      "map() içinde async/await kullanmak",
      "Render sırasında array'i mutate etmek"
    ]
  }
];