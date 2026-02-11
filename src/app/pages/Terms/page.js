"use client"
import React, { useState } from 'react';
import LanguageSwitch from '@/components/LanguageSwitch';

// LanguageSwitch is now a shared component in src/components/LanguageSwitch.jsx

const Terms = () => {
    const [lang, setLang] = useState('bn'); // 'en' | 'bn' - Temporarily set to Bengali only

    const T = {
        title: {
            en: 'Terms and Conditions for "Better" – Online Grocery Delivery',
            bn: '"Better" – অনলাইন গ্রোসারি ডেলিভারির শর্তাবলি'
        },
        subtitle: {
            en: 'Please read these terms and conditions carefully before using our services.',
            bn: 'আমাদের সেবা ব্যবহারের আগে অনুগ্রহ করে এই শর্তাবলি মনোযোগ দিয়ে পড়ুন।'
        },
        sec1: {
            h: { en: '1. Acceptance of Terms', bn: '১. শর্তাবলিতে সম্মতি' },
            p: {
                en: 'By accessing or using our website and app, you agree to comply with these Terms and Conditions. If you do not agree with any part of these terms, please discontinue the use of our services immediately.',
                bn: 'আমাদের ওয়েবসাইট ও অ্যাপ ব্যবহার করলে আপনি এই শর্তাবলির সঙ্গে সম্মত হচ্ছেন। শর্তাবলির কোনো অংশে অসম্মতি থাকলে অনতিবিলম্বে আমাদের সেবা ব্যবহার বন্ধ করুন।'
            }
        },
        sec2: {
            h: { en: '2. Services Provided', bn: '২. প্রদত্ত সেবা' },
            p: {
                en: '"Better" facilitates the purchase and delivery of groceries through its online platform. We act as a marketplace, connecting customers with retailers and wholesalers for seamless shopping and delivery.',
                bn: '“BETTER” তার অনলাইন প্ল্যাটফর্মের মাধ্যমে বাজার-সদাই/গ্রোসারি কেনা ও ডেলিভারির সুবিধা দেয়। আমরা একটি মার্কেটপ্লেস হিসেবে ক্রেতাদেরকে খুচরা ও পাইকারি বিক্রেতাদের সঙ্গে সংযুক্ত করি, যাতে সহজে কেনাকাটা ও ডেলিভারি সম্পন্ন হয়।'
            }
        },
        sec3: {
            h: { en: '3. User Accounts', bn: '৩. ব্যবহারকারী অ্যাকাউন্ট' },
            items: {
                en: [
                    'Eligibility: Users must be 12 years old to create an account.',
                    'Registration: You agree to provide accurate information and keep credentials secure.',
                    'Termination: We may suspend or terminate accounts for violations or unlawful activity.'
                ],
                bn: [
                    'যোগ্যতা: অ্যাকাউন্ট তৈরি করতে ব্যবহারকারীর বয়স কমপক্ষে ১২ বছর হতে হবে।',
                    'নিবন্ধন: অ্যাকাউন্ট তৈরির সময় সঠিক ও সম্পূর্ণ তথ্য প্রদান করতে হবে। আপনার লগইন তথ্যের গোপনীয়তা রক্ষা করা আপনার দায়িত্ব।',
                    'বাতিল/স্থগিতকরণ: আমাদের শর্ত ভঙ্গ বা বেআইনি কার্যকলাপে জড়িত হলে আমরা আপনার অ্যাকাউন্ট স্থগিত বা বাতিল করার অধিকার সংরক্ষণ করি।'
                ]
            }
        },
        sec4: {
            h: { en: '4. Orders and Payments', bn: '৪. অর্ডার ও পেমেন্ট' },
            items: {
                en: [
                    'Placing Orders: Orders can be placed via our website or app and include an estimated delivery time.',
                    'Pricing and Availability: Prices may change; product info may contain errors despite our best efforts.',
                    'Payment Methods: We accept major cards and digital payments. Payment is due at checkout.',
                    'Cancellations: Orders may be cancelled within a specified timeframe as shown on your confirmation.'
                ],
                bn: [
                    'অর্ডার করা: ওয়েবসাইট বা অ্যাপের মাধ্যমে অর্ডার করা যাবে। অর্ডার দেওয়ার পর সম্ভাব্য ডেলিভারি সময়সহ একটি কনফার্মেশন পাবেন।',
                    'দাম ও প্রাপ্যতা: পূর্বঘোষণা ছাড়াই দাম পরিবর্তিত হতে পারে। পণ্যের বিবরণ, দাম বা প্রাপ্যতায় ভুল থাকতে পারে—আমরা তথ্য সঠিক রাখতে সচেষ্ট থাকি।',
                    'পেমেন্ট পদ্ধতি: ক্রেডিট কার্ড, ডেবিট কার্ড ও ডিজিটাল পেমেন্ট গ্রহণযোগ্য। অর্ডারের সময়ই পেমেন্ট সম্পন্ন করতে হবে।',
                    'বাতিলকরণ: নির্দিষ্ট সময়সীমার মধ্যে অর্ডার বাতিল করা যাবে। বাতিলের শেষ সময়ের বিস্তারিত আপনার অর্ডার কনফার্মেশনে উল্লেখ থাকবে।'
                ]
            }
        },
        sec5: {
            h: { en: '5. Delivery Policy', bn: '৫. ডেলিভারি নীতি' },
            items: {
                en: [
                    'Delivery Areas: Service availability depends on your location.',
                    'Delivery Times: Times are estimates and may vary due to external factors.',
                    'Missed Deliveries: If you are unavailable, we will attempt to reschedule; extra fees may apply.'
                ],
                bn: [
                    'ডেলিভারি এলাকা: “BETTER” নির্দিষ্ট অঞ্চলে ডেলিভারি সেবা দেয়। আপনার অবস্থান অনুসারে প্রাপ্যতা নির্ধারিত হবে।',
                    'ডেলিভারি সময়: প্রদত্ত সময় আনুমানিক; ট্রাফিক, আবহাওয়া বা অনাকাঙ্ক্ষিত কারণে পরিবর্তিত হতে পারে।',
                    'মিসড ডেলিভারি: নির্ধারিত সময়ে গ্রহণ করতে না পারলে আমরা আপনাকে যোগাযোগ করে পুনরায় ডেলিভারি শিডিউল করার চেষ্টা করব; অতিরিক্ত চার্জ প্রযোজ্য হতে পারে।'
                ]
            }
        },
        sec6: {
            h: { en: '6. Refunds and Returns', bn: '৬. রিটার্ন ও রিফান্ড' },
            items: {
                en: [
                    'Returns: Perishables generally cannot be returned unless quality issues are reported.',
                    'Refunds: Processed back to original payment method after validation.'
                ],
                bn: [
                    'রিটার্ন: নিত্যপণ্য/পচনশীল পণ্য সাধারণত ফেরতযোগ্য নয়, তবে গুণগত সমস্যার প্রমাণ পেলে ব্যতিক্রম হতে পারে। নন-পারিশেবল (যা দ্রুত নষ্ট হয় না) পণ্য ডেলিভারির পর ১ (এক) দিনের মধ্যে ফেরত নেওয়া হতে পারে।',
                    'রিফান্ড: ক্রয়ের সময় যে পদ্ধতিতে পেমেন্ট করেছেন, সেই পদ্ধতি অনুযায়ী রিফান্ড প্রক্রিয়া হবে। ক্ষতিগ্রস্ত বা ভুল পণ্যের ক্ষেত্রে যাচাই-বাছাই শেষে রিফান্ড দেওয়া হবে।'
                ]
            }
        },
        sec7: {
            h: { en: '7. Promotions and Discounts', bn: '৭. প্রোমোশন ও ডিসকাউন্ট' },
            p: {
                en: 'Promotions are subject to specific terms and may be revoked if misused. One code per order unless otherwise stated.',
                bn: '“BETTER”-এ দেওয়া প্রোমোশন/ডিসকাউন্ট কোড নির্দিষ্ট শর্তসাপেক্ষ এবং অপব্যবহার হলে বাতিল হতে পারে। ভিন্নভাবে উল্লেখ না থাকলে প্রতি অর্ডারে একটিই ডিসকাউন্ট কোড প্রয়োগযোগ্য।'
            }
        },
        sec8: {
            h: { en: '8. User Conduct', bn: '৮. ব্যবহারকারীর আচরণ' },
            pre: { en: 'Users agree not to:', bn: 'ব্যবহারকারী সম্মত থাকবেন যে তিনি—' },
            items: {
                en: [
                    'Use the service unlawfully or fraudulently.',
                    'Disrupt or interfere with platform operations.',
                    'Post misleading, defamatory, or offensive content.'
                ],
                bn: [
                    'কোনো বেআইনি উদ্দেশ্যে বা প্রতারণামূলক কাজে সেবা ব্যবহার করবেন না;',
                    'ওয়েবসাইট বা অ্যাপের স্বাভাবিক কার্যক্রম ব্যাহত করবেন না;',
                    'বিভ্রান্তিকর, মানহানিকর বা আপত্তিকর কোনো কন্টেন্ট পোস্ট করবেন না।'
                ]
            }
        },
        sec9: {
            h: { en: '9. Intellectual Property', bn: '৯. মেধাস্বত্ব' },
            p: {
                en: 'All content on the Better platform is protected. Unauthorized use is prohibited.',
                bn: '“BETTER” প্ল্যাটফর্মে থাকা সব ধরনের কন্টেন্ট—যেমন লেখা, ছবি, লোগো, সফটওয়্যার ইত্যাদি—“BETTER” বা আমাদের কনটেন্ট অংশীদারদের নিজস্ব সম্পত্তি। এগুলো অনুমতি ছাড়া কপি করা, ব্যবহার করা বা অন্য কোথাও প্রকাশ করা যাবে না।'
            }
        },
        sec10: {
            h: { en: '10. Limitation of Liability', bn: '১০. দায়-সীমা' },
            p: {
                en: 'Better will not be liable for indirect or consequential damages. Any liability is limited to the order amount.',
                bn: 'আমাদের সেবা ব্যবহারের ফলে উদ্ভূত কোনো পরোক্ষ, আকস্মিক বা ফলশ্রুতিমূলক ক্ষতির জন্য “BETTER” দায়ী থাকবে না। কোনো কারণে দায়ী হওয়া সাপেক্ষে সর্বোচ্চ দায় থাকবে সংশ্লিষ্ট অর্ডারের মোট মূল্যের সীমায়।'
            }
        },
        sec11: {
            h: { en: '11. Changes to the Terms and Conditions', bn: '১১. শর্তাবলী পরিবর্তন' },
            p: {
                en: 'We may update these terms at any time. Continued use after updates constitutes acceptance.',
                bn: 'আমরা যেকোনো সময় শর্তাবলী হালনাগাদ করতে পারি। হালনাগাদের পর সেবা ব্যবহার করলে তা গ্রহণযোগ্যতা হিসেবে গণ্য হবে।'
            }
        },
        sec12: {
            h: { en: '12. Privacy Policy', bn: '১২. গোপনীয়তা নীতি' },
            p: {
                en: 'Please review our Privacy Policy to understand how we process your information.',
                bn: 'আপনার গোপনীয়তা আমাদের কাছে গুরুত্বপূর্ণ। “BETTER” ব্যবহারকালে আপনার তথ্য কীভাবে সংগ্রহ, ব্যবহার ও সুরক্ষিত করা হয়—তা জানতে আমাদের প্রাইভেসি পলিসি দেখুন। সেবা ব্যবহার করে আপনি প্রাইভেসি পলিসি অনুযায়ী তথ্য সংগ্রহ ও ব্যবহারে সম্মতি দিচ্ছেন।'
            }
        },
        sec13: {
            h: { en: '13. Third-Party Links', bn: '১৩. তৃতীয় পক্ষের লিঙ্ক' },
            p: {
                en: 'Better may contain links to third-party sites. We are not responsible for their content or practices.',
                bn: 'আমাদের ওয়েবসাইট/অ্যাপে তৃতীয়-পক্ষের ওয়েবসাইট বা সেবার লিংক থাকতে পারে যেগুলো “BETTER”-এর মালিকানাধীন বা নিয়ন্ত্রিত নয়। ঐসব সাইটের কনটেন্ট, প্রাইভেসি নীতি বা কার্যপদ্ধতির জন্য আমরা দায়ী নই। তৃতীয়-পক্ষ সেবা ব্যবহারজনিত কোনো ক্ষতি/লোকসানের জন্য “BETTER” দায়ী থাকবে না।'
            }
        },
        sec14: {
            h: { en: '14. Force Majeure', bn: '১৪. ফোর্স মাজ্যোর (অপ্রতিরোধ্য কারণ)' },
            p: {
                en: 'We are not liable for failures caused by events beyond our control (e.g., disasters, strikes, outages).',
                bn: 'ঈশ্বরের কাজ, প্রাকৃতিক দুর্যোগ, যুদ্ধ, ধর্মঘট, মহামারি, বিদ্যুৎ বিভ্রাটসহ আমাদের নিয়ন্ত্রণের বাইরে কোনো কারণে সেবা প্রদানে ব্যর্থতা ঘটলে “BETTER” দায়ী থাকবে না। এ ধরনের পরিস্থিতিতে সেবা চালু রাখতে আমরা সর্বোচ্চ চেষ্টা করব, তবে বিলম্ব বা বিঘ্ন ঘটতে পারে।'
            }
        },
        sec15: {
            h: { en: '15. Customer Feedback', bn: '১৫. গ্রাহক মতামত' },
            p: {
                en: 'We welcome feedback and may use it to improve services without obligation or compensation.',
                bn: 'আপনাদের মতামত আমাদের কাছে মূল্যবান। প্রস্তাব/মন্তব্য/অভিযোগ জানাতে উৎসাহিত করা হচ্ছে। আপনি যে মতামত দেবেন, তা সেবা উন্নত করতে “BETTER” ব্যবহার করতে পারে। মতামত জমা দিয়ে আপনি “BETTER”-কে কোনো আর্থিক দায় ছাড়াই (রয়্যালটি-মুক্ত), অ-একচেটিয়াভাবে সেই মতামত ব্যবহার, পরিবর্তন ও প্রকাশের অধিকার প্রদান করছেন'
            }
        },
        sec16: {
            h: { en: '16. Consent to Electronic Communications', bn: '১৬. ইলেকট্রনিক যোগাযোগে সম্মতি' },
            p: {
                en: 'By using Better, you consent to receive service-related communications electronically. You may opt out of promotional emails.',
                bn: '“BETTER” ব্যবহার করে আপনি আমাদের কাছ থেকে ইলেকট্রনিক বার্তা পেতে সম্মতি দিচ্ছেন—যেমন অ্যাকাউন্ট নোটিস, অর্ডার আপডেট, প্রোমোশন ও অন্যান্য গুরুত্বপূর্ণ তথ্য। প্রোমোশনাল ইমেল থেকে আপনি যে কোনো সময় অপ্ট-আউট করতে পারেন; তবে সেবা-সম্পর্কিত ইমেল প্ল্যাটফর্মের স্বাভাবিক কার্যক্রমের জন্য প্রয়োজনীয়।'
            }
        },
        sec17: {
            h: { en: '17. Promotions, Contests, and Rewards', bn: '১৭. প্রোমোশন, কনটেস্ট ও রিওয়ার্ড' },
            p: {
                en: 'Occasional promotional events are governed by their specific rules and may be modified or cancelled.',
                bn: 'সময় সময়ে “BETTER” প্রোমোশনাল ইভেন্ট, কনটেস্ট বা লয়্যালটি প্রোগ্রাম চালু করতে পারে। অংশগ্রহণের ক্ষেত্রে সংশ্লিষ্ট নিয়মাবলি প্রযোজ্য হবে, যা ইভেন্ট শুরুর সময় জানানো হবে। “BETTER” যেকোনো প্রোমোশন বাতিল বা পরিবর্তন করার অধিকার সংরক্ষণ করে।'
            }
        },
        contact: {
            h: { en: 'Contact Us', bn: 'যোগাযোগ করুন' },
            p: {
                en: 'If you have any questions about these Terms, please contact us at',
                bn: 'এই শর্তাবলি সম্পর্কে কোনো প্রশ্ন থাকলে আমাদের ইমেলে লিখুন—'
            }
        }
    };

    const L = (k) => T[k][lang];

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center py-8 sm:py-4 lg:py-0 px-4 sm:px-6 lg:px-6 mt-20 md:mt-12 lg:mt-10">
            <div className="max-w-5xl w-full space-y-6">
                <div className="flex items-center justify-between">
                    <div className="flex-1">
                        <h2 className="mt-2 sm:mt-4 text-center text-2xl sm:text-3xl font-extrabold text-gray-900">
                            {L('title')}
                        </h2>
                        <p className="mt-2 text-center text-sm text-gray-600">
                            {L('subtitle')}
                        </p>
                    </div>
                    {/* LanguageSwitch temporarily commented out - page is Bengali only */}
                    {/* <LanguageSwitch lang={lang} setLang={setLang} /> */}
                </div>
                <div className="card shadow-lg compact bg-base-100 p-8 rounded-lg">
                    <div className="card-body">
                        <h3 className="card-title text-xl font-semibold text-gray-900">{T.sec1.h[lang]}</h3>
                        <p className="mt-4 text-gray-600">{T.sec1.p[lang]}</p>

                        <h3 className="card-title mt-6 text-xl font-semibold text-gray-900">{T.sec2.h[lang]}</h3>
                        <p className="mt-4 text-gray-600">{T.sec2.p[lang]}</p>

                        <h3 className="card-title mt-6 text-xl font-semibold text-gray-900">{T.sec3.h[lang]}</h3>
                        <ul className="list-disc list-inside mt-4 text-gray-600">
                            {T.sec3.items[lang].map((it, i) => (
                                <li key={i}>{it}</li>
                            ))}
                        </ul>

                        <h3 className="card-title mt-6 text-xl font-semibold text-gray-900">{T.sec4.h[lang]}</h3>
                        <ul className="list-disc list-inside mt-4 text-gray-600">
                            {T.sec4.items[lang].map((it, i) => (
                                <li key={i}>{it}</li>
                            ))}
                        </ul>

                        <h3 className="card-title mt-6 text-xl font-semibold text-gray-900">{T.sec5.h[lang]}</h3>
                        <ul className="list-disc list-inside mt-4 text-gray-600">
                            {T.sec5.items[lang].map((it, i) => (
                                <li key={i}>{it}</li>
                            ))}
                        </ul>

                        <h3 className="card-title mt-6 text-xl font-semibold text-gray-900">{T.sec6.h[lang]}</h3>
                        <ul className="list-disc list-inside mt-4 text-gray-600">
                            {T.sec6.items[lang].map((it, i) => (
                                <li key={i}>{it}</li>
                            ))}
                        </ul>

                        <h3 className="card-title mt-6 text-xl font-semibold text-gray-900">{T.sec7.h[lang]}</h3>
                        <p className="mt-4 text-gray-600">{T.sec7.p[lang]}</p>

                        <h3 className="card-title mt-6 text-xl font-semibold text-gray-900">{T.sec8.h[lang]}</h3>
                        <p className="mt-4 text-gray-600">{T.sec8.pre[lang]}</p>
                        <ul className="list-disc list-inside mt-4 text-gray-600">
                            {T.sec8.items[lang].map((it, i) => (
                                <li key={i}>{it}</li>
                            ))}
                        </ul>

                        <h3 className="card-title mt-6 text-xl font-semibold text-gray-900">{T.sec9.h[lang]}</h3>
                        <p className="mt-4 text-gray-600">{T.sec9.p[lang]}</p>

                        <h3 className="card-title mt-6 text-xl font-semibold text-gray-900">{T.sec10.h[lang]}</h3>
                        <p className="mt-4 text-gray-600">{T.sec10.p[lang]}</p>

                        <h3 className="card-title mt-6 text-xl font-semibold text-gray-900">{T.sec11.h[lang]}</h3>
                        <p className="mt-4 text-gray-600">{T.sec11.p[lang]}</p>

                        <h3 className="card-title mt-6 text-xl font-semibold text-gray-900">{T.sec12.h[lang]}</h3>
                        <p className="mt-4 text-gray-600">{T.sec12.p[lang]}</p>

                        <h3 className="card-title mt-6 text-xl font-semibold text-gray-900">{T.sec13.h[lang]}</h3>
                        <p className="mt-4 text-gray-600">{T.sec13.p[lang]}</p>

                        <h3 className="card-title mt-6 text-xl font-semibold text-gray-900">{T.sec14.h[lang]}</h3>
                        <p className="mt-4 text-gray-600">{T.sec14.p[lang]}</p>

                        <h3 className="card-title mt-6 text-xl font-semibold text-gray-900">{T.sec15.h[lang]}</h3>
                        <p className="mt-4 text-gray-600">{T.sec15.p[lang]}</p>

                        <h3 className="card-title mt-6 text-xl font-semibold text-gray-900">{T.sec16.h[lang]}</h3>
                        <p className="mt-4 text-gray-600">{T.sec16.p[lang]}</p>

                        <h3 className="card-title mt-6 text-xl font-semibold text-gray-900">{T.sec17.h[lang]}</h3>
                        <p className="mt-4 text-gray-600">{T.sec17.p[lang]}</p>
                        <h3 className="card-title mt-6 text-xl font-semibold text-gray-900">{T.contact.h[lang]}</h3>
                        <p className="mt-4 text-gray-600">
                            {T.contact.p[lang]} <a href="mailto:emartbetter@gmail.com" className="text-blue-600">emartbetter@gmail.com</a>.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Terms;
