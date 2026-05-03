'use client';

export default function Footer() {
  return (
    <footer id="footer" className="bg-bg-dark text-bg-light pt-20 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div>
            <h3 className="font-serif text-3xl font-bold tracking-wider mb-6">MOOD</h3>
            <p className="text-bg-light/70 mb-6 max-w-sm">
              Crafting your perfect mood with specialty coffee, exquisite pastries, and a warm atmosphere in the heart of Dushanbe.
            </p>
            <div className="flex space-x-4">
              {/* Social Icons Placeholders */}
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold hover:text-bg-dark transition-colors">
                IG
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold hover:text-bg-dark transition-colors">
                FB
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold hover:text-bg-dark transition-colors">
                TG
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-wider">Contact Us</h4>
            <ul className="space-y-4 text-bg-light/70">
              <li>123 Rudaki Avenue, Dushanbe</li>
              <li>Tajikistan</li>
              <li>+992 90 123 4567</li>
              <li>hello@moodcafe.tj</li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-wider">Hours</h4>
            <ul className="space-y-4 text-bg-light/70">
              <li className="flex justify-between">
                <span>Monday - Friday</span>
                <span>08:00 - 22:00</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday - Sunday</span>
                <span>09:00 - 23:00</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-bg-light/50">
          <p>&copy; {new Date().getFullYear()} Mood Cafe. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-bg-light transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-bg-light transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
