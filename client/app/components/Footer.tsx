import { Facebook, Instagram, Twitter, Mail, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">
                T
              </div>
              <span className="font-bold">ROBOCUS</span>
            </div>
            <p className="text-slate-400 text-sm">
              Sân chơi công nghệ cho thế hệ trẻ đam mê robotics.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Điều Hướng</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li>
                <a href="#intro" className="hover:text-white transition">
                  Giới Thiệu
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition">
                  Về Cuộc Thi
                </a>
              </li>
              <li>
                <a href="#rules" className="hover:text-white transition">
                  Thể Lệ
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Thông Tin</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li>
                <a href="#news" className="hover:text-white transition">
                  Tin Tức
                </a>
              </li>
              <li>
                <a href="#timeline" className="hover:text-white transition">
                  Timeline
                </a>
              </li>
              <li>
                <a href="#history" className="hover:text-white transition">
                  Lịch Sử
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Bảng Vinh Danh
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Kết Nối</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li>
                <a
                  href="https://facebook.com/roboticshcmus"
                  className="hover:text-white transition"
                >
                  Facebook
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Discord
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 text-center text-slate-400 text-sm">
          <p>© 2026 ROBOCUS. Tất cả các quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
