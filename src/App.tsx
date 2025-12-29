import { useState } from 'react';
import {
  Menu,
  X,
  Building2,
  Users,
  Award,
  BookOpen,
  Calendar,
  Newspaper,
  Shield,
  Target,
  Eye,
  Handshake,
  GraduationCap,
  Globe,
  CheckCircle,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  ChevronRight,
  Star,
  TrendingUp,
  Network,
} from 'lucide-react';

export function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen font-sans bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 shadow-sm bg-white/95 backdrop-blur-sm">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-10 h-10 bg-yellow-500 rounded-lg md:w-12 md:h-12">
                <Building2 className="w-6 h-6 text-black md:w-7 md:h-7" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg font-bold leading-tight text-black md:text-xl">DPP AREBI</h1>
                <p className="text-xs text-gray-600">Asosiasi Real Estate Broker Indonesia</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="items-center hidden space-x-8 lg:flex">
              <a href="#about" className="font-medium text-gray-700 transition-colors hover:text-yellow-600">Tentang</a>
              <a href="#vision" className="font-medium text-gray-700 transition-colors hover:text-yellow-600">Visi & Misi</a>
              <a href="#programs" className="font-medium text-gray-700 transition-colors hover:text-yellow-600">Program</a>
              <a href="#benefits" className="font-medium text-gray-700 transition-colors hover:text-yellow-600">Keuntungan</a>
              <a href="#news" className="font-medium text-gray-700 transition-colors hover:text-yellow-600">Berita</a>
              <a href="#contact" className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-5 py-2.5 rounded-lg transition-all hover:shadow-lg">
                Bergabung
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              className="p-2 rounded-lg lg:hidden hover:bg-gray-100"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="bg-white border-t shadow-lg lg:hidden">
            <div className="px-4 py-4 space-y-3">
              <a href="#about" className="block py-2 font-medium text-gray-700 hover:text-yellow-600" onClick={() => setMobileMenuOpen(false)}>Tentang</a>
              <a href="#vision" className="block py-2 font-medium text-gray-700 hover:text-yellow-600" onClick={() => setMobileMenuOpen(false)}>Visi & Misi</a>
              <a href="#programs" className="block py-2 font-medium text-gray-700 hover:text-yellow-600" onClick={() => setMobileMenuOpen(false)}>Program</a>
              <a href="#benefits" className="block py-2 font-medium text-gray-700 hover:text-yellow-600" onClick={() => setMobileMenuOpen(false)}>Keuntungan</a>
              <a href="#news" className="block py-2 font-medium text-gray-700 hover:text-yellow-600" onClick={() => setMobileMenuOpen(false)}>Berita</a>
              <a href="#contact" className="block px-5 py-3 font-semibold text-center text-black bg-yellow-500 rounded-lg" onClick={() => setMobileMenuOpen(false)}>
                Bergabung
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative flex items-center justify-center min-h-screen pt-16 md:pt-20">
        {/* Background */}
        <div 
          className="absolute inset-0 bg-center bg-no-repeat bg-cover"
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80')`
          }}
        />
        
        <div className="relative z-10 px-4 py-20 mx-auto text-center max-w-7xl sm:px-6 lg:px-8">
          <div className="inline-flex items-center px-4 py-2 mb-6 border rounded-full bg-yellow-500/20 backdrop-blur-sm border-yellow-500/30">
            <Star className="w-4 h-4 mr-2 text-yellow-400" />
            <span className="text-sm font-medium text-yellow-300">Organisasi Profesional Nasional</span>
          </div>
          
          <h1 className="mb-6 text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Asosiasi Real Estate<br />
            <span className="text-yellow-400">Broker Indonesia</span>
          </h1>
          
          <p className="max-w-4xl mx-auto mb-10 text-lg leading-relaxed text-gray-300 sm:text-xl md:text-2xl">
            Wadah Profesional Broker Properti Indonesia yang Terpercaya dan Berintegritas
          </p>
          
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <a 
              href="#about" 
              className="inline-flex items-center justify-center bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-8 py-4 rounded-xl text-lg transition-all hover:shadow-xl hover:shadow-yellow-500/20 hover:-translate-y-0.5"
            >
              Tentang AREBI
              <ChevronRight className="w-5 h-5 ml-2" />
            </a>
            <a 
              href="#contact" 
              className="inline-flex items-center justify-center bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-bold px-8 py-4 rounded-xl text-lg border border-white/30 transition-all hover:-translate-y-0.5"
            >
              Bergabung dengan AREBI
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6 mt-16 md:grid-cols-4 md:mt-20">
            {[
              { number: '34', label: 'DPD Provinsi' },
              { number: '5000+', label: 'Anggota Aktif' },
              { number: '25+', label: 'Tahun Pengalaman' },
              { number: '100+', label: 'Partner Strategis' },
            ].map((stat, index) => (
              <div key={index} className="p-4 border bg-white/10 backdrop-blur-sm rounded-xl md:p-6 border-white/20">
                <div className="mb-1 text-2xl font-bold text-yellow-400 md:text-4xl">{stat.number}</div>
                <div className="text-sm text-gray-300 md:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 bg-white md:py-24">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <div className="inline-flex items-center px-4 py-2 mb-6 bg-yellow-100 rounded-full">
                <Building2 className="w-4 h-4 mr-2 text-yellow-600" />
                <span className="text-sm font-semibold text-yellow-700">Tentang Kami</span>
              </div>
              
              <h2 className="mb-6 text-3xl font-bold text-gray-900 md:text-4xl lg:text-5xl">
                Dewan Pengurus Pusat <span className="text-yellow-500">AREBI</span>
              </h2>
              
              <p className="mb-6 text-lg leading-relaxed text-gray-600">
                AREBI (Asosiasi Real Estate Broker Indonesia) adalah organisasi profesi yang menaungi para broker properti di seluruh Indonesia. Didirikan dengan tujuan untuk meningkatkan profesionalisme dan etika dalam industri broker properti.
              </p>
              
              <p className="mb-8 text-lg leading-relaxed text-gray-600">
                Sebagai organisasi nasional yang diakui secara hukum, AREBI berperan aktif dalam pengembangan industri properti melalui pendidikan, sertifikasi, dan advokasi kebijakan yang mendukung pertumbuhan industri properti di Indonesia.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { icon: Shield, text: 'Diakui Secara Hukum' },
                  { icon: Globe, text: 'Jangkauan Nasional' },
                  { icon: Award, text: 'Standar Profesional' },
                  { icon: Users, text: 'Jaringan Luas' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="flex items-center justify-center w-10 h-10 bg-yellow-100 rounded-lg">
                      <item.icon className="w-5 h-5 text-yellow-600" />
                    </div>
                    <span className="font-medium text-gray-700">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80" 
                  alt="Real Estate Professional"
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="absolute p-6 text-black bg-yellow-500 shadow-xl -bottom-6 -left-6 rounded-xl">
                <div className="text-3xl font-bold">25+</div>
                <div className="text-sm font-medium">Tahun Melayani Indonesia</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section id="vision" className="py-16 md:py-24 bg-gray-50">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="mb-12 text-center md:mb-16">
            <div className="inline-flex items-center px-4 py-2 mb-6 bg-yellow-100 rounded-full">
              <Target className="w-4 h-4 mr-2 text-yellow-600" />
              <span className="text-sm font-semibold text-yellow-700">Visi & Misi</span>
            </div>
            <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl lg:text-5xl">
              Visi & Misi <span className="text-yellow-500">AREBI</span>
            </h2>
            <p className="max-w-3xl mx-auto text-lg text-gray-600">
              Membangun industri properti Indonesia yang profesional, beretika, dan terpercaya
            </p>
          </div>

          <div className="grid gap-8 mb-12 md:grid-cols-2">
            {/* Vision Card */}
            <div className="p-8 text-black shadow-xl bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-2xl md:p-10">
              <div className="flex items-center justify-center w-16 h-16 mb-6 bg-black/10 rounded-2xl">
                <Eye className="w-8 h-8" />
              </div>
              <h3 className="mb-4 text-2xl font-bold md:text-3xl">Visi</h3>
              <p className="text-lg leading-relaxed opacity-90">
                Menjadi organisasi profesi broker properti terdepan yang diakui secara nasional dan internasional dalam mewujudkan industri properti Indonesia yang profesional, beretika, dan berkelanjutan.
              </p>
            </div>

            {/* Mission Card */}
            <div className="p-8 text-white bg-gray-900 shadow-xl rounded-2xl md:p-10">
              <div className="flex items-center justify-center w-16 h-16 mb-6 bg-yellow-500/20 rounded-2xl">
                <Target className="w-8 h-8 text-yellow-400" />
              </div>
              <h3 className="mb-4 text-2xl font-bold md:text-3xl">Misi</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <CheckCircle className="flex-shrink-0 w-5 h-5 mt-1 mr-3 text-yellow-400" />
                  <span>Meningkatkan profesionalisme anggota melalui pendidikan dan sertifikasi</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="flex-shrink-0 w-5 h-5 mt-1 mr-3 text-yellow-400" />
                  <span>Menegakkan kode etik dan standar praktik broker properti</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="flex-shrink-0 w-5 h-5 mt-1 mr-3 text-yellow-400" />
                  <span>Membangun jaringan kerjasama strategis nasional dan internasional</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="flex-shrink-0 w-5 h-5 mt-1 mr-3 text-yellow-400" />
                  <span>Mengadvokasi kebijakan yang mendukung industri properti</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Core Values */}
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {[
              { icon: Shield, title: 'Integritas', desc: 'Menjunjung tinggi kejujuran dan etika' },
              { icon: Award, title: 'Profesionalisme', desc: 'Standar kerja berkualitas tinggi' },
              { icon: Handshake, title: 'Kolaborasi', desc: 'Kerjasama untuk kemajuan bersama' },
              { icon: TrendingUp, title: 'Inovasi', desc: 'Terus berkembang dan adaptif' },
            ].map((value, index) => (
              <div key={index} className="p-6 text-center transition-shadow bg-white shadow-lg rounded-xl hover:shadow-xl">
                <div className="flex items-center justify-center mx-auto mb-4 bg-yellow-100 w-14 h-14 rounded-xl">
                  <value.icon className="text-yellow-600 w-7 h-7" />
                </div>
                <h4 className="mb-2 font-bold text-gray-900">{value.title}</h4>
                <p className="text-sm text-gray-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-16 bg-white md:py-24">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="mb-12 text-center md:mb-16">
            <div className="inline-flex items-center px-4 py-2 mb-6 bg-yellow-100 rounded-full">
              <BookOpen className="w-4 h-4 mr-2 text-yellow-600" />
              <span className="text-sm font-semibold text-yellow-700">Program Kami</span>
            </div>
            <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl lg:text-5xl">
              Program & <span className="text-yellow-500">Kegiatan</span>
            </h2>
            <p className="max-w-3xl mx-auto text-lg text-gray-600">
              Berbagai program unggulan untuk meningkatkan kompetensi dan profesionalisme anggota AREBI
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: GraduationCap,
                title: 'Pendidikan & Pelatihan (BADIKLAT)',
                desc: 'Program pelatihan komprehensif untuk meningkatkan pengetahuan dan keterampilan broker properti profesional.',
                color: 'bg-blue-500'
              },
              {
                icon: Calendar,
                title: 'Event & Seminar',
                desc: 'Kegiatan rutin berupa seminar, workshop, dan konferensi nasional untuk berbagi pengetahuan dan networking.',
                color: 'bg-green-500'
              },
              {
                icon: Award,
                title: 'Program Sertifikasi',
                desc: 'Sertifikasi profesional yang diakui secara nasional untuk meningkatkan kredibilitas broker properti.',
                color: 'bg-purple-500'
              },
              {
                icon: Newspaper,
                title: 'Berita & Publikasi',
                desc: 'Informasi terkini seputar industri properti, regulasi, dan update kegiatan AREBI.',
                color: 'bg-red-500'
              },
              {
                icon: Network,
                title: 'Networking Nasional',
                desc: 'Membangun jaringan profesional dengan sesama broker dan stakeholder industri properti.',
                color: 'bg-indigo-500'
              },
              {
                icon: Handshake,
                title: 'Kemitraan Strategis',
                desc: 'Kerjasama dengan perbankan, developer, dan institusi untuk membuka peluang bisnis.',
                color: 'bg-orange-500'
              },
            ].map((program, index) => (
              <div key={index} className="p-8 transition-all duration-300 bg-white border border-gray-200 group rounded-2xl hover:border-yellow-400 hover:shadow-xl">
                <div className={`w-14 h-14 ${program.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <program.icon className="text-white w-7 h-7" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-gray-900">{program.title}</h3>
                <p className="leading-relaxed text-gray-600">{program.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-16 bg-gray-900 md:py-24">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <div className="inline-flex items-center px-4 py-2 mb-6 rounded-full bg-yellow-500/20">
                <Star className="w-4 h-4 mr-2 text-yellow-400" />
                <span className="text-sm font-semibold text-yellow-400">Keuntungan Anggota</span>
              </div>
              
              <h2 className="mb-6 text-3xl font-bold text-white md:text-4xl lg:text-5xl">
                Mengapa Bergabung dengan <span className="text-yellow-400">AREBI?</span>
              </h2>
              
              <p className="mb-8 text-lg leading-relaxed text-gray-400">
                Dapatkan berbagai keuntungan eksklusif sebagai anggota AREBI dan tingkatkan karir Anda sebagai broker properti profesional.
              </p>

              <div className="space-y-4">
                {[
                  { title: 'Jaringan Nasional', desc: 'Akses ke jaringan 5000+ broker properti di seluruh Indonesia' },
                  { title: 'Kredibilitas Profesional', desc: 'Pengakuan resmi sebagai broker properti bersertifikat' },
                  { title: 'Pendidikan Berkelanjutan', desc: 'Akses ke program pelatihan dan sertifikasi eksklusif' },
                  { title: 'Peluang Bisnis', desc: 'Kerjasama dengan developer, bank, dan mitra strategis' },
                  { title: 'Dukungan Legal', desc: 'Advokasi dan perlindungan kepentingan anggota' },
                  { title: 'Update Industri', desc: 'Informasi terkini tentang regulasi dan tren pasar properti' },
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start p-4 space-x-4 transition-colors bg-white/5 rounded-xl hover:bg-white/10">
                    <div className="flex items-center justify-center flex-shrink-0 w-10 h-10 bg-yellow-500 rounded-lg">
                      <CheckCircle className="w-5 h-5 text-black" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white">{benefit.title}</h4>
                      <p className="text-sm text-gray-400">{benefit.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <a 
                href="#contact" 
                className="inline-flex items-center px-8 py-4 mt-8 text-lg font-bold text-black transition-all bg-yellow-500 hover:bg-yellow-400 rounded-xl hover:shadow-xl hover:shadow-yellow-500/20"
              >
                Daftar Sekarang
                <ChevronRight className="w-5 h-5 ml-2" />
              </a>
            </div>

            <div className="relative">
              <div className="overflow-hidden shadow-2xl aspect-square rounded-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80" 
                  alt="Professional Team"
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="absolute p-6 text-black bg-yellow-500 shadow-xl -bottom-6 -right-6 rounded-xl">
                <div className="flex items-center space-x-2">
                  <Users className="w-8 h-8" />
                  <div>
                    <div className="text-2xl font-bold">5000+</div>
                    <div className="text-sm font-medium">Anggota Aktif</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-16 bg-white md:py-24">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="mb-12 text-center md:mb-16">
            <div className="inline-flex items-center px-4 py-2 mb-6 bg-yellow-100 rounded-full">
              <Handshake className="w-4 h-4 mr-2 text-yellow-600" />
              <span className="text-sm font-semibold text-yellow-700">Mitra Kami</span>
            </div>
            <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl lg:text-5xl">
              Partner & <span className="text-yellow-500">Afiliasi</span>
            </h2>
            <p className="max-w-3xl mx-auto text-lg text-gray-600">
              Kerjasama strategis dengan berbagai institusi untuk mendukung kemajuan industri properti
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 md:grid-cols-4 lg:grid-cols-6">
            {[
              'Bank BCA', 'Bank Mandiri', 'Bank BNI', 'Bank BTN',
              'Ciputra Group', 'Agung Podomoro', 'Sinar Mas Land', 'Lippo Group',
              'BKPM', 'Kemendag', 'OJK', 'REI Indonesia'
            ].map((partner, index) => (
              <div key={index} className="flex items-center justify-center h-24 p-6 transition-all border-2 border-transparent bg-gray-50 rounded-xl hover:bg-yellow-50 hover:border-yellow-400">
                <span className="text-sm font-semibold text-center text-gray-600">{partner}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News Section */}
      <section id="news" className="py-16 md:py-24 bg-gray-50">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="mb-12 text-center md:mb-16">
            <div className="inline-flex items-center px-4 py-2 mb-6 bg-yellow-100 rounded-full">
              <Newspaper className="w-4 h-4 mr-2 text-yellow-600" />
              <span className="text-sm font-semibold text-yellow-700">Berita Terkini</span>
            </div>
            <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl lg:text-5xl">
              Berita & <span className="text-yellow-500">Event</span>
            </h2>
            <p className="max-w-3xl mx-auto text-lg text-gray-600">
              Update terbaru seputar kegiatan AREBI dan perkembangan industri properti Indonesia
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80',
                category: 'Event',
                date: '15 Desember 2024',
                title: 'AREBI National Conference 2024',
                desc: 'Konferensi nasional tahunan AREBI yang menghadirkan pembicara dari berbagai sektor industri properti.'
              },
              {
                image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80',
                category: 'Pelatihan',
                date: '10 Desember 2024',
                title: 'Workshop Sertifikasi Broker Properti',
                desc: 'Program pelatihan intensif untuk mempersiapkan anggota menghadapi ujian sertifikasi nasional.'
              },
              {
                image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=600&q=80',
                category: 'Berita',
                date: '5 Desember 2024',
                title: 'Kerjasama AREBI dengan Perbankan Nasional',
                desc: 'Penandatanganan MoU kerjasama strategis antara AREBI dengan beberapa bank nasional.'
              },
              {
                image: 'https://images.unsplash.com/photo-1591115765373-5207764f72e4?w=600&q=80',
                category: 'Regulasi',
                date: '1 Desember 2024',
                title: 'Update Regulasi Properti 2024',
                desc: 'Perkembangan terbaru regulasi properti dan implikasinya bagi broker properti di Indonesia.'
              },
              {
                image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&q=80',
                category: 'Seminar',
                date: '25 November 2024',
                title: 'Seminar Digital Marketing Properti',
                desc: 'Strategi pemasaran digital terkini untuk meningkatkan penjualan properti di era digital.'
              },
              {
                image: 'https://images.unsplash.com/photo-1577412647305-991150c7d163?w=600&q=80',
                category: 'Pengumuman',
                date: '20 November 2024',
                title: 'Pembukaan Pendaftaran Anggota Baru',
                desc: 'AREBI membuka pendaftaran anggota baru untuk periode 2024-2025 dengan berbagai keuntungan.'
              },
            ].map((news, index) => (
              <article key={index} className="overflow-hidden transition-shadow bg-white shadow-lg rounded-2xl hover:shadow-xl group">
                <div className="overflow-hidden aspect-video">
                  <img 
                    src={news.image} 
                    alt={news.title}
                    className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center mb-3 space-x-3">
                    <span className="px-3 py-1 text-xs font-semibold text-yellow-700 bg-yellow-100 rounded-full">
                      {news.category}
                    </span>
                    <span className="text-sm text-gray-400">{news.date}</span>
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-gray-900 transition-colors group-hover:text-yellow-600">
                    {news.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-600">{news.desc}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a 
              href="#" 
              className="inline-flex items-center text-lg font-semibold text-yellow-600 hover:text-yellow-700"
            >
              Lihat Semua Berita
              <ChevronRight className="w-5 h-5 ml-2" />
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-yellow-500 to-yellow-400">
        <div className="px-4 mx-auto text-center max-w-7xl sm:px-6 lg:px-8">
          <h2 className="mb-6 text-3xl font-bold text-black md:text-4xl lg:text-5xl">
            Siap Bergabung dengan AREBI?
          </h2>
          <p className="max-w-3xl mx-auto mb-10 text-lg md:text-xl text-black/80">
            Jadilah bagian dari komunitas broker properti terbesar di Indonesia dan tingkatkan karir profesional Anda.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <a 
              href="#contact" 
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all bg-black hover:bg-gray-900 rounded-xl hover:shadow-xl"
            >
              Daftar Sekarang
              <ChevronRight className="w-5 h-5 ml-2" />
            </a>
            <a 
              href="#about" 
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-black transition-all border bg-white/20 hover:bg-white/30 rounded-xl border-black/20"
            >
              Pelajari Lebih Lanjut
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="text-white bg-gray-900">
        <div className="px-4 py-16 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Organization Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center mb-6 space-x-3">
                <div className="flex items-center justify-center w-12 h-12 bg-yellow-500 rounded-lg">
                  <Building2 className="text-black w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">DPP AREBI</h3>
                  <p className="text-sm text-gray-400">Asosiasi Real Estate Broker Indonesia</p>
                </div>
              </div>
              <p className="max-w-md mb-6 leading-relaxed text-gray-400">
                AREBI adalah organisasi profesi yang menaungi para broker properti di seluruh Indonesia, berkomitmen untuk meningkatkan profesionalisme dan integritas industri properti nasional.
              </p>
              <div className="flex space-x-4">
                {[Facebook, Instagram, Linkedin, Twitter].map((Icon, index) => (
                  <a 
                    key={index}
                    href="#" 
                    className="flex items-center justify-center w-10 h-10 transition-colors bg-gray-800 rounded-lg hover:bg-yellow-500 group"
                  >
                    <Icon className="w-5 h-5 text-gray-400 transition-colors group-hover:text-black" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="mb-6 text-lg font-bold">Tautan Cepat</h4>
              <ul className="space-y-3">
                {['Tentang Kami', 'Visi & Misi', 'Program', 'Keanggotaan', 'Berita', 'Kontak'].map((link, index) => (
                  <li key={index}>
                    <a href="#" className="text-gray-400 transition-colors hover:text-yellow-400">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="mb-6 text-lg font-bold">Hubungi Kami</h4>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <MapPin className="flex-shrink-0 w-5 h-5 mt-1 text-yellow-500" />
                  <span className="text-gray-400">
                    Gedung AREBI, Jl. Sudirman Kav. 52-53<br />
                    Jakarta Selatan 12190
                  </span>
                </li>
                <li className="flex items-center space-x-3">
                  <Phone className="flex-shrink-0 w-5 h-5 text-yellow-500" />
                  <span className="text-gray-400">(021) 1234-5678</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Mail className="flex-shrink-0 w-5 h-5 text-yellow-500" />
                  <span className="text-gray-400">info@arebi.or.id</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800">
          <div className="px-4 py-6 mx-auto max-w-7xl sm:px-6 lg:px-8">
            <div className="flex flex-col items-center justify-between space-y-4 md:flex-row md:space-y-0">
              <p className="text-sm text-center text-gray-400 md:text-left">
                © 2024 DPP AREBI - Asosiasi Real Estate Broker Indonesia. All rights reserved.
              </p>
              <div className="flex space-x-6 text-sm">
                <a href="#" className="text-gray-400 transition-colors hover:text-yellow-400">Privacy Policy</a>
                <a href="#" className="text-gray-400 transition-colors hover:text-yellow-400">Terms of Service</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
