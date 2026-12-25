// English is the default. Product names, "AN Store" and profile details are never translated.
const BN = localStorage.lang === 'bn';
const WORDS = {
'Profile':'প্রোফাইল','Orders':'অর্ডার','Products':'পণ্য','Contact Us':'যোগাযোগ করুন','About Us':'আমাদের সম্পর্কে','Light / Dark':'লাইট / ডার্ক',
'🏠 Home':'🏠 হোম','🛒 Cart':'🛒 কার্ট','🔔 Alerts':'🔔 নোটিফিকেশন','Cart':'কার্ট','Add to cart':'কার্টে যোগ করুন','Added to cart':'কার্টে যোগ হয়েছে',
'Search products':'পণ্য খুঁজুন','Recently uploaded':'সম্প্রতি যোগ করা','All products':'সব পণ্য','Results':'ফলাফল','No products yet.':'এখনও কোনো পণ্য নেই।',
'Product not found':'পণ্য পাওয়া যায়নি','Your everyday online shop in Bangladesh.':'বাংলাদেশে আপনার প্রতিদিনের অনলাইন দোকান।',
'AN Store is your everyday online shop in Bangladesh. We deliver inside Dhaka in 1–3 days and outside Dhaka in 2–5 days.':'AN Store বাংলাদেশে আপনার প্রতিদিনের অনলাইন দোকান। ঢাকার ভেতরে ১–৩ দিনে এবং ঢাকার বাইরে ২–৫ দিনে ডেলিভারি দেওয়া হয়।',
'Reviews':'রিভিউ','No reviews yet.':'এখনও কোনো রিভিউ নেই।','Log in':'লগ ইন','Log out':'লগ আউট','Email':'ইমেইল','Password':'পাসওয়ার্ড','Create account':'অ্যাকাউন্ট খুলুন','Forgot password':'পাসওয়ার্ড ভুলে গেছি',
'Register':'রেজিস্ট্রেশন','Edit profile':'প্রোফাইল এডিট','Name':'নাম','Phone number':'ফোন নম্বর','City (district)':'জেলা','Area (thana / upazila)':'থানা / উপজেলা','Full address':'পূর্ণ ঠিকানা','Password (at least 6 characters)':'পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)',
'Done':'সম্পন্ন','Cancel':'বাতিল','Remove':'সরান','Your cart is empty.':'আপনার কার্ট খালি।','Check out':'চেক আউট','Confirm order':'অর্ডার কনফার্ম করুন','✅ Order confirmed':'✅ অর্ডার কনফার্ম হয়েছে',
'Delivery':'ডেলিভারি','days':'দিন','Total':'মোট','Ordered':'অর্ডার করা','Pending':'পেন্ডিং','Delivered':'ডেলিভারি হয়েছে','Pendings':'পেন্ডিং','To Ship':'শিপ হবে','To Review':'রিভিউ দিন','Recent Orders':'সাম্প্রতিক অর্ডার','Write review':'রিভিউ লিখুন','Your review':'আপনার রিভিউ','Write your review':'আপনার রিভিউ লিখুন',
'Forgot your password? Send us a message with your registered email and phone number.':'পাসওয়ার্ড ভুলে গেছেন? আপনার রেজিস্টার করা ইমেইল ও ফোন নম্বর লিখে আমাদের মেসেজ দিন।','No contact options added yet.':'এখনও কোনো যোগাযোগের মাধ্যম যোগ করা হয়নি।',
'Notifications':'নোটিফিকেশন','No notifications yet.':'এখনও কোনো নোটিফিকেশন নেই।','Order confirmed':'অর্ডার কনফার্ম হয়েছে','Ready to ship':'শিপ করার জন্য প্রস্তুত',
'Wrong password':'ভুল পাসওয়ার্ড','This email is already registered':'এই ইমেইল দিয়ে আগেই রেজিস্ট্রেশন করা হয়েছে','Choose stars and write a review':'স্টার দিন এবং রিভিউ লিখুন'
};
const t = s => BN && WORDS[s] || s;
function translate(node) {
  if (node.nodeType === 3) {
    const s = node.nodeValue.trim();
    if (WORDS[s] && !node.parentElement?.closest('[translate=no]')) node.nodeValue = node.nodeValue.replace(s, WORDS[s]);
  } else if (node.nodeType === 1) {
    if (node.placeholder) node.placeholder = t(node.placeholder);
    node.childNodes.forEach(translate);
  }
}
if (BN) {
  document.documentElement.lang = 'bn';
  translate(document.body);
  new MutationObserver(list => list.forEach(m => m.addedNodes.forEach(translate))).observe(document.body, {childList: true, subtree: true});
}
function language() { localStorage.lang = BN ? 'en' : 'bn'; location.reload(); }
