export type LanguageCode = 'ta' | 'en' | 'hi' | 'ml' | 'te' | 'kn';

export interface LanguageOption {
  code: LanguageCode;
  nativeName: string;
  locale: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'ta', nativeName: 'தமிழ்', locale: 'ta-IN' },
  { code: 'en', nativeName: 'English', locale: 'en-IN' },
  { code: 'hi', nativeName: 'हिन्दी', locale: 'hi-IN' },
  { code: 'ml', nativeName: 'മലയാളം', locale: 'ml-IN' },
  { code: 'te', nativeName: 'తెలుగు', locale: 'te-IN' },
  { code: 'kn', nativeName: 'ಕನ್ನಡ', locale: 'kn-IN' },
];

export interface TranslationStrings {
  languageLabel: string;
  brandTitle: string;
  brandSubtitle: string;
  terminalBadge: string;
  step1Label: string;
  step2Label: string;
  step3Label: string;

  // Login Page (/)
  loginBadge: string;
  loginHeading: string;
  loginSubheading: string;
  verifyAndLogin: string;
  verifyingBiometrics: string;
  completeBothSteps: string;
  startOver: string;
  resetScans: string;
  footerText: string;

  // Face Step
  step1Of2: string;
  faceScanTitle: string;
  statusCaptured: string;
  statusCameraActive: string;
  statusPending: string;
  alignFaceHint: string;
  faceFrameReady: string;
  cameraReadyTitle: string;
  cameraReadyDesc: string;
  requestingCamera: string;
  startCamera: string;
  captureFace: string;
  retakeFace: string;
  upload: string;
  errCameraApiUnavailable: string;
  errCameraPermissionDenied: string;
  errNoWebcam: string;
  errUnableToStartCamera: string;
  errTooDark: string;
  errOverexposed: string;

  // Fingerprint Step
  step2Of2: string;
  fingerprintScanTitle: string;
  statusLocked: string;
  statusReady: string;
  completeStep1First: string;
  completeStep1Desc: string;
  readingSensor: string;
  sensorReady: string;
  sensorReadyDesc: string;
  scanSensor: string;
  rescanFingerprint: string;
  sensorBridgeLabel: string;
  devSeedPlaceholder: string;
  simulate: string;
  sourceUsbScanner: string;
  sourceUploadedScan: string;
  sourceSimulatedScan: string;
  errEmptyScannerPayload: string;
  errUsbBridgeUnreachable: string;
  errFpSimulationFailed: string;

  // Emotions Page (/emotions)
  verifyingSession: string;
  attendanceMarkedBadge: string;
  welcomePrefix: string;
  employeeIdLabel: string;
  checkedInAtLabel: string;
  faceShort: string;
  fingerShort: string;
  cancelSwitchUser: string;
  smileEngineLabel: string;
  liveSmileScanTitle: string;
  smileScoreSuffix: string;
  smileCaptureHint: string;
  measuringSmile: string;
  detectedMoodLabel: string;
  smileScoreLabel: string;
  readySmileTitle: string;
  readySmileDesc: string;
  openingCamera: string;
  cameraUnavailableMoodHint: string;
  startSmileCamera: string;
  captureSmileScore: string;
  retakeScan: string;
  selfCheckInLabel: string;
  howFeelingHeading: string;
  howFeelingSubheading: string;
  shiftNoteLabel: string;
  shiftNotePlaceholder: string;
  recordingMood: string;
  submitMoodFinish: string;
  moodHappy: string;
  moodHappySub: string;
  moodNeutral: string;
  moodNeutralSub: string;
  moodSurprised: string;
  moodSurprisedSub: string;
  moodTired: string;
  moodTiredSub: string;
  moodStressed: string;
  moodStressedSub: string;
  moodSad: string;
  moodAngry: string;

  // Thank You Page (/thank-you)
  returningToLogin: string;
  checkinMoodRecordedBadge: string;
  thankYouPrefix: string;
  haveGreatShift: string;
  todayCheckinsLabel: string;
  attendanceMarkedTitle: string;
  smileScoreRecordedTitle: string;
  recordedFallback: string;
  moodLabel: string;
  autoResetLabel: string;
  returningInPrefix: string;
  secondsSingular: string;
  secondsPlural: string;
  secondsUnitShort: string;
  doneNextEmployee: string;

  // Common backend/network errors
  errNetworkTimeout: string;
  errBackendUnreachable: string;
  errFaceNotRecognized: string;
  errFpNotRecognized: string;
  errBiometricMismatch: string;
  errNoEnrolledFaces: string;
  errNoEnrolledFingers: string;
  errSessionExpired: string;
  errGenericBiometric: string;
  errGenericEmotion: string;
}

