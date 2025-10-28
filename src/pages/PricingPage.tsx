import { useMemo, useState } from 'react';
import { Phone, Calendar } from 'lucide-react';
import WhatsAppCTA from '../components/WhatsAppCTA';

const PricingPage = () => {
  const [showMoreDayOne, setShowMoreDayOne] = useState<boolean>(false);
  const [showMoreNithya, setShowMoreNithya] = useState<boolean>(false);
  const [showMoreSraddham, setShowMoreSraddham] = useState<boolean>(false);
  const [showMoreVarsabdhikam, setShowMoreVarsabdhikam] = useState<boolean>(false);
  const [showMoreGaya, setShowMoreGaya] = useState<boolean>(false);
  const [showMoreAmavasya, setShowMoreAmavasya] = useState<boolean>(false);

  const [addOns, setAddOns] = useState({
    swamigalSambhavani6: false, // 6000
    swamigalSambhavani12: false, // 12000
    swamigalDhanam6: false, // 6000
    swamigalDhanam12: false, // 12000
    dhanaSamangal6: false, // 10000
    dhanaSamangal12: false, // 20000
    swarnamVelliMin: false, // 20000
    swarnamVelliElab: false, // 75000
    ghoDhanam: false, // 80000
    sapaduDay10_20: false, // 11000
    sapaduDay12_20: false, // 11000
    sapaduSubasweegaram20: false, // 9000
  });

  const [extraSapaduCount, setExtraSapaduCount] = useState<number>(0); // 500 each

  const formatINR = (value: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);

  const basePackage = 75000;

  const nithyaAddOnOptions: Array<{ key: keyof typeof addOns; label: string; price: number }> = [
    { key: 'swamigalSambhavani6', label: 'Swamigal Sambhavani (6)', price: 6000 },
    { key: 'swamigalSambhavani12', label: 'Swamigal Sambhavani (12)', price: 12000 },
    { key: 'dhanaSamangal6', label: 'Dhana Samangal (6)', price: 10000 },
    { key: 'dhanaSamangal12', label: 'Dhana Samangal (12)', price: 20000 },
    { key: 'swarnamVelliMin', label: 'Swarnam & Velli Dhanam (MIN)', price: 20000 },
    { key: 'swarnamVelliElab', label: 'Swarnam & Velli Dhanam (Elab)', price: 75000 },
    { key: 'ghoDhanam', label: 'Gho Dhanam', price: 80000 },
    { key: 'sapaduDay10_20', label: 'Sapadu for Family -10th day (20)', price: 11000 },
    { key: 'sapaduDay12_20', label: 'Sapadu for Family 12th day (20)', price: 11000 },
    { key: 'sapaduSubasweegaram20', label: 'Sapadu for Subasweegaram (20)', price: 9000 },
  ];

  const selectedNithyaAddOns = useMemo(() => {
    return nithyaAddOnOptions
      .filter(opt => addOns[opt.key])
      .map(opt => `${opt.label} – ${formatINR(opt.price)}`);
  }, [addOns]);

  const addOnsTotal = useMemo(() => {
    const prices: Record<keyof typeof addOns, number> = {
      swamigalSambhavani6: 6000,
      swamigalSambhavani12: 12000,
      swamigalDhanam6: 6000,
      swamigalDhanam12: 12000,
      dhanaSamangal6: 10000,
      dhanaSamangal12: 20000,
      swarnamVelliMin: 20000,
      swarnamVelliElab: 75000,
      ghoDhanam: 80000,
      sapaduDay10_20: 11000,
      sapaduDay12_20: 11000,
      sapaduSubasweegaram20: 9000,
    };
    return (Object.keys(addOns) as Array<keyof typeof addOns>).reduce((sum, key) => sum + (addOns[key] ? prices[key] : 0), 0);
  }, [addOns]);

  const addOnKeys = useMemo(() => Object.keys(addOns) as Array<keyof typeof addOns>, [addOns]);
  const allSelected = useMemo(() => addOnKeys.every((k) => addOns[k]), [addOns, addOnKeys]);
  const setAllAddOns = (value: boolean) => {
    const next: typeof addOns = addOnKeys.reduce((acc, key) => {
      (acc as any)[key] = value;
      return acc;
    }, {} as typeof addOns);
    setAddOns(next);
  };

  const extraSapaduTotal = useMemo(() => Math.max(0, extraSapaduCount) * 500, [extraSapaduCount]);
  const grandTotal = useMemo(() => basePackage + addOnsTotal + extraSapaduTotal, [basePackage, addOnsTotal, extraSapaduTotal]);

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-saffron-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6">
            We believe sacred rituals should never come with hidden costs.
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-8">
            Our pricing is clear, honest, and designed to give you peace of mind.
          </p>
        </div>
      </section>

      {/* Ritual Overviews */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Day One Dhanam */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-start bg-gradient-to-br from-orange-50 to-amber-50 p-6 rounded-xl shadow">
            <div className="md:col-span-2">
              <img src="/Day One photo.png" alt="Day One Dhanam" className="w-full h-full object-cover rounded-lg shadow" />
            </div>
            <div className="md:col-span-3">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-serif font-bold text-gray-900">Day One Dhanam</h3>
                <div className="text-saffron-700 font-semibold">Price range: ₹25,000 – ₹30,000</div>
              </div>
              {!showMoreDayOne ? (
                <>
                  <p className="text-gray-700 mt-4 leading-relaxed">The first day after death is observed with the Dahanam, the cremation of the departed. The body is bathed, anointed, and dressed in a clean veshti (dhoti).</p>
                  <button className="mt-3 text-saffron-700 underline text-sm" onClick={() => setShowMoreDayOne(true)}>Read more</button>
                </>
              ) : (
                <>
                  <p className="text-gray-700 mt-4 leading-relaxed">The first day after death is observed with the Dahanam, the cremation of the departed. The body is bathed, anointed, and dressed in a clean veshti (dhoti). Sacred marks (thiruman or vibuthi) are applied according to family tradition.</p>
                  <p className="text-gray-700 mt-3 leading-relaxed">The eldest son (karta), dressed in a simple veshti without an upper garment, assumes the primary role. Guided by the Vadhyar (priest), he performs the Mukhagni ritual – lighting the funeral pyre, signifying the release of the soul from the body. Offerings of ghee, sesame, and sacred chants accompany this act.</p>
                  <p className="text-gray-700 mt-3 leading-relaxed">Relatives and community members gather to pay respects, maintaining a solemn atmosphere. The rites are performed with the belief that the body is only a temporary vessel, while the atma (soul) journeys onward, blessed by Agni to reach Pitru Loka.</p>
                  <p className="text-gray-700 mt-3 leading-relaxed">This day marks the transition of the departed from the earthly plane, and it is considered the most crucial step in ensuring the soul’s onward path.</p>
                  <button className="mt-3 text-saffron-700 underline text-sm" onClick={() => setShowMoreDayOne(false)}>Read less</button>
                </>
              )}
              <div className="mt-5">
                <h4 className="font-semibold text-gray-900 mb-2">Cost of services include</h4>
                <ul className="text-gray-700 space-y-1 list-disc list-inside">
                  <li>Body preparation by expert assistant and logistics support</li>
                  <li>Premium slot booking with crematoriums</li>
                  <li>Transportation from home to crematorium</li>
                  <li>All vaideega materials required for the ritual</li>
                  <li>Certified and Pāṭhaśāla-certified Vadhyars</li>
                  <li>Death Certificate assistance</li>
                </ul>
              </div>
              <div className="mt-4">
                <WhatsAppCTA
                  className="inline-flex items-center px-4 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors"
                  message="I want to book Day One Dhanam. Please assist with scheduling and details."
                >
                  Contact Us
                </WhatsAppCTA>
              </div>
            </div>
          </div>

          {/* Nithya Vidhi - 9th to 13th */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-start bg-gradient-to-br from-white to-orange-50 p-6 rounded-xl shadow">
            <div className="md:col-span-2">
              <img src="/Nithya Vidhi- web.png" alt="Nithya Vidhi 9th to 13th" className="w-full h-full object-cover rounded-lg shadow" />
            </div>
            <div className="md:col-span-3">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-serif font-bold text-gray-900">Nithya Vidhi – 9th to 13th Karma Kariyams</h3>
                <div className="text-saffron-700 font-semibold">Base cost: ₹75,000</div>
              </div>
              {!showMoreNithya ? (
                <>
                  <p className="text-gray-700 mt-4 leading-relaxed">From the Navami (9th day) begins the sequence of Nithya Vidhi karmas. The karta conducts the Navami Shrāddham, offering pindams with tarpanam.</p>
                  <button className="mt-3 text-saffron-700 underline text-sm" onClick={() => setShowMoreNithya(true)}>Read more</button>
                </>
              ) : (
                <>
                  <p className="text-gray-700 mt-4 leading-relaxed">From the Navami (9th day) begins the sequence of Nithya Vidhi karmas. On this day, the karta conducts the Navami Shrāddham, offering pindams with tarpanam to nourish the sūkṣma śarīra of the departed. On the Daśaha (10th day), the important Daśaha Karma is performed, offering ten pindams symbolizing the subtle body’s formation.</p>
                  <p className="text-gray-700 mt-3 leading-relaxed">On Ekādaśa (11th day), the Ekādaśa Shrāddham involves offering eleven pindams to purify and strengthen the soul; dānam is also made to Brahmins or the needy. The Dvādasha (12th day) marks Sapīṇḍīkaraṇam, ritually merging the departed with the lineage of pitṛs. Trayodaśi (13th day) concludes with Kārya Dīnam and sāmārādhana.</p>
                  <button className="mt-3 text-saffron-700 underline text-sm" onClick={() => setShowMoreNithya(false)}>Read less</button>
                </>
              )}
              <div className="mt-5">
                <h4 className="font-semibold text-gray-900 mb-2">Cost includes</h4>
                <ul className="text-gray-700 space-y-1 list-disc list-inside">
                  <li>Place rent</li>
                  <li>Material & labor for ritual</li>
                  <li>Nithya Vidhi Samayal</li>
                  <li>Sambhavani for Swamigal</li>
                  <li>Vadhyar Sambhavani</li>
                </ul>
              </div>
              <div className="mt-6 space-y-6">
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <div className="font-semibold text-gray-900">Add-on Services</div>
                    <div className="flex items-center space-x-3">
                      <label className="inline-flex items-center space-x-2 text-sm text-gray-700">
                        <input
                          type="checkbox"
                          checked={allSelected}
                          onChange={(e) => setAllAddOns(e.target.checked)}
                          className="h-4 w-4 text-saffron-600 focus:ring-saffron-500 border-gray-300 rounded"
                        />
                        <span>Select all</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => setAllAddOns(false)}
                        className="text-sm text-saffron-700 hover:text-saffron-800 underline"
                      >
                        Clear
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {nithyaAddOnOptions.map((opt) => (
                      <label key={opt.key} className="flex items-center justify-between bg-orange-50 rounded-md px-3 py-2">
                        <span className="text-sm text-gray-800">{opt.label}</span>
                        <div className="flex items-center space-x-3">
                          <span className="text-saffron-600 font-semibold">{formatINR(opt.price)}</span>
                          <input
                            type="checkbox"
                            checked={addOns[opt.key]}
                            onChange={(e) => setAddOns((prev) => ({ ...prev, [opt.key]: e.target.checked }))}
                            className="h-4 w-4 text-saffron-600 focus:ring-saffron-500 border-gray-300 rounded"
                          />
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <div className="font-semibold text-gray-900 mb-2">Extra Sapadu</div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Per plate</span>
                    <span className="text-saffron-600 font-semibold mr-3">{formatINR(500)}</span>
                    <input
                      type="number"
                      min={0}
                      value={extraSapaduCount}
                      onChange={(e) => setExtraSapaduCount(Math.max(0, Number(e.target.value)))}
                      className="w-28 border border-saffron-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-saffron-400"
                      placeholder="0"
                    />
                  </div>
                </div>

                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <h4 className="text-base font-semibold text-gray-900 mb-2">Estimate Summary</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Base Package</span>
                      <span className="font-medium">{formatINR(basePackage)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Add-ons</span>
                      <span className="font-medium">{formatINR(addOnsTotal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Extra Sapadu</span>
                      <span className="font-medium">{formatINR(extraSapaduTotal)}</span>
                    </div>
                    <hr />
                    <div className="flex justify-between text-base">
                      <span className="font-semibold text-gray-900">Total Estimate</span>
                      <span className="font-bold text-saffron-700">{formatINR(grandTotal)}</span>
                    </div>
                  </div>
                  <WhatsAppCTA
                    className="mt-4 inline-flex w-full items-center justify-center px-4 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors"
                    message={`🙏 I am interested in Nithya Vidhi – 9th to 13th Karma Kariyams.\nBase Package: ${formatINR(basePackage)}\n${selectedNithyaAddOns.length ? 'Selected Add-ons:\n' + selectedNithyaAddOns.map(s => '- ' + s).join('\n') + '\n' : ''}${extraSapaduCount > 0 ? `Extra Sapadu: ${extraSapaduCount} × ${formatINR(500)} = ${formatINR(extraSapaduTotal)}\n` : ''}Estimated Total: ${formatINR(grandTotal)}`}
                  >
                    Contact Us
                  </WhatsAppCTA>
                </div>
              </div>
            </div>
          </div>

          {/* Srardham */}
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-3">Śrāddham – Online / Offline</h3>
            {!showMoreSraddham ? (
              <>
                <p className="text-gray-700 leading-relaxed">Annual Śrāddham is performed on the tithi of death as an act of gratitude to forefathers.</p>
                <button className="mt-3 text-saffron-700 underline text-sm" onClick={() => setShowMoreSraddham(true)}>Read more</button>
              </>
            ) : (
              <>
                <p className="text-gray-700 leading-relaxed">Annual Śrāddham (Vārṣika Śrāddham) is performed on the tithi of death as an act of gratitude to forefathers. Under priestly guidance, the karta offers tarpanam, pinda dānam, and śrāddha homam, followed by brāhmana bhojanam and dānam. Performed with devotion, it ensures the pitṛs’ blessings for health, prosperity, and dharmic continuity.</p>
                <button className="mt-3 text-saffron-700 underline text-sm" onClick={() => setShowMoreSraddham(false)}>Read less</button>
              </>
            )}
            <div className="mt-4">
              <WhatsAppCTA
                className="inline-flex items-center px-4 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors"
                message="I want to perform Śrāddham (online/offline). Please guide me with options and scheduling."
              >
                Contact Us
              </WhatsAppCTA>
            </div>
          </div>

          {/* Varṣābdhikam */}
          <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl shadow p-6">
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-3">Varṣābdhikam</h3>
            {!showMoreVarsabdhikam ? (
              <>
                <p className="text-gray-700 leading-relaxed">Varṣābdhikam marks one year since passing and firmly establishes the departed among the pitṛs.</p>
                <button className="mt-3 text-saffron-700 underline text-sm" onClick={() => setShowMoreVarsabdhikam(true)}>Read more</button>
              </>
            ) : (
              <>
                <p className="text-gray-700 leading-relaxed">The Varṣābdhikam (Samvatsara Śrāddham) marks one year since passing and firmly establishes the departed among the pitṛs. It includes full śrāddha with homa, brāhmana bhojanam, and dānam, reaffirming the sapīṇḍīkaraṇam. Conducted elaborately with Vedic mantras, it brings completion and continuity for the family.</p>
                <button className="mt-3 text-saffron-700 underline text-sm" onClick={() => setShowMoreVarsabdhikam(false)}>Read less</button>
              </>
            )}
            <div className="mt-4">
              <WhatsAppCTA
                className="inline-flex items-center px-4 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors"
                message="I want to book Varṣābdhikam. Please help me with dates and requirements."
              >
                Contact on WhatsApp
              </WhatsAppCTA>
            </div>
          </div>

          {/* Gayāśrāddham */}
          <div className="bg-white rounded-xl shadow p-6">
            <div className="mb-4">
              <img src="/Gaya Srardham.png" alt="Gayāśrāddham" className="w-full h-56 object-cover rounded-lg shadow" />
            </div>
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-serif font-bold text-gray-900">Gayāśrāddham</h3>
              <div className="text-saffron-700 font-semibold">Packages from ₹20,000</div>
            </div>
            {!showMoreGaya ? (
              <>
                <p className="text-gray-700 mt-3 leading-relaxed">Gayāśrāddham at the sacred Gayā Kṣetram is renowned for granting mokṣa to departed souls.</p>
                <button className="mt-3 text-saffron-700 underline text-sm" onClick={() => setShowMoreGaya(true)}>Read more</button>
              </>
            ) : (
              <>
                <p className="text-gray-700 mt-3 leading-relaxed">Gayāśrāddham at the sacred Gayā Kṣetram is renowned for granting mokṣa to departed souls. Pinda dānam and tarpanam are offered on the banks of the Phalgu river under local vadhyars, with Vastra Dhanam, Parvana Homam, and Brāhmana Bhojanam. Considered a once-in-a-lifetime rite with profound merit.</p>
                <div className="mt-3 text-sm text-gray-700">Includes sample inclusions: stay, dakṣiṇā, vastra dhanam, vadhyar and Brahmins support, local transport.</div>
                <button className="mt-3 text-saffron-700 underline text-sm" onClick={() => setShowMoreGaya(false)}>Read less</button>
              </>
            )}
            <div className="mt-4">
              <WhatsAppCTA
                className="inline-flex items-center px-4 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors"
                message="I’m interested in Gayāśrāddham packages. Please share available dates, inclusions, and pricing."
              >
                Contact Us
              </WhatsAppCTA>
            </div>
          </div>

          {/* Amāvāsya Tarpanam */}
          <div className="bg-gradient-to-br from-white to-orange-50 rounded-xl shadow p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-serif font-bold text-gray-900">Amāvāsya Tarpanam</h3>
              <div className="text-saffron-700 font-semibold">From ₹500 (Online / Offline)</div>
            </div>
            {!showMoreAmavasya ? (
              <>
                <p className="text-gray-700 mt-3 leading-relaxed">Amāvāsya Tarpanam is offered on new moon days when the pitṛs are believed to be closest.</p>
                <button className="mt-3 text-saffron-700 underline text-sm" onClick={() => setShowMoreAmavasya(true)}>Read more</button>
              </>
            ) : (
              <>
                <p className="text-gray-700 mt-3 leading-relaxed">Amāvāsya Tarpanam is offered on new moon days when the pitṛs are believed to be closest. Using water, sesame, and mantras, the karta offers libations for both paternal and maternal lineages. Monthly observance is encouraged; Mahalaya Amāvāsya is especially significant.</p>
                <button className="mt-3 text-saffron-700 underline text-sm" onClick={() => setShowMoreAmavasya(false)}>Read less</button>
              </>
            )}
            <div className="mt-4">
              <WhatsAppCTA
                className="inline-flex items-center px-4 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors"
                message="I want to book Amāvāsya Tarpanam (online/offline). Please guide me with the process and timing."
              >
                Contact Us
              </WhatsAppCTA>
            </div>
          </div>
        </div>
      </section>

      {/* Calculator Section (removed - calculator is embedded within Nithya Vidhi card)
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-3">Build Your Package</h2>
            <p className="text-gray-600">Select options to estimate your total. Base package includes core services.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            // Inputs
            <div className="lg:col-span-2 bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 shadow">
              <div className="space-y-6">
                <div className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm">
                  <div>
                    <div className="font-semibold text-gray-900">Base Package</div>
                    <div className="text-sm text-gray-600">Includes:</div>
                    <ul className="mt-2 text-sm text-gray-700 list-disc list-inside space-y-1">
                      <li>Place rent</li>
                      <li>Material & labor for ritual</li>
                      <li>Nithya Vidhi Samayal</li>
                      <li>Sambhavani for Swamigal</li>
                      <li>Vadhyar Sambhavani</li>
                    </ul>
                  </div>
                  <div className="text-saffron-600 font-bold">{formatINR(basePackage)}</div>
                </div>


                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <div className="font-semibold text-gray-900">Add-on Services</div>
                    <div className="flex items-center space-x-3">
                      <label className="inline-flex items-center space-x-2 text-sm text-gray-700">
                        <input
                          type="checkbox"
                          checked={allSelected}
                          onChange={(e) => setAllAddOns(e.target.checked)}
                          className="h-4 w-4 text-saffron-600 focus:ring-saffron-500 border-gray-300 rounded"
                        />
                        <span>Select all</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => setAllAddOns(false)}
                        className="text-sm text-saffron-700 hover:text-saffron-800 underline"
                      >
                        Clear
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {[
                      { key: 'swamigalSambhavani6', label: 'Swamigal Sambhavani (6)', price: 6000 },
                      { key: 'swamigalSambhavani12', label: 'Swamigal Sambhavani (12)', price: 12000 },
                      { key: 'swamigalDhanam6', label: 'Swamigal Dhanam (6)', price: 6000 },
                      { key: 'swamigalDhanam12', label: 'Swamigal Dhanam (12)', price: 12000 },
                      { key: 'dhanaSamangal6', label: 'Dhana Samangal (6)', price: 10000 },
                      { key: 'dhanaSamangal12', label: 'Dhana Samangal (12)', price: 20000 },
                      { key: 'swarnamVelliMin', label: 'Swarnam & Velli Dhanam (MIN)', price: 20000 },
                      { key: 'swarnamVelliElab', label: 'Swarnam & Velli Dhanam (Elab)', price: 75000 },
                      { key: 'ghoDhanam', label: 'Gho Dhanam', price: 80000 },
                      { key: 'sapaduDay10_20', label: 'Sapadu for Family -10th day (20)', price: 11000 },
                      { key: 'sapaduDay12_20', label: 'Sapadu for Family 12th day (20)', price: 11000 },
                      { key: 'sapaduSubasweegaram20', label: 'Sapadu for Subasweegaram (20)', price: 9000 },
                    ].map((opt: any) => (
                      <label key={opt.key} className="flex items-center justify-between bg-orange-50 rounded-md px-3 py-2">
                        <span className="text-sm text-gray-800">{opt.label}</span>
                        <div className="flex items-center space-x-3">
                          <span className="text-saffron-600 font-semibold">{formatINR(opt.price)}</span>
                          <input
                            type="checkbox"
                            checked={(addOns as any)[opt.key]}
                            onChange={(e) => setAddOns((prev) => ({ ...(prev as any), [opt.key]: e.target.checked }))}
                            className="h-4 w-4 text-saffron-600 focus:ring-saffron-500 border-gray-300 rounded"
                          />
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <div className="font-semibold text-gray-900 mb-2">Extra Sapadu</div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Per plate</span>
                    <span className="text-saffron-600 font-semibold mr-3">{formatINR(500)}</span>
                    <input
                      type="number"
                      min={0}
                      value={extraSapaduCount}
                      onChange={(e) => setExtraSapaduCount(Math.max(0, Number(e.target.value)))}
                      className="w-28 border border-saffron-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-saffron-400"
                      placeholder="0"
                    />
                  </div>
                </div>
              </div>
            </div>

            // Summary
            <div className="bg-white rounded-xl p-6 shadow lg:sticky lg:top-24 h-max">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Estimate Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span>Base Package</span>
                  <span className="font-medium">{formatINR(basePackage)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Add-ons</span>
                  <span className="font-medium">{formatINR(addOnsTotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Extra Sapadu</span>
                  <span className="font-medium">{formatINR(extraSapaduTotal)}</span>
                </div>
                <hr />
                <div className="flex justify-between text-lg">
                  <span className="font-semibold text-gray-900">Total Estimate</span>
                  <span className="font-bold text-saffron-700">{formatINR(grandTotal)}</span>
                </div>
              </div>
              <a
                href="https://wa.me/916381928351?text=I%20would%20like%20a%20custom%20quote%20based%20on%20my%20selected%20options."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center px-4 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors"
              >
                Get Help Finalizing
              </a>
            </div>
          </div>
        </div>
      </section> */}

      {/* Day-One & Day Two-Dhaganam Packages */}
      {/* <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
              Day-One & Day Two-Dhaganam
            </h2>
            <p className="text-xl text-gray-600">
              Choose the right package for your family's immediate needs and rituals
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Essential Care',
                price: '₹18,000',
                description: 'Covers all essential rituals and arrangements for the first two days',
                features: [
                  'Body preparation & preservation',
                  'All essential Vaideega Samangal',
                  'Transportation to crematorium',
                  'Basic cremation arrangements',
                  'Death certificate assistance',
                  'Family coordination & support'
                ],
                popular: false
              },
              {
                title: 'Complete Care',
                price: '₹25,000',
                description: 'Comprehensive service with traditional rituals and catering',
                features: [
                  'All Essential Care services',
                  'Certified Vedic priest (Vadiyar)',
                  'Food arrangement for up to 20 people (on request)',
                  'Assistance in immersion of Asthi'
                ],
                popular: true
              },
              {
                title: 'Premium Care',
                price: '₹60,000',
                description: 'Luxury service with premium arrangements and VIP support',
                features: [
                  'All Complete Care services',
                  'Premium slot booking in crematorium',
                  'Luxury transportation',
                  'Professional photography',
                  'Live streaming service',
                  'Catering for 30 people',
                  'VIP family support',
                  'Flower arrangements'
                ],
                popular: false
              },
            ].map((pkg, index) => (
              <div
                key={index}
                className={`rounded-xl shadow-lg overflow-hidden animate-slide-up ${
                  pkg.popular 
                    ? 'bg-gradient-to-br from-gold-50 to-saffron-50 border-2 border-gold-200 transform scale-105' 
                    : 'bg-white'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {pkg.popular && (
                  <div className="bg-gradient-to-r from-gold-500 to-saffron-500 text-white text-center py-2 font-semibold">
                    Most Popular
                  </div>
                )}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{pkg.title}</h3>
                  <div className="text-4xl font-bold text-saffron-600 mb-4">{pkg.price}</div>
                  <p className="text-gray-600 mb-6">{pkg.description}</p>
                  <div className="space-y-3 mb-8">
                    {pkg.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-gray-700">
                        <div className="w-2 h-2 bg-green-400 rounded-full mr-3 flex-shrink-0"></div>
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <a
                    href="https://rzp.io/rzp/83Ssa4VN"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-200 inline-flex items-center justify-center ${
                      pkg.popular
                        ? 'bg-gradient-to-r from-gold-600 to-saffron-600 text-white hover:from-gold-700 hover:to-saffron-700'
                        : 'bg-saffron-600 text-white hover:bg-saffron-700'
                    }`}
                  >
                    <CreditCard className="mr-2 w-4 h-4" />
                    Choose Plan
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Post-Death Ritual Pricing */}
     {/* <section className="py-16 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
              Post-Death Ritual Pricing
            </h2>
            <p className="text-xl text-gray-600">
              Individual pricing for specific ceremonies
            </p>
            <a
              href="https://wa.me/916381928351?text=I%20would%20like%20to%20speak%20with%20a%20specialist%20for%20post-death%20ritual%20pricing."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 px-6 py-3 bg-green-600 text-white font-semibold rounded-lg shadow hover:bg-green-700 transition-colors duration-200"
            >
              Speak with a Specialist for Pricing
            </a>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                ritual: '9th to 12th Day Ceremony',
                price: '₹8,000',
                duration: '2-3 hours',
                includes: ['Priest services', 'Brahmnatham', 'Materials', 'Food for  peoples']
              },
              {
                ritual: '13th Day Subaswegaram',
                price: '₹12,000',
                duration: '3 hours',
                includes: ['Materials', 'Dry fruits', 'Vadiyar materials', 'Four Veda Paryana Goshti', 'Catering for 30 People', 'Masiyams']
              },
              {
                ritual: 'Masiyams',
                price: '₹6,000',
                duration: '2-3 Hours',
                includes: ['Catering', 'Vadiyar support', '2 Brahmnathams']
              },
              {
                ritual: 'Varshabdeegam',
                price: '₹10,000',
                duration: '9th to 12th day Kariyams',
                includes: ['All of Subham', 'Catering for 30', 'Gaya shradham Package',  'Flights from Major Metros', 'Gaya Shradam for two', 'Etc']
              },
              // New 5th Tab
              {
                ritual: 'Online Shradha Services (Basic)',
                price: '',
                duration: '',
                includes: [
                  'HD Live Streaming',
                  'Real-time Interaction with Vadiyar (Priest)',
                  'Time zone adjustment',
                  'Basic Support'
                ]
              },
              // New 6th Tab
              {
                ritual: 'Online Shradha Services (Premium)',
                price: '',
                duration: '',
                includes: [
                  'All of basic',
                  'Sacred Materials Kit',
                  'International Shipping',
                  'Step-by-step Guide',
                  'Video Instructions',
                  'Premium Support',
                  'Dedicated Coordinator',
                  'Multiple Family Members',
                  '24/7 Support',
                  'Annual Calendar Setup'
                ]
              },
            ].map((ritual, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-lg font-bold text-gray-900 mb-2">{ritual.ritual}</h3>
                //<div className="text-2xl font-bold text-saffron-600 mb-2">{ritual.price}</div> 
                <div className="text-sm text-gray-600 mb-4">Duration: {ritual.duration}</div>
                <div className="space-y-2">
                  {ritual.includes.map((item, idx) => (
                    <div key={idx} className="flex items-center text-sm text-gray-700">
                      <div className="w-2 h-2 bg-green-400 rounded-full mr-2 flex-shrink-0"></div>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>*/}

      {/* Subsidized Last Rites Plan */}
      <section className="py-16 bg-gradient-to-br from-saffron-50 to-orange-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
          <img
            src="/Dignity_farwell.jpeg"
            alt="Dignity in Farewell: Subsidized Last Rites for the Underprivileged"
            className="w-full max-w-md h-auto rounded-xl shadow-lg border border-saffron-200 animate-slide-up"
          />
        </div>
      </section>

      {/* Add-on Services */}
      {/*
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
              Add-on Services & Customizations
            </h2>
            <p className="text-xl text-gray-600">
              Enhance your service with additional options
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                category: 'Photography & Documentation',
                services: [
                  { name: 'Professional Photography', price: '₹3,000' },
                  { name: 'Videography Service', price: '₹5,000' },
                  { name: 'Live Streaming Setup', price: '₹4,000' },
                  { name: 'Memorial Video Creation', price: '₹2,500' },
                ]
              },
              {
                category: 'Catering & Hospitality',
                services: [
                  { name: 'Additional 25 people', price: '₹2,500' },
                  { name: 'Premium vegetarian menu', price: '₹150/person' },
                  { name: 'Special dietary requirements', price: '₹200/person' },
                  { name: 'Brahmin cook service', price: '₹1,500' },
                ]
              },
              {
                category: 'Transportation & Logistics',
                services: [
                  { name: 'Premium hearse vehicle', price: '₹3,000' },
                  { name: 'Family transportation (AC)', price: '₹2,000' },
                  { name: 'Outstation services', price: '₹15/km' },
                  { name: 'Airport pickup/drop', price: '₹2,500' },
                ]
              },
              {
                category: 'Spiritual Services',
                services: [
                  { name: 'Additional priest', price: '₹2,000' },
                  { name: 'Sanskrit scholar', price: '₹3,000' },
                  { name: 'Astrology consultation', price: '₹2,500' },
                  { name: 'Special mantras/prayers', price: '₹1,500' },
                ]
              },
              {
                category: 'Memorial & Keepsakes',
                services: [
                  { name: 'Framed memorial photo', price: '₹1,500' },
                  { name: 'Memorial plaque', price: '₹3,000' },
                  { name: 'Digital memorial website', price: '₹5,000' },
                  { name: 'Memorial garden setup', price: '₹10,000' },
                ]
              },
              {
                category: 'International Services',
                services: [
                  { name: 'Virtual participation setup', price: '$49' },
                  { name: 'International kit shipping', price: '$99' },
                  { name: 'Multi-timezone coordination', price: '$25' },
                  { name: 'Digital certificate delivery', price: '$15' },
                ]
              },
            ].map((category, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-orange-50 rounded-xl shadow-lg p-6 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-xl font-bold text-gray-900 mb-6">{category.category}</h3>
                <div className="space-y-3">
                  {category.services.map((service, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-white rounded-lg shadow-sm">
                      <span className="text-gray-800 text-sm">{service.name}</span>
                      <span className="text-saffron-600 font-semibold">{service.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      */}

      {/* Payment & Policies */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="animate-slide-up">
              <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6">Payment Options</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4 p-4 bg-orange-50 rounded-lg">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 font-bold">UPI</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">UPI Payments</h4>
                    <p className="text-gray-600 text-sm">Google Pay, PhonePe, Paytm, BHIM</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 p-4 bg-orange-50 rounded-lg">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-bold">💳</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Credit/Debit Cards</h4>
                    <p className="text-gray-600 text-sm">Visa, MasterCard, RuPay, Amex</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 p-4 bg-orange-50 rounded-lg">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-purple-600 font-bold">🏦</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Net Banking</h4>
                    <p className="text-gray-600 text-sm">All major banks supported</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 p-4 bg-orange-50 rounded-lg">
                  <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                    <span className="text-indigo-600 font-bold">🌍</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">International Payments</h4>
                    <p className="text-gray-600 text-sm">PayPal, Stripe, Wire Transfer</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="animate-slide-up">
              <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6">Policies & Guarantees</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Transparent Pricing</h4>
                  <p className="text-gray-600 text-sm">All prices include taxes. No hidden charges or surprise fees.</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Service Guarantee</h4>
                  <p className="text-gray-600 text-sm">100% satisfaction guarantee. If not satisfied, we'll redo the service at no additional cost.</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Emergency Pricing</h4>
                  <p className="text-gray-600 text-sm">No surge pricing during emergencies. Same rates apply 24/7, 365 days a year.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-saffron-600 to-gold-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-white mb-6">
            Need a Custom Quote?
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Every family's needs are unique. Contact us for personalized pricing and 
            custom service packages tailored to your specific requirements.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="inline-flex items-center px-8 py-4 bg-white text-saffron-700 font-semibold rounded-lg hover:bg-orange-50 transition-all duration-200 shadow-lg">
              <Phone className="mr-2 w-5 h-5" />
              +91 6381 928 351
            </button>
            <button className="inline-flex items-center px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-saffron-700 transition-all duration-200">
              <Calendar className="mr-2 w-5 h-5" />
              Schedule Consultation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PricingPage;