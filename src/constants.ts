/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface StatusItem {
  id: string;
  english: string;
  nepali: string;
  category: string;
}

export const INITIAL_STATUSES: StatusItem[] = [
  {
    id: '1',
    english: "Don't let yesterday take up too much of today.",
    nepali: "हिजोले आजको धेरै समय लिन नदिनुहोस्।",
    category: "✨ Life"
  },
  {
    id: '2',
    english: "If you are working on something that you really care about, you don’t have to be pushed. The vision pulls you.",
    nepali: "यदि तपाईं साच्चै मन पर्ने कुरामा काम गर्दै हुनुहुन्छ भने, तपाईंलाई कसैले धकेल्नु पर्दैन। लक्ष्यले नै तपाईंलाई आकर्षित गर्छ।",
    category: "💪 Success"
  },
  {
    id: '3',
    english: "Failure will never overtake me if my determination to succeed is strong enough.",
    nepali: "यदि मेरो सफल हुने संकल्प पर्याप्त बलियो छ भने असफलताले मलाई कहिल्यै हराउन सक्दैन।",
    category: "💪 Success"
  },
  {
    id: '4',
    english: "Believe you can and you're halfway there.",
    nepali: "विश्वास गर्नुहोस् कि तपाईं सक्नुहुन्छ र तपाईं आधा बाटो पुग्नुभयो।",
    category: "✨ Life"
  },
  {
    id: '5',
    english: "Your time is limited, so don't waste it living someone else's life.",
    nepali: "तपाईंको समय सीमित छ, त्यसैले यसलाई अरू कसैको जीवन बिताएर खेर नफाल्नुहोस्।",
    category: "✨ Life"
  },
  {
    id: '6',
    english: "The only way to do great work is to love what you do.",
    nepali: "उत्कृष्ट काम गर्ने एक मात्र तरिका भनेको तपाई जे गर्नुहुन्छ त्यसलाई माया गर्नु हो।",
    category: "💖 Love"
  },
  {
    id: '7',
    english: "Life is what happens when you're busy making other plans.",
    nepali: "जब तपाईं अन्य योजनाहरू बनाउन व्यस्त हुनुहुन्छ तब जीवन आफैं घटिरहेको हुन्छ।",
    category: "✨ Life"
  },
  {
    id: '8',
    english: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    nepali: "सफलता अन्तिम होइन, असफलता घातक होइन: निरन्तरता दिने साहस नै महत्त्वपूर्ण हुन्छ।",
    category: "💪 Success"
  },
  {
    id: '9',
    english: "Love the life you live. Live the life you love.",
    nepali: "तपाईंले जिउने जीवनलाई माया गर्नुहोस्। तपाईंले माया गर्ने जीवन जिउनुहोस्।",
    category: "💖 Love"
  },
  {
    id: '10',
    english: "Behind every successful man there's a lot of unsuccessful years.",
    nepali: "हरेक सफल व्यक्तिको पछाडि धेरै असफल वर्षहरू हुन्छन्।",
    category: "💪 Success"
  },
  {
    id: '11',
    english: "Life is 10% what happens to us and 90% how we react to it.",
    nepali: "जीवन १०% हामीलाई के हुन्छ र ९०% हामीले त्यसलाई कसरी प्रतिक्रिया दिन्छौं भन्ने हो।",
    category: "✨ Life"
  },
  {
    id: '12',
    english: "Everything you've ever wanted is on the other side of fear.",
    nepali: "तपाईंले चाहेको सबै कुरा डरको अर्को छेउमा छ।",
    category: "💪 Success"
  },
  {
    id: '13',
    english: "I love you not because of who you are, but because of who I am when I am with you.",
    nepali: "म तिमीलाई माया गर्छु तिमी को हौ भनेर होइन, तर म तिम्रो साथमा हुँदा कस्तो हुन्छु भनेर हो।",
    category: "💖 Love"
  },
  {
    id: '14',
    english: "Don't cry because it's over, smile because it happened.",
    nepali: "सकियो भनेर नरुनुहोस्, भयो भनेर मुस्काउनुहोस्।",
    category: "😢 Sad"
  },
  {
    id: '15',
    english: "Success is walking from failure to failure with no loss of enthusiasm.",
    nepali: "सफलता भनेको उत्साह नगुमाई एक असफलताबाट अर्को असफलतामा हिड्नु हो।",
    category: "💪 Success"
  },
  {
    id: '16',
    english: "A friend is someone who knows all about you and still loves you.",
    nepali: "साथी त्यो हो जसलाई तपाईको बारेमा सबै थाहा छ र अझै पनि तपाईलाई माया गर्छ।",
    category: "💖 Love"
  },
  {
    id: '17',
    english: "The only limit to our realization of tomorrow will be our doubts of today.",
    nepali: "भोलिको हाम्रो अनुभूतिको एक मात्र सीमा आजको हाम्रो शंका हुनेछ।",
    category: "✨ Life"
  },
  {
    id: '18',
    english: "It is during our darkest moments that we must focus to see the light.",
    nepali: "हाम्रो सबैभन्दा अँध्यारो क्षणहरूमा नै हामीले उज्यालो देख्नमा ध्यान केन्द्रित गर्नुपर्छ।",
    category: "💪 Success"
  },
  {
    id: '19',
    english: "The best and most beautiful things in the world cannot be seen or even touched - they must be felt with the heart.",
    nepali: "संसारका सबै भन्दा राम्रा र सुन्दर चीजहरू देख्न वा छुन सकिँदैन - तिनीहरू हृदयले महसुस गर्नुपर्दछ।",
    category: "💖 Love"
  },
  {
    id: '20',
    english: "In three words I can sum up everything I've learned about life: it goes on.",
    nepali: "तीनवटा शब्दमा मैले जीवनको बारेमा सिकेका सबै कुराको संक्षेप गर्न सक्छु: यो चलिरहन्छ।",
    category: "✨ Life"
  }
];