export const TRANSLATIONS: Record<LanguageCode, TranslationStrings> = {
  ta: {
    languageLabel: 'மொழி',
    brandTitle: 'ஸ்மைல் ஸ்கோர் கியோஸ்க்',
    brandSubtitle: 'தொடுதலற்ற வருகை மற்றும் பணியாளர் நலன் பதிவு',
    terminalBadge: 'நுழைவு முனையம் 01',
    step1Label: 'உயிரியல் உள்நுழைவு',
    step2Label: 'மனநிலை மற்றும் புன்னகை',
    step3Label: 'முடிந்தது',

    loginBadge: 'இரட்டை உயிரியல் சரிபார்ப்பு',
    loginHeading: 'வருகையைப் பதிவு செய்ய முகம் மற்றும் விரல்ரேகையை ஸ்கேன் செய்யவும்',
    loginSubheading:
      'கடவுச்சொல் தேவையில்லை. வருகையைப் பதிவு செய்து புன்னகை மதிப்பெண் பகுப்பாய்வுக்குச் செல்ல இரண்டு உயிரியல் சோதனைகளையும் முடிக்கவும்.',
    verifyAndLogin: 'சரிபார்த்து வருகையைப் பதிவு செய்',
    verifyingBiometrics: 'உயிரியல் விவரங்கள் சரிபார்க்கப்படுகின்றன...',
    completeBothSteps: 'உள்நுழைய படி 1 மற்றும் படி 2 ஐ முடிக்கவும்',
    startOver: 'மீண்டும் தொடங்கு',
    resetScans: 'ஸ்கேன்களை மீட்டமை',
    footerText: 'ஸ்மைல் ஸ்கோர் பணியாளர் முனையம் • பாதுகாப்பான வருகை மற்றும் மனநிலை பதிவு அமைப்பு',

    step1Of2: 'படி 1 / 2',
    faceScanTitle: 'முகம் ஸ்கேன்',
    statusCaptured: 'பதிவானது',
    statusCameraActive: 'கேமரா இயங்குகிறது',
    statusPending: 'நிலுவையில்',
    alignFaceHint: 'வட்டத்திற்குள் முகத்தை நேராக வைக்கவும்',
    faceFrameReady: 'முகப் படம் தயார்',
    cameraReadyTitle: 'கேமரா தயார்',
    cameraReadyDesc: 'உங்கள் முகத்தைப் பதிவு செய்ய "கேமராவைத் தொடங்கு" என்பதை அழுத்தி நேராகப் பார்க்கவும்.',
    requestingCamera: 'கேமரா அனுமதி கோரப்படுகிறது...',
    startCamera: 'கேமராவைத் தொடங்கு',
    captureFace: 'முகத்தைப் பதிவு செய்',
    retakeFace: 'மீண்டும் படம் எடு',
    upload: 'பதிவேற்று',
    errCameraApiUnavailable: 'இந்த உலாவியில் கேமரா வசதி இல்லை. அதற்குப் பதிலாக படத்தைப் பதிவேற்றலாம்.',
    errCameraPermissionDenied: 'கேமரா அனுமதி மறுக்கப்பட்டது. கேமராவை அனுமதிக்கவும் அல்லது படத்தைப் பதிவேற்றவும்.',
    errNoWebcam: 'இந்த சாதனத்தில் கேமரா கண்டறியப்படவில்லை. முகப் படத்தைப் பதிவேற்றலாம்.',
    errUnableToStartCamera: 'கேமராவைத் தொடங்க முடியவில்லை.',
    errTooDark: 'வெளிச்சம் மிகவும் குறைவாக உள்ளது. பிரகாசமான இடத்திற்குச் சென்று மீண்டும் முயற்சிக்கவும்.',
    errOverexposed: 'அதிக வெளிச்சம் உள்ளது. வெளிச்சத்தைச் சரிசெய்து மீண்டும் முயற்சிக்கவும்.',

    step2Of2: 'படி 2 / 2',
    fingerprintScanTitle: 'விரல்ரேகை ஸ்கேன்',
    statusLocked: 'பூட்டப்பட்டது',
    statusReady: 'தயார்',
    completeStep1First: 'முதலில் படி 1 ஐ முடிக்கவும்',
    completeStep1Desc: 'விரல்ரேகை சென்சாரைத் திறக்க இடதுபுறத்தில் உள்ள முகப் படத்தை முதலில் பதிவு செய்யவும்.',
    readingSensor: 'விரல்ரேகை சென்சார் படிக்கப்படுகிறது...',
    sensorReady: 'சென்சார் தயார்',
    sensorReadyDesc: 'உங்கள் பதிவு செய்யப்பட்ட விரலை விரல்ரேகை சென்சாரில் உறுதியாக வைக்கவும் அல்லது படத்தைப் பதிவேற்றவும்.',
    scanSensor: 'விரல்ரேகை சென்சார் ஸ்கேன்',
    rescanFingerprint: 'மீண்டும் விரல்ரேகை எடு',
    sensorBridgeLabel: 'சென்சார் இணைப்பு:',
    devSeedPlaceholder: 'சோதனை பணியாளர் எண் (எ.கா. 00064164)',
    simulate: 'மாதிரி ஸ்கேன்',
    sourceUsbScanner: 'ஒளியியல் விரல்ரேகை ஸ்கேனர்',
    sourceUploadedScan: 'பதிவேற்றிய விரல்ரேகை படம்',
    sourceSimulatedScan: 'மாதிரி விரல்ரேகை ஸ்கேன்',
    errEmptyScannerPayload: 'ஸ்கேனர் வெற்றுத் தகவலை வழங்கியது.',
    errUsbBridgeUnreachable: 'உள்ளூர் விரல்ரேகை சென்சார் சேவையைத் தொடர்பு கொள்ள முடியவில்லை.',
    errFpSimulationFailed: 'மாதிரி விரல்ரேகை உருவாக்கம் தோல்வியடைந்தது.',

    verifyingSession: 'செயலில் உள்ள வருகை அமர்வு சரிபார்க்கப்படுகிறது...',
    attendanceMarkedBadge: 'வருகை பதிவு செய்யப்பட்டது',
    welcomePrefix: 'நல்வரவு,',
    employeeIdLabel: 'பணியாளர் எண்:',
    checkedInAtLabel: 'வருகை நேரம்:',
    faceShort: 'முகம்',
    fingerShort: 'விரல்ரேகை',
    cancelSwitchUser: 'ரத்து செய் / பயனர் மாற்று',
    smileEngineLabel: 'புன்னகை பகுப்பாய்வு இயந்திரம்',
    liveSmileScanTitle: 'நேரடி புன்னகை மதிப்பெண் ஸ்கேன்',
    smileScoreSuffix: 'புன்னகை மதிப்பெண்',
    smileCaptureHint: 'இயல்பாகப் புன்னகைத்து "புன்னகை மதிப்பெண் எடு" என்பதை அழுத்தவும்',
    measuringSmile: 'புன்னகை மதிப்பெண் கணக்கிடப்படுகிறது...',
    detectedMoodLabel: 'கண்டறியப்பட்ட மனநிலை',
    smileScoreLabel: 'புன்னகை மதிப்பெண்',
    readySmileTitle: 'புன்னகைப் பதிவுக்குத் தயார்',
    readySmileDesc: 'உடனடி புன்னகை மதிப்பெண்ணுக்கு கேமராவைத் தொடங்கவும் அல்லது வலதுபுறத்தில் உங்கள் மனநிலையைத் தேர்ந்தெடுக்கவும்.',
    openingCamera: 'கேமரா திறக்கப்படுகிறது...',
    cameraUnavailableMoodHint: 'கேமரா கிடைக்கவில்லை. படத்தைப் பதிவேற்றவும் அல்லது மனநிலை அட்டையைத் தேர்ந்தெடுக்கவும்.',
    startSmileCamera: 'புன்னகை கேமராவைத் தொடங்கு',
    captureSmileScore: 'புன்னகை மதிப்பெண் எடு',
    retakeScan: 'மீண்டும் ஸ்கேன் செய்',
    selfCheckInLabel: 'சுய மனநிலை பதிவு',
    howFeelingHeading: 'இன்று நீங்கள் எப்படி உணர்கிறீர்கள்?',
    howFeelingSubheading: 'உங்கள் பணித் தொடக்க மனநிலையை உறுதிப்படுத்தவும் அல்லது தேர்ந்தெடுக்கவும்.',
    shiftNoteLabel: 'பணி குறிப்பு (விருப்பம்)',
    shiftNotePlaceholder: 'மனிதவளப் பிரிவு அல்லது மேற்பார்வையாளருடன் பகிர விரும்புவதை எழுதலாம்...',
    recordingMood: 'மனநிலை பதிவு செய்யப்படுகிறது...',
    submitMoodFinish: 'மனநிலையைச் சமர்ப்பித்து முடி',
    moodHappy: 'மகிழ்ச்சி',
    moodHappySub: 'உற்சாகமாகவும் நலமாகவும் உள்ளேன்',
    moodNeutral: 'சாதாரணம்',
    moodNeutralSub: 'அமைதியாகவும் சீராகவும் உள்ளேன்',
    moodSurprised: 'வியப்பு / விழிப்பு',
    moodSurprisedSub: 'விழிப்புடனும் ஆர்வத்துடனும் உள்ளேன்',
    moodTired: 'சோர்வு',
    moodTiredSub: 'இன்று சற்று சோர்வாக உள்ளது',
    moodStressed: 'மன அழுத்தம்',
    moodStressedSub: 'பணி அழுத்தமாக உணர்கிறேன்',
    moodSad: 'வருத்தம்',
    moodAngry: 'கோபம்',

    returningToLogin: 'உயிரியல் உள்நுழைவுத் திரைக்குத் திரும்புகிறது...',
    checkinMoodRecordedBadge: 'வருகை மற்றும் மனநிலை பதிவு செய்யப்பட்டது',
    thankYouPrefix: 'நன்றி,',
    haveGreatShift: 'இன்றைய பணி பாதுகாப்பாகவும் இனிமையாகவும் அமைய வாழ்த்துகள்.',
    todayCheckinsLabel: 'இன்றைய வருகைகள்:',
    attendanceMarkedTitle: 'வருகை பதிவானது',
    smileScoreRecordedTitle: 'புன்னகை மதிப்பெண் பதிவானது',
    recordedFallback: 'பதிவானது',
    moodLabel: 'மனநிலை:',
    autoResetLabel: 'தானியங்கி மீட்டமைப்பு',
    returningInPrefix: 'மீண்டும் உள்நுழைவுத் திரைக்குத் திரும்பும் நேரம்:',
    secondsSingular: 'விநாடி',
    secondsPlural: 'விநாடிகள்',
    secondsUnitShort: 'வி',
    doneNextEmployee: 'முடிந்தது / அடுத்த பணியாளர்',

    errNetworkTimeout: 'கோரிக்கை நேரம் முடிந்தது. பயனர் சேவையகம் இயங்குகிறதா எனச் சரிபார்க்கவும்.',
    errBackendUnreachable: 'பயனர் சேவையகத்தைத் தொடர்பு கொள்ள முடியவில்லை. சேவை இயங்குகிறதா என உறுதிப்படுத்தவும்.',
    errFaceNotRecognized: 'முகம் அடையாளம் காணப்படவில்லை. கேமராவை நேராகப் பார்த்து மீண்டும் முயற்சிக்கவும்.',
    errFpNotRecognized: 'விரல்ரேகை அடையாளம் காணப்படவில்லை. சென்சாரில் விரலை உறுதியாக வைத்து மீண்டும் ஸ்கேன் செய்யவும்.',
    errBiometricMismatch: 'உயிரியல் பொருத்தமின்மை: முகமும் விரல்ரேகையும் வெவ்வேறு பணியாளர்களுக்கு உரியவை. இரண்டும் ஒரே பணியாளருடையதாக இருக்க வேண்டும்.',
    errNoEnrolledFaces: 'செயலில் உள்ள பணியாளர்களுக்கு முகப் பதிவுகள் எதுவும் இல்லை. முதலில் நிர்வாகப் பலகையில் பதிவு செய்யவும்.',
    errNoEnrolledFingers: 'செயலில் உள்ள பணியாளர்களுக்கு விரல்ரேகைப் பதிவுகள் எதுவும் இல்லை. முதலில் நிர்வாகப் பலகையில் பதிவு செய்யவும்.',
    errSessionExpired: 'பணியாளர் அமர்வு நேரம் முடிந்துவிட்டது. மீண்டும் உயிரியல் உள்நுழைவு செய்யவும்.',
    errGenericBiometric: 'உயிரியல் சரிபார்ப்பு தோல்வியடைந்தது. மீண்டும் முயற்சிக்கவும்.',
    errGenericEmotion: 'மனநிலையைப் பதிவு செய்ய முடியவில்லை. மீண்டும் முயற்சிக்கவும்.',
  },

  en: {
    languageLabel: 'Language',
    brandTitle: 'Smile Score Kiosk',
    brandSubtitle: 'Touchless Attendance & Workplace Wellbeing Check-In',
    terminalBadge: 'Terminal 01',
    step1Label: 'Biometric Login',
    step2Label: 'Mood & Smile',
    step3Label: 'Done',

    loginBadge: 'Dual-Factor Biometric Check-In',
    loginHeading: 'Verify Face & Fingerprint to Clock In',
    loginSubheading:
      'No password required. Complete both biometric scans to mark attendance and proceed to your Smile Score check-in.',
    verifyAndLogin: 'Verify & Mark Attendance',
    verifyingBiometrics: 'Verifying Biometrics...',
    completeBothSteps: 'Complete Step 1 & Step 2 to Login',
    startOver: 'Start Over',
    resetScans: 'Reset Scans',
    footerText: 'Smile Score Employee Terminal • Secure Attendance & Wellbeing Check-In',

    step1Of2: 'Step 1 of 2',
    faceScanTitle: 'Face Scan',
    statusCaptured: 'Captured',
    statusCameraActive: 'Camera Active',
    statusPending: 'Pending',
    alignFaceHint: 'Center face inside the oval',
    faceFrameReady: 'Face Frame Ready',
    cameraReadyTitle: 'Camera Ready',
    cameraReadyDesc: 'Click "Start Camera" and look straight ahead to capture your face.',
    requestingCamera: 'Requesting webcam permission...',
    startCamera: 'Start Camera',
    captureFace: 'Capture Face',
    retakeFace: 'Retake Face',
    upload: 'Upload',
    errCameraApiUnavailable: 'Camera API unavailable in this browser context. You can upload a photo instead.',
    errCameraPermissionDenied: 'Camera permission denied. Allow camera access or upload an image.',
    errNoWebcam: 'No webcam detected on this kiosk. You can upload a face photo.',
    errUnableToStartCamera: 'Unable to start camera.',
    errTooDark: 'Lighting is too dark. Move to brighter light and capture again.',
    errOverexposed: 'Frame is overexposed. Adjust lighting and capture again.',

    step2Of2: 'Step 2 of 2',
    fingerprintScanTitle: 'Fingerprint Scan',
    statusLocked: 'Locked',
    statusReady: 'Ready',
    completeStep1First: 'Complete Step 1 First',
    completeStep1Desc: 'Capture your face frame on the left to unlock the fingerprint sensor.',
    readingSensor: 'Reading Fingerprint Sensor...',
    sensorReady: 'Sensor Ready',
    sensorReadyDesc: 'Place your enrolled finger firmly on the scanner or upload a scan.',
    scanSensor: 'Scan Fingerprint Sensor',
    rescanFingerprint: 'Rescan Fingerprint',
    sensorBridgeLabel: 'Scanner Bridge:',
    devSeedPlaceholder: 'Test Employee ID seed (e.g. 00064164)',
    simulate: 'Simulate',
    sourceUsbScanner: 'Optical Fingerprint Scanner',
    sourceUploadedScan: 'Uploaded Fingerprint Scan',
    sourceSimulatedScan: 'Simulated Fingerprint Scan',
    errEmptyScannerPayload: 'Scanner returned an empty payload.',
    errUsbBridgeUnreachable: 'Local fingerprint scanner bridge unreachable.',
    errFpSimulationFailed: 'Fingerprint simulation failed.',

    verifyingSession: 'Verifying active check-in session...',
    attendanceMarkedBadge: 'Attendance Marked',
    welcomePrefix: 'Welcome,',
    employeeIdLabel: 'ID:',
    checkedInAtLabel: 'Checked in at',
    faceShort: 'Face',
    fingerShort: 'Finger',
    cancelSwitchUser: 'Cancel / Switch User',
    smileEngineLabel: 'Smile Analysis Engine',
    liveSmileScanTitle: 'Live Smile Score Scan',
    smileScoreSuffix: 'Smile Score',
    smileCaptureHint: 'Give a natural smile and press "Capture Smile Score"',
    measuringSmile: 'Measuring Smile Score...',
    detectedMoodLabel: 'Detected Mood',
    smileScoreLabel: 'Smile Score',
    readySmileTitle: 'Ready for Smile Check-In',
    readySmileDesc: 'Start your camera for an instant Smile Score reading, or select your mood on the right.',
    openingCamera: 'Opening camera...',
    cameraUnavailableMoodHint: 'Camera unavailable. Upload a photo or choose a mood tile.',
    startSmileCamera: 'Start Smile Camera',
    captureSmileScore: 'Capture Smile Score',
    retakeScan: 'Retake Scan',
    selfCheckInLabel: 'Self Check-In',
    howFeelingHeading: 'How are you feeling today?',
    howFeelingSubheading: 'Confirm or choose the mood tile that best reflects your shift start.',
    shiftNoteLabel: 'Shift Note (Optional)',
    shiftNotePlaceholder: "Anything you'd like to share with HR or your supervisor?",
    recordingMood: 'Recording Mood...',
    submitMoodFinish: 'Submit Mood & Finish',
    moodHappy: 'Happy',
    moodHappySub: 'Positive & energized',
    moodNeutral: 'Neutral',
    moodNeutralSub: 'Steady & calm',
    moodSurprised: 'Surprised',
    moodSurprisedSub: 'Alert & upbeat',
    moodTired: 'Tired',
    moodTiredSub: 'Low energy today',
    moodStressed: 'Stressed',
    moodStressedSub: 'Feeling pressured',
    moodSad: 'Sad',
    moodAngry: 'Angry',

    returningToLogin: 'Returning to biometric check-in...',
    checkinMoodRecordedBadge: 'Check-In & Mood Recorded',
    thankYouPrefix: 'Thank You,',
    haveGreatShift: 'Have a safe, productive, and positive shift today.',
    todayCheckinsLabel: "Today's Check-Ins:",
    attendanceMarkedTitle: 'Attendance Marked',
    smileScoreRecordedTitle: 'Smile Score Recorded',
    recordedFallback: 'Recorded',
    moodLabel: 'Mood:',
    autoResetLabel: 'Auto Reset',
    returningInPrefix: 'Returning to login screen in',
    secondsSingular: 'second',
    secondsPlural: 'seconds',
    secondsUnitShort: 's',
    doneNextEmployee: 'Done / Next Employee',

    errNetworkTimeout: 'Request timed out. Please verify the User Backend is running.',
    errBackendUnreachable: 'Cannot reach User Panel Backend. Please ensure the service is running.',
    errFaceNotRecognized: 'Face not recognized. Please align your face clearly and retry.',
    errFpNotRecognized: 'Fingerprint not recognized. Please rescan firmly on the sensor.',
    errBiometricMismatch: 'Biometric mismatch: Face and Fingerprint belong to different employees.',
    errNoEnrolledFaces: 'No enrolled face templates found for active employees.',
    errNoEnrolledFingers: 'No enrolled fingerprint templates found for active employees.',
    errSessionExpired: 'Employee session expired. Please complete biometric login again.',
    errGenericBiometric: 'Biometric verification failed. Please retry.',
    errGenericEmotion: 'Failed to save emotion check-in.',
  },

  hi: {
    languageLabel: 'भाषा',
    brandTitle: 'स्माइल स्कोर कियोस्क',
    brandSubtitle: 'स्पर्शरहित उपस्थिति और कार्यस्थल कल्याण जांच',
    terminalBadge: 'टर्मिनल 01',
    step1Label: 'बायोमेट्रिक लॉगिन',
    step2Label: 'मूड और मुस्कान',
    step3Label: 'पूर्ण',

    loginBadge: 'दोहरी बायोमेट्रिक उपस्थिति जांच',
    loginHeading: 'उपस्थिति दर्ज करने के लिए चेहरा और फिंगरप्रिंट स्कैन करें',
    loginSubheading:
      'पासवर्ड की आवश्यकता नहीं है। उपस्थिति दर्ज करने और स्माइल स्कोर जांच के लिए दोनों बायोमेट्रिक स्कैन पूरे करें।',
    verifyAndLogin: 'सत्यापित करें और उपस्थिति दर्ज करें',
    verifyingBiometrics: 'बायोमेट्रिक्स सत्यापित हो रहे हैं...',
    completeBothSteps: 'लॉगिन के लिए चरण 1 और चरण 2 पूरा करें',
    startOver: 'फिर से शुरू करें',
    resetScans: 'स्कैन रीसेट करें',
    footerText: 'स्माइल स्कोर कर्मचारी टर्मिनल • सुरक्षित उपस्थिति और कल्याण प्रणाली',

    step1Of2: 'चरण 1 / 2',
    faceScanTitle: 'चेहरा स्कैन',
    statusCaptured: 'कैप्चर किया गया',
    statusCameraActive: 'कैमरा सक्रिय',
    statusPending: 'लंबित',
    alignFaceHint: 'अंडाकार घेरे के भीतर चेहरा सीधा रखें',
    faceFrameReady: 'चेहरे की छवि तैयार',
    cameraReadyTitle: 'कैमरा तैयार',
    cameraReadyDesc: 'अपना चेहरा कैप्चर करने के लिए "कैमरा शुरू करें" दबाएं और सीधे सामने देखें।',
    requestingCamera: 'कैमरा अनुमति मांगी जा रही है...',
    startCamera: 'कैमरा शुरू करें',
    captureFace: 'चेहरा कैप्चर करें',
    retakeFace: 'दोबारा फोटो लें',
    upload: 'अपलोड करें',
    errCameraApiUnavailable: 'इस ब्राउज़र में कैमरा उपलब्ध नहीं है। आप फोटो अपलोड कर सकते हैं।',
    errCameraPermissionDenied: 'कैमरा अनुमति अस्वीकार की गई। अनुमति दें या छवि अपलोड करें।',
    errNoWebcam: 'कोई कैमरा नहीं मिला। आप चेहरे की फोटो अपलोड कर सकते हैं।',
    errUnableToStartCamera: 'कैमरा शुरू नहीं हो सका।',
    errTooDark: 'रोशनी बहुत कम है। उजाले में जाकर दोबारा प्रयास करें।',
    errOverexposed: 'रोशनी बहुत अधिक है। रोशनी ठीक करके दोबारा प्रयास करें।',

    step2Of2: 'चरण 2 / 2',
    fingerprintScanTitle: 'फिंगरप्रिंट स्कैन',
    statusLocked: 'लॉक',
    statusReady: 'तैयार',
    completeStep1First: 'पहले चरण 1 पूरा करें',
    completeStep1Desc: 'फिंगरप्रिंट सेंसर अनलॉक करने के लिए बाईं ओर चेहरा कैप्चर करें।',
    readingSensor: 'फिंगरप्रिंट सेंसर पढ़ा जा रहा है...',
    sensorReady: 'सेंसर तैयार',
    sensorReadyDesc: 'अपनी पंजीकृत उंगली सेंसर पर मजबूती से रखें या स्कैन अपलोड करें।',
    scanSensor: 'फिंगरप्रिंट सेंसर स्कैन',
    rescanFingerprint: 'दोबारा फिंगरप्रिंट लें',
    sensorBridgeLabel: 'सेंसर कनेक्शन:',
    devSeedPlaceholder: 'परीक्षण कर्मचारी संख्या (उदा. 00064164)',
    simulate: 'सिमुलेट करें',
    sourceUsbScanner: 'ऑप्टिकल फिंगरप्रिंट स्कैनर',
    sourceUploadedScan: 'अपलोड किया गया स्कैन',
    sourceSimulatedScan: 'सिमुलेटेड फिंगरप्रिंट स्कैन',
    errEmptyScannerPayload: 'स्कैनर से खाली डेटा प्राप्त हुआ।',
    errUsbBridgeUnreachable: 'स्थानीय फिंगरप्रिंट सेंसर सेवा से संपर्क नहीं हो सका।',
    errFpSimulationFailed: 'फिंगरप्रिंट सिमुलेशन विफल रहा।',

    verifyingSession: 'सक्रिय उपस्थिति सत्र सत्यापित हो रहा है...',
    attendanceMarkedBadge: 'उपस्थिति दर्ज हुई',
    welcomePrefix: 'स्वागत है,',
    employeeIdLabel: 'कर्मचारी संख्या:',
    checkedInAtLabel: 'प्रवेश समय:',
    faceShort: 'चेहरा',
    fingerShort: 'उंगली',
    cancelSwitchUser: 'रद्द करें / उपयोगकर्ता बदलें',
    smileEngineLabel: 'मुस्कान विश्लेषण इंजन',
    liveSmileScanTitle: 'लाइव स्माइल स्कोर स्कैन',
    smileScoreSuffix: 'स्माइल स्कोर',
    smileCaptureHint: 'स्वाभाविक रूप से मुस्कुराएं और "स्माइल स्कोर लें" दबाएं',
    measuringSmile: 'स्माइल स्कोर मापा जा रहा है...',
    detectedMoodLabel: 'पहचाना गया मूड',
    smileScoreLabel: 'स्माइल स्कोर',
    readySmileTitle: 'मुस्कान जांच के लिए तैयार',
    readySmileDesc: 'तुरंत स्माइल स्कोर के लिए कैमरा शुरू करें या दाईं ओर अपना मूड चुनें।',
    openingCamera: 'कैमरा खुल रहा है...',
    cameraUnavailableMoodHint: 'कैमरा उपलब्ध नहीं है। फोटो अपलोड करें या मूड चुनें।',
    startSmileCamera: 'स्माइल कैमरा शुरू करें',
    captureSmileScore: 'स्माइल स्कोर लें',
    retakeScan: 'दोबारा स्कैन करें',
    selfCheckInLabel: 'स्वयं जांच',
    howFeelingHeading: 'आज आप कैसा महसूस कर रहे हैं?',
    howFeelingSubheading: 'अपनी शिफ्ट की शुरुआत का मूड चुनें या पुष्टि करें।',
    shiftNoteLabel: 'शिफ्ट नोट (वैकल्पिक)',
    shiftNotePlaceholder: 'मानव संसाधन या पर्यवेक्षक के साथ कुछ साझा करना चाहते हैं?',
    recordingMood: 'मूड दर्ज हो रहा है...',
    submitMoodFinish: 'मूड सबमिट करें और समाप्त करें',
    moodHappy: 'प्रसन्न',
    moodHappySub: 'सकारात्मक और ऊर्जावान',
    moodNeutral: 'सामान्य',
    moodNeutralSub: 'शांत और संतुलित',
    moodSurprised: 'उत्साहित / सतर्क',
    moodSurprisedSub: 'सजग और सक्रिय',
    moodTired: 'थका हुआ',
    moodTiredSub: 'आज ऊर्जा कम है',
    moodStressed: 'तनावग्रस्त',
    moodStressedSub: 'दबाव महसूस हो रहा है',
    moodSad: 'उदास',
    moodAngry: 'क्रोधित',

    returningToLogin: 'बायोमेट्रिक लॉगिन पर लौट रहे हैं...',
    checkinMoodRecordedBadge: 'उपस्थिति और मूड दर्ज हुआ',
    thankYouPrefix: 'धन्यवाद,',
    haveGreatShift: 'आज की आपकी शिफ्ट सुरक्षित, सफल और सकारात्मक हो।',
    todayCheckinsLabel: 'आज की उपस्थिति:',
    attendanceMarkedTitle: 'उपस्थिति दर्ज',
    smileScoreRecordedTitle: 'स्माइल स्कोर दर्ज',
    recordedFallback: 'दर्ज',
    moodLabel: 'मूड:',
    autoResetLabel: 'स्वतः रीसेट',
    returningInPrefix: 'लॉगिन स्क्रीन पर वापसी:',
    secondsSingular: 'सेकंड',
    secondsPlural: 'सेकंड',
    secondsUnitShort: 'से',
    doneNextEmployee: 'पूर्ण / अगला कर्मचारी',

    errNetworkTimeout: 'अनुरोध का समय समाप्त हुआ। कृपया उपयोगकर्ता सर्वर जांचें।',
    errBackendUnreachable: 'उपयोगकर्ता बैकएंड से संपर्क नहीं हो सका।',
    errFaceNotRecognized: 'चेहरा पहचाना नहीं गया। कृपया स्पष्ट रूप से देखें और पुनः प्रयास करें।',
    errFpNotRecognized: 'फिंगरप्रिंट पहचाना नहीं गया। कृपया सेंसर पर मजबूती से दोबारा स्कैन करें।',
    errBiometricMismatch: 'बायोमेट्रिक असंगति: चेहरा और फिंगरप्रिंट अलग-अलग कर्मचारियों के हैं।',
    errNoEnrolledFaces: 'सक्रिय कर्मचारियों के लिए कोई चेहरा रिकॉर्ड नहीं मिला।',
    errNoEnrolledFingers: 'सक्रिय कर्मचारियों के लिए कोई फिंगरप्रिंट रिकॉर्ड नहीं मिला।',
    errSessionExpired: 'कर्मचारी सत्र समाप्त हो गया। कृपया पुनः बायोमेट्रिक लॉगिन करें।',
    errGenericBiometric: 'बायोमेट्रिक सत्यापन विफल रहा। पुनः प्रयास करें।',
    errGenericEmotion: 'मूड दर्ज करने में विफल।',
  },

  ml: {
    languageLabel: 'ഭാഷ',
    brandTitle: 'സ്മൈൽ സ്കോർ കിയോസ്ക്',
    brandSubtitle: 'സ്പർശരഹിത ഹാജരും തൊഴിൽ ക്ഷേമ പരിശോധനയും',
    terminalBadge: 'ടെർമിനൽ 01',
    step1Label: 'ബയോമെട്രിക് ലോഗിൻ',
    step2Label: 'മാനസികാവസ്ഥയും പുഞ്ചിരിയും',
    step3Label: 'പൂർത്തിയായി',

    loginBadge: 'ഇരട്ട ബയോമെട്രിക് പരിശോധന',
    loginHeading: 'ഹാജർ രേഖപ്പെടുത്താൻ മുഖവും വിരലടയാളവും സ്കാൻ ചെയ്യുക',
    loginSubheading:
      'പാസ്‌വേഡ് ആവശ്യമില്ല. ഹാജർ രേഖപ്പെടുത്താനും സ്മൈൽ സ്കോർ പരിശോധനയ്ക്കുമായി രണ്ട് ബയോമെട്രിക് സ്കാനുകളും പൂർത്തിയാക്കുക.',
    verifyAndLogin: 'പരിശോധിച്ച് ഹാജർ രേഖപ്പെടുത്തുക',
    verifyingBiometrics: 'ബയോമെട്രിക് വിവരങ്ങൾ പരിശോധിക്കുന്നു...',
    completeBothSteps: 'ലോഗിൻ ചെയ്യാൻ ഘട്ടം 1 ഉം ഘട്ടം 2 ഉം പൂർത്തിയാക്കുക',
    startOver: 'വീണ്ടും തുടങ്ങുക',
    resetScans: 'സ്കാനുകൾ പുനഃസജ്ജമാക്കുക',
    footerText: 'സ്മൈൽ സ്കോർ ജീവനക്കാരുടെ ടെർമിനൽ • സുരക്ഷിത ഹാജർ സംവിധാനം',

    step1Of2: 'ഘട്ടം 1 / 2',
    faceScanTitle: 'മുഖം സ്കാൻ',
    statusCaptured: 'രേഖപ്പെടുത്തി',
    statusCameraActive: 'ക്യാമറ സജീവം',
    statusPending: 'ശേഷിക്കുന്നു',
    alignFaceHint: 'വൃത്തത്തിനുള്ളിൽ മുഖം നേരെ പിടിക്കുക',
    faceFrameReady: 'മുഖചിത്രം തയ്യാർ',
    cameraReadyTitle: 'ക്യാമറ തയ്യാർ',
    cameraReadyDesc: 'മുഖം പകർത്താൻ "ക്യാമറ തുടങ്ങുക" അമർത്തി നേരെ നോക്കുക.',
    requestingCamera: 'ക്യാമറ അനുമതി തേടുന്നു...',
    startCamera: 'ക്യാമറ തുടങ്ങുക',
    captureFace: 'മുഖം പകർത്തുക',
    retakeFace: 'വീണ്ടും എടുക്കുക',
    upload: 'അപ്‌ലോഡ്',
    errCameraApiUnavailable: 'ഈ ബ്രൗസറിൽ ക്യാമറ ലഭ്യമല്ല. ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യാം.',
    errCameraPermissionDenied: 'ക്യാമറ അനുമതി നിഷേധിച്ചു. അനുമതി നൽകുക അല്ലെങ്കിൽ ചിത്രം അപ്‌ലോഡ് ചെയ്യുക.',
    errNoWebcam: 'ക്യാമറ കണ്ടെത്തിയില്ല. മുഖചിത്രം അപ്‌ലോഡ് ചെയ്യാവുന്നതാണ്.',
    errUnableToStartCamera: 'ക്യാമറ തുടങ്ങാൻ കഴിഞ്ഞില്ല.',
    errTooDark: 'വെളിച്ചം കുറവാണ്. കൂടുതൽ വെളിച്ചമുള്ളിടത്ത് നിന്ന് വീണ്ടും ശ്രമിക്കുക.',
    errOverexposed: 'അമിത വെളിച്ചമാണ്. വെളിച്ചം ക്രമീകരിച്ച് വീണ്ടും ശ്രമിക്കുക.',

    step2Of2: 'ഘട്ടം 2 / 2',
    fingerprintScanTitle: 'വിരലടയാള സ്കാൻ',
    statusLocked: 'പൂട്ടിയിരിക്കുന്നു',
    statusReady: 'തയ്യാർ',
    completeStep1First: 'ആദ്യം ഘട്ടം 1 പൂർത്തിയാക്കുക',
    completeStep1Desc: 'വിരലടയാള സെൻസർ തുറക്കാൻ ഇടതുവശത്ത് മുഖം പകർത്തുക.',
    readingSensor: 'വിരലടയാള സെൻസർ വായിക്കുന്നു...',
    sensorReady: 'സെൻസർ തയ്യാർ',
    sensorReadyDesc: 'രജിസ്റ്റർ ചെയ്ത വിരൽ സെൻസറിൽ ഉറപ്പിച്ചു വയ്ക്കുക അല്ലെങ്കിൽ ചിത്രം അപ്‌ലോഡ് ചെയ്യുക.',
    scanSensor: 'വിരലടയാള സെൻസർ സ്കാൻ',
    rescanFingerprint: 'വീണ്ടും വിരലടയാളം എടുക്കുക',
    sensorBridgeLabel: 'സെൻസർ ലിങ്ക്:',
    devSeedPlaceholder: 'പരീക്ഷണ ജീവനക്കാരൻ നമ്പർ (ഉദാ. 00064164)',
    simulate: 'സിമുലേറ്റ്',
    sourceUsbScanner: 'ഒപ്റ്റിക്കൽ വിരലടയാള സ്കാനർ',
    sourceUploadedScan: 'അപ്‌ലോഡ് ചെയ്ത സ്കാൻ',
    sourceSimulatedScan: 'സിമുലേറ്റഡ് വിരലടയാള സ്കാൻ',
    errEmptyScannerPayload: 'സ്കാനറിൽ നിന്ന് ശൂന്യമായ വിവരമാണ് ലഭിച്ചത്.',
    errUsbBridgeUnreachable: 'പ്രാദേശിക വിരലടയാള സെൻസർ സേവനം ലഭ്യമല്ല.',
    errFpSimulationFailed: 'വിരലടയാള സിമുലേഷൻ പരാജയപ്പെട്ടു.',

    verifyingSession: 'സജീവ ഹാജർ സെഷൻ പരിശോധിക്കുന്നു...',
    attendanceMarkedBadge: 'ഹാജർ രേഖപ്പെടുത്തി',
    welcomePrefix: 'സ്വാഗതം,',
    employeeIdLabel: 'ജീവനക്കാരൻ നമ്പർ:',
    checkedInAtLabel: 'പ്രവേശന സമയം:',
    faceShort: 'മുഖം',
    fingerShort: 'വിരലടയാളം',
    cancelSwitchUser: 'റദ്ദാക്കുക / ഉപയോക്താവിനെ മാറ്റുക',
    smileEngineLabel: 'പുഞ്ചിരി വിശകലന സംവിധാനം',
    liveSmileScanTitle: 'തത്സമയ സ്മൈൽ സ്കോർ സ്കാൻ',
    smileScoreSuffix: 'സ്മൈൽ സ്കോർ',
    smileCaptureHint: 'സ്വാഭാവികമായി പുഞ്ചിരിച്ച് "സ്മൈൽ സ്കോർ എടുക്കുക" അമർത്തുക',
    measuringSmile: 'സ്മൈൽ സ്കോർ കണക്കാക്കുന്നു...',
    detectedMoodLabel: 'കണ്ടെത്തിയ മാനസികാവസ്ഥ',
    smileScoreLabel: 'സ്മൈൽ സ്കോർ',
    readySmileTitle: 'പുഞ്ചിരി പരിശോധനയ്ക്ക് തയ്യാർ',
    readySmileDesc: 'ഉടനടി സ്മൈൽ സ്കോറിനായി ക്യാമറ തുടങ്ങുക അല്ലെങ്കിൽ വലതുവശത്ത് മാനസികാവസ്ഥ തിരഞ്ഞെടുക്കുക.',
    openingCamera: 'ക്യാമറ തുറക്കുന്നു...',
    cameraUnavailableMoodHint: 'ക്യാമറ ലഭ്യമല്ല. ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യുക അല്ലെങ്കിൽ മാനസികാവസ്ഥ തിരഞ്ഞെടുക്കുക.',
    startSmileCamera: 'സ്മൈൽ ക്യാമറ തുടങ്ങുക',
    captureSmileScore: 'സ്മൈൽ സ്കോർ എടുക്കുക',
    retakeScan: 'വീണ്ടും സ്കാൻ ചെയ്യുക',
    selfCheckInLabel: 'സ്വയം പരിശോധന',
    howFeelingHeading: 'ഇന്ന് നിങ്ങൾക്ക് എങ്ങനെ തോന്നുന്നു?',
    howFeelingSubheading: 'നിങ്ങളുടെ ഷിഫ്റ്റ് തുടക്കത്തിലെ മാനസികാവസ്ഥ തിരഞ്ഞെടുക്കുക.',
    shiftNoteLabel: 'ഷിഫ്റ്റ് കുറിപ്പ് (ഐച്ഛികം)',
    shiftNotePlaceholder: 'സൂപ്പർവൈസറുമായോ മാനവവിഭവശേഷി വിഭാഗവുമായോ പങ്കുവയ്ക്കാൻ എന്തെങ്കിലും ഉണ്ടോ?',
    recordingMood: 'മാനസികാവസ്ഥ രേഖപ്പെടുത്തുന്നു...',
    submitMoodFinish: 'സമർപ്പിച്ച് പൂർത്തിയാക്കുക',
    moodHappy: 'സന്തോഷം',
    moodHappySub: 'ഉന്മേഷവും പ്രസന്നതയും',
    moodNeutral: 'സാധാരണം',
    moodNeutralSub: 'ശാന്തവും സ്ഥിരതയും',
    moodSurprised: 'ഉത്സാഹം / ജാഗ്രത',
    moodSurprisedSub: 'സജീവവും ശ്രദ്ധയോടെയും',
    moodTired: 'ക്ഷീണം',
    moodTiredSub: 'ഇന്ന് ഉന്മേഷം കുറവാണ്',
    moodStressed: 'സമ്മർദ്ദം',
    moodStressedSub: 'ജോലിഭാരം തോന്നുന്നു',
    moodSad: 'ദുഃഖം',
    moodAngry: 'കോപം',

    returningToLogin: 'ബയോമെട്രിക് ലോഗിൻ പേജിലേക്ക് മടങ്ങുന്നു...',
    checkinMoodRecordedBadge: 'ഹാജരും മാനസികാവസ്ഥയും രേഖപ്പെടുത്തി',
    thankYouPrefix: 'നന്ദി,',
    haveGreatShift: 'ഇന്നത്തെ ജോലി സുരക്ഷിതവും സന്തോഷകരവുമാകട്ടെ.',
    todayCheckinsLabel: 'ഇന്നത്തെ ഹാജർ എണ്ണം:',
    attendanceMarkedTitle: 'ഹാജർ രേഖപ്പെടുത്തി',
    smileScoreRecordedTitle: 'സ്മൈൽ സ്കോർ രേഖപ്പെടുത്തി',
    recordedFallback: 'രേഖപ്പെടുത്തി',
    moodLabel: 'മാനസികാവസ്ഥ:',
    autoResetLabel: 'സ്വയം പുനഃസജ്ജീകരണം',
    returningInPrefix: 'ലോഗിൻ സ്ക്രീനിലേക്ക് മടങ്ങുന്നു:',
    secondsSingular: 'സെക്കൻഡ്',
    secondsPlural: 'സെക്കൻഡുകൾ',
    secondsUnitShort: 'സെ',
    doneNextEmployee: 'പൂർത്തിയായി / അടുത്ത ജീവനക്കാരൻ',

    errNetworkTimeout: 'സമയം കഴിഞ്ഞു. യൂസർ സെർവർ പ്രവർത്തിക്കുന്നുണ്ടോ എന്ന് പരിശോധിക്കുക.',
    errBackendUnreachable: 'യൂസർ ബാക്കെൻഡുമായി ബന്ധപ്പെടാൻ കഴിഞ്ഞില്ല.',
    errFaceNotRecognized: 'മുഖം തിരിച്ചറിയാനായില്ല. വ്യക്തമായി നോക്കി വീണ്ടും ശ്രമിക്കുക.',
    errFpNotRecognized: 'വിരലടയാളം തിരിച്ചറിയാനായില്ല. സെൻസറിൽ ഉറപ്പിച്ചു വച്ച് വീണ്ടും ശ്രമിക്കുക.',
    errBiometricMismatch: 'ബയോമെട്രിക് പൊരുത്തക്കേട്: മുഖവും വിരലടയാളവും വ്യത്യസ്ത ജീവനക്കാരുടേതാണ്.',
    errNoEnrolledFaces: 'സജീവ ജീവനക്കാർക്കായി മുഖം രജിസ്റ്റർ ചെയ്തിട്ടില്ല.',
    errNoEnrolledFingers: 'സജീവ ജീവനക്കാർക്കായി വിരലടയാളം രജിസ്റ്റർ ചെയ്തിട്ടില്ല.',
    errSessionExpired: 'സെഷൻ സമയം അവസാനിച്ചു. ദയവായി വീണ്ടും ബയോമെട്രിക് ലോഗിൻ ചെയ്യുക.',
    errGenericBiometric: 'ബയോമെട്രിക് പരിശോധന പരാജയപ്പെട്ടു. വീണ്ടും ശ്രമിക്കുക.',
    errGenericEmotion: 'മാനസികാവസ്ഥ രേഖപ്പെടുത്തുന്നതിൽ പരാജയപ്പെട്ടു.',
  },

  te: {
    languageLabel: 'భాష',
    brandTitle: 'స్మైల్ స్కోర్ కియోస్క్',
    brandSubtitle: 'స్పర్శరహిత హాజరు మరియు ఉద్యోగి శ్రేయస్సు నమోదు',
    terminalBadge: 'టెర్మినల్ 01',
    step1Label: 'బయోమెట్రిక్ లాగిన్',
    step2Label: 'మనస్థితి మరియు చిరునవ్వు',
    step3Label: 'పూర్తయింది',

    loginBadge: 'ద్వంద్వ బయోమెట్రిక్ హాజరు నమోదు',
    loginHeading: 'హాజరు నమోదు చేయడానికి ముఖం మరియు వేలిముద్రను స్కాన్ చేయండి',
    loginSubheading:
      'పాస్‌వర్డ్ అవసరం లేదు. హాజరు నమోదు చేసి స్మైల్ స్కోర్ పరిశీలనకు వెళ్ళడానికి రెండు బయోమెట్రిక్ స్కాన్‌లను పూర్తి చేయండి.',
    verifyAndLogin: 'నిర్ధారించి హాజరు నమోదు చేయండి',
    verifyingBiometrics: 'బయోమెట్రిక్స్ పరిశీలిస్తున్నాము...',
    completeBothSteps: 'లాగిన్ కోసం దశ 1 మరియు దశ 2 పూర్తి చేయండి',
    startOver: 'మళ్ళీ ప్రారంభించండి',
    resetScans: 'స్కాన్‌లను రీసెట్ చేయండి',
    footerText: 'స్మైల్ స్కోర్ ఉద్యోగి టెర్మినల్ • సురక్షిత హాజరు వ్యవస్థ',

    step1Of2: 'దశ 1 / 2',
    faceScanTitle: 'ముఖం స్కాన్',
    statusCaptured: 'నమోదైంది',
    statusCameraActive: 'కెమెరా సిద్ధం',
    statusPending: 'పెండింగ్',
    alignFaceHint: 'వృత్తం మధ్యలో ముఖాన్ని నేరుగా ఉంచండి',
    faceFrameReady: 'ముఖ చిత్రం సిద్ధంగా ఉంది',
    cameraReadyTitle: 'కెమెరా సిద్ధం',
    cameraReadyDesc: 'మీ ముఖాన్ని తీయడానికి "కెమెరా ప్రారంభించు" నొక్కి నేరుగా చూడండి.',
    requestingCamera: 'కెమెరా అనుమతి కోరుతున్నాము...',
    startCamera: 'కెమెరా ప్రారంభించు',
    captureFace: 'ముఖం క్యాప్చర్ చేయి',
    retakeFace: 'మళ్ళీ ఫోటో తీయి',
    upload: 'అప్‌లోడ్',
    errCameraApiUnavailable: 'ఈ బ్రౌజర్‌లో కెమెరా అందుబాటులో లేదు. ఫోటో అప్‌లోడ్ చేయవచ్చు.',
    errCameraPermissionDenied: 'కెమెరా అనుమతి నిరాకరించబడింది. అనుమతించండి లేదా ఫోటో అప్‌లోడ్ చేయండి.',
    errNoWebcam: 'కెమెరా కనుగొనబడలేదు. మీరు ముఖ చిత్రాన్ని అప్‌లోడ్ చేయవచ్చు.',
    errUnableToStartCamera: 'కెమెరాను ప్రారంభించలేకపోయాము.',
    errTooDark: 'వెలుతురు చాలా తక్కువగా ఉంది. వెలుతురు ఉన్న చోట మళ్ళీ ప్రయత్నించండి.',
    errOverexposed: 'వెలుతురు చాలా ఎక్కువగా ఉంది. సరిచేసి మళ్ళీ ప్రయత్నించండి.',

    step2Of2: 'దశ 2 / 2',
    fingerprintScanTitle: 'వేలిముద్ర స్కాన్',
    statusLocked: 'లాక్ చేయబడింది',
    statusReady: 'సిద్ధం',
    completeStep1First: 'ముందుగా దశ 1 పూర్తి చేయండి',
    completeStep1Desc: 'వేలిముద్ర సెన్సార్ తెరవడానికి ఎడమవైపు ముఖాన్ని క్యాప్చర్ చేయండి.',
    readingSensor: 'వేలిముద్ర సెన్సార్ చదువుతోంది...',
    sensorReady: 'సెన్సార్ సిద్ధం',
    sensorReadyDesc: 'నమోదు చేసిన వేలిని సెన్సార్‌పై గట్టిగా ఉంచండి లేదా స్కాన్ అప్‌లోడ్ చేయండి.',
    scanSensor: 'వేలిముద్ర సెన్సార్ స్కాన్',
    rescanFingerprint: 'మళ్ళీ వేలిముద్ర తీయి',
    sensorBridgeLabel: 'సెన్సార్ చిరునామా:',
    devSeedPlaceholder: 'పరీక్ష ఉద్యోగి సంఖ్య (ఉదా. 00064164)',
    simulate: 'సిమ్యులేట్',
    sourceUsbScanner: 'ఆప్టికల్ వేలిముద్ర స్కానర్',
    sourceUploadedScan: 'అప్‌లోడ్ చేసిన స్కాన్',
    sourceSimulatedScan: 'సిమ్యులేటెడ్ వేలిముద్ర స్కాన్',
    errEmptyScannerPayload: 'స్కానర్ నుండి ఖాళీ డేటా వచ్చింది.',
    errUsbBridgeUnreachable: 'స్థానిక వేలిముద్ర సెన్సార్ సేవ అందుబాటులో లేదు.',
    errFpSimulationFailed: 'వేలిముద్ర సిమ్యులేషన్ విఫలమైంది.',

    verifyingSession: 'హాజరు సెషన్ పరిశీలిస్తున్నాము...',
    attendanceMarkedBadge: 'హాజరు నమోదైంది',
    welcomePrefix: 'స్వాగతం,',
    employeeIdLabel: 'ఉద్యోగి సంఖ్య:',
    checkedInAtLabel: 'ప్రవేశ సమయం:',
    faceShort: 'ముఖం',
    fingerShort: 'వేలిముద్ర',
    cancelSwitchUser: 'రద్దు / వినియోగదారుని మార్చు',
    smileEngineLabel: 'చిరునవ్వు విశ్లేషణ యంత్రం',
    liveSmileScanTitle: 'ప్రత్యక్ష స్మైల్ స్కోర్ స్కాన్',
    smileScoreSuffix: 'స్మైల్ స్కోర్',
    smileCaptureHint: 'సహజంగా నవ్వి "స్మైల్ స్కోర్ తీసుకో" నొక్కండి',
    measuringSmile: 'స్మైల్ స్కోర్ లెక్కిస్తోంది...',
    detectedMoodLabel: 'గుర్తించిన మనస్థితి',
    smileScoreLabel: 'స్మైల్ స్కోర్',
    readySmileTitle: 'చిరునవ్వు పరిశీలనకు సిద్ధం',
    readySmileDesc: 'వెంటనే స్మైల్ స్కోర్ కోసం కెమెరా ప్రారంభించండి లేదా కుడివైపు మీ మనస్థితిని ఎంచుకోండి.',
    openingCamera: 'కెమెరా తెరుచుకుంటోంది...',
    cameraUnavailableMoodHint: 'కెమెరా అందుబాటులో లేదు. ఫోటో అప్‌లోడ్ చేయండి లేదా మనస్థితి ఎంచుకోండి.',
    startSmileCamera: 'స్మైల్ కెమెరా ప్రారంభించు',
    captureSmileScore: 'స్మైల్ స్కోర్ తీసుకో',
    retakeScan: 'మళ్ళీ స్కాన్ చేయి',
    selfCheckInLabel: 'స్వీయ పరిశీలన',
    howFeelingHeading: 'ఈరోజు మీరు ఎలా భావిస్తున్నారు?',
    howFeelingSubheading: 'మీ షిఫ్ట్ ప్రారంభ మనస్థితిని నిర్ధారించండి లేదా ఎంచుకోండి.',
    shiftNoteLabel: 'షిఫ్ట్ గమనిక (ఐచ్ఛికం)',
    shiftNotePlaceholder: 'మీ సూపర్‌వైజర్ లేదా మానవ వనరుల విభాగంతో ఏదైనా పంచుకోవాలనుకుంటున్నారా?',
    recordingMood: 'మనస్థితి నమోదవుతోంది...',
    submitMoodFinish: 'సమర్పించి పూర్తి చేయి',
    moodHappy: 'సంతోషం',
    moodHappySub: 'ఉత్సాహంగా మరియు ఆనందంగా',
    moodNeutral: 'సాధారణం',
    moodNeutralSub: 'శాంతంగా మరియు స్థిరంగా',
    moodSurprised: 'ఆశ్చర్యం / చురుకు',
    moodSurprisedSub: 'అప్రమత్తంగా మరియు చురుకుగా',
    moodTired: 'అలసట',
    moodTiredSub: 'ఈరోజు శక్తి తక్కువగా ఉంది',
    moodStressed: 'ఒత్తిడి',
    moodStressedSub: 'పని ఒత్తిడిగా అనిపిస్తోంది',
    moodSad: 'విచారం',
    moodAngry: 'కోపం',

    returningToLogin: 'బయోమెట్రిక్ లాగిన్‌కు తిరిగి వెళ్తోంది...',
    checkinMoodRecordedBadge: 'హాజరు మరియు మనస్థితి నమోదయ్యాయి',
    thankYouPrefix: 'ధన్యవాదాలు,',
    haveGreatShift: 'ఈరోజు మీ షిఫ్ట్ సురక్షితంగా మరియు ఆనందంగా సాగాలని కోరుకుంటున్నాము.',
    todayCheckinsLabel: 'ఈరోజు హాజర్లు:',
    attendanceMarkedTitle: 'హాజరు నమోదైంది',
    smileScoreRecordedTitle: 'స్మైల్ స్కోర్ నమోదైంది',
    recordedFallback: 'నమోదైంది',
    moodLabel: 'మనస్థితి:',
    autoResetLabel: 'స్వయంచాలక రీసెట్',
    returningInPrefix: 'లాగిన్ స్క్రీన్‌కు తిరిగి వెళ్లే సమయం:',
    secondsSingular: 'సెకను',
    secondsPlural: 'సెకన్లు',
    secondsUnitShort: 'సె',
    doneNextEmployee: 'పూర్తయింది / తదుపరి ఉద్యోగి',

    errNetworkTimeout: 'అభ్యర్థన సమయం ముగిసింది. యూజర్ సర్వర్ నడుస్తుందో లేదో చూడండి.',
    errBackendUnreachable: 'యూజర్ బ్యాకెండ్‌ను చేరుకోలేకపోయాము.',
    errFaceNotRecognized: 'ముఖం గుర్తించబడలేదు. స్పష్టంగా చూసి మళ్ళీ ప్రయత్నించండి.',
    errFpNotRecognized: 'వేలిముద్ర గుర్తించబడలేదు. సెన్సార్‌పై గట్టిగా ఉంచి మళ్ళీ స్కాన్ చేయండి.',
    errBiometricMismatch: 'బయోమెట్రిక్ తేడా: ముఖం మరియు వేలిముద్ర వేర్వేరు ఉద్యోగులకు చెందినవి.',
    errNoEnrolledFaces: 'సక్రియ ఉద్యోగులకు ముఖ నమోదులు కనుగొనబడలేదు.',
    errNoEnrolledFingers: 'సక్రియ ఉద్యోగులకు వేలిముద్ర నమోదులు కనుగొనబడలేదు.',
    errSessionExpired: 'సెషన్ గడువు ముగిసింది. దయచేసి మళ్ళీ బయోమెట్రిక్ లాగిన్ చేయండి.',
    errGenericBiometric: 'బయోమెట్రిక్ నిర్ధారణ విఫలమైంది. మళ్ళీ ప్రయత్నించండి.',
    errGenericEmotion: 'మనస్థితి నమోదు చేయడంలో విఫలమైంది.',
  },

  kn: {
    languageLabel: 'ಭಾಷೆ',
    brandTitle: 'ಸ್ಮೈಲ್ ಸ್ಕೋರ್ ಕಿಯೋಸ್ಕ್',
    brandSubtitle: 'ಸ್ಪರ್ಶರಹಿತ ಹಾಜರಾತಿ ಮತ್ತು ಉದ್ಯೋಗಿ ಕ್ಷೇಮ ಪರಿಶೀಲನೆ',
    terminalBadge: 'ಟರ್ಮಿನಲ್ 01',
    step1Label: 'ಬಯೋಮೆಟ್ರಿಕ್ ಲಾಗಿನ್',
    step2Label: 'ಮನಸ್ಥಿತಿ ಮತ್ತು ನಗು',
    step3Label: 'ಮುಗಿಯಿತು',

    loginBadge: 'ದ್ವಿ-ಹಂತದ ಬಯೋಮೆಟ್ರಿಕ್ ಹಾಜರಾತಿ',
    loginHeading: 'ಹಾಜರಾತಿ ದಾಖಲಿಸಲು ಮುಖ ಮತ್ತು ಬೆರಳಚ್ಚು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ',
    loginSubheading:
      'ಪಾಸ್‌ವರ್ಡ್ ಅಗತ್ಯವಿಲ್ಲ. ಹಾಜರಾತಿ ದಾಖಲಿಸಲು ಮತ್ತು ಸ್ಮೈಲ್ ಸ್ಕೋರ್ ಪರಿಶೀಲನೆಗೆ ಎರಡೂ ಬಯೋಮೆಟ್ರಿಕ್ ಸ್ಕ್ಯಾನ್‌ಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.',
    verifyAndLogin: 'ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಹಾಜರಾತಿ ದಾಖಲಿಸಿ',
    verifyingBiometrics: 'ಬಯೋಮೆಟ್ರಿಕ್ಸ್ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...',
    completeBothSteps: 'ಲಾಗಿನ್‌ಗಾಗಿ ಹಂತ 1 ಮತ್ತು ಹಂತ 2 ಪೂರ್ಣಗೊಳಿಸಿ',
    startOver: 'ಮತ್ತೆ ಪ್ರಾರಂಭಿಸಿ',
    resetScans: 'ಸ್ಕ್ಯಾನ್‌ಗಳನ್ನು ಮರುಹೊಂದಿಸಿ',
    footerText: 'ಸ್ಮೈಲ್ ಸ್ಕೋರ್ ಉದ್ಯೋಗಿ ಟರ್ಮಿನಲ್ • ಸುರಕ್ಷಿತ ಹಾಜರಾತಿ ವ್ಯವಸ್ಥೆ',

    step1Of2: 'ಹಂತ 1 / 2',
    faceScanTitle: 'ಮುಖ ಸ್ಕ್ಯಾನ್',
    statusCaptured: 'ಸೆರೆಹಿಡಿಯಲಾಗಿದೆ',
    statusCameraActive: 'ಕ್ಯಾಮೆರಾ ಸಕ್ರಿಯ',
    statusPending: 'ಬಾಕಿ ಇದೆ',
    alignFaceHint: 'ವೃತ್ತದ ಒಳಗೆ ಮುಖವನ್ನು ನೇರವಾಗಿ ಇರಿಸಿ',
    faceFrameReady: 'ಮುಖದ ಚಿತ್ರ ಸಿದ್ಧವಾಗಿದೆ',
    cameraReadyTitle: 'ಕ್ಯಾಮೆರಾ ಸಿದ್ಧ',
    cameraReadyDesc: 'ಮುಖವನ್ನು ಸೆರೆಹಿಡಿಯಲು "ಕ್ಯಾಮೆರಾ ಪ್ರಾರಂಭಿಸಿ" ಒತ್ತಿ ನೇರವಾಗಿ ನೋಡಿ.',
    requestingCamera: 'ಕ್ಯಾಮೆರಾ ಅನುಮತಿ ಕೋರಲಾಗುತ್ತಿದೆ...',
    startCamera: 'ಕ್ಯಾಮೆರಾ ಪ್ರಾರಂಭಿಸಿ',
    captureFace: 'ಮುಖ ಸೆರೆಹಿಡಿಯಿರಿ',
    retakeFace: 'ಮತ್ತೆ ಫೋಟೋ ತೆಗೆಯಿರಿ',
    upload: 'ಅಪ್‌ಲೋಡ್',
    errCameraApiUnavailable: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಕ್ಯಾಮೆರಾ ಲಭ್ಯವಿಲ್ಲ. ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಬಹುದು.',
    errCameraPermissionDenied: 'ಕ್ಯಾಮೆರಾ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ಅನುಮತಿ ನೀಡಿ ಅಥವಾ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.',
    errNoWebcam: 'ಕ್ಯಾಮೆರಾ ಕಂಡುಬಂದಿಲ್ಲ. ಮುಖದ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಬಹುದು.',
    errUnableToStartCamera: 'ಕ್ಯಾಮೆರಾ ಪ್ರಾರಂಭಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
    errTooDark: 'ಬೆಳಕು ತುಂಬಾ ಕಡಿಮೆ ಇದೆ. ಬೆಳಕಿರುವ ಕಡೆಗೆ ಹೋಗಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    errOverexposed: 'ಬೆಳಕು ತುಂಬಾ ಹೆಚ್ಚಾಗಿದೆ. ಸರಿಹೊಂದಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',

    step2Of2: 'ಹಂತ 2 / 2',
    fingerprintScanTitle: 'ಬೆರಳಚ್ಚು ಸ್ಕ್ಯಾನ್',
    statusLocked: 'ಲಾಕ್ ಆಗಿದೆ',
    statusReady: 'ಸಿದ್ಧ',
    completeStep1First: 'ಮೊದಲು ಹಂತ 1 ಪೂರ್ಣಗೊಳಿಸಿ',
    completeStep1Desc: 'ಬೆರಳಚ್ಚು ಸೆನ್ಸಾರ್ ತೆರೆಯಲು ಎಡಭಾಗದಲ್ಲಿ ಮುಖವನ್ನು ಸೆರೆಹಿಡಿಯಿರಿ.',
    readingSensor: 'ಬೆರಳಚ್ಚು ಸೆನ್ಸಾರ್ ಓದುತ್ತಿದೆ...',
    sensorReady: 'ಸೆನ್ಸಾರ್ ಸಿದ್ಧ',
    sensorReadyDesc: 'ನೋಂದಾಯಿತ ಬೆರಳನ್ನು ಸೆನ್ಸಾರ್ ಮೇಲೆ ದೃಢವಾಗಿ ಇರಿಸಿ ಅಥವಾ ಸ್ಕ್ಯಾನ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.',
    scanSensor: 'ಬೆರಳಚ್ಚು ಸೆನ್ಸಾರ್ ಸ್ಕ್ಯಾನ್',
    rescanFingerprint: 'ಮತ್ತೆ ಬೆರಳಚ್ಚು ತೆಗೆಯಿರಿ',
    sensorBridgeLabel: 'ಸೆನ್ಸಾರ್ ಸಂಪರ್ಕ:',
    devSeedPlaceholder: 'ಪರೀಕ್ಷಾ ಉದ್ಯೋಗಿ ಸಂಖ್ಯೆ (ಉದಾ. 00064164)',
    simulate: 'ಸಿಮ್ಯುಲೇಟ್',
    sourceUsbScanner: 'ಆಪ್ಟಿಕಲ್ ಬೆರಳಚ್ಚು ಸ್ಕ್ಯಾನರ್',
    sourceUploadedScan: 'ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ಸ್ಕ್ಯಾನ್',
    sourceSimulatedScan: 'ಸಿಮ್ಯುಲೇಟೆಡ್ ಬೆರಳಚ್ಚು ಸ್ಕ್ಯಾನ್',
    errEmptyScannerPayload: 'ಸ್ಕ್ಯಾನರ್‌ನಿಂದ ಖಾಲಿ ಮಾಹಿತಿ ಬಂದಿದೆ.',
    errUsbBridgeUnreachable: 'ಸ್ಥಳೀಯ ಬೆರಳಚ್ಚು ಸೆನ್ಸಾರ್ ಸೇವೆ ಲಭ್ಯವಿಲ್ಲ.',
    errFpSimulationFailed: 'ಬೆರಳಚ್ಚು ಸಿಮ್ಯುಲೇಶನ್ ವಿಫಲವಾಗಿದೆ.',

    verifyingSession: 'ಸಕ್ರಿಯ ಹಾಜರಾತಿ ಸೆಷನ್ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...',
    attendanceMarkedBadge: 'ಹಾಜರಾತಿ ದಾಖಲಾಗಿದೆ',
    welcomePrefix: 'ಸ್ವಾಗತ,',
    employeeIdLabel: 'ಉದ್ಯೋಗಿ ಸಂಖ್ಯೆ:',
    checkedInAtLabel: 'ಪ್ರವೇಶ ಸಮಯ:',
    faceShort: 'ಮುಖ',
    fingerShort: 'ಬೆರಳಚ್ಚು',
    cancelSwitchUser: 'ರದ್ದು / ಬಳಕೆದಾರ ಬದಲಿಸಿ',
    smileEngineLabel: 'ನಗು ವಿಶ್ಲೇಷಣೆ ವ್ಯವಸ್ಥೆ',
    liveSmileScanTitle: 'ನೇರ ಸ್ಮೈಲ್ ಸ್ಕೋರ್ ಸ್ಕ್ಯಾನ್',
    smileScoreSuffix: 'ಸ್ಮೈಲ್ ಸ್ಕೋರ್',
    smileCaptureHint: 'ಸಹಜವಾಗಿ ನಗುತ್ತಾ "ಸ್ಮೈಲ್ ಸ್ಕೋರ್ ತೆಗೆಯಿರಿ" ಒತ್ತಿರಿ',
    measuringSmile: 'ಸ್ಮೈಲ್ ಸ್ಕೋರ್ ಅಳೆಯಲಾಗುತ್ತಿದೆ...',
    detectedMoodLabel: 'ಗುರುತಿಸಿದ ಮನಸ್ಥಿತಿ',
    smileScoreLabel: 'ಸ್ಮೈಲ್ ಸ್ಕೋರ್',
    readySmileTitle: 'ನಗು ಪರಿಶೀಲನೆಗೆ ಸಿದ್ಧ',
    readySmileDesc: 'ತಕ್ಷಣದ ಸ್ಮೈಲ್ ಸ್ಕೋರ್‌ಗಾಗಿ ಕ್ಯಾಮೆರಾ ಪ್ರಾರಂಭಿಸಿ ಅಥವಾ ಬಲಭಾಗದಲ್ಲಿ ನಿಮ್ಮ ಮನಸ್ಥಿತಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
    openingCamera: 'ಕ್ಯಾಮೆರಾ ತೆರೆಯುತ್ತಿದೆ...',
    cameraUnavailableMoodHint: 'ಕ್ಯಾಮೆರಾ ಲಭ್ಯವಿಲ್ಲ. ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ಮನಸ್ಥಿತಿ ಆಯ್ಕೆಮಾಡಿ.',
    startSmileCamera: 'ಸ್ಮೈಲ್ ಕ್ಯಾಮೆರಾ ಪ್ರಾರಂಭಿಸಿ',
    captureSmileScore: 'ಸ್ಮೈಲ್ ಸ್ಕೋರ್ ತೆಗೆಯಿರಿ',
    retakeScan: 'ಮತ್ತೆ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ',
    selfCheckInLabel: 'ಸ್ವಯಂ ಪರಿಶೀಲನೆ',
    howFeelingHeading: 'ಇಂದು ನಿಮಗೆ ಹೇಗೆ ಅನಿಸುತ್ತಿದೆ?',
    howFeelingSubheading: 'ನಿಮ್ಮ ಪಾಳಿಯ ಆರಂಭದ ಮನಸ್ಥಿತಿಯನ್ನು ದೃಢೀಕರಿಸಿ ಅಥವಾ ಆಯ್ಕೆಮಾಡಿ.',
    shiftNoteLabel: 'ಪಾಳಿ ಟಿಪ್ಪಣಿ (ಐಚ್ಛಿಕ)',
    shiftNotePlaceholder: 'ನಿಮ್ಮ ಮೇಲ್ವಿಚಾರಕರು ಅಥವಾ ಮಾನವ ಸಂಪನ್ಮೂಲ ವಿಭಾಗದೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳಲು ಏನಾದರೂ ಇದೆಯೇ?',
    recordingMood: 'ಮನಸ್ಥಿತಿ ದಾಖಲಾಗುತ್ತಿದೆ...',
    submitMoodFinish: 'ಸಲ್ಲಿಸಿ ಮತ್ತು ಮುಗಿಸಿ',
    moodHappy: 'ಸಂತೋಷ',
    moodHappySub: 'ಉತ್ಸಾಹದಿಂದ ಮತ್ತು ಚೈತನ್ಯದಿಂದ',
    moodNeutral: 'ಸಾಮಾನ್ಯ',
    moodNeutralSub: 'ಶಾಂತ ಮತ್ತು ಸ್ಥಿರ',
    moodSurprised: 'ಆಶ್ಚರ್ಯ / ಜಾಗೃತ',
    moodSurprisedSub: 'ಚುರುಕಾಗಿ ಮತ್ತು ಸಕ್ರಿಯವಾಗಿ',
    moodTired: 'ಆಯಾಸ',
    moodTiredSub: 'ಇಂದು ಶಕ್ತಿ ಕಡಿಮೆ ಇದೆ',
    moodStressed: 'ಒತ್ತಡ',
    moodStressedSub: 'ಒತ್ತಡದ ಅನುಭವ',
    moodSad: 'ದುಃಖ',
    moodAngry: 'ಕೋಪ',

    returningToLogin: 'ಬಯೋಮೆಟ್ರಿಕ್ ಲಾಗಿನ್‌ಗೆ ಹಿಂತಿರುಗುತ್ತಿದೆ...',
    checkinMoodRecordedBadge: 'ಹಾಜರಾತಿ ಮತ್ತು ಮನಸ್ಥಿತಿ ದಾಖಲಾಗಿದೆ',
    thankYouPrefix: 'ಧನ್ಯವಾದಗಳು,',
    haveGreatShift: 'ಇಂದಿನ ನಿಮ್ಮ ಪಾಳಿ ಸುರಕ್ಷಿತ ಮತ್ತು ಸಂತೋಷಕರವಾಗಿರಲಿ.',
    todayCheckinsLabel: 'ಇಂದಿನ ಹಾಜರಾತಿಗಳು:',
    attendanceMarkedTitle: 'ಹಾಜರಾತಿ ದಾಖಲಾಗಿದೆ',
    smileScoreRecordedTitle: 'ಸ್ಮೈಲ್ ಸ್ಕೋರ್ ದಾಖಲಾಗಿದೆ',
    recordedFallback: 'ದಾಖಲಾಗಿದೆ',
    moodLabel: 'ಮನಸ್ಥಿತಿ:',
    autoResetLabel: 'ಸ್ವಯಂ ಮರುಹೊಂದಿಕೆ',
    returningInPrefix: 'ಲಾಗಿನ್ ಪರದೆಗೆ ಹಿಂತಿರುಗುವ ಸಮಯ:',
    secondsSingular: 'ಸೆಕೆಂಡ್',
    secondsPlural: 'ಸೆಕೆಂಡುಗಳು',
    secondsUnitShort: 'ಸೆ',
    doneNextEmployee: 'ಮುಗಿಯಿತು / ಮುಂದಿನ ಉದ್ಯೋಗಿ',

    errNetworkTimeout: 'ವಿನಂತಿಯ ಸಮಯ ಮೀರಿದೆ. ಬಳಕೆದಾರ ಸರ್ವರ್ ಚಾಲನೆಯಲ್ಲಿದೆಯೇ ಪರಿಶೀಲಿಸಿ.',
    errBackendUnreachable: 'ಬಳಕೆದಾರ ಬ್ಯಾಕೆಂಡ್ ಅನ್ನು ತಲುಪಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
    errFaceNotRecognized: 'ಮುಖ ಗುರುತಿಸಲಾಗಲಿಲ್ಲ. ಸ್ಪಷ್ಟವಾಗಿ ನೋಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    errFpNotRecognized: 'ಬೆರಳಚ್ಚು ಗುರುತಿಸಲಾಗಲಿಲ್ಲ. ಸೆನ್ಸಾರ್ ಮೇಲೆ ದೃಢವಾಗಿ ಇರಿಸಿ ಮತ್ತೆ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ.',
    errBiometricMismatch: 'ಬಯೋಮೆಟ್ರಿಕ್ ಹೊಂದಾಣಿಕೆ ಇಲ್ಲ: ಮುಖ ಮತ್ತು ಬೆರಳಚ್ಚು ಬೇರೆ ಬೇರೆ ಉದ್ಯೋಗಿಗಳಿಗೆ ಸೇರಿವೆ.',
    errNoEnrolledFaces: 'ಸಕ್ರಿಯ ಉದ್ಯೋಗಿಗಳಿಗೆ ಯಾವುದೇ ಮುಖ ನೋಂದಣಿ ಕಂಡುಬಂದಿಲ್ಲ.',
    errNoEnrolledFingers: 'ಸಕ್ರಿಯ ಉದ್ಯೋಗಿಗಳಿಗೆ ಯಾವುದೇ ಬೆರಳಚ್ಚು ನೋಂದಣಿ ಕಂಡುಬಂದಿಲ್ಲ.',
    errSessionExpired: 'ಸೆಷನ್ ಅವಧಿ ಮುಗಿದಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಬಯೋಮೆಟ್ರಿಕ್ ಲಾಗಿನ್ ಮಾಡಿ.',
    errGenericBiometric: 'ಬಯೋಮೆಟ್ರಿಕ್ ಪರಿಶೀಲನೆ ವಿಫಲವಾಗಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    errGenericEmotion: 'ಮನಸ್ಥಿತಿಯನ್ನು ದಾಖಲಿಸಲು ವಿಫಲವಾಗಿದೆ.',
  },
};

