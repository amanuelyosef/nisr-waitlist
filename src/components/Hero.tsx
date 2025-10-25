import WaitlistForm from './WaitlistForm';
import PhoneFrame from '../assets/phone-screen.png';
import logo from '../assets/logo.png';

export default function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-white to-gray-50 px-6 py-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-16">
          <div className="w-12 h-12 rounded-full flex items-center justify-center">
            <img
                  src={logo}
                  alt="logo"
                />
          </div>
          <h1 className="text-4xl font-bold" style={{ color: '#FE2188' }}>Nisr Market</h1>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h2 className="text-5xl lg:text-6xl font-bold leading-tight">
              Experience Effortless Shopping and Selling
            </h2>

            <p className="text-xl text-gray-600 leading-relaxed">
              Discover incredible deals, connect with local seller and list your items in minute. Be the first to try Nisr Market
            </p>

            <div className="space-y-6">
              <button
                onClick={() => window.open('https://shorturl.at/2cujp', '_blank', 'noopener,noreferrer')}
                className="w-full sm:w-auto bg-pink-500 hover:bg-pink-600 text-white font-semibold text-lg px-12 py-4 rounded-lg transition-colors shadow-lg shadow-pink-500/30"
              >
                Download the App Now
              </button>

              <div className="space-y-4">
                <div className="text-center sm:text-left">
                  <p className="text-2xl font-bold mb-1">OR</p>
                  <p className="text-gray-700 mb-1">Join the website waiting list</p>
                  <p className="text-xl font-semibold">Be first to know:</p>
                </div>

                <WaitlistForm />
              </div>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Keep rounded container + shadow, but let the image scale to fit without cropping */}
              <div
                className="w-80 h-[600px] rounded-[3rem] overflow-hidden"
                // combine an outer drop shadow with an inset shadow so the shadow
                // appears to "get into" the transparent bezel area of the PNG.
                style={{
                  boxShadow:
                    '0 25px 50px -12px rgba(16,24,40,0.6), inset 0 12px 30px rgba(16,24,40,0.25)'
                }}
              >
                <img
                  src={PhoneFrame}
                  alt="phone frame"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
