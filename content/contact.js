/* =====================================================================
   CONTACT DETAILS  +  PRAYER FORM CONNECTION
   ===================================================================== */
SITE.contact = {
  church: {
    name: "Westville Bible Chapel",
    addressLine1: "201 Alston Ave",
    addressLine2: "New Haven, CT 06515",
    phone: "(203) 397-3417"
  },
  youth: {
    name: "Christ Ambassadors",
    instagram: "@christ_ambassadors_ct",
    instagramUrl: "https://www.instagram.com/christ_ambassadors_ct/",
    phone: "(551) 344-8774",
    qrImage: "assets/christ-ambassadors-instagram-qr.jpeg",
    qrHeading: "Connect With Us",
    qrLabel: "Scan to Follow Christ Ambassadors"
  }
};

SITE.form = {
  // Where messages are sent (Web3Forms). Messages arrive by email at the
  // address you signed up with. The access key is public by design.
  // Leave endpoint "" to close the form; it then shows a phone number instead.
  endpoint: "https://api.web3forms.com/submit",
  accessKey: "34df2045-f742-4c6d-ad6d-d5490ea4f421",

  title: "Prayer & Feedback",
  intro: "We would love to hear from you. Share a prayer request, testimony, encouragement, or feedback with us.",
  privacy: "Your message goes only to the church and event team. It is never shown on this website or shared publicly.",
  verse: "In every thing by prayer and supplication with thanksgiving let your requests be made known unto God.",
  verseRef: "Philippians 4:6",
  successTitle: "Thank you",
  successText: "Your message has been received. May the peace of Christ be with you this Christmas."
};