export function translateEmotionName(emotion: string, t: TranslationStrings): string {
  const key = emotion.trim().toLowerCase();
  switch (key) {
    case 'happy':
      return t.moodHappy;
    case 'neutral':
      return t.moodNeutral;
    case 'surprised':
      return t.moodSurprised;
    case 'tired':
      return t.moodTired;
    case 'stressed':
      return t.moodStressed;
    case 'sad':
      return t.moodSad;
    case 'angry':
      return t.moodAngry;
    default:
      return t.moodNeutral;
  }
}

export function translateBackendError(rawMessage: string, t: TranslationStrings, fallback: string): string {
  const lower = rawMessage.toLowerCase();
  if (lower.includes('timed out')) return t.errNetworkTimeout;
  if (lower.includes('cannot reach') || lower.includes('failed to fetch')) return t.errBackendUnreachable;
  if (lower.includes('biometric mismatch')) return t.errBiometricMismatch;
  if (lower.includes('no enrolled face')) return t.errNoEnrolledFaces;
  if (lower.includes('no enrolled fingerprint')) return t.errNoEnrolledFingers;
  if (lower.includes('face not recognized')) return t.errFaceNotRecognized;
  if (lower.includes('fingerprint not recognized')) return t.errFpNotRecognized;
  if (lower.includes('expired') || lower.includes('session')) return t.errSessionExpired;
  return fallback;
}
