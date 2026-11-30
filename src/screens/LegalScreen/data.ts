export type LegalKind = 'terms' | 'privacy';
export type LegalContent = {
  title: string;
  heading: string;
  paragraphs: string[];
};

export const LEGAL_CONTENT: Record<LegalKind, LegalContent> = {
  terms: {
    title: 'Terms Of Use',
    heading: 'Terms & Conditions',
    paragraphs: [
      'Welcome to Welvorra, your trusted real estate mobile app. By using our application, you agree to follow these Terms & Conditions and to use our services responsibly.',
      'Welvorra lets you explore properties for sale, save searches, contact agents and list your own property. We aim to provide accurate property information, but prices, availability and details may change without notice.',
      'Users are responsible for providing correct information, keeping their accounts secure, and verifying property details before making any financial decisions or agreements.',
      'Listings you submit are reviewed before they go live. You confirm that you are authorised to sell any property you list and that its details are accurate. We may decline or remove listings that are misleading or incomplete.',
      'We respect your privacy and protect your personal information according to our Privacy Policy. Any misuse, fraudulent activity, or unauthorised access to the app is strictly prohibited.',
      'Welvorra reserves the right to update these terms or modify its services when necessary. By continuing to use our app, you acknowledge and agree to these Terms & Conditions.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    heading: 'Your Privacy',
    paragraphs: [
      'Welvorra respects your privacy. This policy explains what information we collect when you use our app and how we use it.',
      'We collect the details you give us, such as your name, email address and mobile number, along with the properties you save, the searches you run and the listings you submit.',
      'We use this information to run your account, show relevant properties, send the alerts you turn on, and connect you with agents when you choose to contact them. Agents only receive your details when you send an enquiry, call or message them.',
      'If you allow location access, we use your location only to show properties near you. You can turn this off at any time in your device settings.',
      'We keep your information secure and never sell it to third parties. We share it only with service providers that help us run Welvorra, or when required by law.',
      'You can update your profile, change notification settings or request account deletion from the Profile tab. For any privacy question, contact our support team.',
    ],
  },
};
