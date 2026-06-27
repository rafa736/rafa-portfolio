import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "fishcountai",
    title: "FishCountAI",
    description:
      "Sistem deteksi dan penghitungan ikan secara real-time menggunakan YOLO dan OpenCV. Dilengkapi dengan dashboard monitoring berbasis web yang menampilkan statistik hasil deteksi.",
    tags: ["YOLO", "Flask", "OpenCV", "Dashboard"],
    liveUrl: "https://fishcountingsystem.up.railway.app/",
    githubUrl: "https://github.com/rafa736/FishCountingSystem",
    image: "/images/project-fishcount.png",
  },
  {
    id: "fintrack",
    title: "FinTrack",
    description:
      "Aplikasi pencatat keuangan pribadi berbasis Android untuk mahasiswa Indonesia. Mendukung pencatatan pemasukan, pengeluaran, dan visualisasi grafik keuangan bulanan.",
    tags: ["Android", "Firebase", "Flutter", "Expense Tracker"],
    githubUrl: "null",
    image: "/images/project-fintrack.jpeg",
  },
  {
    id: "aaprilshop",
    title: "AaprilShop – Sistem E-Commerce",
    description:
      "Aplikasi e-commerce berbasis web yang dikembangkan menggunakan CodeIgniter 4 untuk mendukung proses penjualan produk secara online. Sistem dilengkapi dengan fitur autentikasi pengguna, manajemen produk, keranjang belanja, pemesanan, serta dashboard admin untuk mengelola data produk dan transaksi secara efisien.",
    tags: [
      "CodeIgniter 4",
      "PHP",
      "JavaScript",
      "MySQL",
      "Bootstrap",
    ],
    githubUrl: "null",
    image: "/images/aaprilshop.png",
  },
  {
    id: "student-dropout",
    title: "Student Dropout Prediction",
    description:
      "Model prediksi dropout mahasiswa menggunakan Federated Learning dengan algoritma XGBoost dan FedAvg. Dirancang untuk menjaga privasi data antar institusi.",
    tags: ["LSTM", "Machine Learning", "Federated Learning", "Python"],
    githubUrl: "null",
    image: "/images/dropout-prediksi.png",
  },
  {
  id: "online-food-ordering",
  title: "Online Food Ordering System",
  description:
    "Aplikasi web full-stack untuk pemesanan makanan secara online yang dikembangkan dengan fokus pada keamanan sistem. Mencakup perancangan antarmuka modern menggunakan Figma, pengembangan backend menggunakan CodeIgniter 4, pengelolaan basis data MySQL, serta integrasi API untuk mendukung transaksi yang aman dan responsif.",
  tags: [
    "CodeIgniter 4",
    "PHP",
    "JavaScript",
    "MySQL",
    "API Integration",
    "Figma",
  ],
  githubUrl: "null",
  image: "/images/online-food.png",
  },
  {
    id: "mental-health-app",
    title: "Mental Health Application",
    description:
      "Aplikasi kesehatan mental lintas platform yang dikembangkan secara kolaboratif menggunakan Flutter, Laravel, dan Python. Sistem dirancang dengan struktur basis data yang terorganisir serta komunikasi API yang efisien untuk memberikan pengalaman pengguna yang optimal pada perangkat mobile maupun desktop.",
    tags: [
      "Flutter",
      "Laravel",
      "Python",
      "MySQL",
      "REST API",
    ],
    githubUrl: "null",
    image: "/images/mental-health.png",
  },
];
