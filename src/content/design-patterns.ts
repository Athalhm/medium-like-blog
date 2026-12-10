import avatar from '@/assets/avatar.jpeg'

export type ListItem = {
  text: string
  children?: ListItem[]
}

export type Block =
  | { type: 'heading'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'ordered-list'; items: ListItem[]; start?: number }
  | { type: 'source'; label: string; href: string }

export type Article = {
  title: string
  author: string
  avatar: string
  date: string
  blocks: Block[]
}

// Isi disalin persis dari "Rangkuman Software Design Patterns.docx".
export const article: Article = {
  title: 'Design Patterns',
  author: 'Athalhm',
  avatar,
  date: '10 Des 2026',
  blocks: [
    {
      type: 'paragraph',
      text: 'Design patterns adalah solusi untuk masalah software design umum yang bisa digunakan ulang (reusable) untuk masalah software design yang sering muncul. Design patterns bukan sebuah kode jadi, melainkan cetak biru (blueprint) atau template yang bisa disesuaikan dengan kebutuhan masing-masing proyek, baik untuk masalah object creation, struktur, maupun behavior.',
    },
    { type: 'heading', text: 'Manfaat Design Patterns' },
    {
      type: 'paragraph',
      text: 'Design patterns memiliki beberapa manfaat untuk software development, berikut adalah manfaat-manfaatnya:',
    },
    {
      type: 'ordered-list',
      items: [
        {
          text: 'Reusability: satu pattern bisa digunakan ulang di proyek dan masalah yang berbeda sehingga developer tidak perlu membuat solusi dari awal.',
        },
        {
          text: 'Standard Terminology: design patterns memberikan shared language dan pemahaman antar developer, hal ini membantu dalam komunikasi dan kolaborasi.',
        },
        {
          text: 'Maintainability dan Scalability: struktur kode yang konsisten membuat kode lebih mudah di-maintain dan dikembangkan, termasuk juga saat menambah fitur.',
        },
        {
          text: 'Testability: kode yang dibuat dengan design patterns biasaya modular (terbagi-bagi), sehingga lebih mudah untuk ditest dan didebug.',
        },
        {
          text: 'Efficiency: masalah yang kompleks bisa dipecah menjadi masalah yang lebih kecil dan diselesaikan dengan solusi yang terbukti efektif, sehingga waktu development lebih singkat. Selain itu, design patterns tidak bergantung pada bahasa pemrograman tertentu, jadi bisa diterapkan di platform apa pun.',
        },
      ],
    },
    { type: 'heading', text: 'Kapan Digunakan dan Kapan Tidak' },
    {
      type: 'paragraph',
      text: 'Design patterns cocok digunakan ketika ada masalah yang berulang, misalnya masalah yang sama sudah muncul di beberapa proyek atau sudah banyak didokumentasikan. Design patterns juga membantu saat proyek dikerjakan oleh banyak developer saat kode perlu dikembangkan dalam jangka panjang. Tetapi ada situasi dimana design patterns sebaiknya dihindari. Berikut adalah contoh kondisi dimana design patterns sebaiknya tidak digunakan:',
    },
    {
      type: 'ordered-list',
      items: [
        {
          text: 'Over-engineering: masalahnya sebenarnya bisa diselesaikan dengan solusi yang lebih sederhana.',
        },
        {
          text: 'Lack of Relevance: pattern yang dipilih tidak sesuai dengan masalah yang dihadapi.',
        },
        {
          text: 'Tight Deadlines: menghabiskan waktu lebih lama karena mencoba mengimplementasikan design pattern.',
        },
        {
          text: 'Misapplication: menggunakan design pattern dengan tidak benar bisa membuat kode menjadi lebih sulit dipahami dan di-maintain.',
        },
        {
          text: 'Resource Constraints: pada sistem embedded atau sistem yang sangat mementingkan performa, pattern bisa menambah overhead.',
        },
      ],
    },
    { type: 'heading', text: 'Kategori Design Patterns' },
    {
      type: 'paragraph',
      text: 'Design pattern memiliki 3 kategori berdasarkan bagaimana objek dibuat, disusun, dan mereka berinteraksi, yaitu:',
    },
    { type: 'ordered-list', items: [{ text: 'Creational' }] },
    {
      type: 'paragraph',
      text: 'Mengatur bagaimana dan kapan objek dibuat, supaya proses pembuatan objek lebih fleksibel dan terkontrol. Berikut adalah contoh pattern-nya: Singleton, Factory Method, Builder, Prototype, Object Pool, dan Lazy Initialization.',
    },
    { type: 'ordered-list', start: 2, items: [{ text: 'Structural' }] },
    {
      type: 'paragraph',
      text: 'Mengatur bagaimana class dan objek digabungkan menjadi struktur, yang lebih besar, supaya hubungan antar komponen tetap sederhana, Berikut adalah contoh patternya: Adapter, Decorator, Facade, Composite, Proxy, Bridge, dan Flyweight.',
    },
    {
      type: 'ordered-list',
      start: 3,
      items: [
        {
          text: 'BehavioralMengatur bagaimana objek berkomunikasi dan membagi tanggung jawab satu sama lain. Berikut adalah contoh pattern-nya: Observer, Strategy, Command, Chain of Responsibility, Template Method, Iterator, State, Mediator, Memento, dan Visitor.',
        },
      ],
    },
    { type: 'heading', text: 'Contoh Penerapan' },
    {
      type: 'paragraph',
      text: 'Berikut adalah contoh penerapan design patterns yang umum digunakan:',
    },
    {
      type: 'ordered-list',
      items: [
        {
          text: 'Creational:',
          children: [
            {
              text: 'Singleton: Logger atau database connection manager, cukup ada satu instance yang digunakan bersama oleh seluruh aplikasi.',
            },
            {
              text: 'Factory Method: membuat UI components sesuai input, tanpa harus menulis logika pembuatan objek di banyak tempat.',
            },
          ],
        },
        {
          text: 'Structural:',
          children: [
            {
              text: 'Decorator: middleware pada aplikasi web, yang menambahkan fungsi seperti autentikasi atau logging ke sebuah request tanpa merubah kode utamanya.',
            },
            {
              text: 'Facade: API Facade, yaitu sebuah pintu sederhana yang menyembunyikan banyak service yang rumit di belakangnya.',
            },
          ],
        },
        {
          text: 'Behavioral:',
          children: [
            {
              text: 'Observer: sistem notifikasi, ketika ada event baru, semua user yang berlangganan langsung mendapat notifikasi/pemberitahuan.',
            },
            {
              text: 'Strategy: payment gateway, metode pembayaran (transfer bank, e-wallet, kartu kredit) bisa diganti tanpa merubah alur checkout.',
            },
            {
              text: 'Command: fitur undo/redo, setiap aksi disimpan sebagai objek sehingga bisa dibatalkan atau diulang.',
            },
          ],
        },
      ],
    },
    {
      type: 'source',
      label: 'Sumber: ',
      href: 'https://www.geeksforgeeks.org/system-design/software-design-patterns/',
    },
  ],
}

function listWords(items: ListItem[]): string[] {
  return items.flatMap((item) => [item.text, ...listWords(item.children ?? [])])
}

export function readingTime(a: Article): number {
  const text = a.blocks
    .flatMap((b) => {
      if (b.type === 'ordered-list') return listWords(b.items)
      if (b.type === 'source') return [b.label]
      return [b.text]
    })
    .join(' ')
  const words = text.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}
