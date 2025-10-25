import { Monitor, Camera, MessageCircle } from 'lucide-react';

export default function Features() {
  return (
    <section className="bg-gradient-to-b from-gray-50 to-white py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl p-12">
          <h2 className="text-4xl font-bold text-center mb-4 text-pink-500">
            BUY AND SELL EASILY
          </h2>

          <div className="grid md:grid-cols-3 gap-12 mb-16 mt-12">
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="w-16 h-16 bg-pink-50 rounded-full flex items-center justify-center">
                  <Monitor className="w-8 h-8 text-pink-500" />
                </div>
              </div>
              <h3 className="font-bold text-xl">Shop Everyttting</h3>
              <p className="text-gray-600 leading-relaxed">
                Access all your favorite categories—from Fashion and Tech to Furniture and Services—on a bigger screen.              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="w-16 h-16 bg-pink-50 rounded-full flex items-center justify-center">
                  <Camera className="w-8 h-8 text-pink-500" />
                </div>
              </div>
              <h3 className="font-bold text-xl">Sell Faster</h3>
              <p className="text-gray-600 leading-relaxed">
                List your items in seconds. Managing your listings and photos is even easier on a desktop.              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="w-16 h-16 bg-pink-50 rounded-full flex items-center justify-center">
                  <MessageCircle className="w-8 h-8 text-pink-500" />
                </div>
              </div>
              <h3 className="font-bold text-xl">Connect Instantly</h3>
              <p className="text-gray-600 leading-relaxed">
                Chat directly with buyers and sellers, negotiate prices, and arrange sales, all from your browser.              </p>
            </div>
          </div>

          <div className="text-center space-y-6 pt-8 border-t border-gray-200">
            <h3 className="text-2xl font-bold">
              Ready you start trading on the web?
            </h3>
            <p className="text-gray-600">
              Don't miss the launch. Join the waitlist, and we'll send you an exclusive invite.            </p>
            <button
              onClick={() => {
                const input = document.getElementById('waitlist-email') as HTMLInputElement | null;
                const form = document.getElementById('waitlist-form');
                if (form) {
                  form.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                if (input) {
                  // Focus after a short delay to allow smooth scroll to proceed
                  setTimeout(() => input.focus(), 300);
                }
              }}
              className="bg-pink-500 hover:bg-pink-600 text-white font-semibold px-10 py-3 rounded-lg transition-colors shadow-lg shadow-pink-500/30"
            >
              Notify Me
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
