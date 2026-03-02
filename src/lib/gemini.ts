export interface GeneratedContent {
    businessName: string;
    tagline: string;
    aboutUs: string;
    themeColor: string;
}

export const generateSiteContent = async (businessName: string, category: string): Promise<GeneratedContent> => {
    // Mocking Gemini API 3.1 
    console.log(`Generating site content for ${businessName} in category ${category}...`);

    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 3000));

    const mocks: Record<string, Partial<GeneratedContent>> = {
        retail: {
            tagline: "The best deals in town, just for you.",
            aboutUs: `${businessName} provides premium quality products with a focus on customer satisfaction. Our wide range of items ensures you find exactly what you need.`,
            themeColor: "#3c66f2", // primary-600
        },
        food: {
            tagline: "Taste the tradition, feel the love.",
            aboutUs: `At ${businessName}, we believe in serving food that makes you smile. Our recipes are inspired by authentic flavors and fresh ingredients.`,
            themeColor: "#f59e0b", // accent-500
        },
        services: {
            tagline: "Professional service you can trust.",
            aboutUs: `${businessName} is dedicated to providing top-tier services to our community. With years of experience, we guarantee excellence in every task.`,
            themeColor: "#8b5cf6", // purple
        },
    };

    const selected = mocks[category] || {
        tagline: "Growing your business, one step at a time.",
        aboutUs: `${businessName} is your partner in growth. We are committed to delivering quality and value to all our customers.`,
        themeColor: "#3c66f2",
    };

    return {
        businessName,
        tagline: selected.tagline!,
        aboutUs: selected.aboutUs!,
        themeColor: selected.themeColor!,
    };
};
